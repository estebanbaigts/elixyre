import { site } from '@/content/site';
import { ContactForm } from './ContactForm';
import { SectionHead } from './SectionHead';
import './contact.css';

const next = [
  'Nous lisons votre demande et revenons vers vous par e-mail.',
  'Un premier échange pour préciser le besoin, les délais et les contraintes.',
  'Une proposition écrite, sur devis.',
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="band bg-tile">
      <div className="wrap">
        <SectionHead
          id="contact-title"
          eyebrow="Contact"
          title="Vous avez un projet en tête ?"
          muted="Construisons-le."
          lead="Décrivez votre besoin en quelques lignes. Site, outil métier, automatisation ou un peu de tout : nous revenons vers vous pour en parler."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="tile bg-paper p-6 sm:p-8 md:p-12 lg:col-span-8" data-reveal>
            <ContactForm />
          </div>
          <aside
            className="grid content-start gap-6 sm:grid-cols-2 lg:sticky lg:top-24 lg:col-span-4 lg:grid-cols-1 lg:self-start"
            aria-label="Autres moyens de contact"
          >
            <div className="tile bg-paper p-8" data-reveal>
              <h3 className="text-[15px] font-semibold text-ink-2">Par e-mail</h3>
              <a href={`mailto:${site.email}`} className="contact-direct">
                {site.email}
              </a>
            </div>
            <div className="tile bg-paper p-8" data-reveal>
              <h3 className="text-[15px] font-semibold text-ink-2">Par téléphone</h3>
              <a href={site.phone.href} className="contact-direct">
                {site.phone.display}
              </a>
            </div>
            <div className="tile bg-paper p-8 sm:col-span-2 lg:col-span-1" data-reveal>
              <h3 className="text-[15px] font-semibold text-ink-2">Et ensuite ?</h3>
              <ol className="contact-next">
                {next.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
