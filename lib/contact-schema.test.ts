import { describe, expect, it } from 'vitest';
import { contactSchema, fieldErrors } from './contact-schema';

const valid = {
  nom: 'Marie Lefèvre',
  email: 'marie@example.com',
  entreprise: '',
  type: 'agents',
  message: 'Nous voulons traiter nos demandes entrantes avec un agent relié au CRM.',
  budget: '25-50k',
  calendrier: '1-3-mois',
};

describe('contactSchema', () => {
  it('accepte une demande complète', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it('rend l’entreprise, le budget et le calendrier facultatifs', () => {
    for (const vide of [undefined, '']) {
      const r = contactSchema.safeParse({ ...valid, entreprise: vide, budget: vide, calendrier: vide });
      expect(r.success && [r.data.entreprise, r.data.budget, r.data.calendrier]).toEqual(['', '', '']);
    }
  });

  it('renvoie un code par champ fautif', () => {
    const r = contactSchema.safeParse({ ...valid, nom: ' ', email: 'marie@', type: 'pirate', message: 'Bonjour', budget: '1M' });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(fieldErrors(r.error)).toEqual({ nom: 'nom', email: 'email', type: 'type', message: 'message', budget: 'choix' });
    }
  });

  it('retire les espaces autour des valeurs', () => {
    const r = contactSchema.safeParse({ ...valid, nom: '  Marie  ' });
    expect(r.success && r.data.nom).toBe('Marie');
  });
});
