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
npm run typecheck  # site et Worker
npm test           # tests du schéma et du Worker (Vitest)
npm run images     # régénère public/images/ à partir de assets/images/
npm run icons      # régénère favicon.ico et apple-icon.png à partir de app/icon.svg
npm run preview    # build + Worker local sur http://localhost:8787, formulaire compris
npm run deploy     # build + déploiement Cloudflare
```

## Images

Les originaux sont dans `assets/images/` et déclarés dans `content/images.ts`.
`npm run images` produit les variantes AVIF et WebP servies par le composant
`Picture` ; `npm run images -- audioscope` ne traite que les images nommées.
Les captures d’AudioScope viennent du site en ligne (studio-audioscope.fr), en
1440 × 900 et 390 × 844. Les rendus de la pile (hero, couches, écrans des expertises) sont
dessinés par le même code que la scène 3D (`components/home/stack.ts`).

## Hero 3D

Sur un écran d’au moins 900 px, quand le mouvement n’est pas réduit et que
WebGL est disponible, le hero devient une scène Three.js épinglée et pilotée
par le défilement (GSAP ScrollTrigger). three.js n’est chargé qu’à ce moment.
Partout ailleurs (mobile, mouvement réduit, sans JavaScript), la page affiche
une image fixe et la liste des quatre couches.

## Formulaire de contact

Le formulaire (`components/home/ContactForm.tsx`) envoie les réponses en JSON à
`/api/contact`, traité par le Worker Cloudflare (`worker/`). Le même schéma
(`lib/contact-schema.ts`) valide les champs dans le navigateur puis sur le
serveur, qui fait foi.

- **Aucun stockage** : la demande est validée puis transmise par e-mail
  (Cloudflare Email Routing) à `CONTACT_TO`, avec la personne en `Reply-To`.
- **Pas de faux succès** : le message de confirmation ne s’affiche que si le
  Worker répond `{ ok: true }`, c’est-à-dire après l’envoi effectif. Sinon les
  réponses restent dans le formulaire et un lien e-mail prérempli est proposé.
- **Anti-spam** : champ piège invisible, délai minimal de 3 s entre
  l’affichage et l’envoi, requêtes acceptées depuis le site seulement,
  5 demandes par minute et par adresse IP. Cloudflare Turnstile en option.

Avec `npm run dev`, il n’y a pas d’API : le formulaire affiche l’erreur et le
lien de secours. Avec `npm run preview`, l’envoi est simulé : chaque e-mail est
écrit dans `.wrangler/tmp/email/` au lieu de partir.

## Mise en ligne sur Cloudflare

Le Worker (`wrangler.jsonc`) sert le dossier `out/` et répond à `/api/*`.

1. Le domaine `elixyre.fr` doit être géré par Cloudflare (DNS).
2. **Email Routing** (tableau de bord, *Email* › *Email Routing*) : l’activer
   sur `elixyre.fr`, puis ajouter et **vérifier** l’adresse de destination
   `esteban12baigts@gmail.com`. L’activation remplace les enregistrements MX du
   domaine : à ne pas faire si `elixyre.fr` reçoit déjà des e-mails ailleurs.
3. `npx wrangler login`, puis `npm run deploy`.
4. Rattacher le Worker au domaine : *Workers* › *elixyre* › *Settings* ›
   *Domains & Routes*, ajouter `elixyre.fr` (et `www.elixyre.fr` au besoin).
5. Envoyer une demande depuis le site et vérifier sa réception.

**Turnstile (facultatif)** : créer un widget pour `elixyre.fr`, puis
définir la clé publique au moment du build
(`NEXT_PUBLIC_TURNSTILE_SITE_KEY=… npm run deploy`) et la clé secrète côté
Worker (`npx wrangler secret put TURNSTILE_SECRET_KEY`). Sans clé secrète, le
Worker n’exige pas de jeton.

Réponses de `/api/contact` : `200 {ok:true}` envoyé ; `400 spam` ;
`403 origin|captcha` ; `413`/`415 format` ; `422 invalid` ; `429 rate` ;
`502 send` (échec de l’envoi) ; `503 unavailable` (envoi non configuré).

## Variables de build

| Variable | Effet |
| --- | --- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Active Cloudflare Turnstile dans le formulaire et le mentionne dans la page Confidentialité. |
| `NEXT_PUBLIC_AUDIT_IA_URL` | Affiche le lien « Demander un audit IA » dans l’expertise IA. Sans elle, rien n’apparaît. |

## Pages d’information et référencement

- `/mentions-legales` et `/confidentialite` lisent leurs informations dans
  `content/site.ts` (éditeur, adresse, SIRET, hébergeur). Le build signale
  l’adresse tant que le code postal et la ville manquent.
- `sitemap.xml` et `robots.txt` sont générés par `app/sitemap.ts` et
  `app/robots.ts` ; l’accueil porte des données structurées schema.org.
- `public/_headers` : en-têtes de sécurité (CSP, HSTS…) et cache des fichiers
  statiques, appliqués par Cloudflare.

### Image de partage

`public/og.png` (1200 × 630) est une capture de `assets/og/og.html`. Pour la
refaire après une modification, avec Playwright installé :

```bash
npx playwright screenshot --viewport-size=1200,630 "file://$PWD/assets/og/og.html" public/og.png
```
