import { pageMetadata } from '@/lib/site-metadata';

export const metadata = pageMetadata('/resources');

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}