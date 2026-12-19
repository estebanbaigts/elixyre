import type { ImageName } from './images';

export const categories = [
  { id: 'tous', label: 'Tous' },
  { id: 'webdesign', label: 'Webdesign' },
  { id: 'developpement', label: 'Développement' },
  { id: 'automatisation', label: 'Automatisation' },
  { id: 'ia', label: 'IA' },
] as const;

export type Category = Exclude<(typeof categories)[number]['id'], 'tous'>;

/** Schéma d’architecture simplifié : sources, cœur du système, destinataire. */
export type Flow = {
  /** Description complète du schéma, lue par les lecteurs d’écran. */
  label: string;
  inputs: { title: string; detail?: string }[];
  core: { title: string; detail: string };
  output: string;
  /** Bandeau sous le schéma (ex. livraison). */
  base?: { title: string; items: string[] };
};

/** Référence professionnelle : présentée telle qu’elle a été validée, sans logo. */
export type Reference = {
  id: string;
  nature: string;
  title: string;
  kind: string;
  context: string;
  delivered: string[];
  result: { value: number; suffix: string; label: string };
  categories: Category[];
  flow: Flow;
  stack?: string[];
  tone: 'dark' | 'light';
};

export const references: Reference[] = [
  {
    id: 'morning',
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
    result: { value: 1000, suffix: '+', label: 'commissions traitées par le système automatisé.' },
    categories: ['automatisation', 'developpement'],
    flow: {
      label:
        'Architecture simplifiée : Attio, Spendesk, Pivot et une plateforme de données interne alimentent l’automatisation, qui calcule les commissions.',
      inputs: [{ title: 'Attio' }, { title: 'Spendesk' }, { title: 'Pivot' }, { title: 'Plateforme de données interne' }],
      core: { title: 'Automatisation', detail: 'collecte · règles de calcul · échanges' },
      output: 'Commissions calculées',
    },
    tone: 'dark',
  },
  {
    id: 'groupe-sos',
    nature: 'Référence professionnelle · Groupe SOS',
    title: 'Chatbots et agents IA pour les équipes métier.',
    kind: 'Mission en équipe · Ingénierie IA',
    context:
      'Intégré à une équipe d’ingénieurs : conception, développement et évolution de solutions d’intelligence artificielle pour les besoins métier du Groupe SOS, des chatbots conversationnels aux systèmes d’agents reposant sur des LLM.',
    delivered: [
      'Chatbots et assistants IA',
      'Agents IA adaptés à plusieurs cas d’usage métier',
      'Intégration de LLM (OpenAI, Anthropic) et solutions RAG',
      'Architecture IA et intégration de services via API',
      'Développement Python, interconnexion de systèmes et de données',
      'Évaluation, tests et fiabilisation, de la conception à la mise à disposition',
    ],
    result: { value: 1000, suffix: '+', label: 'utilisateurs des chatbots et assistants IA.' },
    categories: ['ia', 'developpement'],
    flow: {
      label:
        'Architecture simplifiée : des modèles OpenAI et Anthropic, Azure AI Services, des données MongoDB et PostgreSQL et des services métier reliés par API alimentent des chatbots et des agents IA développés en Python avec du RAG, utilisés par les équipes métier. Livraison avec Docker et GitLab CI/CD.',
      inputs: [
        { title: 'Modèles LLM', detail: 'OpenAI · Anthropic' },
        { title: 'Azure AI Services' },
        { title: 'Données', detail: 'MongoDB · PostgreSQL' },
        { title: 'Services métier', detail: 'API' },
      ],
      core: { title: 'Chatbots et agents IA', detail: 'Python · LLM · RAG' },
      output: 'Utilisateurs métier',
      base: { title: 'Livraison', items: ['Docker', 'GitLab CI/CD', 'Évaluation et tests'] },
    },
    stack: [
      'Python',
      'OpenAI',
      'Anthropic',
      'Azure AI Services',
      'LLM',
      'RAG',
      'API',
      'Docker',
      'MongoDB',
      'PostgreSQL',
      'GitLab CI/CD',
    ],
    tone: 'light',
  },
];

/** Site livré, présenté en grand avec ses captures. */
export const audioscope = {
  name: 'AudioScope',
  nature: 'Création de site · Studio d’enregistrement',
  summary:
    'Le site d’un studio d’enregistrement analogique : une direction éditoriale sombre et chaleureuse, au service des photos du lieu.',
  developed:
    'Écran d’introduction animé, visite du studio en mosaïque, page d’informations et fiche technique, version mobile soignée.',
  stack: 'React · Vite · Tailwind CSS · Framer Motion',
  href: 'https://studio-audioscope.fr/',
  hrefLabel: 'Voir le site',
  categories: ['webdesign', 'developpement'] as Category[],
  background: '#120d09',
  desktop: {
    name: 'audioscope' as ImageName,
    alt: 'Accueil du site AudioScope : le logotype en grand sur fond sombre, puis la phrase de présentation du studio.',
  },
  mobile: {
    name: 'audioscope-mobile' as ImageName,
    alt: 'AudioScope sur téléphone : la visite du studio, avec la régie et le monitoring en photo.',
  },
};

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
