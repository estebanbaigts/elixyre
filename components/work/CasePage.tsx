import Link from 'next/link';
import type { ReactNode } from 'react';
import { Architecture } from '@/components/figures/Architecture';
import { CallToAction } from '@/components/site/CallToAction';
import { Disclosure } from '@/components/site/Disclosure';
import { dictionary } from '@/content';
import { site } from '@/content/site';
import { caseStudy, nextCase, type CaseStudy } from '@/content/work';
import { casePath, routes, type CaseSlug, type Locale } from '@/lib/routes';
import { absolute, founderId, jsonLd } from '@/lib/seo';
import { CaseVisual } from './CaseVisual';
import { SdkSample } from './SdkSample';

export function CasePage({ slug, locale }: { slug: CaseSlug; locale: Locale }) {
  const { casePage: t } = dictionary(locale);
  const c = caseStudy(locale, slug);
  const next = nextCase(locale, slug);
  const hasGate = c.architecture.columns.flat().some((n) => n.gate);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData(c, locale, t.all))} />
      <article aria-labelledby="etude-title">
        <Header c={c} locale={locale} all={t.all} />
        <div className="wrap">
          <CaseVisual slug={slug} locale={locale} priority />
        </div>

        <div className="wrap grid gap-[clamp(56px,7vw,104px)] py-[clamp(56px,7vw,104px)]">
          <Row title={t.problem}>
            <p className="max-w-[24ch] text-[clamp(26px,3vw,42px)] leading-[1.2] tracking-[-0.02em] sm:max-w-[30ch]">{c.problem}</p>
          </Row>

          <section aria-labelledby="architecture-title">
            <h2 id="architecture-title" className="sub mb-8">
              {t.architecture}
            </h2>
            <div className="bg-wash p-[clamp(18px,3vw,48px)]">
              <Architecture architecture={c.architecture} />
              {hasGate && <p className="mt-7 text-[15px] text-ink-2">{t.gateNote}</p>}
            </div>
          </section>

          <Row title={t.results}>
            <ul className="grid max-w-[680px] gap-4 text-[clamp(19px,1.7vw,24px)] leading-[1.4]">
              {c.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Row>

          <Row title={t.detail}>
            <div className="border-t border-line">
              <Disclosure title={t.context}>
                <Paragraphs items={c.context} />
              </Disclosure>
              <Disclosure title={t.approach}>
                <Paragraphs items={c.approach} />
                {slug === 'agentops' && <SdkSample locale={locale} />}
              </Disclosure>
              {c.decisions && (
                <Disclosure title={t.decisions}>
                  <Pairs
                    items={c.decisions.map((d) => ({
                      title: d.choice,
                      body: (
                        <>
                          {d.why}
                          {d.cost && (
                            <span className="mt-2 block">
                              <b className="font-semibold text-ink">{t.cost}</b> {d.cost}
                            </span>
                          )}
                        </>
                      ),
                    }))}
                  />
                </Disclosure>
              )}
              {c.difficulties && (
                <Disclosure title={t.difficulties}>
                  <Pairs items={c.difficulties.map((d) => ({ title: d.title, body: d.text }))} />
                </Disclosure>
              )}
              {c.delivered && (
                <Disclosure title={t.delivered}>
                  <Paragraphs items={c.delivered} />
                </Disclosure>
              )}
              {c.limits && (
                <Disclosure title={t.limits}>
                  <Paragraphs items={c.limits} />
                </Disclosure>
              )}
              <Disclosure title={t.stack}>
                <p>{c.stack.join(', ')}</p>
              </Disclosure>
            </div>
          </Row>
        </div>
      </article>

      <nav aria-label={t.next} className="border-t border-line">
        <Link href={casePath(locale, next.slug)} className="group block">
          <span className="wrap flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 py-12">
            <span className="label">{t.next}</span>
            <span className="title decoration-1 underline-offset-8 group-hover:underline">{next.name}</span>
          </span>
        </Link>
      </nav>
      <CallToAction locale={locale} />
    </>
  );
}

function Header({ c, locale, all }: { c: CaseStudy; locale: Locale; all: string }) {
  return (
    <header className="wrap pt-10 pb-[clamp(40px,5vw,72px)]">
      <nav aria-label={all}>
        <Link href={routes.work[locale]} className="lnk text-[16px]">
          {all}
        </Link>
      </nav>
      <h1 id="etude-title" className="mt-10">
        <span className="sub block text-ink-2">{c.name}</span>
        <span className="mt-3 block max-w-[20ch] text-[clamp(34px,5vw,74px)] leading-[1.03] font-[540] tracking-[-0.034em] text-balance [font-stretch:116%]">
          {c.title}
        </span>
      </h1>
      <div className="mt-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
        <dl className="flex flex-wrap gap-x-12 gap-y-5">
          {c.facts.map((f) => (
            <div key={f.label} className="max-w-[260px]">
              <dt className="label">{f.label}</dt>
              <dd className="mt-1">{f.value}</dd>
            </div>
          ))}
        </dl>
        {c.links && (
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {c.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="lnk">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-5 lg:grid-cols-12">
      <h2 className="sub lg:col-span-4">{title}</h2>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="grid max-w-[680px] gap-3">
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

function Pairs({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
      {items.map((i) => (
        <div key={i.title}>
          <dt className="minor text-ink">{i.title}</dt>
          <dd className="mt-2 text-ink-2">{i.body}</dd>
        </div>
      ))}
    </dl>
  );
}

function structuredData(c: CaseStudy, locale: Locale, all: string) {
  const url = absolute(casePath(locale, c.slug));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#etude`,
        headline: `${c.name} : ${c.title}`,
        description: c.meta.description,
        inLanguage: locale,
        url,
        author: { '@type': 'Person', '@id': founderId, name: site.founder },
        about: c.stack,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: site.name, item: absolute(routes.home[locale]) },
          { '@type': 'ListItem', position: 2, name: all, item: absolute(routes.work[locale]) },
          { '@type': 'ListItem', position: 3, name: c.name, item: url },
        ],
      },
    ],
  };
}
