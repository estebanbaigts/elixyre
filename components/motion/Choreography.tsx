'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Animations au défilement de la page d’accueil, déclarées par attributs :
 *   data-reveal     apparition, une fois, en montant de 24 px
 *   data-highlight  titre qui s’éclaire mot à mot, au rythme du défilement
 *   data-parallax   image qui glisse légèrement dans son cadre
 *   data-expand     tuile qui s’élargit jusqu’aux bords de l’écran (Ocean)
 *   data-chain      étapes reliées qui s’allument l’une après l’autre
 *   data-rail       trait qui avance avec le défilement (Méthode)
 * Rien de tout cela ne s’exécute quand le mouvement est réduit : le contenu est alors simplement affiché.
 */
export function Choreography() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      highlights();
      reveals();
      parallax();
      expand();
      chains();
      return rails();
    });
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

function reveals() {
  const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  gsap.set(items, { autoAlpha: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: (els) =>
      gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power2.out', overwrite: true }),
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

function rails() {
  const all: HTMLElement[] = [];
  gsap.utils.toArray<HTMLElement>('[data-rail]').forEach((wrap) => {
    const bar = wrap.querySelector<HTMLElement>('[data-rail-bar]');
    const steps = gsap.utils.toArray<HTMLElement>('[data-rail-step]', wrap);
    if (!bar) return;
    all.push(...steps);
    steps.forEach((s) => s.classList.remove('is-on'));
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 85%',
          end: 'top 30%',
          scrub: 0.5,
          onUpdate: (self) =>
            steps.forEach((s, i) => s.classList.toggle('is-on', self.progress >= i / steps.length + 0.02)),
        },
      },
    );
  });
  // Sans animation, toutes les étapes restent allumées.
  return () => all.forEach((s) => s.classList.add('is-on'));
}
