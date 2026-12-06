import Link from 'next/link';
import { Chevron } from '@/components/site/Icons';

export default function Home() {
  return (
    <section id="accueil" aria-labelledby="hero-title" className="relative text-center">
      <div className="mx-auto max-w-[1120px] px-6 pt-[clamp(56px,8vh,96px)]">
        <p className="eyebrow">Studio digital &amp; tech</p>
        <h1 id="hero-title" className="h1">
          Du design au développement. <span className="muted">De l’automatisation à l’intelligence artificielle.</span>
        </h1>
        <p className="lead mx-auto mt-6 max-w-[680px]">
          Nous construisons les solutions numériques dont votre entreprise a besoin. Sites internet sur mesure,
          applications métier, automatisations intelligentes et expériences digitales.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <Link href="#expertises" className="btn">
            Découvrir nos expertises
          </Link>
          <Link href="#contact" className="lnk text-[17px]">
            Parler de votre projet <Chevron />
          </Link>
        </div>
      </div>
    </section>
  );
}
