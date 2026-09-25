import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fluent',
};

export default function FluentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
