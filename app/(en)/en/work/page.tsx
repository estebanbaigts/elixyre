import { WorkIndex } from '@/components/work/WorkIndex';
import { dictionary } from '@/content';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ locale: 'en', ...dictionary('en').workIndex.meta, paths: routes.work });

export default function Page() {
  return <WorkIndex locale="en" />;
}
