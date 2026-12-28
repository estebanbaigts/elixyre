import { mapStrings, typoFr } from '../../lib/typo';
import type { CaseStudy } from './types';

/*
 * Sources : AgentOps et Yumi d’après leurs dépôts publics (décembre 2026) ; Morning et Groupe SOS
 * d’après les références déjà validées sur l’ancien site.
 * À compléter par Esteban si les entreprises l’autorisent : période, rôle exact, decisions, difficulties.
 */
const cases: CaseStudy[] = [
  {
    slug: 'agentops',
    name: 'AgentOps',
    nature: 'personal',
    title: 'Savoir ce qu’un agent a fait, ce qu’il a coûté et pourquoi il a échoué.',
    summary: 'Comprendre ce qu’un agent a fait, et ce que ça a coûté.',
    meta: {
      title: 'AgentOps, observabilité d’agents IA : étude de cas | Elixyre',
      description:
        'Étude de cas : traces LLM, coûts, chiffrement et isolation des données dans une plateforme d’observabilité pour agents IA. FastAPI, PostgreSQL, Celery et SDK Python.',
    },
    facts: [
      { label: 'Nature', value: 'Projet personnel, code public' },
      { label: 'Rôle', value: 'Conception et développement' },
      { label: 'État', value: 'Backend et SDK développés, interface à venir' },
    ],
    links: [{ label: 'Lire le code', href: 'https://github.com/estebanbaigts/AgentsOPS' }],
    context: [
      'Un agent enchaîne des appels de modèle, des outils et des reprises. Quand il échoue, les journaux classiques montrent une erreur finale, rarement l’étape qui l’a causée.',
      'AgentOps enregistre chaque exécution sous forme de trace : qui a appelé quoi, dans quel ordre, avec quel résultat, en combien de temps et pour quel prix.',
    ],
    problem: 'Tout enregistrer pour comprendre, sans exposer de données confidentielles ni ralentir l’agent observé.',
    approach: [
      'Un SDK Python instrumente l’agent en quelques lignes. Il masque les secrets avant tout envoi, met les données en file et les transmet depuis un fil séparé.',
      'Le backend reçoit les lots, fusionne les événements, calcule les coûts et chiffre les contenus. Il peut aussi exécuter des workflows déclaratifs, avec délais, reprises et quotas.',
    ],
    architecture: {
      label:
        'Votre agent, instrumenté par le SDK Python, envoie ses traces à une API FastAPI qui authentifie, masque et limite les requêtes. L’API écrit dans PostgreSQL et utilise Redis. Un worker Celery exécute les workflows et nettoie les exécutions abandonnées.',
      columns: [
        [{ title: 'Votre agent', detail: 'SDK Python, masquage local' }],
        [{ title: 'API FastAPI', detail: 'Droits, masquage, limites de débit' }],
        [
          { title: 'PostgreSQL', detail: 'Isolation par ligne, contenus chiffrés' },
          { title: 'Redis', detail: 'File d’attente et limites' },
        ],
        [{ title: 'Worker Celery', detail: 'Workflows, exécutions abandonnées' }],
      ],
    },
    decisions: [
      {
        choice: 'PostgreSQL pour les traces et les analyses',
        why: 'Un seul stockage, des transactions et une isolation des clients appliquée par la base elle-même.',
        cost: 'les analyses ralentiront à très fort volume. Le partitionnement est prévu.',
      },
      {
        choice: 'Contenus chiffrés avec une clé par client',
        why: 'Les entrées et les sorties d’un agent sont traitées comme confidentielles par défaut.',
        cost: 'pas de recherche SQL dans ces contenus.',
      },
      {
        choice: 'Identifiants de trace créés par le SDK',
        why: 'Un envoi interrompu peut être rejoué sans créer de doublon.',
        cost: 'des règles de fusion précises quand un événement arrive en deux fois.',
      },
      {
        choice: 'Un monolithe modulaire et un worker',
        why: 'Une seule base de code, aucune logique dupliquée, une pile locale simple à lancer.',
        cost: 'la montée en charge se fait par processus, pas par module.',
      },
    ],
    difficulties: [
      {
        title: 'Observer sans perturber',
        text: 'Les revues du SDK ont révélé un plantage après un fork sur macOS et un serveur trop lent capable de bloquer l’envoi. Chaque correction est accompagnée d’un test qui échouait sur l’ancien code.',
      },
      {
        title: 'Deux lots, un interblocage',
        text: 'Deux envois simultanés pouvaient se bloquer mutuellement et renvoyer une erreur. La transaction entière est désormais rejouée, jusqu’à trois fois.',
      },
      {
        title: 'Un coût juste avec des données incomplètes',
        text: 'Le modèle est connu au début d’un appel, les jetons à la fin. Le prix est donc calculé sur l’appel tel qu’il sera fusionné, jamais sur l’événement reçu.',
      },
      {
        title: 'Des secrets là où on ne les attend pas',
        text: 'Une clé d’API utilisée comme nom de champ échappait au masquage. Les noms de champs passent maintenant par les mêmes détecteurs que les valeurs.',
      },
    ],
    results: [
      '1 650 tests automatisés pour le backend et 248 pour le SDK, publiés avec le code.',
      'Le SDK est testé contre un vrai serveur, de l’envoi d’une trace à sa relecture par l’API.',
      'Architecture, modèle de menace et revues de sécurité sont documentés dans le dépôt.',
    ],
    limits: [
      'L’interface web, les évaluations et les alertes sont conçues, pas encore développées.',
      'La plateforme n’a pas encore été éprouvée avec un trafic de production.',
    ],
    stack: ['Python 3.12', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'PostgreSQL 16', 'Redis', 'Celery', 'httpx', 'pytest'],
  },
  {
    slug: 'yumi',
    name: 'Yumi',
    nature: 'personal',
    title: 'Un assistant macOS qui demande avant d’agir, puis vérifie.',
    summary: 'Un assistant macOS qui demande avant d’agir.',
    meta: {
      title: 'Yumi, un agent macOS avec validation humaine : étude de cas | Elixyre',
      description:
        'Étude de cas : architecture d’un agent natif macOS en Swift 6. Plan proposé par le modèle, risque calculé par le code, accord humain et vérification du résultat.',
    },
    facts: [
      { label: 'Nature', value: 'Projet personnel, code public' },
      { label: 'Rôle', value: 'Conception, design et développement' },
      { label: 'État', value: 'Alpha publique et gratuite' },
    ],
    links: [
      { label: 'Voir le site de Yumi', href: 'https://estebanbaigts.github.io/Yumi/' },
      { label: 'Lire le code', href: 'https://github.com/estebanbaigts/Yumi' },
    ],
    context: [
      'Yumi vit dans l’encoche du Mac. On lui demande un rappel, un événement ou une note en langage courant, et il agit dans les vraies applications.',
      'Il suit aussi les sessions de Claude Code : quand l’agent demande une autorisation, on répond depuis l’encoche, sans changer de fenêtre.',
    ],
    problem: 'Un modèle se trompe parfois. Une mauvaise réponse ne devait jamais devenir une mauvaise action.',
    approach: [
      'Le modèle ne fait que proposer un plan. Le code vérifie que chaque outil existe, que les arguments sont valides, puis calcule le risque.',
      'Toute modification affiche exactement ce qui va changer et attend un clic. Après l’action, Yumi relit le résultat : si le rappel n’existe pas vraiment, l’exécution échoue et il le dit.',
    ],
    architecture: {
      label:
        'La demande est transformée en plan par le modèle. Le code de Yumi valide ce plan et calcule le risque. Une personne donne son accord. L’outil agit, puis un vérificateur contrôle le résultat.',
      columns: [
        [{ title: 'Demande', detail: 'En langage courant' }],
        [{ title: 'Modèle', detail: 'Propose un plan' }],
        [{ title: 'Code', detail: 'Valide le plan, calcule le risque' }],
        [{ title: 'Votre accord', detail: 'Une demande précise, qui expire', gate: true }],
        [{ title: 'Outil', detail: 'Agit dans l’application' }],
        [{ title: 'Vérification', detail: 'Relit le résultat' }],
      ],
    },
    decisions: [
      {
        choice: 'Le risque vient du code, jamais du modèle',
        why: 'Chaque outil déclare ce qu’il lit, crée ou modifie. Le modèle ne peut pas abaisser ce niveau.',
      },
      {
        choice: 'Une action qui écrit n’est jamais rejouée seule',
        why: 'Un appel expiré a peut-être déjà créé le rappel. Le relancer risquerait un doublon.',
        cost: 'certaines erreurs passagères demandent une nouvelle demande.',
      },
      {
        choice: 'Écrire hors du Mac est toujours demandé',
        why: 'Une tâche ajoutée dans Notion ne peut pas être autorisée une fois pour toutes.',
        cost: 'un clic de plus, volontairement.',
      },
      {
        choice: 'Un moteur interchangeable',
        why: 'Modèle d’Apple sur l’appareil, Claude, OpenAI, Gemini, Ollama, ou un mode simple sans IA : les mêmes contrôles s’appliquent à tous.',
      },
    ],
    difficulties: [
      {
        title: 'Ne jamais bloquer Claude Code',
        text: 'Yumi se branche sur ses événements par une connexion locale. Si personne ne répond dans l’encoche, la question revient simplement dans le terminal.',
      },
      {
        title: 'Fonctionner sans compte ni serveur',
        text: 'Le modèle embarqué par Apple convient aux demandes simples et n’existe pas sur tous les Mac. Un mode sans modèle comprend les demandes courantes, et propose des boutons quand il ne comprend pas.',
      },
    ],
    results: [
      'Application publiée et téléchargeable, avec son code sous licence MIT.',
      'Swift 6, sans aucune dépendance tierce.',
      'Plus de 1 100 tests automatisés dans le dépôt.',
    ],
    limits: [
      'Une même demande ne peut pas encore lire puis agir, comme « prépare ma journée ».',
      'L’application n’est pas encore testée sur les Mac sans encoche.',
      'Les premières lignes viennent de Coucou, un projet open source de Louis Raillé. L’application a depuis été réécrite.',
    ],
    stack: ['Swift 6', 'SwiftUI', 'AppKit', 'Apple Foundation Models', 'Claude', 'OpenAI', 'Gemini', 'Ollama'],
  },
  {
    slug: 'groupe-sos',
    name: 'Groupe SOS',
    nature: 'professional',
    title: 'Des chatbots et des agents IA pour les équipes métier.',
    summary: 'Des chatbots et des agents IA pour les équipes métier.',
    meta: {
      title: 'Groupe SOS, chatbots et agents IA en entreprise | Elixyre',
      description:
        'Expérience professionnelle en ingénierie IA au Groupe SOS : chatbots, agents LLM et RAG en Python, reliés aux données et aux services internes, évalués et déployés.',
    },
    facts: [
      { label: 'Nature', value: 'Expérience professionnelle' },
      { label: 'Rôle', value: 'Ingénierie IA, au sein d’une équipe' },
    ],
    context: [
      'Intégré à une équipe d’ingénieurs, j’ai participé à la conception, au développement et à l’évolution de solutions d’IA pour les besoins métier du Groupe SOS.',
    ],
    problem: 'Un assistant n’est utile que s’il accède aux bonnes données et si ses réponses sont fiables.',
    approach: [
      'Des chatbots conversationnels et des agents adaptés à chaque cas d’usage, développés en Python, reliés aux données et aux services internes par API.',
      'Le RAG fournit le contexte aux modèles. L’évaluation et les tests accompagnent les solutions de la conception à la mise à disposition.',
    ],
    architecture: {
      label:
        'Schéma simplifié : des modèles d’OpenAI et d’Anthropic, Azure AI Services, des données MongoDB et PostgreSQL et des services métier alimentent des chatbots et des agents développés en Python, utilisés par les équipes métier.',
      columns: [
        [
          { title: 'Modèles', detail: 'OpenAI, Anthropic' },
          { title: 'Azure AI Services' },
          { title: 'Données', detail: 'MongoDB, PostgreSQL' },
          { title: 'Services métier', detail: 'Par API' },
        ],
        [{ title: 'Chatbots et agents', detail: 'Python, RAG, évaluation' }],
        [{ title: 'Équipes métier' }],
      ],
    },
    delivered: [
      'Chatbots et assistants IA',
      'Agents adaptés à plusieurs cas d’usage métier',
      'Intégration de LLM et recherche documentaire (RAG)',
      'Connexion aux systèmes et aux données par API',
      'Évaluation, tests et fiabilisation',
    ],
    results: ['Plus de 1 000 utilisateurs des chatbots et assistants IA.'],
    stack: ['Python', 'OpenAI', 'Anthropic', 'Azure AI Services', 'MongoDB', 'PostgreSQL', 'Docker', 'GitLab CI/CD'],
  },
  {
    slug: 'morning',
    name: 'Morning',
    nature: 'professional',
    title: 'Le calcul des commissions, automatisé entre quatre sources.',
    summary: 'Le calcul des commissions, automatisé.',
    meta: {
      title: 'Morning, automatisation du calcul des commissions | Elixyre',
      description:
        'Expérience professionnelle chez Morning : automatisation du calcul des commissions à partir d’Attio, Spendesk, Pivot et d’une plateforme de données interne.',
    },
    facts: [
      { label: 'Nature', value: 'Expérience professionnelle' },
      { label: 'Domaine', value: 'Automatisation et intégration de systèmes' },
    ],
    context: [
      'Le calcul et la gestion des commissions s’appuyaient sur des informations réparties entre plusieurs outils métier.',
    ],
    problem: 'Appliquer toujours les mêmes règles à des données réparties entre quatre sources.',
    approach: [
      'Le système collecte les données d’Attio, de Spendesk, de Pivot et d’une plateforme interne, applique les règles de calcul, puis échange les résultats entre les systèmes.',
    ],
    architecture: {
      label:
        'Schéma simplifié : Attio, Spendesk, Pivot et une plateforme de données interne alimentent l’automatisation, qui applique les règles et calcule les commissions.',
      columns: [
        [{ title: 'Attio' }, { title: 'Spendesk' }, { title: 'Pivot' }, { title: 'Plateforme de données interne' }],
        [{ title: 'Automatisation', detail: 'Collecte, règles, échanges' }],
        [{ title: 'Commissions calculées' }],
      ],
    },
    delivered: [
      'Automatisation complète du calcul',
      'Intégrations avec Attio, Spendesk et Pivot',
      'Connexion à la plateforme de données interne',
      'Échanges automatisés entre les systèmes',
    ],
    results: ['Plus de 1 000 commissions traitées par le système automatisé.'],
    stack: ['Attio', 'Spendesk', 'Pivot', 'Intégrations API'],
  },
];

export const workFr = mapStrings(cases, typoFr);
