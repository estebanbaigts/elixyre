import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Footer } from '@/components/site/Footer';
import { Nav } from '@/components/site/Nav';
import { site } from '@/content/site';
import './globals.css';

const inter = localFont({
  src: './fonts/inter-latin-var.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
});

// Police à chasse fixe des écrans dessinés dans la scène 3D ; pas de préchargement.
const jbm = localFont({
  src: './fonts/jetbrains-mono-latin-var.woff2',
  variable: '--font-jbm',
  weight: '100 800',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Elixyre — Studio digital & tech : design, développement, automatisation, IA',
    template: '%s · Elixyre',
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder }],
  creator: site.founder,
  alternates: { canonical: '/' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#f6f1ea',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${jbm.variable}`}>
      <body>
        <a
          href="#contenu"
          className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Aller au contenu
        </a>
        <Nav />
        <main id="contenu" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
