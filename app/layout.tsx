import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://elixyre.fr'),
  title: 'Elixyre - Automatisation IA pour entreprises',
  description:
    "J'aide les indépendants, TPE et PME à gagner du temps grâce à des agents IA, des automatisations et des workflows sur mesure. Automatisez vos tâches répétitives.",
  keywords: [
    'automatisation',
    'intelligence artificielle',
    'IA',
    'workflow',
    'agents IA',
    'TPE',
    'PME',
    'indépendants',
    'productivité',
  ],
  authors: [{ name: 'Elixyre' }],
  creator: 'Elixyre',
  publisher: 'Elixyre',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://elixyre.fr',
    siteName: 'Elixyre',
    title: 'Elixyre - Automatisation IA pour entreprises',
    description:
      "Automatisez les tâches répétitives de votre entreprise grâce à l'IA. Solutions sur mesure pour indépendants, TPE et PME.",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Elixyre - Automatisation IA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elixyre - Automatisation IA pour entreprises',
    description:
      "Automatisez les tâches répétitives de votre entreprise grâce à l'IA.",
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://elixyre.fr',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
