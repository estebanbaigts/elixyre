import { describe, expect, it, vi } from 'vitest';
import { handleContact, type ContactEnv, type Deps } from './contact';
import { buildMessage, encodeWord } from './mime';

const NOW = Date.UTC(2026, 11, 6, 10, 0, 0);
const env: ContactEnv = {
  CONTACT_FROM: 'formulaire@elixyre.fr',
  CONTACT_TO: 'destinataire@example.com',
};
const valid = {
  type: 'agents',
  nom: 'Camille Martin',
  email: 'camille@example.com',
  entreprise: 'Atelier Éole',
  message: 'Nous voulons qualifier les demandes entrantes et relier le résultat à notre CRM.',
  budget: '25-50k',
  calendrier: '',
  site_web: '',
  t: NOW - 60_000,
};

function req(body: unknown, init: { origin?: string | null; type?: string; method?: string } = {}) {
  const headers = new Headers({ 'content-type': init.type ?? 'application/json', 'cf-connecting-ip': '203.0.113.7' });
  if (init.origin !== null) headers.set('origin', init.origin ?? 'https://elixyre.fr');
  return new Request('https://elixyre.fr/api/contact', {
    method: init.method ?? 'POST',
    headers,
    body: init.method === 'GET' ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });
}

function deps(over: { send?: Deps['send']; verifyTurnstile?: Deps['verifyTurnstile']; allow?: Deps['allow'] } = {}) {
  return {
    send: vi.fn<Deps['send']>(over.send ?? (async () => {})),
    verifyTurnstile: vi.fn<Deps['verifyTurnstile']>(over.verifyTurnstile ?? (async () => true)),
    allow: over.allow,
    now: () => NOW,
  };
}

async function call(request: Request, d = deps(), e = env) {
  const res = await handleContact(request, e, d);
  const body = res.status === 405 ? null : ((await res.json()) as { ok: boolean; error?: string });
  return { res, body, d };
}

function decode(raw: string) {
  const [head = '', b64 = ''] = raw.split('\r\n\r\n');
  const bytes = Uint8Array.from(atob(b64.replace(/\r\n/g, '')), (c) => c.charCodeAt(0));
  return { head, text: new TextDecoder().decode(bytes) };
}

describe('handleContact', () => {
  it('envoie le message et ne confirme qu’après l’envoi', async () => {
    const { res, body, d } = await call(req(valid));
    expect(res.status).toBe(200);
    expect(body).toEqual({ ok: true });
    expect(d.send).toHaveBeenCalledOnce();
    const [from, to, raw] = d.send.mock.calls[0]!;
    expect(from).toBe('formulaire@elixyre.fr');
    expect(to).toBe('destinataire@example.com');
    const { head, text } = decode(raw);
    expect(head).toContain('Reply-To: camille@example.com');
    expect(head).toMatch(/^Subject: =\?UTF-8\?B\?/m);
    expect(text).toContain('Type de projet : Système agentique');
    expect(text).toContain('Entreprise : Atelier Éole');
    expect(text).toContain('relier le résultat à notre CRM');
    expect(text).toContain('Budget indicatif : 25 000 à 50 000 €');
    expect(text).toContain('Calendrier : (non précisé)');
    expect(text).toContain('Langue de la page : français');
  });

  it('indique la langue de la page, sans refuser une valeur inconnue', async () => {
    for (const [langue, attendu] of [['en', 'anglais'], ['xx', 'français']] as const) {
      const { res, d } = await call(req({ ...valid, langue }));
      expect(res.status).toBe(200);
      expect(decode(d.send.mock.calls[0]![2]).text).toContain(`Langue de la page : ${attendu}`);
    }
  });

  it('signale l’échec d’envoi au lieu de simuler un succès', async () => {
    const d = deps({ send: vi.fn(async () => Promise.reject(new Error('refusé'))) });
    const { res, body } = await call(req(valid), d);
    expect(res.status).toBe(502);
    expect(body).toEqual({ ok: false, error: 'send' });
  });

  it('répond 503 si l’envoi n’est pas configuré', async () => {
    const { res, body, d } = await call(req(valid), deps(), { ...env, CONTACT_TO: undefined });
    expect(res.status).toBe(503);
    expect(body?.error).toBe('unavailable');
    expect(d.send).not.toHaveBeenCalled();
  });

  it('refuse les autres méthodes et origines', async () => {
    expect((await call(req(valid, { method: 'GET' }))).res.status).toBe(405);
    const extra = { ...env, ALLOWED_ORIGINS: 'https://www.elixyre.fr, http://localhost:3000' };
    expect((await call(req(valid, { origin: 'http://localhost:3000' }), deps(), extra)).res.status).toBe(200);
    expect((await call(req(valid, { origin: 'https://exemple.com' }))).res.status).toBe(403);
    expect((await call(req(valid, { origin: null }))).res.status).toBe(403);
  });

  it('refuse un corps illisible ou trop long', async () => {
    expect((await call(req('{pas du json'))).res.status).toBe(400);
    expect((await call(req(valid, { type: 'text/plain' }))).res.status).toBe(415);
    expect((await call(req({ ...valid, message: 'x'.repeat(30_000) }))).res.status).toBe(413);
    const annonce = req(valid);
    annonce.headers.set('content-length', '900000');
    expect((await call(annonce)).res.status).toBe(413);
  });

  it('écarte les robots : piège rempli, envoi trop rapide ou formulaire trop ancien', async () => {
    for (const body of [
      { ...valid, site_web: 'https://spam.example' },
      { ...valid, t: NOW - 500 },
      { ...valid, t: NOW - 2 * 24 * 60 * 60 * 1000 },
      { ...valid, t: undefined },
    ]) {
      const { res, body: out, d } = await call(req(body));
      expect(res.status).toBe(400);
      expect(out).toEqual({ ok: false, error: 'spam' });
      expect(d.send).not.toHaveBeenCalled();
    }
  });

  it('valide les champs côté serveur', async () => {
    const { res, body } = await call(req({ ...valid, email: 'pas-une-adresse', message: 'Court' }));
    expect(res.status).toBe(422);
    expect(body?.error).toBe('invalid');
    expect((await call(req({ ...valid, budget: 'gratuit' }))).res.status).toBe(422);
  });

  it('applique la limite de débit par adresse IP', async () => {
    const allow = vi.fn(async () => false);
    const { res, body, d } = await call(req(valid), deps({ allow }));
    expect(allow).toHaveBeenCalledWith('203.0.113.7');
    expect(res.status).toBe(429);
    expect(body?.error).toBe('rate');
    expect(d.send).not.toHaveBeenCalled();
  });

  it('exige un jeton Turnstile valide quand la clé secrète est définie', async () => {
    const e = { ...env, TURNSTILE_SECRET_KEY: 'secret' };
    expect((await call(req(valid), deps(), e)).res.status).toBe(403);
    const refuse = deps({ verifyTurnstile: vi.fn(async () => false) });
    expect((await call(req({ ...valid, turnstile: 'jeton' }), refuse, e)).res.status).toBe(403);
    const ok = deps();
    const { res } = await call(req({ ...valid, turnstile: 'jeton' }), ok, e);
    expect(res.status).toBe(200);
    expect(ok.verifyTurnstile).toHaveBeenCalledWith('jeton', 'secret', '203.0.113.7');
  });
});

describe('buildMessage', () => {
  it('empêche l’injection d’en-têtes', () => {
    expect(encodeWord('Objet\r\nBcc: victime@example.com')).not.toMatch(/[\r\n]/);
    expect(() =>
      buildMessage({
        from: { address: 'a@elixyre.fr' },
        to: 'b@example.com',
        replyTo: 'x@example.com\r\nBcc: victime@example.com',
        subject: 's',
        text: 't',
        date: new Date(NOW),
      }),
    ).toThrow();
  });

  it('produit des lignes de 76 caractères au plus', () => {
    const raw = buildMessage({
      from: { name: 'Formulaire elixyre.fr', address: 'a@elixyre.fr' },
      to: 'b@example.com',
      replyTo: 'c@example.com',
      subject: 'Demande',
      text: 'é'.repeat(500),
      date: new Date(NOW),
    });
    const body = raw.split('\r\n\r\n')[1]!;
    expect(body.split('\r\n').every((l) => l.length <= 76)).toBe(true);
    expect(raw).toContain('Date: Sun, 06 Dec 2026 10:00:00 +0000');
  });
});
