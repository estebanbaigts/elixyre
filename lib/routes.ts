/** Langues et adresses du site. Le français est à la racine, l’anglais sous /en. */
export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

export const routes = {
  home: { fr: '/', en: '/en' },
  services: { fr: '/services', en: '/en/services' },
  work: { fr: '/realisations', en: '/en/work' },
  privacy: { fr: '/confidentialite', en: '/en/privacy' },
} as const satisfies Record<string, Record<Locale, string>>;

/** Mentions légales : en français seulement. */
export const legalPath = '/mentions-legales';

export const caseSlugs = ['agentops', 'yumi', 'groupe-sos', 'morning'] as const;
export type CaseSlug = (typeof caseSlugs)[number];

export const casePath = (locale: Locale, slug: CaseSlug) => `${routes.work[locale]}/${slug}`;

/** Lien vers une ancre de l’accueil : « /#contact » ou « /en#contact ». */
export const homeAnchor = (locale: Locale, id: string) => `${routes.home[locale]}#${id}`;

/** Adresse de la même page dans l’autre langue (l’accueil si elle n’y existe pas). */
export function samePageIn(target: Locale, pathname: string): string {
  const path = pathname.replace(/\/$/, '') || '/';
  const source: Locale = target === 'fr' ? 'en' : 'fr';
  for (const slug of caseSlugs) if (casePath(source, slug) === path) return casePath(target, slug);
  for (const pair of Object.values(routes)) if (pair[source] === path) return pair[target];
  return routes.home[target];
}
