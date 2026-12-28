import { Home } from '@/components/home/Home';
import { dictionary } from '@/content';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ locale: 'en', ...dictionary('en').home.meta, paths: routes.home });

export default function Page() {
  return <Home locale="en" />;
}
