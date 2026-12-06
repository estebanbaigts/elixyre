import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = { title: string; updated: string; intro?: ReactNode; children: ReactNode };

/** Gabarit des pages d’information : titre, date de mise à jour, prose. */
export function LegalPage({ title, updated, intro, children }: Props) {
  return (
    <article className="wrap pt-10 pb-28 md:pt-14 md:pb-40" aria-labelledby="page-title">
      <Link href="/" className="lnk text-[15px]">
        <span aria-hidden="true">‹</span> Accueil
      </Link>
      <header className="mt-10 max-w-[900px] md:mt-14">
        <h1 id="page-title" className="h1">
          {title}
        </h1>
        <p className="mt-5 text-[15px] text-ink-2">Mise à jour le {updated}</p>
        {intro && <div className="lead mt-8 max-w-[760px]">{intro}</div>}
      </header>
      <div className="prose-elx mt-6">{children}</div>
    </article>
  );
}
