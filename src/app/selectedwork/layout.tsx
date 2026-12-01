import { pageMetadata } from '@/lib/site-metadata';

export const metadata = pageMetadata('/selectedwork');

export default function SelectedWorkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}