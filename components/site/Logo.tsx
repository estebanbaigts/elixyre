/** Une goutte approche du corps du liquide, qui porte le voyant : la scène de l’accueil, réduite à un signe. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 26 22" width="29" height="24.5" className={className} aria-hidden="true">
      <circle cx="3.2" cy="5.6" r="3.2" fill="var(--color-blue)" />
      <circle cx="16" cy="12" r="10" fill="var(--color-deep)" />
      <circle cx="16" cy="12" r="3.7" fill="var(--color-lamp)" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-[22px] leading-none font-[600] tracking-[-0.03em] [font-stretch:116%]">
      <Mark />
      Elixyre
    </span>
  );
}
