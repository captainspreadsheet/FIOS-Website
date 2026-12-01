import { pageMetadata } from '@/lib/site-metadata';

export const metadata = pageMetadata('/services');

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
