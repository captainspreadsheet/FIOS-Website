import { pageMetadata } from '@/lib/site-metadata';

export const metadata = pageMetadata('/contact');

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}