/** 1000 → « 1 000 », avec une espace insécable entre les milliers. */
export const thousands = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
