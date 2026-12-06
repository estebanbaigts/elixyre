import type { Metadata } from 'next';
import { site } from '@/content/site';

const image = { url: '/og.png', width: 1200, height: 630, alt: 'Elixyre, studio digital et tech : du design au développement.' };

/** Métadonnées de partage (Open Graph, X) d’une page ; l’image commune est reprise partout. */
export function share({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      siteName: site.name,
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}
