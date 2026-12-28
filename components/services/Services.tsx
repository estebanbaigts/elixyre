import Link from 'next/link';
import { CallToAction } from '@/components/site/CallToAction';
import { Disclosure } from '@/components/site/Disclosure';
import { dictionary, type Dictionary } from '@/content';
import { homeAnchor, routes, type Locale } from '@/lib/routes';
import { absolute, jsonLd, studioId } from '@/lib/seo';

type Item = Dictionary['services']['items'][number];
type Labels = Dictionary['services']['labels'];

export function Services({ locale }: { locale: Locale }) {
  const t = dictionary(locale).services;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData(locale, t))} />
      <header className="wrap pt-[clamp(48px,6vw,96px)] pb-[clamp(48px,6vw,88px)]">
        <h1 className="display max-w-[17ch]">{t.title}</h1>
        <p className="lead mt-8 max-w-[660px]">{t.lead}</p>
        <nav aria-label={dictionary(locale).ui.services} className="mt-10">
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-9">
            {[...t.items, { id: 'audit', name: t.audit.name }].map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="lnk">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {t.items.map((s, i) => (
        <Service key={s.id} item={s} labels={t.labels} tinted={i % 2 === 0} />
      ))}
      <Audit t={t.audit} locale={locale} />
      <Questions title={t.faqTitle} items={t.faq} />
      <CallToAction locale={locale} />
    </>
  );
}

function Service({ item: s, labels, tinted }: { item: Item; labels: Labels; tinted: boolean }) {
  return (
    <section id={s.id} aria-labelledby={`${s.id}-title`} className={`band ${tinted ? 'bg-wash' : ''}`}>
      <div className="wrap grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 id={`${s.id}-title`} className="title">
              {s.name}
            </h2>
            <p className="mt-6 max-w-[440px] text-[clamp(20px,1.7vw,24px)] leading-[1.35] font-[560]">{s.promise}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid gap-10 sm:grid-cols-2">
            <Block title={labels.cases} items={s.cases} />
            <Block title={labels.deliverables} items={s.deliverables} />
          </div>
          <div className="mt-10 border-t border-line">
            <Disclosure title={labels.detail}>
              <div className="grid gap-9 pt-2 sm:grid-cols-2 sm:gap-10">
                <Block title={labels.problems} items={s.problems} />
                <Block title={labels.approach} items={s.approach} />
                <Block title={labels.constraints} items={s.constraints} />
                <div className="grid content-start gap-7">
                  <Block title={labels.fit} items={[s.fit]} />
                  <Block title={labels.unfit} items={[s.unfit]} />
                </div>
              </div>
            </Disclosure>
          </div>
        </div>
      </div>
    </section>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="minor">{title}</h3>
      <ul className="mt-3 grid gap-3 text-ink-2">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Audit({ t, locale }: { t: Dictionary['services']['audit']; locale: Locale }) {
  return (
    <section id="audit" aria-labelledby="audit-title" className="wrap pt-4 pb-[clamp(80px,10vw,140px)]">
      <div className="on-deep grid gap-x-10 gap-y-12 rounded-[36px] p-[clamp(24px,5vw,72px)] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label">{t.name}</p>
          <h2 id="audit-title" className="title mt-3">
            {t.title}
          </h2>
          <p className="lead mt-6">{t.text}</p>
          <Link href={homeAnchor(locale, 'contact')} className="btn mt-9">
            {t.cta}
          </Link>
        </div>
        <div className="lg:col-span-7 lg:pl-10">
          <h3 className="label">{t.outputTitle}</h3>
          <ul className="mt-4">
            {t.output.map((item) => (
              <li key={item} className="border-t border-deep-line py-4 text-[clamp(18px,1.5vw,21px)]">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Questions({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section aria-labelledby="faq-title" className="wrap grid gap-x-10 gap-y-8 pb-[clamp(80px,10vw,140px)] lg:grid-cols-12">
      <h2 id="faq-title" className="title lg:col-span-5">
        {title}
      </h2>
      <div className="lg:col-span-7">
        {items.map((f) => (
          <Disclosure key={f.q} title={f.q}>
            <p className="max-w-[640px]">{f.a}</p>
          </Disclosure>
        ))}
      </div>
    </section>
  );
}

function structuredData(locale: Locale, t: Dictionary['services']) {
  const page = absolute(routes.services[locale]);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...[...t.items.map((s) => ({ id: s.id, name: s.name, text: s.summary })), { id: 'audit', name: t.audit.name, text: t.audit.text }].map(
        (s) => ({
          '@type': 'Service',
          '@id': `${page}#${s.id}`,
          name: s.name,
          description: s.text,
          provider: { '@id': studioId },
        }),
      ),
      {
        '@type': 'FAQPage',
        '@id': `${page}#faq`,
        mainEntity: t.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}
