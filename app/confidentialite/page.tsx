import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { site, turnstileEnabled } from '@/content/site';
import { share } from '@/lib/seo';

const description = 'Quelles données le site elixyre.fr traite, pourquoi, combien de temps, et comment exercer vos droits.';

export const metadata: Metadata = {
  title: 'Confidentialité',
  description,
  alternates: { canonical: '/confidentialite' },
  ...share({ title: 'Confidentialité · Elixyre', description, path: '/confidentialite' }),
};

export default function Confidentialite() {
  return (
    <LegalPage
      title="Confidentialité"
      updated="6 décembre 2026"
      intro={
        <p>
          Ce site ne mesure pas l’audience et ne contient aucun traceur publicitaire. Les seules données personnelles
          traitées sont celles que vous envoyez avec le formulaire de contact.
        </p>
      }
    >
      <h2>Responsable du traitement</h2>
      <p>
        {site.founder}, entrepreneur individuel, exerçant sous le nom {site.name}. Contact :{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Formulaire de contact</h2>
      <h3>Données collectées</h3>
      <p>
        Le type de projet, votre nom, votre adresse e-mail, le nom de votre entreprise (facultatif) et la description de
        votre besoin.
      </p>
      <h3>Finalité et base légale</h3>
      <p>
        Ces informations servent uniquement à répondre à votre demande et, si vous le souhaitez, à préparer une
        proposition. Ce traitement repose sur les mesures précontractuelles prises à votre demande (article 6.1.b du
        RGPD). Elles ne sont ni revendues, ni utilisées pour de la prospection automatisée.
      </p>
      <h3>Acheminement et conservation</h3>
      <p>
        Le site ne conserve pas vos réponses : elles sont vérifiées puis transmises par e-mail à {site.founder}. Elles sont
        ensuite conservées dans sa messagerie le temps de traiter la demande et, au plus, trois ans après le dernier
        échange, puis supprimées.
      </p>
      <h3>Protection contre les abus</h3>
      <p>
        Pour limiter les envois automatisés, le nombre de demandes est limité par adresse IP. Cette adresse est utilisée
        au moment de l’envoi, sans être enregistrée par le site (intérêt légitime à protéger le service, article 6.1.f du
        RGPD).
        {turnstileEnabled && (
          <>
            {' '}
            Le formulaire utilise aussi Cloudflare Turnstile, qui analyse des informations techniques sur votre navigateur
            et votre connexion pour distinguer une personne d’un robot.
          </>
        )}
      </p>

      <h2>Prestataires</h2>
      <ul>
        <li>
          <strong>Cloudflare, Inc.</strong> héberge le site et achemine les e-mails du formulaire
          {turnstileEnabled ? ', et fournit la vérification Turnstile' : ''} (
          <a href="https://www.cloudflare.com/privacypolicy/">politique de confidentialité</a>).
        </li>
        <li>
          <strong>Google</strong> fournit la messagerie Gmail dans laquelle les demandes sont reçues (
          <a href="https://policies.google.com/privacy?hl=fr">règles de confidentialité</a>).
        </li>
      </ul>
      <p>
        Ces sociétés sont établies aux États-Unis : des données peuvent donc être traitées hors de l’Union européenne,
        dans le cadre des garanties prévues par leurs conditions (clauses contractuelles types de la Commission
        européenne, cadre de protection des données UE–États-Unis).
      </p>

      <h2>Cookies</h2>
      <p>
        Le site ne dépose aucun cookie de mesure d’audience, de publicité ou de réseau social : aucun bandeau de
        consentement n’est donc nécessaire. Les polices, les images et les scripts sont servis par le site lui-même.
        Cloudflare peut déposer un cookie de sécurité strictement nécessaire (par exemple <code>__cf_bm</code>, qui sert à
        repérer les robots) ; ce type de cookie est exempté de consentement.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, la limitation de leur traitement
        ou vous y opposer, ainsi que leur portabilité. Écrivez à <a href={`mailto:${site.email}`}>{site.email}</a> : une
        réponse vous est apportée dans un délai d’un mois.
      </p>
      <p>
        Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (
        <a href="https://www.cnil.fr/fr/plaintes">cnil.fr</a>).
      </p>
    </LegalPage>
  );
}
