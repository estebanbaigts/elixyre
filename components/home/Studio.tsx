import { Chevron } from '@/components/site/Icons';
import { Picture } from '@/components/site/Picture';
import { faq, reasons, steps } from '@/content/home';
import { site } from '@/content/site';
import { SectionHead } from './SectionHead';
import './studio.css';

export function Methode() {
  return (
    <section id="methode" aria-labelledby="methode-title" className="band bg-tile">
      <div className="wrap">
        <SectionHead
          id="methode-title"
          eyebrow="Méthode"
          title="Cinq étapes."
          muted="Quel que soit le projet."
          lead="Site internet, outil métier ou automatisation : la même méthode, avec un point de validation à chaque étape."
        />
        <div className="steps-wrap" data-rail>
          <span className="steps-rail" aria-hidden="true">
            <i data-rail-bar />
          </span>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="is-on" data-rail-step>
                <p className="steps-n">{String(i + 1).padStart(2, '0')}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Pourquoi() {
  return (
    <section aria-labelledby="pourquoi-title" className="band">
      <div className="wrap">
        <SectionHead
          id="pourquoi-title"
          eyebrow="Pourquoi Elixyre"
          title="Le design et le développement."
          muted="Dans les mêmes mains."
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-6">
          <div
            className="tile flex min-h-[340px] flex-col justify-between gap-10 bg-accent p-8 text-white md:p-11 lg:col-span-4"
            data-reveal
          >
            <ul className="flex flex-wrap gap-2.5" aria-label="Ce qui est réuni">
              {reasons.main.chips.map((c) => (
                <li
                  key={c}
                  className="inline-flex min-h-[34px] items-center rounded-full bg-accent-strong px-3.5 text-sm font-medium"
                >
                  {c}
                </li>
              ))}
            </ul>
            <p className="text-[clamp(28px,2.7vw,40px)] leading-[1.12] font-semibold tracking-[-0.022em] text-white/80">
              <b className="font-[650] text-white">{reasons.main.title}</b> {reasons.main.text}
            </p>
          </div>
          {reasons.others.map((r) => (
            <div key={r.title} className="tile flex min-h-[260px] flex-col justify-end p-8 md:p-11 lg:col-span-2" data-reveal>
              <p className="text-2xl leading-[1.25] font-semibold tracking-[-0.022em] text-ink-3">
                <b className="font-[650] text-ink">{r.title}</b> {r.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function APropos() {
  return (
    <section id="a-propos" aria-labelledby="apropos-title" className="band pt-0">
      <div className="wrap grid items-center gap-10 md:grid-cols-[minmax(0,400px)_1fr] md:gap-16 lg:gap-20">
        <figure className="overflow-hidden rounded-tile" data-reveal>
          <Picture
            name="portrait"
            alt={`Portrait d’${site.founder}, fondateur d’Elixyre.`}
            sizes="(min-width: 768px) 400px, 100vw"
            className="block aspect-square"
            imgClassName="h-full w-full object-cover"
          />
        </figure>
        <div>
          <h2 id="apropos-title" className="eyebrow">
            À propos
          </h2>
          <p className="text-[clamp(28px,2.8vw,40px)] leading-[1.16] font-[650] tracking-[-0.03em] text-pretty" data-highlight>
            Je suis {site.founder}, fondateur d’Elixyre.{' '}
            <span className="muted">
              J’accompagne les entreprises dans la conception et le développement de solutions numériques adaptées à leurs
              besoins.
            </span>
          </p>
          <div className="mt-8 grid gap-8 text-ink-2 lg:grid-cols-2" data-reveal>
            <p>
              Mon approche combine création digitale, développement logiciel et automatisation intelligente. J’accorde une
              importance particulière à la qualité du design, à la solidité de l’architecture technique et à l’utilité
              réelle de ce que je livre.
            </p>
            <p>
              Mon objectif : concevoir des outils qui ne sont pas seulement beaux ou performants, mais qui répondent à de
              vraies problématiques métier.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="band">
      <div className="wrap">
        <SectionHead id="faq-title" eyebrow="Questions fréquentes" title="Ce que l’on nous demande souvent." center />
        <div className="faq mx-auto mt-14 max-w-[880px] border-t border-line">
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-12 text-center text-ink-2">
          Une autre question ?{' '}
          <a href="#contact" className="lnk">
            Posez-la-nous <Chevron />
          </a>
        </p>
      </div>
    </section>
  );
}
