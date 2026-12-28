import { WorkIndex } from '@/components/work/WorkIndex';
import { dictionary } from '@/content';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ locale: 'fr', ...dictionary('fr').workIndex.meta, paths: routes.work });

export default function Page() {
  return <WorkIndex locale="fr" />;
}
