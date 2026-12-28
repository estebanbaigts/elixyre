import { dictionary } from '@/content';
import { site } from '@/content/site';
import type { Locale } from '@/lib/routes';
import { LiquidLayer } from '@/components/liquid/Liquid';
import { ContactForm } from './ContactForm';

export function ContactSection({ locale }: { locale: Locale }) {
  const { home, form } = dictionary(locale);
  const t = home.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-[min(1.4vw,20px)] pb-[min(1.4vw,20px)]">
      <div className="bg-wash relative grid gap-x-10 gap-y-10 rounded-[clamp(28px,3.4vw,48px)] py-[clamp(48px,6vw,92px)] px-[calc(var(--gutter)-min(1.4vw,20px))] lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-5">
          <h2 id="contact-title" className="title">
            {t.title}
          </h2>
          <p className="lead mt-5 text-[clamp(20px,1.8vw,26px)]">{t.lead}</p>
          <p className="mt-2 text-ink-2">{t.reply}</p>
          <div className="mt-8">
              <h3 className="label">{t.directTitle}</h3>
              <p className="mt-3">
                <a href={`mailto:${site.email}`} className="lnk [overflow-wrap:anywhere]">
                  {site.email}
                </a>
              </p>
              <p className="mt-2">
                <a href={site.phone.href} className="lnk">
                  {locale === 'fr' ? site.phone.display : site.phone.international}
                </a>
              </p>
          </div>
          <div className="contact-liquid">
            <LiquidLayer scene="contact" />
          </div>
        </div>
        <div className="contact-panel lg:col-span-7">
          <ContactForm locale={locale} t={form} />
        </div>
      </div>
    </section>
  );
}
