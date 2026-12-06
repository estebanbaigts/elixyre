'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Chevron } from '@/components/site/Icons';
import { site } from '@/content/site';
import {
  contactSchema,
  fieldErrors,
  MIN_FILL_MS,
  projectTypes,
  type ContactInput,
  type ProjectType,
} from '@/lib/contact-schema';

type Field = keyof ContactInput;
type Values = { type: ProjectType | ''; nom: string; email: string; entreprise: string; message: string };
type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent'; email: string }
  | { kind: 'error'; code: string };

const EMPTY: Values = { type: '', nom: '', email: '', entreprise: '', message: '' };
const ORDER: Field[] = ['type', 'nom', 'email', 'entreprise', 'message'];
const TIMEOUT_MS = 15_000;

/** Clé publique Turnstile : sans elle, le formulaire s’appuie sur le piège et le délai minimal. */
const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const ERRORS: Record<string, string> = {
  rate: 'Plusieurs demandes viennent de partir depuis votre connexion. Patientez une minute avant de réessayer.',
  captcha: 'La vérification anti-robot n’a pas abouti. Réessayez dans un instant.',
  spam: 'L’envoi a été bloqué par la protection anti-robot.',
  invalid: 'Certains champs n’ont pas été acceptés. Vérifiez-les, puis réessayez.',
};

export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [trap, setTrap] = useState('');
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const shownAt = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const doneTitle = useRef<HTMLHeadingElement>(null);
  const tsBox = useRef<HTMLDivElement>(null);
  const tsWidget = useRef<Widget | null>(null);
  const loadTurnstile = () => mountTurnstile(tsBox.current, tsWidget);

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status.kind === 'sent') doneTitle.current?.focus();
  }, [status.kind]);

  const validate = (v: Values) => {
    const r = contactSchema.safeParse(v);
    return r.success ? {} : fieldErrors(r.error);
  };

  const set = (field: Field, value: string) => {
    const next = { ...values, [field]: value } as Values;
    setValues(next);
    if (tried || errors[field]) setErrors((e) => ({ ...e, [field]: validate(next)[field] }));
  };

  const check = (field: Field) => {
    if (values[field]) setErrors((e) => ({ ...e, [field]: validate(values)[field] }));
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status.kind === 'sending') return;
    setTried(true);
    const found = validate(values);
    setErrors(found);
    const first = ORDER.find((f) => found[f]);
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

    const token = TURNSTILE_KEY ? await turnstileToken(tsBox.current, tsWidget) : undefined;
    if (TURNSTILE_KEY && !token) {
      setStatus({ kind: 'error', code: 'captcha' });
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let code = 'network';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...values, site_web: trap, t: shownAt.current, turnstile: token }),
        signal: controller.signal,
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && data?.ok === true) {
        setStatus({ kind: 'sent', email: values.email.trim() });
        return;
      }
      code = data?.error ?? 'unavailable';
    } catch {
      code = 'network';
    } finally {
      clearTimeout(timer);
      resetTurnstile(tsWidget.current);
    }
    setStatus({ kind: 'error', code });
  }

  const restart = () => {
    setValues(EMPTY);
    setErrors({});
    setTried(false);
    shownAt.current = Date.now();
    setStatus({ kind: 'idle' });
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[name="type"]')?.focus());
  };

  if (status.kind === 'sent') {
    return (
      <div className="contact-done" role="status">
        <span className="contact-done-mark" aria-hidden="true" />
        <h3 ref={doneTitle} tabIndex={-1} className="h3 mt-8">
          Merci, votre demande est bien partie.
        </h3>
        <p className="mt-4 max-w-[520px] text-ink-2">
          Nous vous répondons par e-mail à <b className="font-semibold text-ink">{status.email}</b>. Si rien ne vous
          parvient, pensez à vérifier vos courriers indésirables.
        </p>
        <button type="button" className="lnk mt-10 cursor-pointer" onClick={restart}>
          Envoyer une autre demande <Chevron />
        </button>
      </div>
    );
  }

  const sending = status.kind === 'sending';
  const describe = (field: Field, hint?: string) =>
    [hint, errors[field] ? `${field}-erreur` : null].filter(Boolean).join(' ') || undefined;

  return (
    <form ref={form} noValidate onSubmit={onSubmit} onFocus={TURNSTILE_KEY ? loadTurnstile : undefined} aria-busy={sending} className="contact-form">
      <fieldset>
        <legend className="field-label">Type de projet</legend>
        <div className="chips" data-invalid={errors.type ? '' : undefined}>
          {(Object.entries(projectTypes) as [ProjectType, string][]).map(([value, label]) => (
            <label key={value} className="chip">
              <input
                type="radio"
                name="type"
                value={value}
                checked={values.type === value}
                onChange={() => set('type', value)}
                aria-describedby={describe('type')}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <FieldError field="type" errors={errors} />
      </fieldset>

      <div className="grid gap-6 md:grid-cols-2">
        <Text field="nom" label="Nom" autoComplete="name" {...{ values, errors, set, check, describe }} />
        <Text
          field="email"
          label="Adresse e-mail"
          type="email"
          autoComplete="email"
          inputMode="email"
          {...{ values, errors, set, check, describe }}
        />
        <Text
          field="entreprise"
          label={
            <>
              Entreprise <span className="font-normal text-ink-2">(facultatif)</span>
            </>
          }
          autoComplete="organization"
          className="md:col-span-2"
          {...{ values, errors, set, check, describe }}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="field-label">
          Description du besoin
        </label>
        <p id="message-aide" className="field-hint">
          Quelques lignes suffisent : votre activité, ce que vous voulez construire, une échéance si vous en avez une.
        </p>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          maxLength={5000}
          className="field"
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
          onBlur={() => check('message')}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describe('message', 'message-aide')}
        />
        <FieldError field="message" errors={errors} />
      </div>

      {/* Piège à robots : invisible et ignoré par les personnes, rempli par certains robots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="contact-site-web">Laissez ce champ vide</label>
        <input
          id="contact-site-web"
          name="site_web"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>

      {TURNSTILE_KEY && <div ref={tsBox} />}

      {status.kind === 'error' && (
        <div className="contact-alert" role="alert">
          <p className="font-semibold text-ink">{ERRORS[status.code] ?? 'Votre demande n’a pas pu être envoyée.'}</p>
          <p className="mt-1">
            Vos réponses sont conservées ci-dessus. Vous pouvez réessayer, ou nous écrire directement à{' '}
            <a href={mailto(values)} className="font-medium text-accent underline underline-offset-3">
              {site.email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        {/* aria-disabled plutôt que disabled : le bouton garde le focus pendant l’envoi. */}
        <button type="submit" className="btn" aria-disabled={sending || undefined}>
          {sending ? 'Envoi en cours…' : 'Envoyer la demande'}
        </button>
        <p className="text-sm text-ink-2 md:max-w-[340px] md:text-right">
          Vos réponses servent uniquement à vous répondre : elles nous sont transmises par e-mail, sans être
          conservées sur le site.{' '}
          <a href="/confidentialite" className="underline underline-offset-3 hover:text-ink">
            Confidentialité
          </a>
        </p>
      </div>
    </form>
  );
}

type TextProps = {
  field: 'nom' | 'email' | 'entreprise';
  label: ReactNode;
  type?: string;
  autoComplete: string;
  inputMode?: 'email';
  className?: string;
  values: Values;
  errors: Partial<Record<Field, string>>;
  set: (field: Field, value: string) => void;
  check: (field: Field) => void;
  describe: (field: Field, hint?: string) => string | undefined;
};

function Text({ field, label, type = 'text', autoComplete, inputMode, className, values, errors, set, check, describe }: TextProps) {
  const id = `contact-${field}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input
        id={id}
        name={field}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        required={field !== 'entreprise'}
        maxLength={field === 'entreprise' ? 160 : field === 'email' ? 200 : 120}
        spellCheck={field === 'email' ? false : undefined}
        className="field"
        value={values[field]}
        onChange={(e) => set(field, e.target.value)}
        onBlur={() => check(field)}
        aria-invalid={errors[field] ? true : undefined}
        aria-describedby={describe(field)}
      />
      <FieldError field={field} errors={errors} />
    </div>
  );
}

function FieldError({ field, errors }: { field: Field; errors: Partial<Record<Field, string>> }) {
  if (!errors[field]) return null;
  return (
    <p id={`${field}-erreur`} className="field-error">
      {errors[field]}
    </p>
  );
}

/** Lien de secours : un e-mail déjà rempli avec les réponses du formulaire. */
function mailto(v: Values) {
  const subject = `Demande de projet${v.type ? ` : ${projectTypes[v.type]}` : ''}`;
  const body = [v.nom && `Nom : ${v.nom}`, v.entreprise && `Entreprise : ${v.entreprise}`, v.message && `\n${v.message.slice(0, 1500)}`]
    .filter(Boolean)
    .join('\n');
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/* Cloudflare Turnstile, chargé au premier focus dans le formulaire, seulement si une clé est configurée. */

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let script: Promise<TurnstileApi> | null = null;

function loadScript() {
  script ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile')));
    s.onerror = () => {
      script = null;
      reject(new Error('turnstile'));
    };
    document.head.append(s);
  });
  return script;
}

type Widget = { api: TurnstileApi; id: string; token: string };

function mountTurnstile(el: HTMLElement | null, holder: { current: Widget | null }) {
  if (!TURNSTILE_KEY || holder.current || !el) return;
  loadScript()
    .then((api) => {
      if (holder.current || !el.isConnected) return;
      const widget: Widget = { api, id: '', token: '' };
      widget.id = api.render(el, {
        sitekey: TURNSTILE_KEY,
        language: 'fr',
        appearance: 'interaction-only',
        callback: (t: string) => (widget.token = t),
        'expired-callback': () => (widget.token = ''),
        'error-callback': () => (widget.token = ''),
      });
      holder.current = widget;
    })
    .catch(() => {});
}

/** Attend le jeton quelques secondes : la vérification se fait en arrière-plan. */
async function turnstileToken(el: HTMLElement | null, holder: { current: Widget | null }) {
  mountTurnstile(el, holder);
  for (let i = 0; i < 40 && !holder.current?.token; i++) await new Promise((r) => setTimeout(r, 200));
  return holder.current?.token || undefined;
}

function resetTurnstile(widget: Widget | null) {
  if (!widget) return;
  widget.token = '';
  widget.api.reset(widget.id);
}
