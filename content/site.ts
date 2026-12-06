type PostalAddress = { street: string; postalCode: string; city: string; country: string };

/** Informations publiques du studio, utilisées dans tout le site. */
export const site = {
  name: 'Elixyre',
  url: 'https://elixyre.fr',
  tagline: 'Du design au développement. De l’automatisation à l’intelligence artificielle.',
  description:
    'Nous construisons les solutions numériques dont votre entreprise a besoin. Sites internet sur mesure, applications métier, automatisations intelligentes et expériences digitales.',
  founder: 'Esteban Baigts',
  email: 'esteban12baigts@gmail.com',
  phone: { display: '06 66 05 22 97', href: 'tel:+33666052297' },
  legal: {
    status: 'Micro-entreprise',
    siret: '935 081 315 00019',
    // À compléter : code postal et ville (obligatoires dans les mentions légales).
    address: { street: '3 rue des Jeûneurs', postalCode: '', city: '', country: 'France' } as PostalAddress,
  },
  /** Hébergeur du site, cité dans les mentions légales. */
  host: {
    name: 'Cloudflare, Inc.',
    address: '101 Townsend St, San Francisco, CA 94107, États-Unis',
    phone: '+1 (650) 319-8930',
    url: 'https://www.cloudflare.com',
  },
  github: 'https://github.com/estebanbaigts',
} as const;

export const nav = [
  { href: '/#expertises', label: 'Expertises' },
  { href: '/#realisations', label: 'Réalisations' },
  { href: '/#methode', label: 'Méthode' },
  { href: '/#a-propos', label: 'À propos' },
  { href: '/#faq', label: 'FAQ' },
] as const;

/** Adresse postale sur une ligne, sans les parties encore inconnues. */
export function postalAddress() {
  const a = site.legal.address;
  return [a.street, `${a.postalCode} ${a.city}`.trim(), a.country].filter(Boolean).join(', ');
}

/**
 * Audit IA : masqué tant que son service n’existe pas. Pour l’afficher, définir au build
 * NEXT_PUBLIC_AUDIT_IA_URL (page ou formulaire de l’audit) ; un lien apparaît dans l’expertise IA.
 */
export const auditIaUrl = process.env.NEXT_PUBLIC_AUDIT_IA_URL || null;

/** Vérification anti-robot du formulaire : activée par la présence de la clé publique au build. */
export const turnstileEnabled = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
