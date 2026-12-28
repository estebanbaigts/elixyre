/**
 * Images du site. Les originaux sont dans assets/images/<nom>.jpg ;
 * `npm run images` produit public/images/<nom>-<largeur>.{avif,webp}.
 */
export const images = {
  portrait: { width: 600, height: 600, widths: [400, 600] },
  // Icône de l’app Yumi, sur fond noir.
  'yumi-icone': { width: 840, height: 840, widths: [420, 840] },
} as const satisfies Record<string, { width: number; height: number; widths: readonly number[] }>;

export type ImageName = keyof typeof images;
