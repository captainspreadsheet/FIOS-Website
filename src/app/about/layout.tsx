import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About - Figure It Out with Fia',
  description: 'The person behind Figure It Out with Fia. Creative director based in Cornwall.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}