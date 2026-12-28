import type { Metadata } from 'next';
import { site } from '@/content/site';
import type { Locale } from './routes';

const ogImage = {
  fr: { url: '/og.png', alt: 'Elixyre, studio indépendant d’ingénierie IA : du problème complexe au système intelligent.' },
  en: { url: '/og-en.png', alt: 'Elixyre, independent AI engineering studio: from complex problems to intelligent systems.' },
};

type Page = {
  locale: Locale;
  /** Titre complet, tel qu’il apparaît dans l’onglet et les résultats de recherche. */
  title: string;
  description: string;
  /** Adresse de la page dans chaque langue où elle existe. */
  paths: Partial<Record<Locale, string>>;
};

/** Métadonnées d’une page : titre, description, adresse canonique, versions linguistiques, partage. */
export function pageMetadata({ locale, title, description, paths }: Page): Metadata {
  const canonical = paths[locale]!;
  const image = { ...ogImage[locale], width: 1200, height: 630 };
  const languages = paths.fr && paths.en ? { fr: paths.fr, en: paths.en, 'x-default': paths.fr } : undefined;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: 'website',
      locale: locale === 'fr' ? 'fr_FR' : 'en_GB',
      siteName: site.name,
      title,
      description,
      url: canonical,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

/** Données structurées, avec « < » échappé pour rester sûres dans une balise script. */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

export const absolute = (path: string) => new URL(path, site.url).href;

export const studioId = `${site.url}/#studio`;
export const founderId = `${site.url}/#fondateur`;
