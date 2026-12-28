import Link from 'next/link';
import { CaseVisual } from '@/components/work/CaseVisual';
import { ContactSection } from '@/components/contact/ContactSection';
import { Picture } from '@/components/site/Picture';
import { dictionary, type Dictionary } from '@/content';
import { site } from '@/content/site';
import { caseStudies } from '@/content/work';
import { casePath, routes, type Locale } from '@/lib/routes';
import { absolute, founderId, jsonLd, studioId } from '@/lib/seo';
import { HeroLiquid, LiquidLayer } from '@/components/liquid/Liquid';
import { Demo } from './Demo';
import './home.css';

/** Page d’accueil, dans la langue demandée. */
export function Home({ locale }: { locale: Locale }) {
  const t = dictionary(locale);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData(locale, t))} />
      <Hero t={t.home} />
      <Demo t={t.home.demo} services={Object.fromEntries(t.services.items.map((s) => [s.id, { name: s.name, href: `${routes.services[locale]}#${s.id}` }]))} />
      <Control t={t.home.control} />
      <Approach t={t.home.approach} />
      <SelectedWork t={t} locale={locale} />
      <Why t={t.home.why} />
      <Start t={t} />
      <ContactSection locale={locale} />
    </>
  );
}

function Hero({ t }: { t: Dictionary['home'] }) {
  return (
    <section aria-labelledby="hero-title" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="label">{t.hero.eyebrow}</p>
          <h1 id="hero-title" className="display mt-4">
            {t.hero.title}
          </h1>
          <p className="lead mt-6 max-w-[480px]">{t.hero.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="#contact" className="btn">
              {t.hero.primary}
            </Link>
            <Link href="#demo" className="btn btn-line">
              {t.hero.secondary}
            </Link>
          </div>
        </div>
        <div className="hero-stage">
          <HeroLiquid tags={t.hero.tags} />
        </div>
      </div>
    </section>
  );
}

/** Le moment sombre de la page : la lumière, c’est-à-dire la décision, suit le visiteur. */
function Control({ t }: { t: Dictionary['home']['control'] }) {
  return (
    <section aria-labelledby="controle-title" className="control">
      <LiquidLayer scene="control" className="control-liquid" />
      <div className="wrap control-copy">
        <h2 id="controle-title" className="display">
          {t.title}
        </h2>
        <p className="lead mt-5 max-w-[420px]">{t.lead}</p>
        <ul>
          {t.points.map((p) => (
            <li key={p.title}>
              <b>{p.title}</b>
              {p.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Premier pas à faible risque : l’audit. Le bouton choisit déjà le type de projet dans le formulaire. */
function Start({ t }: { t: Dictionary }) {
  const { audit } = t.services;
  return (
    <section aria-labelledby="commencer-title" className="wrap pb-[clamp(64px,8vw,124px)]">
      <div className="grid items-end gap-x-10 gap-y-9 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="commencer-title" className="title">
            {t.home.start.title}
          </h2>
          <p className="lead mt-4 max-w-[440px]">{t.home.start.lead}</p>
          <Link href="#contact" data-project-type="audit" className="btn mt-8">
            {audit.cta}
          </Link>
        </div>
        <ul className="start-list lg:col-span-7">
          {audit.output.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Quatre étapes : le même liquide, des gouttes éparses au système en marche. */
function Approach({ t }: { t: Dictionary['home']['approach'] }) {
  return (
    <section id="approche" aria-labelledby="approche-title" className="band">
      <div className="wrap">
        <h2 id="approche-title" className="title">
          {t.title}
        </h2>
        <div className="relative mt-10">
          <LiquidLayer scene="steps" />
          <ol className="steps">
            {t.steps.map((s) => (
              <li key={s.title}>
                <div data-drop="" className="steps-drop" />
                <div>
                  <h3 className="sub max-[359px]:text-[20px]">{s.title}</h3>
                  <p className="mt-1.5 max-w-[250px] text-ink-2">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// Deux rangées asymétriques : la largeur suit la richesse de l’étude et du visuel.
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

function SelectedWork({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section aria-labelledby="travaux-title" className="band pt-0">
      <div className="wrap">
        <h2 id="travaux-title" className="title">
          {t.home.work.title}
        </h2>
        <p className="lead mt-4">{t.home.work.lead}</p>
        <ul className="mt-10 grid gap-x-6 gap-y-12 lg:grid-cols-12">
          {caseStudies(locale).map((c, i) => (
            <li key={c.slug} className={`group relative ${spans[i]}`}>
              <CaseVisual slug={c.slug} locale={locale} />
              <p className="label mt-6">{t.workIndex[c.nature]}</p>
              <h3 className="sub mt-1">
                <Link href={casePath(locale, c.slug)} className="decoration-1 underline-offset-[6px] group-hover:underline after:absolute after:inset-0">
                  {c.name}
                </Link>
              </h3>
              <p className="mt-2 max-w-[560px] text-ink-2">{c.summary}</p>
            </li>
          ))}
        </ul>
        <p className="mt-14">
          <Link href={routes.work[locale]} className="btn btn-line">
            {t.home.work.all}
          </Link>
        </p>
      </div>
    </section>
  );
}

function Why({ t }: { t: Dictionary['home']['why'] }) {
  return (
    <section id="pourquoi" aria-labelledby="pourquoi-title" className="wrap pb-[clamp(64px,8vw,124px)]">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-[clamp(28px,5vw,80px)]">
        <Picture
          name="portrait"
          alt={t.portraitAlt}
          sizes="(min-width: 1024px) 300px, 200px"
          className="portrait block w-[clamp(190px,24vw,330px)] flex-none"
          imgClassName="aspect-square h-full w-full object-cover object-[50%_30%]"
        />
        <div>
          <h2 id="pourquoi-title" className="title">
            {t.title}
          </h2>
          <p className="lead mt-5 max-w-[600px]">{t.intro}</p>
        </div>
      </div>
    </section>
  );
}

/** Données structurées : le studio, son fondateur et ses services, sans information non vérifiée. */
function structuredData(locale: Locale, t: Dictionary) {
  const { address } = site.legal;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#site`,
        url: absolute(routes.home[locale]),
        name: site.name,
        inLanguage: locale,
        publisher: { '@id': studioId },
      },
      {
        '@type': 'ProfessionalService',
        '@id': studioId,
        name: site.name,
        url: site.url,
        description: t.home.meta.description,
        image: absolute('/og.png'),
        email: site.email,
        telephone: site.phone.href.replace('tel:', ''),
        founder: { '@id': founderId },
        address: {
          '@type': 'PostalAddress',
          streetAddress: address.street,
          postalCode: address.postalCode,
          addressLocality: address.city,
          addressCountry: 'FR',
        },
        sameAs: [site.github],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t.services.title,
          itemListElement: t.services.items.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.name, description: s.summary, url: absolute(`${routes.services[locale]}#${s.id}`) },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': founderId,
        name: site.founder,
        jobTitle: 'AI Engineer',
        worksFor: { '@id': studioId },
        sameAs: [site.github],
        knowsAbout: ['Agentic AI', 'LLM', 'RAG', 'LLMOps', 'Agent observability'],
      },
    ],
  };
}
