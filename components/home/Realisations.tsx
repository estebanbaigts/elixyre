import { ArrowUpRight } from '@/components/site/Icons';
import { Picture } from '@/components/site/Picture';
import { thousands } from '@/lib/format';
import {
  audioscope,
  explorationCategories,
  explorations,
  references,
  type Flow,
  type Reference,
} from '@/content/projects';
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
          lead="Références professionnelles, site livré, explorations personnelles : chaque projet indique sa nature, ce qui a été développé et avec quelles technologies."
        />
        <ProjectFilter target="projets" />
      </div>

      <div id="projets" className="projects" data-filter="tous">
        <div className="wrap mt-10 space-y-6">
          {references.map((r) => (
            <ReferenceTile key={r.id} reference={r} />
          ))}
        </div>
        <Audioscope />
        <div className="wrap">
          <Explorations />
        </div>
      </div>
    </section>
  );
}

function ReferenceTile({ reference: r }: { reference: Reference }) {
  const dark = r.tone === 'dark';
  const c = dark
    ? {
        tile: 'bg-night text-[#f6efe7]',
        tag: 'text-soft',
        title: 'text-white',
        soft: 'text-mute',
        body: 'text-[#ede4da]',
        rule: 'border-white/12',
        row: 'border-white/8',
        figure: 'bg-night-2',
        figcaption: 'text-mute',
        suffix: 'text-soft',
        chip: 'bg-white/8 text-[#ede4da]',
      }
    : {
        tile: '',
        tag: 'text-accent',
        title: '',
        soft: 'text-ink-2',
        body: 'text-ink',
        rule: 'border-line-strong',
        row: 'border-line',
        figure: 'bg-paper',
        figcaption: 'text-ink-2',
        suffix: 'text-accent',
        chip: 'bg-paper text-ink shadow-[0_0_0_1px_rgb(60_40_25/0.07)]',
      };

  return (
    <article
      className={`tile px-7 py-10 md:p-16 ${c.tile}`}
      data-project
      data-cats={cats(r.categories)}
      data-reveal
      aria-labelledby={`${r.id}-title`}
    >
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <div>
          <p className={`tag ${c.tag}`}>{r.nature}</p>
          <h3 id={`${r.id}-title`} className={`h2 mt-4 max-w-[760px] ${c.title}`}>
            {r.title}
          </h3>
        </div>
        <p className={`max-w-[280px] text-[15px] md:text-right ${c.soft}`}>{r.kind}</p>
      </div>

      <div className={`mt-14 grid gap-10 border-t pt-9 md:grid-cols-3 md:gap-12 ${c.rule}`}>
        <div>
          <h4 className={`mb-3 text-sm font-semibold ${c.soft}`}>Contexte</h4>
          <p className={c.body}>{r.context}</p>
        </div>
        <div>
          <h4 className={`mb-3 text-sm font-semibold ${c.soft}`}>Réalisation</h4>
          <ul>
            {r.delivered.map((d) => (
              <li key={d} className={`border-b py-2 ${c.row} ${c.body}`}>
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className={`mb-3 text-sm font-semibold ${c.soft}`}>Résultat</h4>
          <p className={`mb-2.5 text-[64px] leading-none font-[650] tracking-[-0.05em] md:text-[88px] ${c.title}`}>
            <span data-count={r.result.value}>{thousands(r.result.value)}</span>
            <span className={c.suffix}>{r.result.suffix}</span>
          </p>
          <p className={c.body}>{r.result.label}</p>
        </div>
      </div>

      <figure className={`mt-14 rounded-[20px] px-5 pt-7 pb-5 md:px-10 md:pt-10 md:pb-7 ${c.figure}`}>
        <FlowDiagram flow={r.flow} tone={r.tone} />
        <figcaption className={`mt-6 text-[13px] ${c.figcaption}`}>Architecture simplifiée.</figcaption>
      </figure>

      {r.stack && (
        <div className="mt-10">
          <h4 className={`mb-4 text-sm font-semibold ${c.soft}`}>Stack technique</h4>
          <ul className="flex flex-wrap gap-2" data-stagger>
            {r.stack.map((s) => (
              <li key={s} className={`inline-flex min-h-9 items-center rounded-full px-4 text-[15px] ${c.chip}`}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

/**
 * Schéma en trois temps : les sources, le cœur du système, le destinataire.
 * En ligne sur grand écran (courbes en SVG), en colonne sur mobile (traits verticaux).
 * Le texte du schéma est décoratif pour les lecteurs d’écran : la description complète est dans flow.label.
 */
function FlowDiagram({ flow, tone }: { flow: Flow; tone: Reference['tone'] }) {
  const row = 56;
  const h = flow.inputs.length * row;
  const mid = h / 2;
  const curves = flow.inputs.map((_, i) => {
    const y = row / 2 + i * row;
    return `M0 ${y}C44 ${y} 44 ${mid} 88 ${mid}`;
  });
  const vertical = (side: 'in' | 'out') => (
    <svg className="flow-link-v" width="2" height="44" viewBox="0 0 2 44" aria-hidden="true">
      <path d="M1 0V44" data-flow-line={side} />
      <path className="pulse" d="M1 0V44" />
    </svg>
  );

  return (
    <div className={`flow flow-${tone}`} data-flow>
      <p className="sr-only">{flow.label}</p>
      <div className="flow-grid" aria-hidden="true">
        <ul className="flow-inputs">
          {flow.inputs.map((input) => (
            <li key={input.title} data-flow-in>
              <span className="flow-pill">
                <b>{input.title}</b>
                {input.detail && <span className="flow-detail">{input.detail}</span>}
              </span>
            </li>
          ))}
        </ul>

        <svg className="flow-link-in" width="88" height={h} viewBox={`0 0 88 ${h}`}>
          {curves.map((d) => (
            <path key={d} d={d} data-flow-line="in" />
          ))}
          {curves
            .filter((_, i) => i % 2 === 0)
            .map((d, i) => (
              <path key={d} className="pulse" d={d} style={{ animationDelay: `${-i * 0.6}s` }} />
            ))}
        </svg>
        {vertical('in')}

        <div className="flow-core" data-flow-core>
          <b>{flow.core.title}</b>
          <span>{flow.core.detail}</span>
        </div>

        <svg className="flow-link-out" width="56" height="2" viewBox="0 0 56 2">
          <path d="M0 1H56" data-flow-line="out" />
          <path className="pulse" d="M0 1H56" />
        </svg>
        {vertical('out')}

        <div className="flow-out" data-flow-out>
          {flow.output}
        </div>
      </div>

      {flow.base && (
        <div className="flow-base" aria-hidden="true" data-flow-base>
          <span className="flow-base-title">{flow.base.title}</span>
          {flow.base.items.map((item) => (
            <span key={item} className="flow-base-item">
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function Audioscope() {
  const a = audioscope;
  return (
    <article
      className="showcase mt-6"
      data-project
      data-cats={cats(a.categories)}
      data-expand
      aria-labelledby="audioscope-title"
    >
      <div className="showcase-frame" style={{ background: a.background }}>
        <div className="showcase-glow" aria-hidden="true" />
        <div className="wrap relative z-[2]">
          <div className="flex flex-col items-start gap-7 px-4 pt-11 md:flex-row md:items-end md:justify-between md:px-16 md:pt-16">
            <div className="max-w-[720px]">
              <p className="tag text-[#d9b48f]">{a.nature}</p>
              <h3 id="audioscope-title" className="h2 mt-3.5 text-[#f4ece0]">
                {a.name}
              </h3>
              <p className="mt-4 max-w-[620px] text-[19px] leading-[1.45] text-[#f4ece0]/85">{a.summary}</p>
            </div>
            <a href={a.href} className="btn btn-sm btn-light flex-none">
              {a.hrefLabel} <ArrowUpRight />
            </a>
          </div>

          <div className="showcase-stage">
            <div className="showcase-window" data-rise>
              <div className="showcase-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>studio-audioscope.fr</span>
              </div>
              <div className="overflow-hidden">
                <div data-expand-media>
                  <Picture
                    name={a.desktop.name}
                    alt={a.desktop.alt}
                    sizes="(min-width: 1248px) 1000px, 86vw"
                    imgClassName="block w-full"
                  />
                </div>
              </div>
            </div>
            <div className="showcase-phone" data-float>
              <Picture
                name={a.mobile.name}
                alt={a.mobile.alt}
                sizes="(min-width: 768px) 240px, 32vw"
                imgClassName="block w-full"
              />
            </div>
          </div>

          <p className="max-w-[640px] px-4 pt-12 pb-11 text-[15px] text-[#f4ece0]/84 md:px-16 md:pt-16 md:pb-14">
            {a.developed} <span className="text-[#f4ece0]/64">{a.stack}</span>
          </p>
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
