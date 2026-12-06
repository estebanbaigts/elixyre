import type { ImageName } from './images';
import { auditIaUrl } from './site';

export type Expertise = {
  kicker: string;
  title: string;
  text: string;
  tools?: string;
  /** Lien d’action facultatif, affiché sous le texte. */
  cta?: { href: string; label: string };
  services: string[];
  image: ImageName;
  imageAlt: string;
};

export const expertises: Expertise[] = [
  {
    kicker: 'Création web & expériences digitales',
    title: 'Des sites sur mesure, dessinés pour votre marque.',
    text: 'Pensés pour votre image, vos utilisateurs et vos objectifs commerciaux, jamais un thème générique recoloré. Du site vitrine élégant à l’expérience immersive en Three.js et GSAP.',
    services: [
      'Sites vitrines',
      'Sites corporate',
      'Landing pages',
      'Sites éditoriaux',
      'Expériences immersives',
      'Refonte de sites existants',
      'Webdesign et UX/UI',
      'Fonctionnalités sur mesure',
    ],
    image: 'flat-interface',
    imageAlt: 'Maquette d’une page d’accueil : titre, bouton de contact et trois cartes.',
  },
  {
    kicker: 'Automatisation & intelligence artificielle',
    title: 'Des systèmes intelligents, branchés sur vos outils.',
    text: 'Agents IA, workflows, traitement des e-mails et des données : nous réduisons les tâches manuelles en nous appuyant sur les outils que vous utilisez déjà.',
    tools: 'Python · TypeScript · n8n · Make · OpenAI · Claude · Gemini',
    cta: auditIaUrl ? { href: auditIaUrl, label: 'Demander un audit IA' } : undefined,
    services: [
      'Agents IA métier',
      'Workflows automatisés',
      'Traitement des e-mails',
      'Extraction de données',
      'Automatisation CRM',
      'Reporting automatisé',
      'API et webhooks',
      'Assistants IA internes',
    ],
    image: 'flat-ia',
    imageAlt: 'Un message client analysé : besoin, échéance, priorité et suite à donner.',
  },
  {
    kicker: 'Développement de solutions sur mesure',
    title: 'Des outils métier, quand aucun logiciel ne convient.',
    text: 'Applications web, tableaux de bord, portails clients : l’interface, le backend et les API sont conçus ensemble, et maintenus ensemble.',
    services: [
      'Applications web',
      'Tableaux de bord',
      'Portails clients',
      'Outils de gestion internes',
      'Interfaces métier',
      'Connexion entre systèmes',
      'Backend et API',
      'Applications personnalisées',
    ],
    image: 'flat-code',
    imageAlt: 'Code d’une route d’API qui enregistre une demande, la qualifie et planifie une relance.',
  },
];

/** Exemple de projet combiné : chaque étape et l’expertise qu’elle mobilise. */
export const chain = [
  { step: 'Site sur mesure', expertise: 'Création web' },
  { step: 'Formulaire + API', expertise: 'Développement' },
  { step: 'Qualification par IA', expertise: 'Intelligence artificielle', hot: true },
  { step: 'Fiche CRM créée', expertise: 'Intégration' },
  { step: 'Relance programmée', expertise: 'Automatisation' },
];
