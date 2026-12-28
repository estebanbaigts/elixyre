// Traitement d’une demande de contact. Aucun message n’est stocké : il est validé,
// puis transmis par e-mail ; la réponse ne dit « envoyé » que si l’envoi a réussi.
import { budgets, contactSchema, envelopeSchema, MIN_FILL_MS, projectTypes, timelines, type Contact } from '../lib/contact-schema';
import { buildMessage } from './mime';

export type ContactEnv = {
  /** Origines autorisées en plus du site lui-même, séparées par des virgules. */
  ALLOWED_ORIGINS?: string;
  /** Adresse d’expédition, sur le domaine (Email Routing l’exige). */
  CONTACT_FROM?: string;
  /** Destinataire des demandes. */
  CONTACT_TO?: string;
  /** Secret Turnstile : s’il est défini, le jeton devient obligatoire. */
  TURNSTILE_SECRET_KEY?: string;
};

export type Deps = {
  /** Envoie le message MIME brut ; lève une erreur en cas d’échec. */
  send: (from: string, to: string, raw: string) => Promise<void>;
  /** Vérifie un jeton Turnstile auprès de Cloudflare. */
  verifyTurnstile: (token: string, secret: string, ip: string | null) => Promise<boolean>;
  /** Limite de débit par adresse IP ; renvoie false si la limite est atteinte. */
  allow?: (key: string) => Promise<boolean>;
  now?: () => number;
};

const MAX_BODY = 20_000;
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

type ErrorCode = 'origin' | 'format' | 'invalid' | 'spam' | 'rate' | 'captcha' | 'unavailable' | 'send';

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const fail = (status: number, error: ErrorCode, extra: Record<string, unknown> = {}) =>
  json(status, { ok: false, error, ...extra });

export async function handleContact(request: Request, env: ContactEnv, deps: Deps): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { allow: 'POST' } });
  }

  // Le formulaire est servi par le même Worker : seules les requêtes émises depuis le site sont acceptées.
  const allowed = (env.ALLOWED_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean);
  allowed.push(new URL(request.url).origin);
  const origin = request.headers.get('origin');
  if (!origin || !allowed.includes(origin)) return fail(403, 'origin');

  if (!(request.headers.get('content-type') ?? '').includes('application/json')) return fail(415, 'format');
  // Une taille annoncée trop grande est refusée avant de lire le corps.
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return fail(413, 'format');
  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail(413, 'format');

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, 'format');
  }

  const envelope = envelopeSchema.safeParse(body);
  if (!envelope.success) return fail(400, 'spam');
  const now = (deps.now ?? Date.now)();
  const elapsed = now - envelope.data.t;
  if (envelope.data.site_web || elapsed < MIN_FILL_MS || elapsed > MAX_AGE_MS) return fail(400, 'spam');

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return fail(422, 'invalid');

  const ip = request.headers.get('cf-connecting-ip');
  if (deps.allow && !(await deps.allow(ip ?? 'inconnu'))) return fail(429, 'rate');

  if (env.TURNSTILE_SECRET_KEY) {
    const token = envelope.data.turnstile;
    if (!token || !(await deps.verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, ip))) return fail(403, 'captcha');
  }

  if (!env.CONTACT_FROM || !env.CONTACT_TO) return fail(503, 'unavailable');

  const message = buildMessage({
    from: { name: 'Formulaire elixyre.fr', address: env.CONTACT_FROM },
    to: env.CONTACT_TO,
    replyTo: parsed.data.email,
    subject: subjectFor(parsed.data),
    text: bodyFor(parsed.data, new Date(now), envelope.data.langue),
    date: new Date(now),
  });

  try {
    await deps.send(env.CONTACT_FROM, env.CONTACT_TO, message);
  } catch {
    return fail(502, 'send');
  }
  return json(200, { ok: true });
}

function subjectFor(c: Contact) {
  return `Nouvelle demande : ${projectTypes[c.type]} · ${c.nom}${c.entreprise ? ` (${c.entreprise})` : ''}`;
}

function bodyFor(c: Contact, date: Date, langue: 'fr' | 'en') {
  const when = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Europe/Paris' }).format(date);
  return [
    `Demande reçue le ${when} depuis le formulaire d’elixyre.fr.`,
    '',
    `Type de projet : ${projectTypes[c.type]}`,
    `Nom : ${c.nom}`,
    `E-mail : ${c.email}`,
    `Entreprise : ${c.entreprise || '(non précisée)'}`,
    `Budget indicatif : ${c.budget ? budgets[c.budget] : '(non précisé)'}`,
    `Calendrier : ${c.calendrier ? timelines[c.calendrier] : '(non précisé)'}`,
    `Langue de la page : ${langue === 'en' ? 'anglais' : 'français'}`,
    '',
    'Description du besoin :',
    '',
    c.message,
    '',
    '--',
    'Répondre à ce message écrit directement à la personne.',
  ].join('\n');
}

/** Vérification Turnstile côté serveur (https://developers.cloudflare.com/turnstile/get-started/server-side-validation/). */
export async function verifyTurnstile(token: string, secret: string, ip: string | null) {
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}
