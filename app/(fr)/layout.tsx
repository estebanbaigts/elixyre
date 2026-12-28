import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Document } from '@/components/site/Document';
import { site } from '@/content/site';
import '@/app/globals.css';

export { viewport } from '@/components/site/Document';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  authors: [{ name: site.founder }],
  creator: site.founder,
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <Document locale="fr">{children}</Document>;
}
