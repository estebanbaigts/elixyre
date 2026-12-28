import Link from 'next/link';
import { CallToAction } from '@/components/site/CallToAction';
import { dictionary } from '@/content';
import { caseStudies } from '@/content/work';
import { casePath, type Locale } from '@/lib/routes';
import { CaseVisual } from './CaseVisual';

export function WorkIndex({ locale }: { locale: Locale }) {
  const t = dictionary(locale).workIndex;
  return (
    <>
      <header className="wrap pt-[clamp(48px,6vw,96px)] pb-[clamp(48px,6vw,88px)]">
        <h1 className="display max-w-[15ch]">{t.title}</h1>
        <p className="lead mt-8 max-w-[720px]">{t.lead}</p>
      </header>
      <ul className="wrap grid gap-[clamp(64px,8vw,120px)] pb-[clamp(80px,10vw,152px)]">
        {caseStudies(locale).map((c, i) => (
          <li key={c.slug} className="group relative grid items-center gap-x-12 gap-y-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <CaseVisual slug={c.slug} locale={locale} priority={i === 0} />
            </div>
            <div className="lg:col-span-5">
              <p className="label">{t[c.nature]}</p>
              <h2 className="title mt-2">
                <Link href={casePath(locale, c.slug)} className="after:absolute after:inset-0">
                  {c.name}
                </Link>
              </h2>
              <p className="lead mt-4">{c.title}</p>
              <p aria-hidden="true" className="mt-6">
                <span className="lnk group-hover:decoration-current">{t.read}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
      <CallToAction locale={locale} />
    </>
  );
}
