import { Contact } from '@/components/home/Contact';
import { Expertises } from '@/components/home/Expertises';
import { HeroStage } from '@/components/home/HeroStage';
import { Realisations } from '@/components/home/Realisations';
import { APropos, Faq, Methode, Pourquoi } from '@/components/home/Studio';
import { Choreography } from '@/components/motion/Choreography';
import { site } from '@/content/site';

const { address } = site.legal;

/** Données structurées : le studio, sans information non vérifiée. */
const studio = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#studio`,
  name: site.name,
  url: site.url,
  description: site.description,
  image: `${site.url}/og.png`,
  email: site.email,
  telephone: site.phone.href.replace('tel:', ''),
  founder: { '@type': 'Person', name: site.founder },
  address: {
    '@type': 'PostalAddress',
    streetAddress: address.street,
    ...(address.postalCode && { postalCode: address.postalCode }),
    ...(address.city && { addressLocality: address.city }),
    addressCountry: 'FR',
  },
  sameAs: [site.github],
  knowsAbout: ['Création de sites internet', 'Développement sur mesure', 'Automatisation', 'Intelligence artificielle', 'Intégration d’API'],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(studio).replace(/</g, '\\u003c') }}
      />
      <HeroStage />
      <Expertises />
      <Realisations />
      <Methode />
      <Pourquoi />
      <APropos />
      <Contact />
      <Faq />
      <Choreography />
    </>
  );
}
