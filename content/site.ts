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
