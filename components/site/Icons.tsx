import type { SVGProps } from 'react';

/** Flèche « lien externe ». Dessinée en SVG : le sous-ensemble latin d’Inter ne contient pas ↗. */
export function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 12 12" width="0.72em" height="0.72em" fill="none" aria-hidden="true" {...props}>
      <path d="M3 9 9 3M4.2 3H9v4.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Chevron des liens d’action, qui glisse au survol (classe .chev). */
export function Chevron() {
  return (
    <span className="chev" aria-hidden="true">
      ›
    </span>
  );
}
