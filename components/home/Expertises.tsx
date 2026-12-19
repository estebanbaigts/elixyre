import { ArrowUpRight, Chevron } from '@/components/site/Icons';
import { Picture } from '@/components/site/Picture';
import { chain, expertises } from '@/content/expertises';
import { SectionHead } from './SectionHead';

export function Expertises() {
  return (
    <section id="expertises" aria-labelledby="expertises-title" className="band">
      <div className="wrap">
        <SectionHead
          id="expertises-title"
          eyebrow="Expertises"
          title="Une seule approche."
          muted="Trois expertises qui se combinent."
          lead="Selon le projet, nous intervenons sur une expertise ou sur les trois à la fois, avec le même interlocuteur du premier croquis à la mise en production."
        />

        <div className="mt-16 space-y-6">
          {expertises.map((ex, i) => (
            <article key={ex.kicker} className="tile grid md:min-h-[600px] md:grid-cols-2" data-reveal>
              <div className="flex flex-col p-7 md:p-14 lg:p-16">
                <p className="mb-3.5 text-[15px] font-semibold text-ink-2">{ex.kicker}</p>
                <h3 className="h3 max-w-[460px]">{ex.title}</h3>
                <p className="mt-4 max-w-[470px] text-ink-2">{ex.text}</p>
                {ex.tools && <p className="mt-3.5 text-sm text-ink-2">{ex.tools}</p>}
                {ex.cta && (
                  <a href={ex.cta.href} className="lnk mt-6 self-start">
                    {ex.cta.label} {ex.cta.href.startsWith('/') ? <Chevron /> : <ArrowUpRight />}
                  </a>
                )}
                <ul className="mt-auto grid grid-cols-1 gap-x-7 pt-9 sm:grid-cols-2">
                  {ex.services.map((s) => (
                    <li key={s} className="border-t border-line py-2.5 text-[15px] leading-[1.35]">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`relative h-[260px] overflow-hidden sm:h-[340px] md:h-auto ${i % 2 ? 'md:order-first' : ''}`}
                data-clip
              >
                <div
                  className={`absolute top-6 w-[560px] md:top-16 md:w-[720px] ${i % 2 ? 'right-6 md:right-2' : 'left-6 md:left-2'}`}
                  data-parallax
                >
                  <Picture
                    name={ex.image}
                    alt={ex.imageAlt}
                    sizes="720px"
                    imgClassName="rounded-[18px] shadow-[0_1px_0_rgb(60_40_25/0.04),0_40px_80px_-30px_rgb(60_40_25/0.35)]"
                  />
                </div>
              </div>
            </article>
          ))}

          <div className="tile px-7 py-10 md:px-16 md:pt-14 md:pb-16" data-reveal>
            <p className="mb-3.5 text-[15px] font-semibold text-ink-2">Exemple de projet combiné</p>
            <h3 className="h3 max-w-[820px]">
              Un site connecté à votre CRM, avec une qualification des demandes par IA.{' '}
              <span className="muted">Un seul projet, un seul interlocuteur.</span>
            </h3>
            <ol className="mt-11 grid gap-3 lg:grid-cols-5 lg:gap-0" data-chain>
              {chain.map((c, i) => (
                <li key={c.step} className="relative lg:pr-7">
                  {i < chain.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-[27px] right-0 left-0 hidden h-px bg-[#d3c6b6] lg:block"
                      data-chain-line
                    />
                  )}
                  <span
                    className={`relative z-[1] inline-flex min-h-[54px] items-center rounded-full px-5 text-[15px] font-semibold whitespace-nowrap ${
                      c.hot
                        ? 'bg-accent text-white'
                        : 'bg-paper shadow-[0_0_0_1px_rgb(60_40_25/0.06),0_6px_16px_-8px_rgb(60_40_25/0.18)]'
                    }`}
                    data-chain-node
                  >
                    {c.step}
                  </span>
                  <small className="mt-3.5 block text-xs font-semibold tracking-[0.06em] text-ink-2 uppercase">
                    {c.expertise}
                  </small>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
