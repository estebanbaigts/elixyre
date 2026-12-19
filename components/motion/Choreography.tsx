'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { thousands } from '@/lib/format';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin);

/**
 * Animations au défilement de la page d’accueil, déclarées par attributs :
 *   data-reveal     apparition, une fois, en montant
 *   data-highlight  titre qui s’éclaire mot à mot, au rythme du défilement
 *   data-parallax   image qui glisse légèrement dans son cadre
 *   data-expand     tuile qui s’élargit jusqu’aux bords de l’écran (AudioScope)
 *   data-rise       élément qui remonte à sa place au défilement
 *   data-float      élément qui remonte plus vite que la page (téléphone d’AudioScope)
 *   data-chain      étapes reliées qui s’allument l’une après l’autre
 *   data-rail       trait qui avance avec le défilement (horizontal, ou vertical si data-rail="y" ou sur petit écran)
 *   data-flow       schéma qui se dessine : sources, liaisons, cœur, destinataire
 *   data-count      chiffre qui défile jusqu’à sa valeur
 *   data-stagger    liste dont les éléments apparaissent l’un après l’autre
 * Sur petit écran, où la scène 3D n’est pas jouée, s’ajoutent :
 *   le hero qui s’efface et l’affiche qui s’approche au défilement,
 *   data-zoom       image qui grandit jusqu’à sa taille en entrant dans l’écran
 *   data-clip       cadre qui s’ouvre jusqu’aux bords
 * Rien de tout cela ne s’exécute quand le mouvement est réduit : le contenu est alors simplement affiché.
 */
export function Choreography() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        small: '(max-width: 899.98px)',
        wide: '(min-width: 1024px)',
      },
      (context) => {
        const { motion, small, wide } = context.conditions as Record<'motion' | 'small' | 'wide', boolean>;
        if (!motion) return;
        highlights();
        reveals(small);
        parallax();
        expand();
        rises();
        chains();
        flows();
        staggers();
        if (small) {
          heroScroll();
          zooms();
          clips();
        }
        const undoCounters = counters();
        const undoRails = rails(wide);
        return () => {
          undoCounters();
          undoRails();
        };
      },
    );
  });
  return null;
}

function highlights() {
  gsap.utils.toArray<HTMLElement>('[data-highlight]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', aria: 'auto' });
    gsap.fromTo(
      split.words,
      { opacity: 0.16 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 88%', end: 'top 52%', scrub: 0.6 },
      },
    );
  });
}

function reveals(small: boolean) {
  const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  gsap.set(items, { autoAlpha: 0, y: small ? 36 : 24 });
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: (els) =>
      gsap.to(els, { autoAlpha: 1, y: 0, duration: small ? 0.9 : 0.8, stagger: 0.08, ease: 'power2.out', overwrite: true }),
  });
}

function parallax() {
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: 6 },
      {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

function expand() {
  gsap.utils.toArray<HTMLElement>('[data-expand]').forEach((el) => {
    const media = el.querySelector<HTMLElement>('[data-expand-media]');
    const inset = () => `${Math.max(24, (el.clientWidth - 1200) / 2)}px`;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 92%', end: 'center 52%', scrub: 0.5, invalidateOnRefresh: true },
    });
    tl.fromTo(el, { '--ix': inset, '--r': '28px' }, { '--ix': '0px', '--r': '0px', ease: 'power1.inOut' }, 0);
    if (media) tl.fromTo(media, { scale: 1.12 }, { scale: 1, ease: 'none' }, 0);
  });
}

function rises() {
  gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 60 },
      { y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 40%', scrub: 0.5 } },
    );
  });
  gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 120 },
      {
        y: -24,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom 30%', scrub: 0.5 },
      },
    );
  });
}

function chains() {
  gsap.utils.toArray<HTMLElement>('[data-chain]').forEach((el) => {
    const nodes = el.querySelectorAll('[data-chain-node]');
    const lines = el.querySelectorAll('[data-chain-line]');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
    tl.from(nodes, { autoAlpha: 0, y: 12, duration: 0.5, stagger: 0.14, ease: 'power2.out' }, 0).from(
      lines,
      { scaleX: 0, transformOrigin: 'left center', duration: 0.5, stagger: 0.14, ease: 'power2.inOut' },
      0.1,
    );
  });
}

/** Les sources apparaissent, les liaisons se tracent, le cœur s’allume, puis le flux se met à circuler. */
function flows() {
  const shown = <T extends Element>(list: T[]) => list.filter((n) => n.getClientRects().length > 0);
  gsap.utils.toArray<HTMLElement>('[data-flow]').forEach((el) => {
    const q = gsap.utils.selector(el);
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: { trigger: el, start: 'top 78%', once: true },
    });
    // Un schéma sans bandeau, ou une liaison masquée à cette taille d’écran : on saute l’étape.
    const step = (targets: Element[], vars: gsap.TweenVars, position?: gsap.Position) => {
      if (targets.length) tl.from(targets, vars, position);
    };
    step(q('[data-flow-in]'), { autoAlpha: 0, y: 14, duration: 0.5, stagger: 0.08 });
    step(shown(q('[data-flow-line="in"]')), { drawSVG: 0, duration: 0.6, stagger: 0.05, ease: 'power1.inOut' }, '-=0.2');
    step(q('[data-flow-core]'), { autoAlpha: 0, scale: 0.9, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.25');
    step(shown(q('[data-flow-line="out"]')), { drawSVG: 0, duration: 0.4, ease: 'power1.inOut' }, '-=0.2');
    step(q('[data-flow-out]'), { autoAlpha: 0, scale: 0.94, duration: 0.5 }, '-=0.1');
    step(q('[data-flow-base]'), { autoAlpha: 0, y: 10, duration: 0.5 }, '-=0.2');
    step(shown(q('.pulse')), { autoAlpha: 0, duration: 0.5 }, '<');
  });
}

function staggers() {
  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
    gsap.from(el.children, {
      autoAlpha: 0,
      y: 12,
      duration: 0.45,
      stagger: 0.04,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}

/** Le chiffre défile de 0 à sa valeur ; sa largeur finale est réservée pour que rien ne bouge autour. */
function counters() {
  const els = gsap.utils.toArray<HTMLElement>('[data-count]');
  els.forEach((el) => {
    const end = Number(el.dataset.count);
    const value = { n: 0 };
    el.style.display = 'inline-block';
    el.style.minWidth = `${el.offsetWidth}px`;
    el.style.textAlign = 'right';
    el.textContent = thousands(0);
    gsap.to(value, {
      n: end,
      duration: 1.8,
      ease: 'power3.out',
      onUpdate: () => {
        el.textContent = thousands(Math.round(value.n));
      },
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
  return () =>
    els.forEach((el) => {
      el.textContent = thousands(Number(el.dataset.count));
      el.style.removeProperty('display');
      el.style.removeProperty('min-width');
      el.style.removeProperty('text-align');
    });
}

/** Petit écran : le texte du hero s’efface vers le haut, l’affiche s’approche. */
function heroScroll() {
  const stage = document.querySelector<HTMLElement>('.stage');
  if (!stage || document.documentElement.classList.contains('has-3d')) return;
  const copy = stage.querySelector('.hero-copy');
  const poster = stage.querySelector('.hero-poster');
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom top', scrub: 0.4 },
  });
  if (copy) tl.to(copy, { y: -60, autoAlpha: 0.2 }, 0);
  if (poster) tl.fromTo(poster, { scale: 1 }, { scale: 1.16, yPercent: -6 }, 0);
}

function zooms() {
  gsap.utils.toArray<HTMLElement>('[data-zoom]').forEach((el) => {
    gsap.fromTo(
      el,
      { scale: 0.84, autoAlpha: 0.3 },
      {
        scale: 1,
        autoAlpha: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: 0.5 },
      },
    );
  });
}

function clips() {
  gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(12% 9% 12% 9% round 22px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 30%', scrub: 0.5 },
      },
    );
  });
}

function rails(wide: boolean) {
  const all: HTMLElement[] = [];
  gsap.utils.toArray<HTMLElement>('[data-rail]').forEach((wrap) => {
    const bar = wrap.querySelector<HTMLElement>('[data-rail-bar]');
    const steps = gsap.utils.toArray<HTMLElement>('[data-rail-step]', wrap);
    if (!bar) return;
    all.push(...steps);
    steps.forEach((s) => s.classList.remove('is-on'));
    const vertical = wrap.dataset.rail === 'y' || !wide;
    // Une étape s’allume quand le trait atteint son point.
    const at = (s: HTMLElement, i: number) =>
      vertical ? (s.offsetTop + 12) / wrap.offsetHeight : i / steps.length + 0.02;
    gsap.fromTo(
      bar,
      vertical ? { scaleY: 0 } : { scaleX: 0 },
      {
        ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
        ease: 'none',
        transformOrigin: vertical ? 'center top' : 'left center',
        scrollTrigger: {
          trigger: wrap,
          start: vertical ? 'top 75%' : 'top 85%',
          end: vertical ? 'bottom 55%' : 'top 30%',
          scrub: 0.5,
          onUpdate: (self) => steps.forEach((s, i) => s.classList.toggle('is-on', self.progress >= at(s, i))),
        },
      },
    );
  });
  // Sans animation, toutes les étapes restent allumées.
  return () => all.forEach((s) => s.classList.add('is-on'));
}
