import Link from 'next/link';
import { dictionary } from '@/content';
import { site } from '@/content/site';
import { homeAnchor, legalPath, routes, type Locale } from '@/lib/routes';
import { Logo } from './Logo';

const link = 'inline-block py-1.5 text-ink-2 [overflow-wrap:anywhere] hover:text-ink hover:underline';

export function Footer({ locale }: { locale: Locale }) {
  const { ui } = dictionary(locale);
  const pages = [
    { href: routes.services[locale], label: ui.services },
    { href: routes.work[locale], label: ui.work },
    { href: homeAnchor(locale, 'pourquoi'), label: ui.about },
    { href: homeAnchor(locale, 'contact'), label: ui.contact },
  ];
  return (
    <footer className="border-t border-line pt-16 pb-10 text-[15px]">
      <div className="wrap">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-[360px] text-[17px] text-ink-2">{ui.footerLine}</p>
          </div>
          <nav aria-label={ui.pages} className="lg:col-span-2">
            <h2 className="mb-2 text-[15px] font-semibold">{ui.pages}</h2>
            <ul>
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={link}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <h2 className="mb-2 text-[15px] font-semibold">{ui.contact}</h2>
            <ul>
              <li>
                <a href={`mailto:${site.email}`} className={link}>
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.phone.href} className={link}>
                  {locale === 'fr' ? site.phone.display : site.phone.international}
                </a>
              </li>
              <li className="py-1.5 text-ink-2">{ui.location}</li>
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h2 className="mb-2 text-[15px] font-semibold">{ui.information}</h2>
            <ul>
              <li>
                <a href={legalPath} hrefLang="fr" className={link}>
                  {ui.legal}
                </a>
              </li>
              <li>
                <Link href={routes.privacy[locale]} className={link}>
                  {ui.privacy}
                </Link>
              </li>
              <li>
                <a href={site.github} className={link}>
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-2 text-ink-2">
          <p>
            © {new Date().getFullYear()} {site.name}, SIRET {site.legal.siret}
          </p>
          <p>{ui.madeBy}</p>
        </div>
      </div>
    </footer>
  );
}
