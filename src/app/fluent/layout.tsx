import { pageMetadata } from '@/lib/site-metadata';

export const metadata = pageMetadata('/fluent');

export default function FluentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
