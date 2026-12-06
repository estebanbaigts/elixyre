import { z } from 'zod';

/** Types de projet proposés dans le formulaire (valeur envoyée → libellé). */
export const projectTypes = {
  site: 'Site internet',
  automatisation: 'Automatisation et IA',
  application: 'Application ou outil métier',
  plusieurs: 'Plusieurs expertises',
  autre: 'Autre demande',
} as const;

export type ProjectType = keyof typeof projectTypes;

/** Délai minimal entre l’affichage du formulaire et l’envoi : en deçà, c’est un robot. */
export const MIN_FILL_MS = 3000;

const text = (min: number, max: number, label: string) =>
  z
    .string()
    .trim()
    .min(min, min <= 1 ? `Indiquez ${label}.` : `Écrivez au moins ${min} caractères.`)
    .max(max, `${max} caractères au maximum.`);

/** Schéma partagé par le formulaire (validation immédiate) et par le Worker (validation qui fait foi). */
export const contactSchema = z.object({
  type: z.enum(Object.keys(projectTypes) as [ProjectType, ...ProjectType[]], {
    error: 'Choisissez un type de projet.',
  }),
  nom: text(1, 120, 'votre nom'),
  email: z.email({ error: 'Indiquez une adresse e-mail valide.' }).max(200, '200 caractères au maximum.'),
  entreprise: z.string().trim().max(160, '160 caractères au maximum.').optional().default(''),
  message: text(20, 5000, 'votre besoin'),
});

export type ContactInput = z.input<typeof contactSchema>;
export type Contact = z.output<typeof contactSchema>;

/** Champs techniques, ajoutés par le formulaire à côté des réponses. */
export const envelopeSchema = z.object({
  /** Piège à robots : doit rester vide. */
  site_web: z.string().max(0).optional().default(''),
  /** Horodatage de l’affichage du formulaire (ms). */
  t: z.number().int().positive(),
  /** Jeton Cloudflare Turnstile, s’il est activé. */
  turnstile: z.string().max(4096).optional(),
});

export type ContactPayload = ContactInput & z.input<typeof envelopeSchema>;

/** Première erreur de chaque champ, prête à afficher. */
export function fieldErrors(error: z.ZodError) {
  const out: Partial<Record<keyof ContactInput, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ContactInput;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
