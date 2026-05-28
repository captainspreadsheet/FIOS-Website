import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resources - Figure It Out with Fia',
  description: 'Tools, guides, and frameworks for working creatively with AI.',
};

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}