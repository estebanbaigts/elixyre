// Pile « un projet, quatre couches » : Interface, Code, Flux, Intelligence.
// Une seule scène Three.js, pilotée de l’extérieur (GSAP) par l’objet `state`.
// Ce module est chargé à la demande : three.js n’entre jamais dans le bundle initial.
import {
  CanvasTexture,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const PALETTE = {
  paper: '#FCFAF6',
  ink: '#2B2521',
  grey: '#6D625A',
  accent: '#A9442A',
  soft: '#F0A982',
  glow: '201,92,52',
  heroA: '#F7E9DC',
  heroB: '#E9B597',
  card: '#F3ECE2',
  line: '#E6DCCF',
  codeBg: '#221B17',
  codeBar: '#2C231E',
  codeTab: '#3D3029',
  key: '#F0A982',
  str: '#E7C99B',
  txt: '#CDBFB2',
  fn: '#FFF4EA',
  com: '#8A7B6F',
  num: '#5E5047',
  fluxBg: '#F4EDE3',
  node: '#FFFDF9',
  nodeLine: '#E0D2C1',
  iaBg: '#221A15',
  iaTxt: '255,240,228',
  side: '#E4D7C6',
  shadow: '70,45,25',
} as const;

type Palette = typeof PALETTE;
export type Fonts = { sans: string; mono: string };
type Ctx = CanvasRenderingContext2D;

export const LAYERS = ['interface', 'code', 'flux', 'ia'] as const;
export type LayerName = (typeof LAYERS)[number];

/** Taille des écrans dessinés (texture de chaque plaque). */
export const TW = 2048;
export const TH = 1280;

const rr = (g: Ctx, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
};

const DRAW: Record<LayerName, (g: Ctx, P: Palette, F: Fonts) => void> = {
  interface(g, P, F) {
    g.fillStyle = P.paper;
    g.fillRect(0, 0, TW, TH);
    g.fillStyle = P.ink;
    g.font = `650 46px ${F.sans}`;
    g.fillText('Votre marque', 120, 128);
    g.font = `500 30px ${F.sans}`;
    g.fillStyle = P.grey;
    ['Offre', 'Réalisations', 'À propos', 'Contact'].forEach((t, i) => g.fillText(t, 1150 + i * 205, 126));
    g.fillStyle = P.line;
    g.fillRect(0, 198, TW, 3);
    g.fillStyle = P.ink;
    g.font = `680 116px ${F.sans}`;
    g.letterSpacing = '-4px';
    g.fillText('Conçu pour', 120, 410);
    g.fillText('vos clients.', 120, 535);
    g.letterSpacing = '0px';
    g.font = `400 36px ${F.sans}`;
    g.fillStyle = P.grey;
    g.fillText('Un site sur mesure, rapide, facile à faire évoluer.', 124, 625);
    g.fillStyle = P.accent;
    rr(g, 120, 690, 320, 88, 44);
    g.fill();
    g.fillStyle = '#FFFFFF';
    g.font = `600 32px ${F.sans}`;
    g.fillText('Prendre contact', 158, 745);
    const gr = g.createLinearGradient(1160, 250, 1940, 820);
    gr.addColorStop(0, P.heroA);
    gr.addColorStop(1, P.heroB);
    g.fillStyle = gr;
    rr(g, 1160, 250, 780, 570, 40);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.65)';
    g.beginPath();
    g.arc(1550, 535, 165, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = `rgba(${P.glow},0.22)`;
    rr(g, 1270, 690, 560, 26, 13);
    g.fill();
    ['Prestations', 'Projets', 'Journal'].forEach((t, i) => {
      g.fillStyle = P.card;
      rr(g, 120 + i * 612, 880, 584, 300, 30);
      g.fill();
      g.fillStyle = P.ink;
      g.font = `620 36px ${F.sans}`;
      g.fillText(t, 164 + i * 612, 960);
      g.fillStyle = P.grey;
      g.font = `400 28px ${F.sans}`;
      g.fillText('En savoir plus ›', 164 + i * 612, 1012);
    });
  },

  code(g, P, F) {
    g.fillStyle = P.codeBg;
    g.fillRect(0, 0, TW, TH);
    g.fillStyle = P.codeBar;
    g.fillRect(0, 0, TW, 112);
    g.fillStyle = P.codeTab;
    g.fillRect(60, 0, 640, 112);
    g.fillStyle = P.fn;
    g.font = `500 30px ${F.mono}`;
    g.fillText('app/api/contact/route.ts', 96, 68);
    const K = P.key, S = P.str, T = P.txt, Fn = P.fn, C = P.com;
    const lines: [string, string][][] = [
      [['import', K], [' { qualifier } ', T], ['from', K], [' "@/lib/ia"', S], [';', T]],
      [['import', K], [' { crm, relances } ', T], ['from', K], [' "@/lib/outils"', S], [';', T]],
      [],
      [['// Une demande arrive depuis le site', C]],
      [['export async function', K], [' POST', Fn], ['(req: Request) {', T]],
      [['  const', K], [' demande = ', T], ['await', K], [' req.', T], ['json', Fn], ['();', T]],
      [['  const', K], [' contact = ', T], ['await', K], [' crm.contacts.', T], ['creer', Fn], ['(demande);', T]],
      [['  const', K], [' priorite = ', T], ['await', K], [' ', T], ['qualifier', Fn], ['(demande.message);', T]],
      [['  await', K], [' relances.', T], ['planifier', Fn], ['(contact.id, priorite);', T]],
      [['  return', K], [' Response.', T], ['json', Fn], ['({ ok: ', T], ['true', K], [' });', T]],
      [['}', T]],
    ];
    g.fillStyle = `rgba(${P.glow},0.12)`;
    g.fillRect(0, 236 + 6 * 88 - 58, TW, 82);
    g.font = `500 40px ${F.mono}`;
    lines.forEach((parts, i) => {
      const y = 236 + i * 88;
      g.fillStyle = P.num;
      g.fillText(String(i + 1).padStart(2, ' '), 70, y);
      let x = 180;
      parts.forEach(([t, col]) => {
        g.fillStyle = col;
        g.fillText(t, x, y);
        x += g.measureText(t).width;
      });
    });
  },

  flux(g, P, F) {
    g.fillStyle = P.fluxBg;
    g.fillRect(0, 0, TW, TH);
    g.fillStyle = `rgba(${P.glow},0.13)`;
    for (let x = 64; x < TW; x += 64)
      for (let y = 64; y < TH; y += 64) {
        g.beginPath();
        g.arc(x, y, 3, 0, Math.PI * 2);
        g.fill();
      }
    const nodes: Record<string, [number, number, string]> = {
      form: [300, 640, 'Formulaire'],
      ia: [800, 640, 'Qualification'],
      crm: [1310, 380, 'CRM'],
      mail: [1310, 900, 'Relance'],
      dash: [1770, 640, 'Tableau de bord'],
    };
    const nw = 380, nh = 132;
    const link = (a: string, b: string) => {
      const [x1, y1] = nodes[a]!;
      const [x2, y2] = nodes[b]!;
      const sx = x1 + nw / 2, ex = x2 - nw / 2, mx = (sx + ex) / 2;
      g.strokeStyle = P.accent;
      g.lineWidth = 7;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(sx, y1);
      g.bezierCurveTo(mx, y1, mx, y2, ex, y2);
      g.stroke();
      [0.35, 0.7].forEach((t) => {
        const u = 1 - t;
        const px = u * u * u * sx + 3 * u * u * t * mx + 3 * u * t * t * mx + t * t * t * ex;
        const py = u * u * u * y1 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y2;
        g.fillStyle = P.accent;
        g.beginPath();
        g.arc(px, py, 14, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = P.node;
        g.beginPath();
        g.arc(px, py, 6, 0, Math.PI * 2);
        g.fill();
      });
    };
    link('form', 'ia');
    link('ia', 'crm');
    link('ia', 'mail');
    link('crm', 'dash');
    link('mail', 'dash');
    Object.entries(nodes).forEach(([k, [x, y, label]]) => {
      const hot = k === 'ia';
      g.fillStyle = hot ? P.accent : P.node;
      rr(g, x - nw / 2, y - nh / 2, nw, nh, 28);
      g.fill();
      g.strokeStyle = hot ? P.accent : P.nodeLine;
      g.lineWidth = 4;
      g.stroke();
      g.fillStyle = hot ? '#FFFFFF' : P.ink;
      g.font = `620 38px ${F.sans}`;
      g.textAlign = 'center';
      g.fillText(label, x, y + 13);
      g.textAlign = 'left';
    });
    g.fillStyle = P.grey;
    g.font = `500 30px ${F.mono}`;
    g.fillText('Déclencheur : nouvelle demande', 120, 150);
    g.fillText('Exécutions vérifiées · journal conservé', 120, 1170);
  },

  ia(g, P, F) {
    g.fillStyle = P.iaBg;
    g.fillRect(0, 0, TW, TH);
    const glow = g.createRadialGradient(1024, 640, 40, 1024, 640, 1100);
    glow.addColorStop(0, `rgba(${P.glow},0.5)`);
    glow.addColorStop(1, `rgba(${P.glow},0)`);
    g.fillStyle = glow;
    g.fillRect(0, 0, TW, TH);
    const card = (x: number, w: number, a: number) => {
      g.fillStyle = `rgba(255,255,255,${a})`;
      rr(g, x, 190, w, 900, 40);
      g.fill();
      g.strokeStyle = P.soft;
      g.globalAlpha = 0.45;
      g.lineWidth = 3;
      g.stroke();
      g.globalAlpha = 1;
    };
    card(110, 900, 0.06);
    card(1130, 810, 0.1);
    g.fillStyle = P.soft;
    g.font = `500 30px ${F.mono}`;
    g.fillText('MESSAGE REÇU', 170, 280);
    g.fillText('ANALYSE', 1190, 280);
    g.font = `400 44px ${F.sans}`;
    const msg: [string, boolean][][] = [
      [['Bonjour, nous souhaitons ', false], ['refaire', true]],
      [['notre site', true], [' et le connecter à ', false], ['HubSpot', true]],
      [['avant le mois de ', false], ['mars', true], ['.', false]],
      [['Pouvez-vous nous rappeler ?', false]],
    ];
    msg.forEach((parts, i) => {
      let x = 170;
      const y = 420 + i * 96;
      parts.forEach(([t, hl]) => {
        const w = g.measureText(t).width;
        if (hl) {
          g.fillStyle = P.accent;
          rr(g, x - 6, y - 46, w + 12, 62, 12);
          g.fill();
        }
        g.fillStyle = hl ? '#FFFFFF' : `rgba(${P.iaTxt},0.85)`;
        g.fillText(t, x, y);
        x += w;
      });
    });
    g.strokeStyle = P.soft;
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(1030, 640);
    g.lineTo(1110, 640);
    g.stroke();
    g.beginPath();
    g.moveTo(1094, 624);
    g.lineTo(1112, 640);
    g.lineTo(1094, 656);
    g.stroke();
    [
      ['Besoin', 'Site + intégration CRM'],
      ['Échéance', 'Mars'],
      ['Priorité', 'Haute'],
      ['Suite', 'Proposer un appel'],
    ].forEach(([k, v], i) => {
      const y = 420 + i * 150;
      g.fillStyle = `rgba(${P.iaTxt},0.18)`;
      g.fillRect(1190, y - 70, 690, 2);
      g.fillStyle = `rgba(${P.iaTxt},0.62)`;
      g.font = `500 30px ${F.mono}`;
      g.fillText(k!.toUpperCase(), 1190, y);
      g.fillStyle = '#FFFFFF';
      g.font = `600 42px ${F.sans}`;
      g.fillText(v!, 1190, y + 56);
    });
  },
};

/**
 * Attend que les polices utilisées dans les textures soient prêtes.
 * On ne charge que la première famille de chaque pile : les polices de secours
 * de next/font (local(Arial)) échouent là où Arial n’existe pas, sans gravité.
 */
export async function loadFonts(F: Fonts) {
  const first = (stack: string) => stack.split(',')[0]!.trim();
  await Promise.allSettled(
    [`650 40px ${first(F.sans)}`, `400 40px ${first(F.sans)}`, `500 40px ${first(F.mono)}`].map((f) => document.fonts.load(f)),
  );
}

/** Dessine une couche à plat dans un canvas (rendus statiques). */
export function drawFlat(name: LayerName, F: Fonts, w = TW) {
  const c = document.createElement('canvas');
  c.width = TW;
  c.height = TH;
  DRAW[name](c.getContext('2d')!, PALETTE, F);
  if (w === TW) return c;
  const s = document.createElement('canvas');
  s.width = w;
  s.height = Math.round((w * TH) / TW);
  const sg = s.getContext('2d')!;
  sg.imageSmoothingQuality = 'high';
  sg.drawImage(c, 0, 0, s.width, s.height);
  return s;
}

export type StackState = {
  /** 0 assemblé → 1 déplié */
  e: number;
  /** décalage à l’écran, en fraction de la largeur / hauteur */
  dx: number;
  dy: number;
  /** > 1 rapproche */
  zoom: number;
  /** inclinaison (radians) */
  tx: number;
  ty: number;
};

export type Stack = ReturnType<typeof createStack>;

type StackOptions = { fonts: Fonts; dpr?: number; clear?: string | null };

export function createStack(
  canvas: HTMLCanvasElement,
  { fonts, dpr = Math.min(window.devicePixelRatio || 1, 2), clear = null }: StackOptions,
) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: !clear,
    preserveDrawingBuffer: !!clear,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(clear ?? 0x000000, clear ? 1 : 0);
  renderer.toneMapping = NeutralToneMapping;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.85;
  const key = new DirectionalLight(0xfff4ea, 1.4);
  key.position.set(-3, 6, 4);
  scene.add(key);

  const P = PALETTE;
  const textures = LAYERS.map((name) => {
    const c = document.createElement('canvas');
    c.width = TW;
    c.height = TH;
    DRAW[name](c.getContext('2d')!, P, fonts);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  });

  // Plaque : rectangle arrondi extrudé, 3,2 × 2,0.
  const SW = 3.2, SD = 2.0, R = 0.13, THK = 0.05;
  const sh = new Shape();
  sh.moveTo(-SW / 2 + R, -SD / 2);
  sh.lineTo(SW / 2 - R, -SD / 2);
  sh.quadraticCurveTo(SW / 2, -SD / 2, SW / 2, -SD / 2 + R);
  sh.lineTo(SW / 2, SD / 2 - R);
  sh.quadraticCurveTo(SW / 2, SD / 2, SW / 2 - R, SD / 2);
  sh.lineTo(-SW / 2 + R, SD / 2);
  sh.quadraticCurveTo(-SW / 2, SD / 2, -SW / 2, SD / 2 - R);
  sh.lineTo(-SW / 2, -SD / 2 + R);
  sh.quadraticCurveTo(-SW / 2, -SD / 2, -SW / 2 + R, -SD / 2);
  const geo = new ExtrudeGeometry(sh, {
    depth: THK,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();

  const side = new MeshPhysicalMaterial({ metalness: 0.7, roughness: 0.3, clearcoat: 0.4, color: new Color(P.side) });
  const emissive = [0.22, 0.85, 0.2, 1.0];
  const faces = textures.map((t, i) => {
    t.repeat.set(1 / SW, 1 / SD);
    t.offset.set(0.5, 0.5);
    return new MeshPhysicalMaterial({
      map: t,
      roughness: 0.32,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      emissive: 0xffffff,
      emissiveMap: t,
      emissiveIntensity: emissive[i]!,
    });
  });
  const layers = faces.map((face) => new Mesh(geo, [face, side]));
  const stack = new Group();
  layers.forEach((m) => stack.add(m));
  scene.add(stack);
  const BASE_RY = 0.42;

  // Ombre portée douce : un dégradé radial sur un plan.
  const sc = document.createElement('canvas');
  sc.width = sc.height = 256;
  const sg = sc.getContext('2d')!;
  const rg = sg.createRadialGradient(128, 128, 10, 128, 128, 128);
  rg.addColorStop(0, `rgba(${P.shadow},0.30)`);
  rg.addColorStop(0.55, `rgba(${P.shadow},0.12)`);
  rg.addColorStop(1, `rgba(${P.shadow},0)`);
  sg.fillStyle = rg;
  sg.fillRect(0, 0, 256, 256);
  const shTex = new CanvasTexture(sc);
  shTex.colorSpace = SRGBColorSpace;
  const shadowGeo = new PlaneGeometry(5.2, 3.6);
  const shadowMat = new MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, toneMapped: false });
  const shadow = new Mesh(shadowGeo, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.12;
  scene.add(shadow);

  const camera = new PerspectiveCamera(22, 1, 0.1, 100);
  let W = 1, H = 1;
  const state: StackState = { e: 0, dx: 0, dy: 0, zoom: 1, tx: 0, ty: 0 };
  const sm = (t: number) => t * t * (3 - 2 * t);
  const target = new Vector3();
  const dir = new Vector3();
  const tmp = new Vector3();

  function apply() {
    const k = sm(MathUtils.clamp(state.e, 0, 1));
    const gap = MathUtils.lerp(0.11, 0.92, k);
    layers.forEach((m, i) => {
      m.position.y = (3 - i) * gap;
    });
    stack.rotation.set(state.tx, BASE_RY + state.ty, 0);
    shadow.rotation.z = -(BASE_RY + state.ty);
    target.set(0, 3 * gap * 0.45, 0);
    const dist = MathUtils.lerp(9.4, 12.6, k) / state.zoom;
    dir.set(0.62, MathUtils.lerp(0.62, 0.42, k), 0.68).normalize();
    camera.position.copy(target).addScaledVector(dir, dist);
    camera.lookAt(target);
    camera.setViewOffset(W, H, -state.dx * W, -state.dy * H, W, H);
    camera.updateMatrixWorld();
    stack.updateMatrixWorld(true);
  }

  // Ne redessine que si l’état a changé : la scène reste immobile sans coûter de GPU.
  let last = '';
  function render(force = false) {
    const key = `${W}x${H}:${state.e.toFixed(4)}:${state.dx.toFixed(4)}:${state.dy.toFixed(4)}:${state.zoom.toFixed(4)}:${state.tx.toFixed(4)}:${state.ty.toFixed(4)}`;
    if (!force && key === last) return false;
    last = key;
    apply();
    renderer.render(scene, camera);
    return true;
  }

  function resize(w: number, h: number) {
    W = Math.max(1, Math.round(w));
    H = Math.max(1, Math.round(h));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  }

  const toScreen = (v: Vector3) => {
    v.applyMatrix4(stack.matrixWorld).project(camera);
    return { x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H };
  };

  /** Bord droit (milieu) de chaque couche, en pixels CSS du canvas. */
  function anchors() {
    apply();
    return layers.map((m) => toScreen(tmp.set(SW / 2, m.position.y + THK, 0)));
  }

  /** Boîte englobante de la pile à l’écran (pixels CSS), pour la mise en page du hero. */
  function bounds() {
    apply();
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    const corners: [Mesh, number][] = [
      [layers[0]!, THK + 0.014],
      [layers[3]!, -0.014],
    ];
    corners.forEach(([m, dy]) => {
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz]) => {
        const p = toScreen(tmp.set((sx! * SW) / 2, m.position.y + dy, (sz! * SD) / 2));
        x0 = Math.min(x0, p.x);
        x1 = Math.max(x1, p.x);
        y0 = Math.min(y0, p.y);
        y1 = Math.max(y1, p.y);
      });
    });
    return { x0, y0, x1, y1 };
  }

  function dispose() {
    textures.forEach((t) => t.dispose());
    faces.forEach((f) => f.dispose());
    side.dispose();
    geo.dispose();
    shTex.dispose();
    shadowGeo.dispose();
    shadowMat.dispose();
    envTarget.dispose();
    pmrem.dispose();
    renderer.dispose();
  }

  return { state, render, resize, anchors, bounds, dispose, renderer };
}
