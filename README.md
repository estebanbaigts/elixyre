# elixyre.fr

Site du studio Elixyre : design, développement, automatisation et intelligence artificielle.

## Stack

- Next.js 16 (App Router) en **export statique**, React 19, TypeScript strict
- Tailwind CSS 4 (jetons de design dans `app/globals.css`, bloc `@theme`)
- Inter et JetBrains Mono auto-hébergées (`app/fonts/`, licence OFL)

## Commandes

```bash
npm install
npm run dev        # développement sur http://localhost:3000
npm run build      # export statique dans out/
npm run lint
npm run typecheck
npm run images     # régénère public/images/ à partir de assets/images/
```

## Images

Les originaux sont dans `assets/images/` et déclarés dans `content/images.ts`.
`npm run images` produit les variantes AVIF et WebP servies par le composant
`Picture`. Les rendus de la pile (hero, couches, écrans des expertises) sont
dessinés par le même code que la scène 3D (`components/home/stack.ts`).

## Hero 3D

Sur un écran d’au moins 900 px, quand le mouvement n’est pas réduit et que
WebGL est disponible, le hero devient une scène Three.js épinglée et pilotée
par le défilement (GSAP ScrollTrigger). three.js n’est chargé qu’à ce moment.
Partout ailleurs (mobile, mouvement réduit, sans JavaScript), la page affiche
une image fixe et la liste des quatre couches.
