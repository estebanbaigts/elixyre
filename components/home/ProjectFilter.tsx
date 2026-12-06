'use client';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { categories } from '@/content/projects';

type FilterId = (typeof categories)[number]['id'];

/**
 * Contrôle segmenté des réalisations. Le filtrage lui-même est en CSS
 * (attribut data-filter sur la liste, data-cats sur chaque projet).
 */
export function ProjectFilter({ target }: { target: string }) {
  const [filter, setFilter] = useState<FilterId>('tous');
  const [status, setStatus] = useState('');
  const first = useRef(true);

  useEffect(() => {
    const list = document.getElementById(target);
    if (!list) return;
    list.dataset.filter = filter;
    if (first.current) {
      first.current = false;
      return;
    }
    const shown = [...list.querySelectorAll<HTMLElement>('[data-project]')].filter((el) => el.offsetParent !== null);
    const label = categories.find((c) => c.id === filter)?.label ?? '';
    setStatus(`${shown.length} projet${shown.length > 1 ? 's' : ''} affiché${shown.length > 1 ? 's' : ''} : ${label}.`);
    // Les sections suivantes ont bougé : on recalcule les déclencheurs d’animation.
    ScrollTrigger.refresh();
  }, [filter, target]);

  return (
    <>
      <div
        role="group"
        aria-label="Filtrer les réalisations"
        className="mt-10 inline-flex flex-wrap gap-0.5 rounded-[26px] bg-tile p-1"
      >
        {categories.map((c) => {
          const on = c.id === filter;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              aria-controls={target}
              onClick={() => setFilter(c.id)}
              className={`min-h-10 cursor-pointer rounded-full px-[18px] text-[15px] font-medium transition-[background-color,color,box-shadow] duration-300 ${
                on
                  ? 'bg-paper text-ink shadow-[0_1px_3px_rgb(60_40_25/0.10),0_0_0_0.5px_rgb(60_40_25/0.06)]'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
    </>
  );
}
