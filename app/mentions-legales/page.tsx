import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal/LegalPage';
import { postalAddress, site } from '@/content/site';
import { share } from '@/lib/seo';

const description = `Éditeur, hébergeur et propriété intellectuelle du site ${site.url.replace('https://', '')}.`;

export const metadata: Metadata = {
  title: 'Mentions légales',
  description,
  alternates: { canonical: '/mentions-legales' },
  ...share({ title: 'Mentions légales · Elixyre', description, path: '/mentions-legales' }),
};

if (!site.legal.address.postalCode || !site.legal.address.city) {
  console.warn('Mentions légales : code postal et ville à compléter dans content/site.ts.');
}

export default function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales" updated="6 décembre 2026">
      <h2>Éditeur du site</h2>
      <p>
        Le site <strong>elixyre.fr</strong> est édité par <strong>{site.founder}</strong>, entrepreneur individuel (
        {site.legal.status.toLowerCase()}), exerçant sous le nom {site.name}.
      </p>
      <ul>
        <li>Adresse : {postalAddress()}</li>
        <li>SIRET : {site.legal.siret}</li>
        <li>
          E-mail : <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        <li>
          Téléphone : <a href={site.phone.href}>{site.phone.display}</a>
        </li>
      </ul>
      <p>Directeur de la publication : {site.founder}.</p>

      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par <strong>{site.host.name}</strong>, {site.host.address}. Téléphone : {site.host.phone}.
        Site : <a href={site.host.url}>{site.host.url.replace('https://', '')}</a>.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, visuels, maquettes et le code de ce site appartiennent à {site.founder}, sauf mention contraire. Toute
        reproduction ou réutilisation, totale ou partielle, demande une autorisation écrite préalable.
      </p>
      <p>
        Les noms et marques des entreprises et outils cités appartiennent à leurs propriétaires respectifs. Les captures
        d’écran des réalisations montrent des sites conçus et développés par {site.name} ; les contenus et photographies
        qui y figurent restent la propriété de leurs titulaires.
      </p>

      <h2>Crédits</h2>
      <ul>
        <li>Conception et développement : {site.name}.</li>
        <li>
          Polices : Inter (Rasmus Andersson) et JetBrains Mono (JetBrains), sous licence SIL Open Font License 1.1,
          hébergées avec le site.
        </li>
      </ul>

      <h2>Données personnelles</h2>
      <p>
        Le traitement des informations envoyées par le formulaire de contact est décrit dans la{' '}
        <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>

      <h2>Liens externes</h2>
      <p>
        Le site renvoie vers des sites tiers (sites réalisés, démonstrations de projets). Leur contenu et leurs pratiques
        relèvent de leurs éditeurs.
      </p>
    </LegalPage>
  );
}
