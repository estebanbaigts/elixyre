import type { Metadata } from 'next';
import { sans } from '@/components/site/fonts';
import { Logo } from '@/components/site/Logo';
import { routes } from '@/lib/routes';
import './globals.css';

export const metadata: Metadata = {
  title: 'Page introuvable, page not found | Elixyre',
  robots: { index: false },
};

/** Page 404 servie pour toute adresse inconnue, donc dans les deux langues. */
export default function NotFound() {
  return (
    <html lang="fr" className={sans.variable}>
      <body>
        <main className="wrap flex min-h-dvh flex-col py-7">
          <a href={routes.home.fr} aria-label="Elixyre, accueil" className="self-start">
            <Logo />
          </a>
          <div className="my-auto py-16">
            <p className="label">404</p>
            <h1 className="display mt-3 max-w-[14ch]">Cette page n’existe pas.</h1>
            <p className="mt-9 flex flex-wrap gap-4">
              <a href={routes.home.fr} className="btn">
                Retour à l’accueil
              </a>
              <a href={routes.work.fr} className="btn btn-line">
                Voir les réalisations
              </a>
            </p>
            <p lang="en" className="mt-12 text-ink-2">
              This page does not exist.{' '}
              <a href={routes.home.en} className="lnk">
                Go to the English home page
              </a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
