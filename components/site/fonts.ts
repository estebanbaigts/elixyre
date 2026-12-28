import localFont from 'next/font/local';

/** Elixyre Sans : Mona Sans réduite aux axes et aux signes utiles (voir app/fonts/OFL.txt). */
export const sans = localFont({
  src: '../../app/fonts/elixyre-sans-latin-var.woff2',
  variable: '--font-elixyre',
  weight: '380 680',
  declarations: [{ prop: 'font-stretch', value: '100% 120%' }],
  display: 'swap',
});

/** Chasse fixe, pour les extraits de code seulement ; pas de préchargement. */
export const mono = localFont({
  src: '../../app/fonts/jetbrains-mono-latin-var.woff2',
  variable: '--font-jbm',
  weight: '100 800',
  display: 'swap',
  preload: false,
});
