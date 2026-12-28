'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { Dictionary } from '@/content';
import { site } from '@/content/site';
import { contactSchema, fieldErrors, MIN_FILL_MS, type ContactField, type FieldErrorCode } from '@/lib/contact-schema';
import { routes, type Locale } from '@/lib/routes';
import { mountTurnstile, resetTurnstile, TURNSTILE_KEY, turnstileToken, type Widget } from './turnstile';
import './contact.css';

type Copy = Dictionary['form'];
type Values = Record<ContactField, string>;
type Errors = Partial<Record<ContactField, FieldErrorCode>>;
type Status = { kind: 'idle' | 'sending' } | { kind: 'sent'; email: string } | { kind: 'error'; code: string };

const EMPTY: Values = { nom: '', email: '', entreprise: '', type: '', message: '', budget: '', calendrier: '' };
const REQUIRED = ['nom', 'email', 'type', 'message'] as const;
const TIMEOUT_MS = 15_000;

const validate = (values: Values): Errors => {
  const result = contactSchema.safeParse(values);
  return result.success ? {} : fieldErrors(result.error);
};

export function ContactForm({ locale, t }: { locale: Locale; t: Copy }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [trap, setTrap] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const shownAt = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const sentTitle = useRef<HTMLHeadingElement>(null);
  const captchaBox = useRef<HTMLDivElement>(null);
  const captcha = useRef<Widget | null>(null);

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status.kind === 'sent') sentTitle.current?.focus();
  }, [status.kind]);

  // Un bouton de la page peut choisir le type de projet, par exemple « Demander un audit ».
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const type = (e.target as Element).closest<HTMLElement>('[data-project-type]')?.dataset.projectType;
      if (!type) return;
      setValues((v) => ({ ...v, type }));
      setErrors((found) => ({ ...found, type: undefined }));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Avancée lue par le liquide de la section : un chiffre par champ obligatoire, 1 quand il est valable.
  useEffect(() => {
    const found = validate(values);
    const filled = REQUIRED.map((f) => (values[f] && !found[f] ? 1 : 0)).join('');
    document.getElementById('contact')!.dataset.filled = filled;
  }, [values]);

  const set = (field: ContactField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (tried || errors[field]) setErrors((e) => ({ ...e, [field]: validate(next)[field] }));
  };

  const check = (field: ContactField) => {
    if (values[field]) setErrors((e) => ({ ...e, [field]: validate(values)[field] }));
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status.kind === 'sending') return;
    setTried(true);
    const found = validate(values);
    setErrors(found);
    // Le premier champ fautif, dans l’ordre de la page, reçoit le focus.
    const first = (Object.keys(EMPTY) as ContactField[]).find((f) => found[f]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      setStatus({ kind: 'idle' });
      return;
    }

    setStatus({ kind: 'sending' });
    // Un formulaire laissé ouvert plus d’une journée repart d’un horodatage neuf.
    if (Date.now() - shownAt.current > 23 * 3600_000) shownAt.current = Date.now() - MIN_FILL_MS;
    const wait = MIN_FILL_MS - (Date.now() - shownAt.current);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));

    const token = TURNSTILE_KEY ? await turnstileToken(captchaBox.current, captcha, locale) : undefined;
    if (TURNSTILE_KEY && !token) {
      setStatus({ kind: 'error', code: 'captcha' });
      return;
    }

    const code = await send({ ...values, site_web: trap, t: shownAt.current, langue: locale, turnstile: token });
    resetTurnstile(captcha.current);
    setStatus(code === 'ok' ? { kind: 'sent', email: values.email.trim() } : { kind: 'error', code });
  }

  const restart = () => {
    setValues(EMPTY);
    setErrors({});
    setTried(false);
    shownAt.current = Date.now();
    setStatus({ kind: 'idle' });
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[name="nom"]')?.focus());
  };

  if (status.kind === 'sent') {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center" role="status">
        <h3 ref={sentTitle} tabIndex={-1} className="sub outline-none">
          {t.sentTitle}
        </h3>
        <p className="mt-4 max-w-[520px] text-ink-2">
          {t.sentBefore} <b className="font-semibold text-ink [overflow-wrap:anywhere]">{status.email}</b>. {t.sentAfter}
        </p>
        <button type="button" className="btn btn-sm btn-line mt-8" onClick={restart}>
          {t.again}
        </button>
      </div>
    );
  }

  const sending = status.kind === 'sending';
  const bind = { t, values, errors, set, check };

  return (
    <form
      ref={form}
      noValidate
      onSubmit={onSubmit}
      onFocus={TURNSTILE_KEY ? () => mountTurnstile(captchaBox.current, captcha, locale) : undefined}
      aria-busy={sending}
      className="grid gap-5 sm:grid-cols-2"
    >
      <TextField {...bind} field="nom" autoComplete="name" maxLength={120} required />
      <TextField {...bind} field="email" type="email" autoComplete="email" maxLength={200} required />
      <TextField {...bind} field="entreprise" autoComplete="organization" maxLength={160} />
      <SelectField {...bind} field="type" options={t.types} required />

      <Field {...bind} field="message" className="sm:col-span-2" hint={t.messageHint} required>
        {(props) => <textarea {...props} rows={4} maxLength={5000} />}
      </Field>

      <SelectField {...bind} field="budget" options={t.budgets} />
      <SelectField {...bind} field="calendrier" options={t.timelines} />

      {/* Piège à robots : invisible et ignoré par les personnes, rempli par certains robots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="contact-site-web">{t.trap}</label>
        <input id="contact-site-web" name="site_web" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>

      {TURNSTILE_KEY && <div ref={captchaBox} className="sm:col-span-2" />}

      {status.kind === 'error' && (
        <div className="contact-alert sm:col-span-2" role="alert">
          <p className="font-semibold text-ink">{t.failures[status.code as keyof Copy['failures']] ?? t.failures.other}</p>
          <p className="mt-1">
            {t.fallback}{' '}
            <a href={mailto(t, values)} className="font-medium text-blue underline underline-offset-3 [overflow-wrap:anywhere]">
              {site.email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center">
        {/* aria-disabled plutôt que disabled : le bouton garde le focus pendant l’envoi. */}
        <button type="submit" className="btn flex-none" aria-disabled={sending || undefined}>
          {sending ? t.sending : t.send}
        </button>
        <p className="text-[15px] leading-normal text-ink-2">
          {t.privacyNote}{' '}
          <Link href={routes.privacy[locale]} className="underline underline-offset-3 hover:text-ink">
            {t.privacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}

/** Envoie la demande ; renvoie « ok » seulement si le serveur confirme l’envoi, sinon un code d’erreur. */
async function send(payload: Record<string, unknown>): Promise<string> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    return res.ok && data?.ok === true ? 'ok' : (data?.error ?? 'other');
  } catch {
    return 'other';
  }
}

type Shared = {
  t: Copy;
  field: ContactField;
  values: Values;
  errors: Errors;
  set: (field: ContactField, value: string) => void;
  check: (field: ContactField) => void;
  required?: boolean;
  className?: string;
  hint?: string;
};

type ControlProps = {
  id: string;
  name: string;
  className: string;
  value: string;
  required?: boolean;
  onChange: (e: { target: { value: string } }) => void;
  onBlur: () => void;
  'aria-invalid'?: true;
  'aria-describedby'?: string;
};

/** Étiquette, aide, contrôle et message d’erreur, reliés pour les lecteurs d’écran. */
function Field({ t, field, values, errors, set, check, required, className, hint, children }: Shared & { children: (props: ControlProps) => ReactNode }) {
  const id = `contact-${field}`;
  const error = errors[field];
  const describedBy = [hint && `${id}-aide`, error && `${id}-erreur`].filter(Boolean).join(' ');
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {t[field]}
        {!required && <span className="font-normal text-ink-2"> ({t.optional})</span>}
      </label>
      {hint && (
        <p id={`${id}-aide`} className="mb-2 text-[15px] text-ink-2">
          {hint}
        </p>
      )}
      {children({
        id,
        name: field,
        className: 'field',
        value: values[field],
        required,
        onChange: (e) => set(field, e.target.value),
        onBlur: () => check(field),
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy || undefined,
      })}
      {error && (
        <p id={`${id}-erreur`} className="mt-2 text-[15px] font-medium text-danger">
          {t.errors[error]}
        </p>
      )}
    </div>
  );
}

function TextField({ type = 'text', autoComplete, maxLength, ...shared }: Shared & { type?: 'text' | 'email'; autoComplete: string; maxLength: number }) {
  return (
    <Field {...shared}>
      {(props) => <input {...props} type={type} autoComplete={autoComplete} maxLength={maxLength} spellCheck={type === 'email' ? false : undefined} />}
    </Field>
  );
}

function SelectField({ options, ...shared }: Shared & { options: Record<string, string> }) {
  return (
    <Field {...shared}>
      {(props) => (
        <select {...props}>
          <option value="">{shared.required ? shared.t.errors.type.replace(/\.$/, '') : shared.t.choose}</option>
          {Object.entries(options).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

/** Lien de secours : un e-mail déjà rempli avec les réponses du formulaire. */
function mailto(t: Copy, v: Values) {
  const type = t.types[v.type as keyof Copy['types']];
  const lines = [v.nom, v.entreprise, v.message && `\n${v.message.slice(0, 1500)}`].filter(Boolean);
  const subject = type ? `${t.mailSubject} (${type})` : t.mailSubject;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
