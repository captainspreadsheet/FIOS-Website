import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services - Figure It Out with Fia',
  description: 'Creative direction, AI production, and brand strategy for founders and creators.',
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}