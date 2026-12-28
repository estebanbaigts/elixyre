import { mapStrings, typoFr } from '../lib/typo';

/** Textes du site en français, hors études de cas (content/work/). La version anglaise suit la même forme. */
const text = {
  ui: {
    skip: 'Aller au contenu',
    homeLabel: 'Elixyre, accueil',
    navLabel: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    approach: 'Approche',
    services: 'Services',
    work: 'Réalisations',
    about: 'Pourquoi Elixyre',
    contact: 'Contact',
    discuss: 'Parler d’un projet',
    otherLanguage: 'English',
    otherLanguageLabel: 'Read this page in English',
    footerLine: 'Studio indépendant d’ingénierie IA. Systèmes agentiques, de l’architecture à la production.',
    pages: 'Pages',
    information: 'Informations',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    madeBy: 'Conçu et développé par Elixyre.',
    location: 'Paris et à distance',
    back: 'Accueil',
    updated: 'Mise à jour le',
  },

  home: {
    meta: {
      title: 'Elixyre | Ingénierie IA et systèmes agentiques en production',
      description:
        'AI Engineer freelance à Paris et à distance. Conception, développement et mise en production d’agents IA, de systèmes LLM et de leur observabilité pour les entreprises.',
    },
    hero: {
      eyebrow: 'Studio indépendant d’ingénierie IA',
      title: 'Du problème complexe au système intelligent.',
      lead: 'Des agents et des systèmes d’IA qui travaillent dans vos outils, avec votre accord.',
      primary: 'Parler d’un projet',
      secondary: 'Voir un agent travailler',
      tags: ['E-mails', 'Factures', 'Contrats', 'Tickets', 'Tableurs', 'Appels'],
    },
    demo: {
      title: 'Voyez l’agent au travail',
      lead: 'Trois situations courantes. À vous de décider.',
      fiction: 'Exemple fictif',
      replay: 'Recommencer',
      cases: [
        {
          id: 'agentic-ai-engineering',
          tab: 'Traiter une demande',
          promise: 'L’agent prépare tout. Vous validez.',
          from: 'Une cliente, par e-mail',
          request: 'Ma lampe est arrivée cassée. Je voudrais être remboursée.',
          steps: ['Commande retrouvée', 'Facture et photo vérifiées', 'Réponse rédigée, avoir de 42 € préparé'],
          ask: 'Créer l’avoir et envoyer la réponse ?',
          choices: [
            { label: 'Approuver', result: 'Avoir créé, réponse envoyée. Tout est journalisé.' },
            { label: 'Refuser', result: 'Rien n’est parti. Le dossier vous attend.' },
          ],
        },
        {
          id: 'ai-systems-engineering',
          tab: 'Trouver une réponse',
          promise: 'Vos documents répondent, avec la source.',
          from: 'Un technicien, sur site',
          request: 'Quel couple de serrage pour la pompe P30 ?',
          steps: ['Droits d’accès vérifiés', 'Passage trouvé dans le manuel P30', 'Réponse vérifiée avec la source'],
          ask: '45 Nm, en deux passes.',
          choices: [{ label: 'Voir la source', result: 'Manuel P30, page 18 : « Serrer les vis du corps à 45 Nm, en deux passes croisées. »' }],
        },
        {
          id: 'agent-reliability-engineering',
          tab: 'Éviter une erreur',
          promise: 'Chaque changement est testé avant vos clients.',
          from: 'Votre équipe technique',
          request: 'On passe au nouveau modèle ce soir ?',
          steps: ['40 cas réels rejoués', 'Réponses comparées à l’ancien modèle', '3 réponses sont moins bonnes'],
          grid: { total: 40, worse: [9, 22, 35] },
          ask: 'Mettre en ligne quand même ?',
          choices: [
            { label: 'Bloquer', result: 'Mise en ligne bloquée. Les 3 cas sont à corriger.' },
            { label: 'Publier', result: 'En ligne, sous surveillance. Retour arrière prêt.' },
          ],
        },
      ],
    },
    approach: {
      title: 'Comment ça se passe',
      steps: [
        { title: 'Comprendre', text: 'Le problème avant la technologie.' },
        { title: 'Architecturer', text: 'Le rôle du modèle, du code et de l’humain.' },
        { title: 'Construire', text: 'Un système relié à vos outils.' },
        { title: 'Exploiter', text: 'Évalué, surveillé, corrigé.' },
      ],
    },
    control: {
      title: 'Rien ne part sans vous.',
      lead: 'Le modèle propose, le code vérifie, vous décidez.',
      points: [
        { title: 'Droits limités', text: 'L’agent n’accède qu’à ce que vous ouvrez.' },
        { title: 'Accord humain', text: 'Demandé là où une erreur coûte cher.' },
        { title: 'Tout est tracé', text: 'Chaque action, son coût, son résultat.' },
      ],
    },
    start: {
      title: 'Commencer petit',
      lead: 'Un audit court vous dit si l’IA est la bonne réponse. Même si c’est non.',
    },
    work: {
      title: 'Travaux choisis',
      lead: 'Deux projets personnels, deux expériences en entreprise.',
      read: 'Lire l’étude de cas',
      all: 'Toutes les réalisations',
    },
    why: {
      title: 'Vous parlez à la personne qui construit.',
      portraitAlt: 'Portrait d’Esteban Baigts, fondateur d’Elixyre.',
      intro: 'Je suis Esteban Baigts, ingénieur IA. Du premier échange à la mise en production, vous n’avez qu’un interlocuteur.',
      signature: 'Esteban Baigts, fondateur',
    },
    contact: {
      title: 'Un problème complexe à résoudre ?',
      lead: 'Parlons de ce qu’il faut construire.',
      reply: 'Je vous réponds par e-mail.',
      directTitle: 'Ou directement',
    },
  },

  form: {
    nom: 'Nom',
    email: 'E-mail professionnel',
    entreprise: 'Entreprise',
    type: 'Type de projet',
    message: 'Description du besoin',
    messageHint: 'Le problème, le processus actuel, les outils en place. Quelques lignes suffisent.',
    budget: 'Budget indicatif',
    calendrier: 'Calendrier souhaité',
    optional: 'facultatif',
    choose: 'Non précisé',
    types: {
      agents: 'Système agentique',
      systeme: 'Intégration ou industrialisation d’un LLM',
      fiabilite: 'Fiabilité et observabilité',
      audit: 'Audit et faisabilité',
      renfort: 'Renfort d’une équipe technique',
      autre: 'Autre',
    },
    budgets: {
      'moins-10k': 'Moins de 10 000 €',
      '10-25k': '10 000 à 25 000 €',
      '25-50k': '25 000 à 50 000 €',
      'plus-50k': 'Plus de 50 000 €',
      'a-definir': 'À définir ensemble',
    },
    timelines: {
      immediat: 'Dès que possible',
      '1-3-mois': 'Dans 1 à 3 mois',
      '3-6-mois': 'Dans 3 à 6 mois',
      'non-fixe': 'Pas encore fixé',
    },
    errors: {
      nom: 'Indiquez votre nom.',
      email: 'Indiquez une adresse e-mail valide.',
      type: 'Choisissez un type de projet.',
      message: 'Écrivez au moins 20 caractères.',
      long: 'Ce texte est trop long.',
      choix: 'Choisissez une valeur de la liste.',
    },
    failures: {
      rate: 'Plusieurs demandes viennent de partir depuis votre connexion. Patientez une minute avant de réessayer.',
      captcha: 'La vérification anti-robot n’a pas abouti. Réessayez dans un instant.',
      spam: 'L’envoi a été bloqué par la protection anti-robot.',
      invalid: 'Certains champs n’ont pas été acceptés. Vérifiez-les, puis réessayez.',
      other: 'Votre demande n’a pas pu être envoyée.',
    },
    fallback: 'Vos réponses sont conservées dans le formulaire. Réessayez, ou écrivez directement à',
    send: 'Envoyer la demande',
    sending: 'Envoi en cours…',
    privacyNote: 'Vos réponses me sont transmises par e-mail et ne sont pas conservées sur le site.',
    privacyLink: 'Confidentialité',
    sentTitle: 'Votre demande est envoyée.',
    sentBefore: 'Je vous réponds par e-mail à',
    sentAfter: 'Si rien n’arrive, vérifiez vos courriers indésirables.',
    again: 'Envoyer une autre demande',
    trap: 'Laissez ce champ vide',
    mailSubject: 'Demande de projet',
  },

  services: {
    meta: {
      title: 'Services d’ingénierie IA : agents, systèmes LLM, fiabilité | Elixyre',
      description:
        'Développement d’agents IA pour l’entreprise, industrialisation de systèmes LLM, observabilité et évaluation des agents (LLMOps). Problèmes traités, livrables et contraintes.',
    },
    title: 'Trois spécialités pour mettre l’IA en production',
    lead: 'Séparément ou ensemble.',
    labels: {
      problems: 'Problèmes traités',
      cases: 'Cas d’utilisation',
      approach: 'Approche technique',
      deliverables: 'Livrables',
      constraints: 'Contraintes à connaître',
      fit: 'Pertinent quand',
      unfit: 'À éviter quand',
      detail: 'Approche, contraintes et limites',
    },
    items: [
      {
        id: 'agentic-ai-engineering',
        name: 'Agentic AI Engineering',
        promise: 'Des agents qui travaillent dans vos outils, sous contrôle.',
        summary:
          'Je conçois des agents qui lisent, décident et agissent dans vos outils métier, avec des droits limités et une validation humaine là où une erreur coûte cher.',
        problems: [
          'Un prototype convaincant en démonstration, inutilisable sur les cas réels.',
          'Des équipes qui recopient des informations d’un outil à l’autre.',
          'Des connaissances dispersées que personne ne retrouve à temps.',
        ],
        cases: [
          'Qualifier une demande entrante, réunir le dossier et préparer la réponse.',
          'Interroger une base documentaire interne avec des réponses sourcées.',
          'Enchaîner des opérations entre CRM, facturation et outils internes.',
        ],
        approach: [
          'Un seul agent bien outillé d’abord. Plusieurs agents seulement si les rôles, les droits ou les contextes doivent être séparés.',
          'Context engineering : chaque appel reçoit ce dont il a besoin, pas toute la base. Le RAG est évalué sur vos questions, pas sur un exemple.',
          'Le modèle propose, le code vérifie : outils autorisés, arguments valides, niveau de risque, puis accord humain si nécessaire.',
        ],
        deliverables: [
          'L’agent et ses outils, intégrés à vos API',
          'La matrice des actions autorisées, soumises à accord ou interdites',
          'Le jeu d’évaluation construit sur vos cas',
          'Le code source et sa documentation',
        ],
        constraints: [
          'Vos outils doivent proposer une API ou un accès aux données.',
          'Une personne du métier doit pouvoir juger les réponses pendant la construction.',
        ],
        fit: 'La tâche demande du jugement, varie d’un cas à l’autre et mobilise plusieurs sources.',
        unfit: 'Les règles sont fixes et connues : un script classique sera moins cher et plus sûr.',
      },
      {
        id: 'ai-systems-engineering',
        name: 'AI Systems Engineering',
        promise: 'Une architecture qui tient la charge, le budget et les audits.',
        summary:
          'Je construis ce qui entoure le modèle : backend, données, permissions, déploiement. C’est ce qui sépare un notebook d’un service dont une équipe dépend.',
        problems: [
          'Une fonctionnalité LLM à intégrer dans un produit existant.',
          'Une facture d’API qui grandit plus vite que l’usage.',
          'Des données sensibles qui ne peuvent pas partir n’importe où.',
        ],
        cases: [
          'Ajouter une fonctionnalité d’IA à un SaaS multi-client.',
          'Remplacer un prototype par un service documenté et déployé.',
          'Rendre l’application indépendante d’un fournisseur de modèles.',
        ],
        approach: [
          'Un backend simple à exploiter : files d’attente, reprises sur erreur et opérations rejouables sans doublon.',
          'Des droits appliqués dans le système et la base de données, jamais confiés au prompt.',
          'Le modèle choisi tâche par tâche, avec cache, budgets et solution de repli.',
        ],
        deliverables: [
          'L’architecture documentée et ses compromis',
          'Le service déployé dans votre environnement',
          'La chaîne de tests et de déploiement',
          'Une estimation des coûts par usage',
        ],
        constraints: [
          'Il faut un accès à l’environnement technique et un interlocuteur côté infrastructure.',
          'L’hébergement et la localisation des données se décident avant le choix du modèle.',
        ],
        fit: 'Le cas d’usage est validé et doit maintenant servir de vrais utilisateurs.',
        unfit: 'Le besoin n’est pas encore clair : commencez par l’audit.',
      },
      {
        id: 'agent-reliability-engineering',
        name: 'Agent Reliability Engineering',
        promise: 'Savoir ce que fait l’agent, ce qu’il coûte et quand il se trompe.',
        summary:
          'J’instrumente, j’évalue et je surveille des agents et des systèmes LLM, y compris ceux que je n’ai pas construits.',
        problems: [
          'Un agent se trompe et personne ne sait à quelle étape.',
          'Changer de modèle ou de prompt relève du pari.',
          'Les coûts et les temps de réponse sont découverts en fin de mois.',
        ],
        cases: [
          'Tracer chaque appel de modèle et d’outil d’un agent existant.',
          'Comparer deux modèles sur vos propres cas avant de migrer.',
          'Bloquer un déploiement quand la qualité baisse.',
        ],
        approach: [
          'Des traces complètes : appels, outils, tentatives, erreurs, jetons, coût et durée, avec masquage des données sensibles.',
          'Des évaluations déterministes chaque fois que possible. Les jugements rendus par un modèle sont signalés comme tels.',
          'Chaque incident devient un test de régression.',
        ],
        deliverables: [
          'L’instrumentation de vos agents',
          'La suite d’évaluation, reliée à votre intégration continue',
          'Les tableaux de suivi et les seuils d’alerte',
          'L’analyse des échecs, classés par cause',
        ],
        constraints: [
          'Une évaluation n’a de valeur que sur des exemples représentatifs, qu’il faut réunir.',
          'Les traces peuvent contenir des données personnelles : leur conservation se décide au départ.',
        ],
        fit: 'Un système est en production, ou sur le point de l’être, et doit être digne de confiance.',
        unfit: 'Rien n’est encore construit : la fiabilité se prévoit alors dans l’architecture.',
      },
    ],
    audit: {
      name: 'AI Engineering Audit',
      title: 'Commencer par une étude, pas par un pari',
      text: 'Une intervention courte, utile seule, pour décider sur des éléments concrets.',
      outputTitle: 'Ce que vous recevez',
      output: [
        'Un avis de faisabilité, même négatif',
        'Une proposition d’architecture',
        'Une estimation des coûts d’exploitation',
        'Un plan de réalisation par étapes',
      ],
      cta: 'Demander un audit',
    },
    faqTitle: 'Questions techniques fréquentes',
    faq: [
      {
        q: 'Avec quels modèles travaillez-vous ?',
        a: 'Le choix dépend de la tâche, du budget et de vos contraintes de données : modèles d’Anthropic ou d’OpenAI, services Azure, ou modèles ouverts hébergés chez vous. L’architecture prévoit d’en changer sans réécrire l’application.',
      },
      {
        q: 'Nos données peuvent-elles rester dans notre environnement ?',
        a: 'Oui, si nous le prévoyons dès le départ. Cela peut restreindre le choix des modèles et augmenter les coûts d’infrastructure. Ces compromis sont posés avant de développer.',
      },
      {
        q: 'Faut-il une architecture multi-agents ?',
        a: 'Rarement pour commencer. Plusieurs agents ajoutent des échanges, des coûts et des modes d’échec. Ils se justifient quand des rôles demandent des droits, des outils ou des contextes différents.',
      },
      {
        q: 'Comment savoir si un agent fonctionne vraiment ?',
        a: 'En l’évaluant sur des cas représentatifs, avec des critères définis avant la construction, puis en suivant les mêmes mesures en production.',
      },
      {
        q: 'Pouvez-vous rejoindre une équipe existante ?',
        a: 'Oui. J’interviens seul sur un périmètre, ou dans votre équipe avec vos outils, vos revues de code et vos conventions. Cela vaut aussi pour les ESN et les cabinets de conseil.',
      },
      {
        q: 'Combien coûte une intervention ?',
        a: 'Le prix dépend du périmètre et de la complexité. Après un premier échange, vous recevez une proposition écrite et chiffrée.',
      },
    ],
  },

  workIndex: {
    meta: {
      title: 'Réalisations : études de cas en ingénierie IA | Elixyre',
      description:
        'Études de cas techniques : observabilité d’agents IA avec AgentOps, agent macOS avec validation humaine, chatbots et RAG chez Groupe SOS, automatisation chez Morning.',
    },
    title: 'Ce qui a été construit, et comment',
    lead: 'Chaque étude indique sa nature, ses choix techniques et ses limites. Les projets personnels sont vérifiables dans leur code. Les expériences professionnelles ont été menées en entreprise, et ne sont pas des missions réalisées par Elixyre.',
    personal: 'Projet personnel',
    professional: 'Expérience professionnelle',
    read: 'Lire l’étude de cas',
  },

  casePage: {
    all: 'Réalisations',
    context: 'Contexte',
    problem: 'Problème',
    approach: 'Approche technique',
    architecture: 'Architecture',
    decisions: 'Décisions techniques',
    cost: 'Contrepartie :',
    difficulties: 'Difficultés rencontrées',
    delivered: 'Réalisé',
    results: 'Résultats',
    limits: 'État et limites',
    stack: 'Technologies',
    next: 'Étude suivante',
    detail: 'En détail',
    gateNote: 'Le voyant ambre marque l’endroit où une personne décide.',
  },

  cta: {
    title: 'Un problème complexe à résoudre ?',
    text: 'C’est l’ingénieur qui vous répond.',
    button: 'Parler d’un projet',
  },
};

export const fr = mapStrings(text, typoFr);
export type Dictionary = typeof fr;
