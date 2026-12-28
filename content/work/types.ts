import type { CaseSlug } from '../../lib/routes';

/** Un bloc du schéma d’architecture. gate : une personne décide ici (voyant ambre). */
export type ArchNode = { title: string; detail?: string; gate?: boolean };

/**
 * Étude de cas. Les champs facultatifs ne s’affichent que s’ils sont remplis :
 * pour compléter une expérience professionnelle, il suffit d’ajouter decisions ou difficulties.
 */
export type CaseStudy = {
  slug: CaseSlug;
  name: string;
  nature: 'personal' | 'professional';
  /** Phrase de titre de la page. */
  title: string;
  /** Une phrase, pour l’accueil et l’index. */
  summary: string;
  meta: { title: string; description: string };
  facts: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  context: string[];
  /** Le problème en une phrase, en grand sur la page. */
  problem: string;
  approach: string[];
  /** Colonnes du schéma, de gauche à droite, et sa description pour les lecteurs d’écran. */
  architecture: { label: string; columns: ArchNode[][] };
  decisions?: { choice: string; why: string; cost?: string }[];
  difficulties?: { title: string; text: string }[];
  delivered?: string[];
  results: string[];
  limits?: string[];
  stack: string[];
};
