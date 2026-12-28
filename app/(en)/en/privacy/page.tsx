import { LegalPage } from '@/components/legal/LegalPage';
import { site, turnstileEnabled } from '@/content/site';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  locale: 'en',
  title: 'Privacy | Elixyre',
  description: 'What data elixyre.fr processes, why, for how long, and how to exercise your rights.',
  paths: routes.privacy,
});

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy"
      updated="Updated 28 December 2026"
      intro={
        <p>
          This site does not measure its audience and contains no advertising trackers. The only personal data processed is
          what you send through the contact form.
        </p>
      }
    >
      <h2>Data controller</h2>
      <p>
        {site.founder}, sole trader in France, operating under the name {site.name}. Contact:{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Contact form</h2>
      <h3>Data collected</h3>
      <p>
        Your name, email address, type of project and the description of your need. If you provide them: your company name,
        an indicative budget and a timeline.
      </p>
      <h3>Purpose and legal basis</h3>
      <p>
        This information is used only to answer your request and, if you wish, to prepare a proposal. The processing is
        based on steps taken at your request before entering into a contract (Article 6(1)(b) GDPR). It is never sold, nor
        used for automated prospecting.
      </p>
      <h3>Delivery and retention</h3>
      <p>
        The site does not store your answers: they are checked, then sent by email to {site.founder}. They are kept in that
        mailbox while the request is handled and for no more than three years after the last exchange, then deleted.
      </p>
      <h3>Protection against abuse</h3>
      <p>
        To limit automated submissions, the number of requests is limited per IP address. The address is used at the time
        of sending and is not stored by the site (legitimate interest in protecting the service, Article 6(1)(f) GDPR).
        {turnstileEnabled && (
          <>
            {' '}
            The form also uses Cloudflare Turnstile, which analyses technical information about your browser and connection
            to tell a person from a robot.
          </>
        )}
      </p>

      <h2>Service providers</h2>
      <ul>
        <li>
          <strong>Cloudflare, Inc.</strong> hosts the site and routes the form’s emails
          {turnstileEnabled ? ', and provides the Turnstile check' : ''} (
          <a href="https://www.cloudflare.com/privacypolicy/">privacy policy</a>).
        </li>
        <li>
          <strong>Google</strong> provides the Gmail mailbox in which requests are received (
          <a href="https://policies.google.com/privacy?hl=en">privacy policy</a>).
        </li>
      </ul>
      <p>
        These companies are based in the United States, so data may be processed outside the European Union, under the
        safeguards set out in their terms (European Commission standard contractual clauses, EU–US Data Privacy Framework).
      </p>

      <h2>Cookies</h2>
      <p>
        The site sets no analytics, advertising or social network cookies, so no consent banner is needed. Fonts, images and
        scripts are served by the site itself. Cloudflare may set a strictly necessary security cookie (for example{' '}
        <code>__cf_bm</code>, used to detect robots); this type of cookie is exempt from consent.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to access, correct, erase or restrict the processing of your data, object to it, or request its
        portability. Write to <a href={`mailto:${site.email}`}>{site.email}</a>: you will receive an answer within one month.
      </p>
      <p>
        If you believe your rights are not respected, you can lodge a complaint with the French data protection authority,
        the CNIL (<a href="https://www.cnil.fr/en">cnil.fr</a>).
      </p>
    </LegalPage>
  );
}
