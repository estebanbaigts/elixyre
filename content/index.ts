import type { Locale } from '../lib/routes';
import { en } from './en';
import { fr, type Dictionary } from './fr';

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export const dictionary = (locale: Locale) => dictionaries[locale];
export type { Dictionary };
