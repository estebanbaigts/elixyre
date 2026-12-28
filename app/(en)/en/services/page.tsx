import { Services } from '@/components/services/Services';
import { dictionary } from '@/content';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ locale: 'en', ...dictionary('en').services.meta, paths: routes.services });

export default function Page() {
  return <Services locale="en" />;
}
