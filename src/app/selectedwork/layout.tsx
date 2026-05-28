import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Selected Work - Figure It Out with Fia',
  description: 'Campaign concepts, AI production, and creative direction work.',
};

export default function SelectedWorkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}