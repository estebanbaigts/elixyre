'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import type { Dictionary } from '@/content';
import { homeAnchor, routes, samePageIn, type Locale } from '@/lib/routes';
import { Logo } from './Logo';

export function Nav({ locale, ui }: { locale: Locale; ui: Dictionary['ui'] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const other: Locale = locale === 'fr' ? 'en' : 'fr';
  const links = [
    { href: homeAnchor(locale, 'approche'), label: ui.approach },
    { href: routes.services[locale], label: ui.services },
    { href: routes.work[locale], label: ui.work },
    { href: homeAnchor(locale, 'pourquoi'), label: ui.about },
  ];
  const current = (href: string) => (!href.includes('#') && pathname.startsWith(href) ? 'page' : undefined);

  // Échap referme le menu et rend le focus au bouton.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Changer de langue change de document racine : un lien classique suffit.
  const language = (className: string) => (
    <a href={samePageIn(other, pathname)} hrefLang={other} lang={other} aria-label={ui.otherLanguageLabel} className={className}>
      {ui.otherLanguage}
    </a>
  );

  return (
    <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href={routes.home[locale]} aria-label={ui.homeLabel} className="flex py-2" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label={ui.navLabel} className="hidden lg:block">
          <ul className="flex gap-9 text-[16px]">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current(l.href)}
                  className="block py-2 text-ink-2 decoration-1 underline-offset-8 hover:text-ink aria-[current]:text-ink aria-[current]:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          {language('hidden py-2 text-[16px] text-ink-2 hover:text-ink lg:block')}
          <Link href={homeAnchor(locale, 'contact')} className="btn btn-sm max-[389px]:hidden" onClick={() => setOpen(false)}>
            {ui.discuss}
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="relative -mr-2 grid size-11 cursor-pointer place-items-center lg:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? ui.closeMenu : ui.openMenu}</span>
            <span aria-hidden="true" className={`absolute h-0.5 w-[22px] bg-ink transition-transform duration-200 ${open ? 'rotate-45' : '-translate-y-1'}`} />
            <span aria-hidden="true" className={`absolute h-0.5 w-[22px] bg-ink transition-transform duration-200 ${open ? '-rotate-45' : 'translate-y-1'}`} />
          </button>
        </div>
      </div>

      <nav id={panelId} aria-label={ui.navLabel} hidden={!open} className="max-h-[calc(100dvh-72px)] overflow-y-auto border-y border-line bg-paper lg:hidden">
        <ul className="wrap py-3">
          {[...links, { href: homeAnchor(locale, 'contact'), label: ui.contact }].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={current(l.href)}
                onClick={() => setOpen(false)}
                className="sub block py-3.5 aria-[current]:underline"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="mt-2 border-t border-line pt-2">{language('block py-3 text-[17px] text-ink-2')}</li>
        </ul>
      </nav>
    </header>
  );
}
