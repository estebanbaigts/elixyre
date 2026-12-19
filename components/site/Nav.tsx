'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { nav } from '@/content/site';

export function Logo() {
  return (
    <span className="inline-flex items-baseline text-[21px] font-[650] tracking-[-0.035em]">
      Elixyre
      <i aria-hidden="true" className="ml-[3px] inline-block size-1.5 rounded-[2px] bg-accent" />
    </span>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Échap referme le menu et rend le focus au bouton.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[rgb(43_37_33/0.07)] bg-[color-mix(in_srgb,var(--color-bg)_82%,transparent)] backdrop-blur-[18px] backdrop-saturate-[1.6]">
      <div className="wrap flex h-14 items-center justify-between gap-6">
        <Link href="/" aria-label="Elixyre, accueil" className="rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex gap-8 text-sm text-ink-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Sous 360 px, faute de place, le contact passe dans le menu. */}
          <Link href="/#contact" className="btn btn-sm max-[359px]:hidden">
            Parler de votre projet
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="relative grid size-10 place-items-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
            <span
              aria-hidden="true"
              className={`absolute h-[1.5px] w-[18px] rounded bg-ink transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[4px]'}`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-[1.5px] w-[18px] rounded bg-ink transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[4px]'}`}
            />
          </button>
        </div>
      </div>

      <nav
        id={panelId}
        aria-label="Navigation principale (mobile)"
        hidden={!open}
        className="menu-panel border-t border-line bg-bg md:hidden"
      >
        <ul className="wrap py-4">
          {[...nav, { href: '/#contact', label: 'Contact' }].map((item, i) => (
            <li
              key={item.href}
              className="border-b border-line last:border-0"
              style={{ '--i': i } as React.CSSProperties}
            >
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-4 text-[22px] font-semibold tracking-[-0.02em]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
