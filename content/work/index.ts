import type { CaseSlug, Locale } from '../../lib/routes';
import { workEn } from './en';
import { workFr } from './fr';
import type { CaseStudy } from './types';

const byLocale: Record<Locale, CaseStudy[]> = { fr: workFr, en: workEn };

/** Études de cas, dans l’ordre d’affichage. */
export const caseStudies = (locale: Locale) => byLocale[locale];

export function caseStudy(locale: Locale, slug: CaseSlug): CaseStudy {
  const found = byLocale[locale].find((c) => c.slug === slug);
  if (!found) throw new Error(`Étude de cas absente : ${slug} (${locale})`);
  return found;
}

/** Étude suivante, en revenant à la première après la dernière. */
export function nextCase(locale: Locale, slug: CaseSlug): CaseStudy {
  const list = byLocale[locale];
  return list[(list.findIndex((c) => c.slug === slug) + 1) % list.length]!;
}

export type { ArchNode, CaseStudy } from './types';
