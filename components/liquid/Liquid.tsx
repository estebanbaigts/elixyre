'use client';

import { useEffect, useRef } from 'react';
import './liquid.css';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** L’élixir de l’accueil. Décoratif : les mots portés par les gouttes sont dans le texte de la page. */
export function HeroLiquid({ tags }: { tags: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!;
    let stop = () => {};
    let gone = false;
    Promise.all([import('./engine'), import('./scenes')])
      .then(([{ createLiquid }, { heroCluster }]) => {
        if (gone) return;
        const cluster = heroCluster(host, [...host.querySelectorAll('span')]);
        const liquid = createLiquid(host, [cluster], still());
        if (!liquid) return;
        host.dataset.ready = '';
        host.addEventListener('click', cluster.burst);
        stop = () => {
          host.removeEventListener('click', cluster.burst);
          liquid.dispose();
        };
      })
      .catch(() => {});
    return () => {
      gone = true;
      stop();
    };
  }, []);
  return (
    <div ref={ref} className="liquid hero-liquid" aria-hidden="true">
      {tags.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

type SceneName = 'steps' | 'control' | 'contact';

/**
 * Calque liquide posé dans une section, chargé à son approche.
 * « steps » dessine une forme par élément data-drop de l’élément parent ; les autres occupent le calque.
 */
export function LiquidLayer({ scene, className = '' }: { scene: SceneName; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!;
    let stop = () => {};
    let gone = false;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        near.disconnect();
        Promise.all([import('./engine'), import('./scenes')])
          .then(([{ createLiquid }, { stepCluster, controlCluster, contactCluster }]) => {
            if (gone) return;
            const clusters = {
              steps: () => [...host.parentElement!.querySelectorAll<HTMLElement>('[data-drop]')].map(stepCluster),
              control: () => [controlCluster(host)],
              contact: () => [contactCluster(host)],
            }[scene]();
            const liquid = createLiquid(host, clusters, still());
            if (!liquid) return;
            host.dataset.ready = '';
            stop = liquid.dispose;
          })
          .catch(() => {});
      },
      { rootMargin: '60%' },
    );
    near.observe(host);
    return () => {
      gone = true;
      near.disconnect();
      stop();
    };
  }, [scene]);
  return <div ref={ref} className={`liquid ${className}`} aria-hidden="true" />;
}
