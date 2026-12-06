import type { Metadata } from 'next';
import Link from 'next/link';
import { Chevron } from '@/components/site/Icons';

export const metadata: Metadata = {
  title: 'Page introuvable',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70vh] flex-col justify-center py-28" aria-labelledby="introuvable-title">
      <p className="eyebrow">Erreur 404</p>
      <h1 id="introuvable-title" className="h1 max-w-[900px]">
        Cette page n’existe pas. <span className="muted block">Ou plus.</span>
      </h1>
      <p className="lead mt-6 max-w-[620px]">
        L’adresse est peut-être mal saisie, ou la page a été déplacée lors de la refonte du site.
      </p>
      <ul className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <li>
          <Link href="/" className="btn">
            Retour à l’accueil
          </Link>
        </li>
        <li>
          <Link href="/#realisations" className="lnk text-[17px]">
            Voir les réalisations <Chevron />
          </Link>
        </li>
        <li>
          <Link href="/#contact" className="lnk text-[17px]">
            Nous écrire <Chevron />
          </Link>
        </li>
      </ul>
    </section>
  );
}
