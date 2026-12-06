import { describe, expect, it } from 'vitest';
import { contactSchema, fieldErrors } from './contact-schema';

const valid = {
  type: 'site',
  nom: 'Marie Lefèvre',
  email: 'marie@example.com',
  entreprise: '',
  message: 'Nous voulons refaire notre site et le relier à notre CRM.',
};

describe('contactSchema', () => {
  it('accepte une demande complète', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it('rend l’entreprise facultative', () => {
    const r = contactSchema.safeParse({ ...valid, entreprise: undefined });
    expect(r.success && r.data.entreprise).toBe('');
  });

  it('refuse une adresse e-mail invalide, avec un message en français', () => {
    const r = contactSchema.safeParse({ ...valid, email: 'marie@' });
    expect(r.success).toBe(false);
    if (!r.success) expect(fieldErrors(r.error).email).toBe('Indiquez une adresse e-mail valide.');
  });

  it('refuse un message trop court et un type inconnu', () => {
    const r = contactSchema.safeParse({ ...valid, message: 'Bonjour', type: 'pirate' });
    expect(r.success).toBe(false);
    if (!r.success) {
      const e = fieldErrors(r.error);
      expect(e.message).toBe('Écrivez au moins 20 caractères.');
      expect(e.type).toBe('Choisissez un type de projet.');
    }
  });

  it('retire les espaces autour des valeurs', () => {
    const r = contactSchema.safeParse({ ...valid, nom: '  Marie  ' });
    expect(r.success && r.data.nom).toBe('Marie');
  });
});
