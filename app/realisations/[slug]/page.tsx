import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Chevron } from '@/components/site/Icons';
import { Picture } from '@/components/site/Picture';
import { caseBySlug, cases } from '@/content/cases';
import { share } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.project.slug }));
}

export async function generateMetadata({ params }: PageProps<'/realisations/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) return {};
  return {
    title: c.project.name,
    description: c.project.summary,
    alternates: { canonical: `/realisations/${slug}` },
    ...share({ title: `${c.project.name} · Elixyre`, description: c.project.summary, path: `/realisations/${slug}` }),
  };
}

export default async function CasePage({ params }: PageProps<'/realisations/[slug]'>) {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) notFound();
  const p = c.project;

  return (
    <article aria-labelledby="case-title">
      <header className="wrap pt-10 md:pt-14">
        <Link href="/#realisations" className="lnk text-[15px]">
          <span aria-hidden="true">‹</span> Réalisations
        </Link>
        <div className="mt-10 max-w-[900px] md:mt-14">
          <p className="tag">{p.nature}</p>
          <h1 id="case-title" className="h1 mt-4">
            {p.name}
          </h1>
          <p className="lead mt-6 max-w-[760px]">{c.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            {p.links.live && (
              <a href={p.links.live.href} className="btn">
                {p.links.live.label} <ArrowUpRight />
              </a>
            )}
            {p.links.source && (
              <a href={p.links.source} className="lnk text-[17px]">
                Code source <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </header>

      {p.image && (
        <div className="wrap mt-12 md:mt-16">
          <div
            className="flex items-center justify-center overflow-hidden rounded-tile"
            style={{ background: p.image.background }}
          >
            <Picture
              name={p.image.name}
              alt={p.image.alt}
              priority
              sizes="(min-width: 1248px) 1200px, 100vw"
              className="block w-full"
              imgClassName="w-full"
            />
          </div>
        </div>
      )}

      <div className="wrap mt-16 grid gap-12 md:mt-24 lg:grid-cols-[320px_1fr] lg:gap-20">
        <aside aria-label="En bref">
          <dl className="border-t border-line lg:sticky lg:top-24">
            {c.facts.map((f) => (
              <div key={f.label} className="border-b border-line py-4">
                <dt className="text-sm font-semibold text-ink-2">{f.label}</dt>
                <dd className="mt-1 text-[15px] leading-[1.45]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="prose-elx max-w-[720px] [&>section:first-child>h2]:mt-0">
          {c.sections.map((s, i) => (
            <section key={s.title} aria-labelledby={`section-${i}`}>
              <h2 id={`section-${i}`}>{s.title}</h2>
              {s.body?.map((b) => (
                <p key={b}>{b}</p>
              ))}
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
              {s.steps && (
                <ol className="mt-5 space-y-3">
                  {s.steps.map((st, i) => (
                    <li key={st} className="flex gap-4">
                      <span className="mt-0.5 grid size-7 flex-none place-items-center rounded-full bg-tile text-sm font-semibold text-accent">
                        {i + 1}
                      </span>
                      <span>{st}</span>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </div>
      </div>

      {c.gallery.length > 0 && (
        <section aria-label="Images du projet" className="wrap mt-20 md:mt-28">
          <div className="grid gap-6 md:grid-cols-2">
            {c.gallery.map((g) => (
              <figure
                key={g.name}
                className={
                  g.layout === 'wide' ? 'md:col-span-2' : g.layout === 'narrow' ? 'mx-auto w-full max-w-[360px] md:col-span-2' : undefined
                }
              >
                <div className="overflow-hidden rounded-card bg-tile">
                  <Picture
                    name={g.name}
                    alt={g.alt}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="block"
                    imgClassName="w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-ink-2">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {c.credits && (
        <section aria-labelledby="credits-title" className="wrap mt-20 md:mt-28">
          <div className="prose-elx">
            <h2 id="credits-title">Crédits et licences</h2>
            <ul>
              {c.credits.map((cr) => (
                <li key={cr.work}>
                  <strong>{cr.subject}</strong>&nbsp;: «&nbsp;
                  {cr.workHref ? <a href={cr.workHref}>{cr.work}</a> : cr.work}
                  &nbsp;» par {cr.authorHref ? <a href={cr.authorHref}>{cr.author}</a> : cr.author},{' '}
                  {cr.licenseHref ? <a href={cr.licenseHref}>{cr.license}</a> : cr.license}
                  {cr.note ? `, ${cr.note}` : ''}.
                </li>
              ))}
            </ul>
            {c.creditsNote && <p>{c.creditsNote}</p>}
          </div>
        </section>
      )}

      <section aria-labelledby="case-cta" className="wrap mt-20 mb-24 md:mt-28 md:mb-32">
        <div className="tile px-7 py-12 text-center md:px-16 md:py-16">
          <h2 id="case-cta" className="h2">
            Un projet en tête ?
            <span className="muted block">Parlons-en.</span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link href="/#contact" className="btn">
              Parler de votre projet
            </Link>
            <Link href="/#realisations" className="lnk text-[17px]">
              Voir les autres réalisations <Chevron />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
