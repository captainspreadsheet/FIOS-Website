import { pageMetadata } from '@/lib/site-metadata';

export const metadata = pageMetadata('/');

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
