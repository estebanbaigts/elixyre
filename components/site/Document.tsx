import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { dictionary } from '@/content';
import type { Locale } from '@/lib/routes';
import { Footer } from './Footer';
import { mono, sans } from './fonts';
import { Live } from './Live';
import { Nav } from './Nav';

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

/** Gabarit commun aux deux langues : document, en-tête, contenu, pied de page. */
export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { ui } = dictionary(locale);
  return (
    <html lang={locale} className={`${sans.variable} ${mono.variable}`}>
      <body>
        <a
          href="#contenu"
          className="sr-only z-50 bg-deep px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {ui.skip}
        </a>
        <Nav locale={locale} ui={ui} />
        <main id="contenu" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer locale={locale} />
        <Live />
      </body>
    </html>
  );
}
