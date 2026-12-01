import { pageMetadata } from '@/lib/site-metadata';

export const metadata = pageMetadata('/read');

export default function ReadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
