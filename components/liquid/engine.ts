import { Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector4, WebGLRenderer } from 'three';

/** Une goutte, en pixels CSS dans le repère de son groupe : centre, profondeur, rayon. */
export type Drop = { x: number; y: number; z: number; r: number };
/** Groupe de gouttes qui fusionnent entre elles, dans un rectangle de la page. */
export type Cluster = {
  element: HTMLElement;
  /** Remplit les gouttes pour l’instant donné. Le pointeur est en pixels, dans le même repère. */
  update: (drops: Drop[], frame: Frame) => void;
  count: number;
  /** Sur fond sombre, le liquide laisse passer moins de lumière. */
  night?: boolean;
  /** Taille de référence des volutes et des reflets ; 30 % de la largeur par défaut. */
  scale?: (width: number, height: number) => number;
  /** Distance de fusion, en pixels. */
  blend: (width: number) => number;
};
export type Frame = {
  time: number;
  delta: number;
  width: number;
  height: number;
  pointer: { x: number; y: number; on: number };
  /** Lumière ambre à l’intérieur du liquide : position et intensité. */
  lamp: { x: number; y: number; power: number };
};

const VERTEX = /* glsl */ `
  void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

/*
 * Liquide calculé pixel par pixel : on avance dans un champ de distances de chaque côté de la matière,
 * ce qui donne la surface avant, la surface arrière et l’épaisseur traversée par la lumière.
 */
const fragment = (clusters: number, drops: number) => /* glsl */ `
  precision highp float;
  uniform vec2 uSize;
  uniform float uRatio, uTime;
  uniform vec4 uRect[${clusters}];
  uniform vec4 uInfo[${clusters}]; // première goutte, nombre, distance de fusion, rayon de référence
  uniform vec4 uLamp[${clusters}];
  uniform vec4 uDrop[${drops}];

  int first, last;
  float blend, scale;

  float field(vec3 p) {
    float sum = 0.0;
    for (int i = first; i < last; i++) sum += exp(-(length(p - uDrop[i].xyz) - uDrop[i].w) / blend);
    float d = -blend * log(max(sum, 1e-20));
    vec3 q = p / scale;
    return d + scale * 0.022 * (sin(q.x * 3.1 + uTime * 0.9) * sin(q.y * 2.7 - uTime * 0.7) + sin(q.z * 3.3 + q.x * 1.7 + uTime * 0.6));
  }

  vec3 normalAt(vec3 p) {
    vec2 e = vec2(scale * 0.012, 0.0);
    return normalize(vec3(
      field(p + e.xyy) - field(p - e.xyy),
      field(p + e.yxy) - field(p - e.yxy),
      field(p + e.yyx) - field(p - e.yyx)));
  }

  float box(vec3 d, vec3 at, vec2 size, float soft) {
    vec3 z = normalize(at), x = normalize(cross(vec3(0.0, 1.0, 0.0), z)), y = cross(z, x);
    float k = dot(d, z);
    vec2 q = abs(vec2(dot(d, x), dot(d, y)) / max(k, 0.001)) - size;
    return step(0.0, k) * (1.0 - smoothstep(0.0, soft, max(q.x, q.y)));
  }

  // Studio photo : fond clair, une grande boîte à lumière dégradée, un filet de lumière sur le côté.
  vec3 studio(vec3 d) {
    vec3 c = mix(vec3(0.42, 0.56, 0.86), vec3(0.95, 0.97, 1.0), smoothstep(-0.8, 0.7, d.y));
    c += vec3(0.7) * box(d, vec3(-0.7, 1.0, 0.5), vec2(0.5, 0.42), 0.35) * smoothstep(0.35, 0.95, d.y);
    c += vec3(0.6, 0.75, 0.95) * box(d, vec3(1.0, 0.2, 0.2), vec2(0.07, 0.8), 0.22);
    return c;
  }

  float hash(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  // Volutes d’encre : un bruit plié par un autre bruit, qui dérive lentement.
  float ink(vec3 p) {
    vec3 w = vec3(noise(p * 0.9 + uTime * 0.07), noise(p * 0.9 + 17.0 - uTime * 0.06), noise(p * 0.9 + 41.0)) * 2.6;
    float a = noise(p * 1.1 + w + vec3(0.0, uTime * 0.05, 0.0));
    float b = noise(p * 2.6 + w * 2.0);
    return smoothstep(0.34, 0.66, a * 0.7 + b * 0.3);
  }

  void main() {
    vec2 px = vec2(gl_FragCoord.x, uSize.y * uRatio - gl_FragCoord.y) / uRatio;
    int cell = -1;
    for (int i = 0; i < ${clusters}; i++) {
      vec4 r = uRect[i];
      if (px.x >= r.x && px.x < r.x + r.z && px.y >= r.y && px.y < r.y + r.w) cell = i;
    }
    if (cell < 0) discard;
    vec4 info = uInfo[cell];
    first = int(info.x); last = first + int(info.y); blend = info.z; scale = info.w;
    vec2 at = (px - uRect[cell].xy) * vec2(1.0, -1.0);

    // Rien à calculer loin des gouttes.
    float near = 1e6, front = -1e6, back = 1e6;
    for (int i = first; i < last; i++) {
      near = min(near, length(at - uDrop[i].xy) - uDrop[i].w);
      front = max(front, uDrop[i].z + uDrop[i].w);
      back = min(back, uDrop[i].z - uDrop[i].w);
    }
    float margin = blend * 2.2 + scale * 0.06;
    if (near > margin) discard;

    vec3 p = vec3(at, front + margin);
    float limit = back - margin, d, closest = 1e6;
    bool hit = false;
    for (int i = 0; i < 48; i++) {
      d = field(p);
      closest = min(closest, d);
      if (d < 0.12) { hit = true; break; }
      p.z -= d * 0.92;
      if (p.z < limit) break;
    }
    float cover = hit ? 1.0 : 1.0 - smoothstep(0.0, 1.5 / uRatio, closest);
    if (cover <= 0.0) discard;

    vec3 n = normalAt(p);
    vec3 view = vec3(0.0, 0.0, -1.0);
    vec3 q = vec3(at, limit);
    for (int i = 0; i < 32; i++) {
      d = field(q);
      if (d < 0.4 || q.z > p.z) break;
      q.z += d * 0.95;
    }
    float depth = max(0.0, p.z - q.z) / scale;
    vec3 m = normalAt(q);

    // Encre traversée, à deux profondeurs. Une petite goutte est presque uniforme : son étiquette reste lisible.
    vec3 inside = refract(view, n, 0.76);
    vec3 g = p / scale;
    float big = smoothstep(0.55, 1.3, depth);
    float swirl = ink(g + inside * 0.35) * 0.55 + ink(g * 1.1 + inside * 1.1 + 5.0) * 0.45;
    float density = depth * mix(2.6, mix(0.14, 1.7, swirl * swirl), big);

    // L’encre se ramasse autour du voyant : la lumière chaude garde un fond sombre.
    vec4 lamp = uLamp[cell];
    vec2 toLamp = (at + inside.xy * scale * 0.35 - lamp.xy) / scale;
    float away = dot(toLamp, toLamp);
    density += lamp.z * exp(-away * 4.5) * depth * 1.5;

    // Lumière traversante : déviée à l’entrée puis à la sortie, teintée par l’encre.
    vec3 through = normalize(inside + m * 0.42);
    vec3 color = studio(through) * mix(1.0, 0.34, lamp.w) * exp(-density * vec3(2.5, 1.35, 0.42));
    color += vec3(0.0, 0.05, 0.30) * (1.0 - exp(-density * 1.3));
    // Lumière rassemblée du côté opposé à la source, comme dans un verre plein.
    float caustic = pow(max(0.0, dot(normalize(vec3(0.55, -0.75, 0.35)), n)), 3.5);
    color += vec3(0.16, 0.50, 0.95) * caustic * 0.55 * min(1.0, depth * 1.4);

    // Le voyant : une lumière chaude dans la masse, que l’encre voile par endroits.
    float veil = mix(1.0, 0.6, swirl * big);
    color += lamp.z * (vec3(1.0, 0.36, 0.03) * exp(-away * 6.0) * 0.9 * veil + vec3(1.0, 0.46, 0.16) * exp(-away * 70.0));
    color.b *= 1.0 - min(0.85, lamp.z * exp(-away * 8.0));

    vec3 mirror = reflect(view, n);
    float fresnel = 0.035 + 0.965 * pow(1.0 - max(0.0, n.z), 4.5);
    color = mix(color, studio(mirror) * mix(vec3(1.0), vec3(0.35, 0.5, 0.95), lamp.w), clamp(fresnel, 0.0, 0.9) * 0.75);
    float window = box(mirror, vec3(-0.7, 1.0, 0.5), vec2(0.5, 0.42), 0.12);
    color += window * smoothstep(0.45, 0.98, mirror.y) * 0.5;
    color = min(color, vec3(1.0));
    gl_FragColor = vec4(color * cover, cover);
  }
`;

export type Liquid = { dispose: () => void };

/**
 * Pose un calque WebGL sur un élément et y dessine un ou plusieurs groupes de gouttes.
 * Sans mouvement (still), une seule image est calculée. Renvoie null si WebGL manque.
 */
export function createLiquid(host: HTMLElement, clusters: Cluster[], still: boolean): Liquid | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const canvas = renderer.domElement;
  host.append(canvas);

  const total = clusters.reduce((n, c) => n + c.count, 0);
  const vectors = (n: number) => Array.from({ length: n }, () => new Vector4());
  const uniforms = {
    uSize: { value: { x: 1, y: 1 } },
    uRatio: { value: 1 },
    uTime: { value: 0 },
    uRect: { value: vectors(clusters.length) },
    uInfo: { value: vectors(clusters.length) },
    uLamp: { value: vectors(clusters.length) },
    uDrop: { value: vectors(total) },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: VERTEX,
    fragmentShader: fragment(clusters.length, total),
    transparent: true,
    premultipliedAlpha: true,
    depthTest: false,
  });
  const plane = new PlaneGeometry(2, 2);
  const scene = new Scene();
  const mesh = new Mesh(plane, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const camera = new OrthographicCamera();

  const states = clusters.map((c) => ({
    drops: Array.from({ length: c.count }, () => ({ x: 0, y: 0, z: 0, r: 0 })),
    frame: { time: 0, delta: 0, width: 1, height: 1, pointer: { x: 0, y: 0, on: 0 }, lamp: { x: 0, y: 0, power: 0 } } as Frame,
  }));

  // Densité ajustée en marche : une machine lente calcule moins de pixels, le mouvement reste fluide.
  let quality = 1;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio, 1.5) * quality;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    uniforms.uSize.value = { x: w, y: h };
    uniforms.uRatio.value = ratio;
    const box = host.getBoundingClientRect();
    let first = 0;
    clusters.forEach((c, i) => {
      const r = c.element.getBoundingClientRect();
      states[i]!.frame.width = r.width;
      states[i]!.frame.height = r.height;
      uniforms.uRect.value[i]!.set(r.left - box.left, r.top - box.top, r.width, r.height);
      uniforms.uInfo.value[i]!.set(first, c.count, c.blend(r.width), c.scale?.(r.width, r.height) ?? r.width * 0.3);
      first += c.count;
    });
    if (still) draw(8, 0);
  };

  const pointer = { x: -1e4, y: -1e4, on: false };
  const draw = (time: number, delta: number) => {
    uniforms.uTime.value = time;
    const box = host.getBoundingClientRect();
    let n = 0;
    clusters.forEach((c, i) => {
      const { drops, frame } = states[i]!;
      const rect = uniforms.uRect.value[i]!;
      const x = pointer.x - box.left - rect.x;
      const y = pointer.y - box.top - rect.y;
      const inside = pointer.on && x > -40 && y > -40 && x < rect.z + 40 && y < rect.w + 40;
      const k = 1 - Math.exp(-delta * 9);
      if (inside) {
        if (frame.pointer.on < 0.02) Object.assign(frame.pointer, { x, y });
        frame.pointer.x += (x - frame.pointer.x) * k;
        frame.pointer.y += (y - frame.pointer.y) * k;
      }
      frame.pointer.on += ((inside ? 1 : 0) - frame.pointer.on) * (1 - Math.exp(-delta * 5));
      frame.time = time;
      frame.delta = delta;
      c.update(drops, frame);
      // La page compte vers le bas, la scène vers le haut.
      for (const d of drops) uniforms.uDrop.value[n++]!.set(d.x, -d.y, d.z, d.r);
      uniforms.uLamp.value[i]!.set(frame.lamp.x, -frame.lamp.y, frame.lamp.power, c.night ? 1 : 0);
    });
    renderer.render(scene, camera);
  };

  let raf = 0;
  let last = 0;
  let time = 0;
  let slow = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const elapsed = (now - last) / 1000;
    last = now;
    slow = elapsed > 0.024 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 24 && quality > 0.45) {
      quality *= 0.8;
      slow = 0;
      resize();
    }
    const delta = Math.min(0.05, elapsed);
    time += delta;
    draw(time, delta);
  };

  // Aucun calcul hors de l’écran ou dans un onglet masqué.
  let visible = false;
  const update = () => {
    const run = visible && !document.hidden && !still;
    if (run && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    } else if (!run && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const seen = new IntersectionObserver(([e]) => {
    visible = Boolean(e?.isIntersecting);
    update();
  });
  const size = new ResizeObserver(resize);
  const onPointer = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.on = e.pointerType !== 'touch';
  };
  size.observe(host);
  seen.observe(host);
  addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', update);

  return {
    dispose() {
      cancelAnimationFrame(raf);
      size.disconnect();
      seen.disconnect();
      removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', update);
      plane.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
