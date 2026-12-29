// Worker Cloudflare d’elixyre.fr : sert le site statique (dossier out/) et traite le formulaire.
import { EmailMessage } from 'cloudflare:email';
import { handleContact, verifyTurnstile, type ContactEnv } from './contact';

type Env = ContactEnv & {
  ASSETS: Fetcher;
  /** Liaison Email Routing (send_email) vers l’adresse de destination vérifiée. */
  CONTACT_EMAIL?: SendEmail;
  /** Limite de débit (facultative) : 5 demandes par minute et par adresse IP. */
  CONTACT_LIMITER?: RateLimit;
};

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    // Next.js nomme certains fichiers de navigation avec « ! » et « $ » (ex. __next.!KGZyKQ.txt).
    // Le service de fichiers redirige toute autre écriture vers la sienne (« ! » et « %24 ») ; si un
    // intermédiaire réécrit l’adresse, la redirection boucle. On demande donc directement sa forme.
    const path = url.pathname.replaceAll('%21', '!').replaceAll('$', '%24');
    if (path !== url.pathname) {
      url.pathname = path;
      return env.ASSETS.fetch(new Request(url, request));
    }
    if (url.pathname === '/api/contact') {
      return handleContact(request, env, {
        send: async (from, to, raw) => {
          if (!env.CONTACT_EMAIL) throw new Error('Liaison CONTACT_EMAIL absente');
          await env.CONTACT_EMAIL.send(new EmailMessage(from, to, raw));
        },
        verifyTurnstile,
        allow: env.CONTACT_LIMITER
          ? async (key) => (await env.CONTACT_LIMITER!.limit({ key })).success
          : undefined,
      });
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
