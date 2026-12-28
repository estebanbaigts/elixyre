# elixyre.fr

Site d’Elixyre, studio indépendant d’ingénierie IA d’Esteban Baigts, en français (`/`) et en anglais (`/en`).

## Stack

- Next.js 16 (App Router) en **export statique**, React 19, TypeScript strict
- Tailwind CSS 4 (jetons de design dans `app/globals.css`, bloc `@theme`)
- Elixyre Sans (Mona Sans réduite) et JetBrains Mono auto-hébergées (`app/fonts/`, licence OFL)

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

## Organisation

- `app/(fr)` et `app/(en)/en` : les routes, une page par fichier, sans logique.
- `components/` : les pages et leurs morceaux, partagés par les deux langues.
- `content/fr.ts`, `content/en.ts` : tous les textes. TypeScript signale une
  clé absente dans l’une des langues.
- `content/work/` : les études de cas. Les champs facultatifs (`decisions`,
  `difficulties`…) n’apparaissent que s’ils sont remplis.
- `content/site.ts` : adresse e-mail, téléphone, informations légales.
- `lib/routes.ts` : les adresses des pages dans chaque langue.

## Design

Blanc, bleu d’encre, ambre. L’ambre n’a qu’un sens : une personne décide ici.
L’élixir (`components/liquid/`) est dessiné avec Three.js : `engine.ts` calcule le
liquide, `scenes.ts` place les gouttes. Il se charge après la page, s’arrête hors
de l’écran, baisse sa définition sur une machine lente, et reste immobile si le
visiteur demande moins de mouvement. Sans WebGL, une goutte en CSS le remplace.
La démo de l’accueil (`components/home/Demo.tsx`) joue les cas de `home.demo`.

## Images

Les originaux sont dans `assets/images/` et déclarés dans `content/images.ts`.
`npm run images` produit les variantes AVIF et WebP servies par `Picture` ;
`npm run images -- portrait` ne traite que les images nommées.

## Formulaire de contact

Le formulaire (`components/contact/ContactForm.tsx`) envoie les réponses en JSON à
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

## Pages d’information et référencement

- `/mentions-legales`, `/confidentialite` et `/en/privacy` lisent leurs
  informations dans `content/site.ts` (éditeur, adresse, SIRET, hébergeur).
- `sitemap.xml` et `robots.txt` sont générés par `app/sitemap.ts` et
  `app/robots.ts` ; l’accueil porte des données structurées schema.org.
- `public/_headers` : en-têtes de sécurité (CSP, HSTS…) et cache des fichiers
  statiques, appliqués par Cloudflare.

### Image de partage

`public/og.png` et `public/og-en.png` (1200 × 630) sont des captures de
`assets/og/og.html`. Pour les refaire, avec Playwright installé :

```bash
npx playwright screenshot --viewport-size=1200,630 "file://$PWD/assets/og/og.html" public/og.png
npx playwright screenshot --viewport-size=1200,630 "file://$PWD/assets/og/og.html#en" public/og-en.png
```
