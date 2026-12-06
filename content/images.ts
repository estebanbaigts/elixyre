/**
 * Images du site. Les originaux sont dans assets/images/<nom>.jpg ;
 * `npm run images` produit public/images/<nom>-<largeur>.{avif,webp}.
 */
export const images = {
  hero: { width: 2000, height: 1120, widths: [800, 1200, 2000] },
  layers: { width: 1500, height: 1750, widths: [750, 1100, 1500] },
  'flat-interface': { width: 2048, height: 1280, widths: [700, 1400] },
  'flat-code': { width: 2048, height: 1280, widths: [700, 1400] },
  'flat-ia': { width: 2048, height: 1280, widths: [700, 1400] },
  'ocean-pod': { width: 1600, height: 900, widths: [800, 1600] },
  'ocean-beneath': { width: 1600, height: 900, widths: [800, 1600] },
  yumi: { width: 1400, height: 719, widths: [700, 1400] },
  poterne: { width: 1400, height: 524, widths: [700, 1400] },
  'ocean-calf': { width: 1600, height: 900, widths: [800, 1600] },
  'ocean-blow': { width: 1600, height: 900, widths: [800, 1600] },
  'ocean-flukes': { width: 1600, height: 900, widths: [800, 1600] },
  'ocean-surface': { width: 1600, height: 900, widths: [800, 1600] },
  'yumi-iphone': { width: 2420, height: 1000, widths: [1200, 2420] },
  'poterne-reponse': { width: 2200, height: 1280, widths: [1100, 2200] },
  'poterne-fenetre': { width: 720, height: 1360, widths: [360, 720] },
  portrait: { width: 600, height: 600, widths: [400, 600] },
} as const satisfies Record<string, { width: number; height: number; widths: readonly number[] }>;

export type ImageName = keyof typeof images;
