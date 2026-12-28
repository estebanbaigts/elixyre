import Link from 'next/link';
import { dictionary } from '@/content';
import { homeAnchor, type Locale } from '@/lib/routes';

/** Bandeau de fin de page, vers le formulaire de l’accueil. */
export function CallToAction({ locale }: { locale: Locale }) {
  const { cta } = dictionary(locale);
  return (
    <section aria-labelledby="cta-title" className="on-deep py-[clamp(72px,8vw,120px)]">
      <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="cta-title" className="title max-w-[18ch]">
            {cta.title}
          </h2>
          <p className="lead mt-4">{cta.text}</p>
        </div>
        <Link href={homeAnchor(locale, 'contact')} className="btn flex-none self-start lg:self-auto">
          {cta.button}
        </Link>
      </div>
    </section>
  );
}
