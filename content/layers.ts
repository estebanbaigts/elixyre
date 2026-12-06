/** Les quatre couches d’un projet, de la surface vers la profondeur. */
export const layers = [
  {
    name: 'Interface',
    text: 'Ce que vos clients voient et utilisent : un site dessiné pour votre marque, rapide et accessible.',
    expertise: 'Création web',
  },
  {
    name: 'Code',
    text: 'Les composants, les données et les API qui font fonctionner le site ou l’outil métier.',
    expertise: 'Développement',
  },
  {
    name: 'Flux',
    text: 'Les demandes arrivent dans le CRM, les relances partent, le reporting se met à jour.',
    expertise: 'Automatisation',
  },
  {
    name: 'Intelligence',
    text: 'Un agent lit chaque message, le qualifie et prépare la suite. Vous gardez la main.',
    expertise: 'IA',
  },
] as const;
