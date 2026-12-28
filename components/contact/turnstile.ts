/* Cloudflare Turnstile, chargé au premier focus dans le formulaire, seulement si une clé est configurée. */

/** Clé publique : sans elle, le formulaire s’appuie sur le piège, le délai minimal et la limite de débit. */
export const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export type Widget = { api: TurnstileApi; id: string; token: string };
type Holder = { current: Widget | null };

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

export function mountTurnstile(el: HTMLElement | null, holder: Holder, language: string) {
  if (!TURNSTILE_KEY || holder.current || !el) return;
  loadScript()
    .then((api) => {
      if (holder.current || !el.isConnected) return;
      const widget: Widget = { api, id: '', token: '' };
      widget.id = api.render(el, {
        sitekey: TURNSTILE_KEY,
        language,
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
export async function turnstileToken(el: HTMLElement | null, holder: Holder, language: string) {
  mountTurnstile(el, holder, language);
  for (let i = 0; i < 40 && !holder.current?.token; i++) await new Promise((r) => setTimeout(r, 200));
  return holder.current?.token || undefined;
}

export function resetTurnstile(widget: Widget | null) {
  if (!widget) return;
  widget.token = '';
  widget.api.reset(widget.id);
}
