import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reconnect - Figure It Out with Fia',
  description: 'A creative reset for founders who have lost their direction.',
};

export default function ReconnectLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}