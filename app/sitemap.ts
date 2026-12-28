import type { MetadataRoute } from 'next';
import { casePath, caseSlugs, legalPath, locales, routes, type Locale } from '@/lib/routes';
import { absolute } from '@/lib/seo';

export const dynamic = 'force-static';

/** Chaque page traduite figure une fois par langue, avec le lien vers son équivalent. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pairs: { paths: Record<Locale, string>; priority: number }[] = [
    { paths: routes.home, priority: 1 },
    { paths: routes.services, priority: 0.9 },
    { paths: routes.work, priority: 0.8 },
    ...caseSlugs.map((slug) => ({ paths: { fr: casePath('fr', slug), en: casePath('en', slug) }, priority: 0.7 })),
    { paths: routes.privacy, priority: 0.2 },
  ];
  return [
    ...pairs.flatMap(({ paths, priority }) =>
      locales.map((l) => ({
        url: absolute(paths[l]),
        priority,
        alternates: { languages: { fr: absolute(paths.fr), en: absolute(paths.en) } },
      })),
    ),
    { url: absolute(legalPath), priority: 0.2 },
  ];
}
