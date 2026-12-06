import type { ImageName } from './images';

export const categories = [
  { id: 'tous', label: 'Tous' },
  { id: 'webdesign', label: 'Webdesign' },
  { id: 'developpement', label: 'Développement' },
  { id: 'automatisation', label: 'Automatisation' },
  { id: 'ia', label: 'IA' },
] as const;

export type Category = Exclude<(typeof categories)[number]['id'], 'tous'>;

export type Project = {
  slug: string;
  name: string;
  /** Nature du projet, toujours affichée : référence, produit, prototype, exploration. */
  nature: string;
  summary: string;
  categories: Category[];
  developed: string;
  stack: string;
  links: { live?: { href: string; label: string }; source?: string };
  image?: { name: ImageName; alt: string; background: string };
  note?: string;
};

/** Référence professionnelle : présentée telle qu’elle a été validée, sans logo. */
export const morning = {
  slug: 'morning',
  nature: 'Référence professionnelle · Morning',
  title: 'Automatisation du calcul des commissions.',
  kind: 'Étude de cas · Automatisation et intégration de systèmes',
  context:
    'Intervention sur un processus métier de calcul et de gestion des commissions, dont les données sont réparties entre plusieurs outils.',
  delivered: [
    'Automatisation complète du calcul',
    'Intégrations Attio, Spendesk et Pivot',
    'Connexion à une plateforme de données interne',
    'Échanges automatisés entre les systèmes',
  ],
  result: { figure: '1\u00A0000', suffix: '+', label: 'commissions traitées par le système automatisé.' },
  categories: ['automatisation', 'developpement'] as Category[],
};

export const ocean: Project = {
  slug: 'ocean-the-deep',
  name: 'Ocean: The Deep',
  nature: 'Projet personnel · Expérience WebGL',
  summary:
    'Un film documentaire interactif, rendu en temps réel dans le navigateur : on descend sous la houle et l’on nage auprès de baleines bleues, de baleines à bosse, d’un cachalot et d’orques.',
  categories: ['webdesign', 'developpement'],
  developed:
    'Océan simulé sur le GPU, quatre zones mises en scène, film d’ouverture synchronisé avec GSAP, en français et en anglais.',
  stack: 'Three.js · React Three Fiber · GSAP · GLSL',
  links: {
    live: { href: 'https://estebanbaigts.github.io/OCEAN-THE-DEEP/', label: 'Voir l’expérience' },
    source: 'https://github.com/estebanbaigts/OCEAN-THE-DEEP',
  },
  image: {
    name: 'ocean-pod',
    alt: 'Un groupe de baleines bleues nage sous la surface, traversé par des rayons de lumière.',
    background: '#06204A',
  },
};

export const products: Project[] = [
  {
    slug: 'yumi',
    name: 'Yumi',
    nature: 'Produit · Alpha publique · Open source',
    summary:
      'Un compagnon macOS qui vit dans l’encoche de l’écran. Il réalise de petites actions, montre exactement ce qui va changer, attend un clic, puis vérifie le résultat.',
    categories: ['developpement', 'ia'],
    developed:
      'Agent et gestionnaire de permissions, suivi des sessions Claude Code, compagnon iPhone et widgets.',
    stack: 'Swift 6 · SwiftUI · AppKit · Claude, OpenAI, Gemini ou Ollama',
    links: {
      live: { href: 'https://estebanbaigts.github.io/Yumi/', label: 'Voir le site' },
      source: 'https://github.com/estebanbaigts/Yumi',
    },
    image: {
      name: 'yumi',
      alt: 'L’île de Yumi ouverte sous l’encoche du Mac, avec ses modules autour du personnage.',
      background: '#000000',
    },
  },
  {
    slug: 'poterne',
    name: 'Poterne',
    nature: 'Prototype · Open source',
    summary:
      'Une extension Chrome qui remplace, sur l’ordinateur, les données sensibles qu’elle reconnaît avant l’envoi à un assistant IA, puis les remet en clair dans la réponse.',
    categories: ['developpement', 'ia'],
    developed:
      'Détection des noms, e-mails, téléphones, adresses et IBAN, extension pour ChatGPT, tests de bout en bout.',
    stack: 'TypeScript · Manifest V3 · Vitest · Playwright',
    links: { source: 'https://github.com/estebanbaigts/Poterne' },
    image: {
      name: 'poterne',
      alt: 'Bandeau de l’extension Poterne : quatre données remplacées par des étiquettes avant l’envoi.',
      background: '#212121',
    },
    note: 'Pas encore publiée sur le Chrome Web Store.',
  },
];

/** Autres explorations : projets personnels, liés directement. */
export const explorations = [
  {
    name: 'Summit',
    text: 'Globe et sommets en WebGL, sur données d’élévation réelles',
    stack: 'Three.js · R3F · données',
    href: 'https://estebanbaigts.github.io/Summit/',
  },
  {
    name: 'Void',
    text: 'Studio fictif de creative coding, shaders GLSL écrits à la main',
    stack: 'GLSL · GSAP · React',
    href: 'https://estebanbaigts.github.io/Void/',
  },
  {
    name: 'Automata',
    text: 'Machine imaginaire modélisée en code, vue éclatée au défilement',
    stack: 'Three.js · GSAP · ScrollTrigger',
    href: 'https://estebanbaigts.github.io/Automata/',
  },
  {
    name: 'Ilan Varo',
    text: 'Portfolio 3D d’un photographe fictif, tirages générés en temps réel',
    stack: 'Three.js · Canvas 2D',
    href: 'https://estebanbaigts.github.io/Ilan-Varo-Photographe/',
  },
];
export const explorationCategories: Category[] = ['webdesign'];
