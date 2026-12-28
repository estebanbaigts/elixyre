'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/content';

type Copy = Dictionary['home']['demo'];

const STEP_MS = 850;

/**
 * Démonstration : le visiteur choisit une situation, regarde l’agent avancer, puis décide.
 * Tout se joue dans la page, sans appel à un modèle : c’est un exemple, annoncé comme tel.
 */
export function Demo({ t, services }: { t: Copy; services: Record<string, { name: string; href: string }> }) {
  const [active, setActive] = useState(0);
  // Étapes déjà faites. Sans JavaScript ni mouvement, tout est affiché d’emblée.
  const [done, setDone] = useState(Infinity);
  const [choice, setChoice] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLElement>(null);
  const again = useRef<HTMLButtonElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const current = t.cases[active]!;
  const service = services[current.id]!;
  const ready = done > current.steps.length;

  const play = (index: number) => {
    setActive(index);
    setChoice(null);
    setDone(matchMedia('(prefers-reduced-motion: reduce)').matches ? Infinity : 0);
    setPlaying(true);
  };

  // La démonstration démarre quand elle arrive à l’écran.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        seen.disconnect();
        setDone(0);
        setPlaying(true);
      },
      { threshold: 0.35 },
    );
    seen.observe(root.current!);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || ready) return;
    const timer = setTimeout(() => setDone((n) => n + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, ready, done]);

  useEffect(() => {
    if (choice !== null) again.current?.focus({ preventScroll: true });
  }, [choice]);

  // Onglets au clavier : flèches, comme le veut l’usage.
  const onKey = (e: React.KeyboardEvent) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (active + move + t.cases.length) % t.cases.length;
    play(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="demo" ref={root} aria-labelledby="demo-title" className="demo">
      <div className="demo-side">
        <h2 id="demo-title" className="title">
          {t.title}
        </h2>
        <p className="lead mt-3">{t.lead}</p>
        <div role="tablist" aria-labelledby="demo-title" className="demo-tabs" onKeyDown={onKey}>
          {t.cases.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`demo-tab-${i}`}
              aria-selected={i === active}
              aria-controls="demo-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => play(i)}
            >
              <b>{c.tab}</b>
              <span>{c.promise}</span>
            </button>
          ))}
        </div>
      </div>

      <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${active}`} className="demo-panel" key={active}>
        <div className="demo-top">
          <p className="demo-fiction">{t.fiction}</p>
          <a href={service.href} className="lnk">
            {service.name}
          </a>
        </div>
        <div className="demo-request">
          <small>{current.from}</small>
          <p>{current.request}</p>
        </div>

        <ol className="demo-steps">
          {current.steps.map((s, i) => (
            <li key={s} data-state={done > i ? 'done' : done === i ? 'doing' : 'todo'}>
              <i aria-hidden="true" />
              {s}
            </li>
          ))}
        </ol>

        {'grid' in current && current.grid && (
          <div className="demo-cases" data-on={done >= 1 || undefined} data-checked={done >= 3 || undefined} aria-hidden="true">
            {Array.from({ length: current.grid.total }, (_, i) => (
              <i key={i} data-worse={current.grid.worse.includes(i) || undefined} style={{ transitionDelay: `${i * 14}ms` }} />
            ))}
          </div>
        )}

        <div className="demo-decision" data-on={ready || undefined} data-choice={choice ?? undefined} role="status">
          {ready && (
            <>
              <span className="lamp" aria-hidden="true" />
              <p>{choice === null ? current.ask : current.choices[choice]!.result}</p>
              <div>
                {choice === null ? (
                  current.choices.map((c, i) => (
                    <button key={c.label} type="button" className={`btn btn-sm ${i ? 'btn-line' : ''}`} onClick={() => setChoice(i)}>
                      {c.label}
                    </button>
                  ))
                ) : (
                  <button ref={again} type="button" className="btn btn-sm btn-line" onClick={() => play(active)}>
                    {t.replay}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
