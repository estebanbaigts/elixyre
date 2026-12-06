import type { MetadataRoute } from 'next';
import { cases } from '@/content/cases';
import { site } from '@/content/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', ...cases.map((c) => `/realisations/${c.project.slug}`), '/mentions-legales', '/confidentialite'];
  return pages.map((path) => ({
    url: new URL(path, site.url).href,
    changeFrequency: path === '/' ? 'monthly' : 'yearly',
    priority: path === '/' ? 1 : path.startsWith('/realisations') ? 0.8 : 0.3,
  }));
}
