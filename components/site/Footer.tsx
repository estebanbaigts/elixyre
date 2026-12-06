import Link from 'next/link';
import { site } from '@/content/site';

const columns = [
  {
    title: 'Expertises',
    links: [
      { href: '/#expertises', label: 'Création web' },
      { href: '/#expertises', label: 'Automatisation et IA' },
      { href: '/#expertises', label: 'Développement sur mesure' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/#realisations', label: 'Réalisations' },
      { href: '/#methode', label: 'Méthode' },
      { href: '/#a-propos', label: 'À propos' },
      { href: '/#faq', label: 'Questions fréquentes' },
    ],
  },
  {
    title: 'Contact',
    wide: true,
    links: [
      { href: `mailto:${site.email}`, label: site.email },
      { href: site.phone.href, label: site.phone.display },
      { href: '/#contact', label: 'Formulaire' },
    ],
  },
  {
    title: 'Informations',
    links: [
      { href: '/mentions-legales', label: 'Mentions légales' },
      { href: '/confidentialite', label: 'Confidentialité' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-tile pt-14 pb-10 text-[13px] text-ink-2">
      <div className="wrap">
        <p className="border-b border-[#ddd1c2] pb-7 text-[15px] text-ink">{site.tagline}</p>
        <div className="grid grid-cols-2 gap-6 py-7 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title} className={'wide' in col ? 'col-span-2 md:col-span-1' : undefined}>
              <h2 className="mb-2.5 text-[13px] font-semibold text-ink">{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith('/') ? (
                      <Link href={l.href} className="block py-1 [overflow-wrap:anywhere] hover:text-ink hover:underline">
                        {l.label}
                      </Link>
                    ) : (
                      <a href={l.href} className="block py-1 [overflow-wrap:anywhere] hover:text-ink hover:underline">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-[#ddd1c2] pt-5">
          <p>
            © {new Date().getFullYear()} {site.name} · SIRET {site.legal.siret}
          </p>
          <p>Conçu et développé par {site.name}.</p>
        </div>
      </div>
    </footer>
  );
}
