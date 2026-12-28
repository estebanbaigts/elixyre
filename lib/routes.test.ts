import { describe, expect, it } from 'vitest';
import { samePageIn } from './routes';

describe('samePageIn', () => {
  it('retrouve la même page dans l’autre langue', () => {
    expect(samePageIn('en', '/')).toBe('/en');
    expect(samePageIn('fr', '/en')).toBe('/');
    expect(samePageIn('en', '/realisations/yumi')).toBe('/en/work/yumi');
    expect(samePageIn('fr', '/en/work/')).toBe('/realisations');
  });

  it('renvoie à l’accueil quand la page n’est pas traduite', () => {
    expect(samePageIn('en', '/mentions-legales')).toBe('/en');
  });
});
