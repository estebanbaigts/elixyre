import type { ImageName } from './images';
import { ocean, products, type Project } from './projects';

export type CaseSection = {
  title: string;
  body?: string[];
  list?: string[];
  steps?: string[];
};

export type Credit = {
  subject: string;
  work: string;
  workHref?: string;
  author: string;
  authorHref?: string;
  license: string;
  licenseHref?: string;
  note?: string;
};

export type CaseStudy = {
  project: Project;
  intro: string;
  facts: { label: string; value: string }[];
  sections: CaseSection[];
  /** wide : toute la largeur ; narrow : image portrait, centrée et étroite. */
  gallery: { name: ImageName; alt: string; caption: string; layout?: 'wide' | 'narrow' }[];
  credits?: Credit[];
  creditsNote?: string;
};

const byName = (slug: string) => products.find((p) => p.slug === slug)!;

const CC_BY = 'http://creativecommons.org/licenses/by/4.0/';
const CC_BY_NC = 'http://creativecommons.org/licenses/by-nc/4.0/';

export const cases: CaseStudy[] = [
  {
    project: ocean,
    intro:
      'Un film documentaire interactif, rendu en temps réel dans le navigateur. On descend sous la houle et l’on nage auprès de baleines bleues, de baleines à bosse, d’un grand cachalot et d’une famille d’orques, en français ou en anglais.',
    facts: [
      { label: 'Nature', value: 'Projet personnel, expérience WebGL' },
      { label: 'Rôle', value: 'Mise en scène, conception et développement' },
      { label: 'Stack', value: 'React 19, TypeScript, Vite, Three.js, React Three Fiber, Drei, GSAP, Zustand, GLSL' },
      { label: 'Langues', value: 'Français et anglais' },
    ],
    sections: [
      {
        title: 'Ce que contient la scène',
        list: [
          'Un océan simulé sur le GPU : spectre de vagues et transformée de Fourier, écume, caustiques, rayons de lumière.',
          'Quatre zones mises en scène : Le Grand Bleu, Les Géants, Les Abysses et Les Orques.',
          'Des baleines qui remontent respirer : souffle, sondage, éclaboussures, ruissellement et sillage.',
          'Un film d’ouverture synchronisé avec GSAP, quatre modes de caméra et un passage à la surface.',
          'Une fiche par espèce, avec ses sources scientifiques (NOAA Fisheries, NAMMCO).',
          'Un son d’ambiance tiré d’enregistrements réels, jamais lancé sans une action du visiteur.',
        ],
      },
      {
        title: 'Performance, telle qu’elle a été mesurée',
        body: [
          'Mesurée uniquement sur un Mac à puce M3 : dans Le Grand Bleu, chaque niveau de qualité dépasse 55 images par seconde. Les autres zones n’ont été vérifiées qu’avec un navigateur sans affichage, et aucune mesure n’a encore été faite sur un téléphone réel.',
          'Chaque zone n’est téléchargée qu’à sa première visite : environ 9,7 Mo pour Le Grand Bleu, chargé dès l’ouverture ; le son n’est chargé que s’il est activé.',
        ],
      },
      {
        title: 'Limites connues',
        list: [
          'Le baleineau est le modèle adulte réduit et recoloré.',
          'La physique des éclaboussures est simplifiée : l’animal agit sur l’eau, pas l’inverse.',
          'Les cinq orques sont un seul modèle à des tailles différentes.',
          'Les clics du cachalot sont synthétiques, et l’interface le signale.',
        ],
      },
    ],
    gallery: [
      {
        name: 'ocean-calf',
        alt: 'Une baleine bleue et son baleineau nagent côte à côte.',
        caption: 'La mère et son baleineau.',
        layout: 'wide',
      },
      { name: 'ocean-beneath', alt: 'Une baleine bleue vue d’en dessous, en contre-plongée.', caption: 'Sous le ventre.' },
      { name: 'ocean-blow', alt: 'Une baleine souffle à la surface de la mer.', caption: 'Le souffle.' },
      { name: 'ocean-flukes', alt: 'La nageoire caudale d’une baleine sort de l’eau en ruisselant.', caption: 'Le sondage.' },
      { name: 'ocean-surface', alt: 'Une baleine vue à travers la surface, mi-dessus mi-dessous.', caption: 'La ligne d’eau.' },
    ],
    credits: [
      {
        subject: 'Baleine bleue',
        work: 'Model 93A - Blue Whale Mesh',
        workHref: 'https://sketchfab.com/3d-models/model-93a-blue-whale-mesh-51a1e06a393b4817bf5cdbc484a4cddc',
        author: 'DigitalLife3D',
        authorHref: 'https://sketchfab.com/DigitalLife3D',
        license: 'CC BY-NC 4.0',
        licenseHref: CC_BY_NC,
        note: 'simplifié et texturé pour le projet ; usage non commercial',
      },
      {
        subject: 'Baleine à bosse',
        work: 'Model 102A - Juvenile Humpback Whale',
        workHref: 'https://sketchfab.com/3d-models/model-102a-juvenile-humpback-whale-c1a4b0acee8c457ea23a32b029c7ac06',
        author: 'DigitalLife3D',
        authorHref: 'https://sketchfab.com/DigitalLife3D',
        license: 'CC BY-NC 4.0',
        licenseHref: CC_BY_NC,
        note: 'modifié pour le projet ; usage non commercial',
      },
      {
        subject: 'Grand cachalot',
        work: 'Animated Sperm Whale',
        workHref: 'https://sketchfab.com/3d-models/animated-sperm-whale-3076676b30294c119ec2065c3bf3dc47',
        author: 'Anees Animates',
        authorHref: 'https://sketchfab.com/AneesAnimates',
        license: 'CC BY 4.0',
        licenseHref: CC_BY,
        note: 'modifié pour le projet',
      },
      {
        subject: 'Orque',
        work: 'Orca Killer Whale',
        workHref: 'https://sketchfab.com/3d-models/orca-killer-whale-7c01c438ff03401d8e77127154c041c7',
        author: 'Lippanen',
        authorHref: 'https://sketchfab.com/jaakko.itapalo.edu',
        license: 'CC BY 4.0',
        licenseHref: CC_BY,
        note: 'modifié pour le projet',
      },
    ],
    creditsNote:
      'Sons : NOAA, National Park Service et Dsw4, domaine public ; bulles, éclaboussures et clics synthétisés. Les images de cette page sont des captures de l’expérience.',
  },
  {
    project: byName('yumi'),
    intro:
      'Un compagnon macOS qui vit dans l’encoche de l’écran. Il réalise de petites actions dans vos applications (rappels, événements, notes, tâches Notion), montre exactement ce qui va changer, attend votre clic, puis vérifie que le résultat est bien là.',
    facts: [
      { label: 'Nature', value: 'Produit en alpha publique, open source (code sous licence MIT)' },
      { label: 'Rôle', value: 'Conception, personnage et développement' },
      { label: 'Plateformes', value: 'macOS 15 ou plus récent, compagnon iPhone' },
      {
        label: 'Stack',
        value: 'Swift 6, SwiftUI et AppKit, sans dépendance tierce ; modèle d’Apple sur l’appareil, Claude, OpenAI, Gemini ou Ollama',
      },
    ],
    sections: [
      {
        title: 'Demander avant d’agir',
        body: [
          'Le modèle ne fait que proposer. Chaque demande devient un plan, que le code de Yumi vérifie (outils connus, arguments valides) avant toute exécution. Toute modification attend un clic, et écrire dans un service extérieur comme Notion est demandé à chaque fois.',
          'Après l’action, Yumi vérifie le résultat : si le rappel ou le fichier n’existe pas vraiment, il le dit.',
        ],
      },
      {
        title: 'Claude Code dans l’encoche',
        body: [
          'Chaque session de Claude Code apparaît dans l’encoche avec la demande, la tâche en cours, sa progression et l’action en train de s’exécuter. Quand Claude Code demande une autorisation, l’île s’ouvre : on répond sans quitter ce que l’on fait. Tout vient des hooks de Claude Code et reste sur le Mac.',
        ],
      },
      {
        title: 'Un compagnon sur iPhone',
        body: [
          'Sur iPhone, Yumi devient un compagnon de poche, en français et en anglais : on prend soin de lui, il grandit et raconte chaque jour une anecdote vérifiée auprès d’une source fiable. Mini-jeux et widgets complètent l’application. Aucun compte, aucun serveur, aucune publicité.',
        ],
      },
      {
        title: 'Confidentialité',
        body: [
          'Pas de compte, pas de télémétrie, pas de serveur. Par défaut, Yumi utilise le modèle d’Apple sur l’appareil ou un mode simple sans IA : rien ne quitte le Mac. Les messages ne partent ailleurs que si l’on branche soi-même un autre moteur.',
        ],
      },
      {
        title: 'Où en est le projet',
        list: [
          'Alpha publique, gratuite, publiée par GitHub Actions à partir du code public.',
          'Pas encore notarisée par Apple : macOS demande une confirmation au premier lancement.',
          'Pas encore testée sur les Mac sans encoche.',
          'Une même demande ne peut pas encore lire puis agir (« prépare ma journée »).',
        ],
      },
    ],
    gallery: [
      {
        name: 'yumi-iphone',
        alt: 'Yumi sur iPhone : écran d’accueil et besoins, anecdote du jour, jeux, mini-jeu et widgets.',
        caption: 'Le compagnon iPhone : soins, anecdote du jour, jeux et widgets.',
        layout: 'wide',
      },
    ],
  },
  {
    project: byName('poterne'),
    intro:
      'Une extension Chrome qui remplace, sur l’ordinateur, les données sensibles qu’elle reconnaît avant l’envoi à un assistant IA, puis les remet en clair dans la réponse. La table qui relie étiquettes et valeurs ne quitte pas l’ordinateur.',
    facts: [
      { label: 'Nature', value: 'Prototype open source' },
      { label: 'Statut', value: 'Pas encore publiée sur le Chrome Web Store ; ChatGPT d’abord' },
      { label: 'Rôle', value: 'Conception et développement' },
      { label: 'Stack', value: 'TypeScript, Manifest V3, Vitest, Playwright' },
    ],
    sections: [
      {
        title: 'Comment elle fonctionne',
        steps: [
          'Vous écrivez dans ChatGPT et appuyez sur Entrée.',
          'Si le message contient des données repérées, l’envoi est retenu : elles sont remplacées par des étiquettes ([NOM_1], [IBAN_1]…) et un bandeau les liste, valeur par valeur.',
          'Vous relisez, puis renvoyez : le message part avec les étiquettes.',
          'Une fois le message affiché, l’extension le relit et signale toute donnée partie en clair.',
          'Dans la réponse, les étiquettes sont remplacées par les vraies valeurs, surlignées.',
        ],
      },
      {
        title: 'Ce qu’elle repère',
        body: [
          'Noms, adresses e-mail, numéros de téléphone français et internationaux, adresses postales, IBAN et numéros de sécurité sociale. Une même donnée garde la même étiquette, même écrite de plusieurs façons.',
        ],
      },
      {
        title: 'Données et autorisations',
        list: [
          'Aucun appel réseau : le repérage et le remplacement se font dans l’extension.',
          'La table de correspondance reste en mémoire et s’efface à la fermeture du navigateur.',
          'Deux autorisations seulement (storage et activeTab) ; le script ne s’exécute que sur chatgpt.com.',
          'Moteur couvert par des tests unitaires (Vitest), extension testée de bout en bout dans Chromium (Playwright).',
        ],
      },
      {
        title: 'Limites',
        list: [
          'Elle peut rater une donnée : il faut relire avant d’envoyer.',
          'C’est de la pseudonymisation : le reste du texte part tel quel.',
          'Les PDF et les images ne sont pas masqués.',
          'Chrome sur ordinateur seulement.',
        ],
      },
    ],
    gallery: [
      {
        name: 'poterne-reponse',
        alt: 'Une réponse dont les étiquettes ont été remises en clair, avec le bandeau de Poterne.',
        caption: 'Réponse remise en clair, sur la page d’essai qui reproduit la structure de chatgpt.com.',
        layout: 'wide',
      },
      {
        name: 'poterne-fenetre',
        alt: 'La fenêtre de l’extension : site pris en charge, table de correspondance et limites.',
        caption: 'La fenêtre de l’extension : table de correspondance et rappel des limites.',
        layout: 'narrow',
      },
    ],
  },
];

export const caseBySlug = (slug: string) => cases.find((c) => c.project.slug === slug);
