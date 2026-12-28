type PostalAddress = { street: string; postalCode: string; city: string; country: string };

/** Informations publiques du studio, communes aux deux langues. */
export const site = {
  name: 'Elixyre',
  url: 'https://elixyre.fr',
  founder: 'Esteban Baigts',
  email: 'esteban12baigts@gmail.com',
  phone: { display: '06 66 05 22 97', international: '+33 6 66 05 22 97', href: 'tel:+33666052297' },
  legal: {
    status: 'Micro-entreprise',
    siret: '935 081 315 00019',
    address: { street: '3 rue des Jeûneurs', postalCode: '75002', city: 'Paris', country: 'France' } as PostalAddress,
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

/** Adresse postale sur une ligne. */
export function postalAddress() {
  const a = site.legal.address;
  return [a.street, `${a.postalCode} ${a.city}`.trim(), a.country].filter(Boolean).join(', ');
}

/** Vérification anti-robot du formulaire : activée par la présence de la clé publique au build. */
export const turnstileEnabled = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
