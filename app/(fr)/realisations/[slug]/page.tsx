import { CasePage } from '@/components/work/CasePage';
import { caseStudy } from '@/content/work';
import { casePath, caseSlugs, type CaseSlug } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: CaseSlug }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMetadata({
    locale: 'fr',
    ...caseStudy('fr', slug).meta,
    paths: { fr: casePath('fr', slug), en: casePath('en', slug) },
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <CasePage slug={slug} locale="fr" />;
}
