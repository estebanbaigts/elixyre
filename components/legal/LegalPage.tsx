import type { ReactNode } from 'react';

type Props = { title: string; updated: string; intro?: ReactNode; children: ReactNode };

/** Gabarit des pages d’information : titre, date de mise à jour, prose. */
export function LegalPage({ title, updated, intro, children }: Props) {
  return (
    <article className="wrap pt-[clamp(48px,6vw,96px)] pb-[clamp(80px,10vw,152px)]" aria-labelledby="page-title">
      <h1 id="page-title" className="display">
        {title}
      </h1>
      <p className="mt-6 text-ink-2">{updated}</p>
      {intro && <div className="lead mt-8 max-w-[720px]">{intro}</div>}
      <div className="prose-elx mt-4">{children}</div>
    </article>
  );
}
