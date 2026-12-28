import type { Cluster, Drop, Frame } from './engine';

const TAU = Math.PI * 2;
const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (t: number) => Math.min(1, Math.max(0, t));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Le corps du liquide : trois masses qui tournent lentement l’une autour de l’autre. */
function body(drops: Drop[], at: number, x: number, y: number, r: number, time: number) {
  for (let i = 0; i < 3; i++) {
    const a = time * (0.32 + i * 0.07) + (i * TAU) / 3;
    Object.assign(drops[at + i]!, { x: x + Math.cos(a) * r * 0.3, y: y + Math.sin(a * 1.1) * r * 0.24, z: Math.sin(a) * r * 0.2, r: r * (0.84 - i * 0.07) });
  }
}

const CYCLE = 15;

/**
 * Haut de l’accueil : les documents de l’entreprise arrivent en gouttes et se fondent dans un seul corps.
 * Chaque arrivée ravive la lumière ambre au centre. Les étiquettes HTML suivent leur goutte.
 */
export function heroCluster(element: HTMLElement, tags: HTMLElement[]): Cluster & { burst: () => void } {
  let burst = 0;
  let power = 0.75;
  return {
    element,
    count: 3 + tags.length + 1,
    blend: (w) => w * 0.034,
    burst() {
      burst = 1;
    },
    update(drops: Drop[], { time, delta, width: w, height: h, pointer, lamp }: Frame) {
      const x = w * 0.57;
      const y = h * 0.5;
      const swell = 1 + burst * -0.16 + Math.sin(time * 0.8) * 0.015;
      const r = w * 0.265 * swell;
      body(drops, 0, x, y, r, time);
      burst *= Math.exp(-delta * 1.1);
      if (burst < 0.002) burst = 0;
      power += (0.62 - power) * (1 - Math.exp(-delta * 0.9));

      tags.forEach((tag, i) => {
        const drop = drops[3 + i]!;
        const t = (time / CYCLE + i / tags.length + 0.12) % 1;
        const angle = Math.PI + (i / (tags.length - 1) - 0.5) * 3.7 + Math.sin(time * 0.3 + i) * 0.1;
        // Arrive de loin, flotte un moment, puis plonge.
        const come = ease(clamp(t / 0.22));
        const dive = ease(clamp((t - 0.72) / 0.2));
        const distance = mix(mix(w * 0.62, w * 0.46, come), r * 0.35, dive) + burst * w * 0.1;
        const size = w * (0.074 + 0.012 * Math.sin(i * 5.1)) * come * mix(1, 0.8, dive);
        drop.x = Math.max(w * 0.085, Math.min(w * 0.93, x + Math.cos(angle) * distance * 1.02));
        drop.y = y + Math.sin(angle) * distance * 0.86 + Math.sin(time * 0.9 + i * 2) * h * 0.012;
        drop.y = Math.max(size * 1.15, Math.min(h - size * 1.15, drop.y));
        drop.z = w * 0.1 * dive;
        drop.r = t > 0.93 ? size * (1 - (t - 0.93) / 0.07) : size;
        if (t > 0.86 && t - delta / CYCLE <= 0.86) power = 1.15;
        const shown = come * (1 - clamp((t - 0.72) / 0.07));
        tag.style.transform = `translate(${drop.x.toFixed(1)}px, ${drop.y.toFixed(1)}px) translate(-50%, -50%)`;
        tag.style.opacity = shown.toFixed(2);
      });

      // Une goutte suit le pointeur et colle au corps quand elle s’en approche.
      const finger = drops[3 + tags.length]!;
      Object.assign(finger, { x: pointer.x, y: pointer.y, z: w * 0.12, r: w * 0.055 * pointer.on });

      lamp.x = x + Math.sin(time * 0.5) * r * 0.12;
      lamp.y = y + Math.cos(time * 0.4) * r * 0.1;
      lamp.power = Math.min(1.1, power);
    },
  };
}

const NODES = [
  [-0.27, 0.04, 0.095],
  [0.0, -0.19, 0.115],
  [0.03, 0.18, 0.09],
  [0.28, -0.02, 0.12],
  [-0.15, -0.08, 0.04],
  [-0.13, 0.13, 0.036],
  [0.02, 0.0, 0.034],
  [0.16, -0.12, 0.04],
  [0.17, 0.1, 0.036],
] as const;

/** Les quatre étapes : gouttes éparses, gouttes ordonnées, gouttes reliées, un seul corps avec sa lumière. */
export function stepCluster(element: HTMLElement, step: number): Cluster {
  const seeds = Array.from({ length: 9 }, (_, i) => ({ a: i * 2.4, d: Math.sqrt((i + 0.6) / 9), s: ((i * 7) % 9) / 9 }));
  return {
    element,
    count: 10,
    blend: (w) => w * (step === 2 ? 0.032 : 0.026),
    update(drops, { time, width: w, height: h, pointer, lamp }) {
      const x = w / 2;
      const y = h / 2;
      const unit = Math.min(w, h * 1.25);
      seeds.forEach((s, i) => {
        const drop = drops[i]!;
        const col = (i % 3) - 1;
        const row = Math.floor(i / 3) - 1;
        const drift = time * 0.35 + i * 1.7;
        if (step === 0) {
          Object.assign(drop, {
            x: x + Math.cos(s.a + time * 0.05) * s.d * unit * 0.4 + Math.sin(drift) * unit * 0.03,
            y: y + Math.sin(s.a + time * 0.05) * s.d * unit * 0.32 + Math.cos(drift * 1.2) * unit * 0.03,
            z: 0,
            r: unit * (0.028 + s.s * 0.055),
          });
        } else if (step === 1) {
          Object.assign(drop, { x: x + col * unit * 0.22, y: y + row * unit * 0.2 + Math.sin(time * 0.9 + col) * unit * 0.008, z: 0, r: unit * 0.066 });
        } else if (step === 2) {
          // Quatre masses et cinq ponts : les pièces tiennent ensemble.
          const node = NODES[i]!;
          const sway = Math.sin(time * 0.8 + i) * unit * 0.008;
          Object.assign(drop, { x: x + node[0] * unit + sway, y: y + node[1] * unit - sway, z: 0, r: node[2] * unit });
        } else if (i < 3) {
          body(drops, 0, x, y, unit * 0.31, time);
        } else {
          drop.r = 0;
          drop.x = x;
          drop.y = y;
        }
      });
      Object.assign(drops[9]!, { x: pointer.x, y: pointer.y, z: unit * 0.05, r: unit * 0.06 * pointer.on });
      lamp.x = x;
      lamp.y = y;
      lamp.power = step === 3 ? 0.8 + Math.sin(time * 1.6) * 0.12 : 0;
    },
  };
}

/** « Rien ne part sans vous » : une grande masse sombre, dont la lumière suit le pointeur. */
export function controlCluster(element: HTMLElement): Cluster {
  const light = { x: 0, y: 0, set: false };
  return {
    element,
    night: true,
    count: 6,
    blend: (w) => w * 0.045,
    scale: (w, h) => Math.min(w * 0.42, h * 0.5),
    update(drops, { time, delta, width: w, height: h, pointer, lamp }) {
      const r = Math.min(w * 0.42, h * 0.5);
      const x = w * 0.54;
      const y = h * 0.5;
      body(drops, 0, x, y, r, time * 0.7);
      const orbit = time * 0.23;
      Object.assign(drops[3]!, { x: x + Math.cos(orbit) * r * 1.12, y: y + Math.sin(orbit) * r * 0.98, z: 0, r: r * 0.2 });
      Object.assign(drops[4]!, { x: x + Math.cos(orbit + 2.6) * r * 1.2, y: y + Math.sin(orbit + 2.6) * r, z: 0, r: r * 0.11 });
      Object.assign(drops[5]!, { x: x + Math.cos(-orbit * 1.4 + 4.4) * r * 1.16, y: y + Math.sin(-orbit * 1.4 + 4.4) * r, z: 0, r: r * 0.14 });

      for (let i = 3; i < 6; i++) drops[i]!.x = Math.max(drops[i]!.r * 1.3, Math.min(w - drops[i]!.r * 1.3, drops[i]!.x));

      // La lumière se déplace seule, ou va là où le visiteur la mène, sans sortir du liquide.
      const free = { x: x + Math.sin(time * 0.41) * r * 0.3, y: y + Math.cos(time * 0.33) * r * 0.24 };
      let tx = mix(free.x, pointer.x, pointer.on);
      let ty = mix(free.y, pointer.y, pointer.on);
      const far = Math.hypot(tx - x, ty - y);
      const reach = r * 0.62;
      if (far > reach) {
        tx = x + ((tx - x) / far) * reach;
        ty = y + ((ty - y) / far) * reach;
      }
      if (!light.set) Object.assign(light, { x: tx, y: ty, set: true });
      const k = 1 - Math.exp(-delta * 4);
      light.x += (tx - light.x) * k;
      light.y += (ty - light.y) * k;
      lamp.x = light.x;
      lamp.y = light.y;
      lamp.power = 1 + pointer.on * 0.15;
    },
  };
}

/**
 * Contact : chaque champ obligatoire rempli fait entrer une goutte. La lumière s’allume quand tout y est.
 * Le formulaire écrit son avancée dans data-filled, sur la section.
 */
export function contactCluster(element: HTMLElement): Cluster {
  const section = element.closest<HTMLElement>('section');
  const inside = [0, 0, 0, 0];
  let glow = 0;
  return {
    element,
    count: 8,
    blend: (w) => w * 0.04,
    update(drops, { time, delta, width: w, height: h, pointer, lamp }) {
      const filled = section?.dataset.filled ?? '0000';
      const unit = Math.min(w, h * 1.3);
      const x = w * 0.46;
      const y = h * 0.52;
      let sum = 0;
      for (let i = 0; i < 4; i++) {
        const goal = filled[i] === '1' ? 1 : 0;
        inside[i]! += (goal - inside[i]!) * (1 - Math.exp(-delta * 3.2));
        sum += inside[i]!;
      }
      const r = unit * (0.15 + sum * 0.022);
      body(drops, 0, x, y, r, time);
      for (let i = 0; i < 4; i++) {
        const a = -2.5 + i * 1.45 + Math.sin(time * 0.35 + i) * 0.12;
        const d = mix(unit * 0.36, r * 0.4, ease(inside[i]!));
        Object.assign(drops[3 + i]!, { x: x + Math.cos(a) * d * 1.1, y: y + Math.sin(a) * d * 0.9, z: 0, r: unit * mix(0.055, 0.045, inside[i]!) });
      }
      Object.assign(drops[7]!, { x: pointer.x, y: pointer.y, z: unit * 0.05, r: unit * 0.045 * pointer.on });
      glow += ((filled === '1111' ? 1.1 : 0.12 + sum * 0.1) - glow) * (1 - Math.exp(-delta * 2.5));
      lamp.x = x;
      lamp.y = y;
      lamp.power = glow;
    },
  };
}
