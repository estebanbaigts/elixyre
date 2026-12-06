import Link from 'next/link';
import { ArrowUpRight, Chevron } from '@/components/site/Icons';
import { Picture } from '@/components/site/Picture';
import { explorationCategories, explorations, morning, ocean, products, type Project } from '@/content/projects';
import { ProjectFilter } from './ProjectFilter';
import { SectionHead } from './SectionHead';
import './realisations.css';

const cats = (c: readonly string[]) => c.join(' ');

export function Realisations() {
  return (
    <section id="realisations" aria-labelledby="realisations-title" className="band pt-0">
      <div className="wrap">
        <SectionHead
          id="realisations-title"
          eyebrow="Réalisations"
          title="Des projets réels."
          muted="Présentés tels qu’ils sont."
          lead="Référence professionnelle, produits en cours, explorations personnelles : chaque projet indique sa nature, ce qui a été développé et avec quelles technologies."
        />
        <ProjectFilter target="projets" />
      </div>

      <div id="projets" className="projects" data-filter="tous">
        <div className="wrap">
          <Morning />
        </div>
        <Ocean />
        <div className="wrap">
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {products.map((p) => (
              <ProductCard key={p.slug} project={p} />
            ))}
          </div>
          <Explorations />
        </div>
      </div>
    </section>
  );
}

function Morning() {
  return (
    <article
      className="tile mt-10 bg-night px-7 py-10 text-[#f6efe7] md:p-16"
      data-project
      data-cats={cats(morning.categories)}
      data-reveal
      aria-labelledby="morning-title"
    >
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <div>
          <p className="tag text-soft">{morning.nature}</p>
          <h3 id="morning-title" className="h2 mt-4 max-w-[760px] text-white">
            {morning.title}
          </h3>
        </div>
        <p className="max-w-[280px] text-[15px] text-mute md:text-right">{morning.kind}</p>
      </div>

      <div className="mt-14 grid gap-10 border-t border-white/12 pt-9 md:grid-cols-3 md:gap-12">
        <div>
          <h4 className="mb-3 text-sm font-semibold text-mute">Contexte</h4>
          <p className="text-[#ede4da]">{morning.context}</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-mute">Réalisation</h4>
          <ul>
            {morning.delivered.map((d) => (
              <li key={d} className="border-b border-white/8 py-2 text-[#ede4da]">
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-mute">Résultat</h4>
          <p className="mb-2.5 text-[64px] leading-none font-[650] tracking-[-0.05em] text-white md:text-[88px]">
            {morning.result.figure}
            <span className="text-soft">{morning.result.suffix}</span>
          </p>
          <p className="text-[#ede4da]">{morning.result.label}</p>
        </div>
      </div>

      <figure className="mt-14 rounded-[20px] bg-night-2 px-5 pt-6 pb-5 md:px-10 md:pt-9 md:pb-7">
        <MorningDiagram />
        <figcaption className="mt-4 text-[13px] text-mute">Architecture simplifiée.</figcaption>
      </figure>
    </article>
  );
}

function MorningDiagram() {
  const sources = ['Attio', 'Spendesk', 'Pivot', 'Plateforme de données interne'];
  const ys = [29, 92, 158, 221];
  return (
    <svg
      viewBox="0 0 1072 250"
      role="img"
      aria-label="Architecture simplifiée : Attio, Spendesk, Pivot et une plateforme de données interne alimentent l’automatisation, qui calcule les commissions."
      className="morning-diagram h-auto w-full"
    >
      <g fill="none" stroke="#4A3D31" strokeWidth="1.5">
        {ys.map((y) => (
          <path key={y} d={`M264 ${y}C${y === 29 || y === 221 ? 360 : 340} ${y} 360 125 420 125`} />
        ))}
        <path d="M740 125H820" />
      </g>
      <path className="pulse" d="M264 29C360 29 360 125 420 125" />
      <path className="pulse" d="M264 158C340 158 360 125 420 125" style={{ animationDelay: '-.6s' }} />
      <path className="pulse" d="M740 125H820" />
      <g fontSize="15" fill="#EDE4DA">
        {sources.map((s, i) => (
          <g key={s}>
            <rect y={ys[i]! - 22} width="264" height="44" rx="22" fill="#3D3227" stroke="#4A3D31" />
            <text x="24" y={ys[i]! + 5}>
              {s}
            </text>
          </g>
        ))}
      </g>
      <rect x="420" y="83" width="320" height="84" rx="42" fill="#A9442A" />
      <text x="580" y="119" textAnchor="middle" fontSize="17" fontWeight="650" fill="#FFFFFF">
        Automatisation
      </text>
      <text x="580" y="143" textAnchor="middle" fontSize="13.5" fill="#F6E3D6">
        collecte · règles de calcul · échanges
      </text>
      <rect x="820" y="98" width="252" height="54" rx="27" fill="#FCFAF6" />
      <text x="946" y="131" textAnchor="middle" fontSize="15" fontWeight="600" fill="#2B2521">
        Commissions calculées
      </text>
    </svg>
  );
}

function Ocean() {
  const img = ocean.image!;
  return (
    <article
      className="ocean mt-6"
      data-project
      data-cats={cats(ocean.categories)}
      data-expand
      aria-labelledby="ocean-title"
    >
      <div className="ocean-frame" style={{ background: img.background }}>
        <div className="ocean-media" data-expand-media>
          <Picture name={img.name} alt={img.alt} sizes="100vw" imgClassName="h-full w-full object-cover" className="block h-full" />
        </div>
        <div className="ocean-shade" aria-hidden="true" />
        <div className="wrap relative z-[2] flex h-full flex-col">
          <div className="max-w-[760px] px-4 pt-10 md:px-16 md:pt-14">
            <p className="tag text-[#bfd0ff]">{ocean.nature}</p>
            <h3 id="ocean-title" className="h2 mt-3.5 text-white">
              {ocean.name}
            </h3>
            <p className="mt-4 max-w-[620px] text-[19px] leading-[1.45] text-white/88">{ocean.summary}</p>
          </div>
          <div className="mt-auto flex flex-col items-start gap-6 px-4 pt-56 pb-10 md:flex-row md:items-end md:justify-between md:gap-8 md:px-16 md:pt-0 md:pb-12">
            <p className="max-w-[560px] text-[15px] text-white/84">
              {ocean.developed} <span className="text-white/70">{ocean.stack}</span>
            </p>
            <div className="flex flex-none flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={`/realisations/${ocean.slug}`} className="btn btn-sm btn-light">
                Étude de cas
              </Link>
              {ocean.links.live && (
                <a href={ocean.links.live.href} className="lnk text-[15px] text-white">
                  {ocean.links.live.label} <ArrowUpRight />
                </a>
              )}
              {ocean.links.source && (
                <a href={ocean.links.source} className="lnk text-[15px] text-white">
                  Code source <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProductCard({ project: p }: { project: Project }) {
  return (
    <article
      className="tile flex flex-col"
      data-project
      data-cats={cats(p.categories)}
      data-reveal
      aria-labelledby={`${p.slug}-title`}
    >
      {p.image && (
        <div className="flex h-[260px] items-center justify-center overflow-hidden md:h-[330px]" style={{ background: p.image.background }}>
          <Picture
            name={p.image.name}
            alt={p.image.alt}
            sizes="(min-width: 768px) 600px, 100vw"
            className="block h-full w-full"
            imgClassName="product-img h-full w-full object-contain"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col px-7 pt-9 pb-10 md:px-11 md:pt-10 md:pb-11">
        <p className="tag">{p.nature}</p>
        <h3 id={`${p.slug}-title`} className="h3 mt-3">
          {p.name}
        </h3>
        <p className="mt-3 text-ink-2">{p.summary}</p>
        <dl className="mt-6 grid grid-cols-[96px_1fr] gap-x-4 gap-y-2.5 border-t border-line pt-5 text-[15px] leading-[1.45]">
          <dt className="font-semibold text-ink-2">Développé</dt>
          <dd>{p.developed}</dd>
          <dt className="font-semibold text-ink-2">Stack</dt>
          <dd>{p.stack}</dd>
        </dl>
        <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-2 pt-7">
          <Link href={`/realisations/${p.slug}`} className="lnk text-[15px]">
            Étude de cas <Chevron />
          </Link>
          {p.links.live && (
            <a href={p.links.live.href} className="lnk text-[15px]">
              {p.links.live.label} <ArrowUpRight />
            </a>
          )}
          {p.links.source && (
            <a href={p.links.source} className="lnk text-[15px]">
              Code source <ArrowUpRight />
            </a>
          )}
          {p.note && <span className="text-sm text-ink-2">{p.note}</span>}
        </div>
      </div>
    </article>
  );
}

function Explorations() {
  return (
    <div className="mt-18" data-cats={cats(explorationCategories)} data-reveal>
      <h3 className="text-2xl font-[650] tracking-[-0.022em]">
        Autres explorations <span className="muted">· projets personnels</span>
      </h3>
      <ul className="mt-5 border-t border-line">
        {explorations.map((e) => (
          <li key={e.name} data-project>
            <a
              href={e.href}
              className="grid min-h-[68px] grid-cols-[1fr_24px] items-center gap-6 border-b border-line py-3 transition-[background-color,padding] duration-300 hover:bg-tile hover:px-4 md:grid-cols-[200px_1fr_260px_24px]"
            >
              <span>
                <b className="font-semibold">{e.name}</b>
                <span className="mt-0.5 block text-[15px] text-ink-2 md:hidden">{e.text}</span>
              </span>
              <span className="hidden text-ink-2 md:block">{e.text}</span>
              <small className="hidden text-right text-[13px] text-ink-2 md:block">{e.stack}</small>
              <ArrowUpRight className="justify-self-end text-ink-2" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
