import { z } from 'zod';

/** Valeurs proposées par le formulaire. Les libellés sont ceux de l’e-mail reçu ; ceux du site sont dans content/. */
export const projectTypes = {
  agents: 'Système agentique',
  systeme: 'Intégration ou industrialisation d’un système LLM',
  fiabilite: 'Fiabilité et observabilité',
  audit: 'Audit et étude de faisabilité',
  renfort: 'Renfort d’une équipe technique',
  autre: 'Autre demande',
} as const;

export const budgets = {
  'moins-10k': 'Moins de 10 000 €',
  '10-25k': '10 000 à 25 000 €',
  '25-50k': '25 000 à 50 000 €',
  'plus-50k': 'Plus de 50 000 €',
  'a-definir': 'À définir',
} as const;

export const timelines = {
  immediat: 'Dès que possible',
  '1-3-mois': 'Dans 1 à 3 mois',
  '3-6-mois': 'Dans 3 à 6 mois',
  'non-fixe': 'Pas encore fixé',
} as const;

export type ProjectType = keyof typeof projectTypes;
export type Budget = keyof typeof budgets;
export type Timeline = keyof typeof timelines;

const keys = <K extends string>(o: Record<K, unknown>) => Object.keys(o) as [K, ...K[]];

/** Délai minimal entre l’affichage du formulaire et l’envoi : en deçà, c’est un robot. */
export const MIN_FILL_MS = 3000;
export const MIN_MESSAGE = 20;

/** Codes d’erreur, traduits par le formulaire dans la langue de la page. */
export type FieldErrorCode = 'type' | 'nom' | 'email' | 'message' | 'long' | 'choix';

/** Schéma partagé par le formulaire (validation immédiate) et par le Worker (validation qui fait foi). */
export const contactSchema = z.object({
  nom: z.string().trim().min(1, 'nom').max(120, 'long'),
  email: z.email({ error: 'email' }).max(200, 'long'),
  entreprise: z.string().trim().max(160, 'long').optional().default(''),
  type: z.enum(keys(projectTypes), { error: 'type' }),
  message: z.string().trim().min(MIN_MESSAGE, 'message').max(5000, 'long'),
  // Facultatifs : une chaîne vide signifie « non précisé ».
  budget: z.enum([...keys(budgets), ''], { error: 'choix' }).optional().default(''),
  calendrier: z.enum([...keys(timelines), ''], { error: 'choix' }).optional().default(''),
});

export type ContactInput = z.input<typeof contactSchema>;
export type Contact = z.output<typeof contactSchema>;
export type ContactField = keyof ContactInput;

/** Champs techniques, ajoutés par le formulaire à côté des réponses. */
export const envelopeSchema = z.object({
  /** Piège à robots : doit rester vide. */
  site_web: z.string().max(0).optional().default(''),
  /** Horodatage de l’affichage du formulaire (ms). */
  t: z.number().int().positive(),
  /** Langue de la page, pour savoir dans quelle langue répondre. */
  langue: z.enum(['fr', 'en']).optional().default('fr').catch('fr'),
  /** Jeton Cloudflare Turnstile, s’il est activé. */
  turnstile: z.string().max(4096).optional(),
});

/** Première erreur de chaque champ, sous forme de code à traduire. */
export function fieldErrors(error: z.ZodError) {
  const out: Partial<Record<ContactField, FieldErrorCode>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ContactField;
    if (key && !out[key]) out[key] = issue.message as FieldErrorCode;
  }
  return out;
}
