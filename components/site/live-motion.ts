/**
 * Petits mouvements de la page, sans bibliothèque : les visuels marqués data-live s’animent
 * quand ils entrent à l’écran, et certains suivent le pointeur (--px et --py, de -1 à 1).
 */
export function startLive(root: ParentNode) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const items = [...root.querySelectorAll<HTMLElement>('[data-live]')];
  const seen = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.toggleAttribute('data-on', e.isIntersecting)),
    { rootMargin: '0px 0px -12% 0px' },
  );
  items.forEach((i) => {
    i.dataset.live = 'ready';
    seen.observe(i);
  });

  const followers = items.filter((i) => i.hasAttribute('data-follow'));
  let frame = 0;
  const onPointer = (e: PointerEvent) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      for (const f of followers) {
        const r = f.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) continue;
        const clamp = (n: number) => Math.max(-1, Math.min(1, n)).toFixed(3);
        f.style.setProperty('--px', clamp((e.clientX - r.left - r.width / 2) / (r.width / 2)));
        f.style.setProperty('--py', clamp((e.clientY - r.top - r.height / 2) / (r.height / 2)));
      }
    });
  };
  addEventListener('pointermove', onPointer, { passive: true });
  return () => {
    seen.disconnect();
    cancelAnimationFrame(frame);
    removeEventListener('pointermove', onPointer);
  };
}
