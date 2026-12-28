import type { ReactNode } from 'react';

/** Détail replié : le titre suffit à la plupart des visiteurs, le reste s’ouvre d’un clic. */
export function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group border-b border-line">
      <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-[19px] leading-snug font-[560] hover:text-blue [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="relative size-3.5 flex-none">
          <i className="absolute top-1/2 h-0.5 w-full -translate-y-1/2 bg-current" />
          <i className="absolute left-1/2 h-full w-0.5 -translate-x-1/2 bg-current group-open:hidden" />
        </span>
      </summary>
      <div className="pb-8 text-ink-2">{children}</div>
    </details>
  );
}
