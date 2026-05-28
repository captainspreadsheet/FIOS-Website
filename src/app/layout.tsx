import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Figure It Out with Fia',
  description: 'Thinking. Communication. Creative Direction.',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Figure It Out with Fia',
    description: 'Thinking. Communication. Creative Direction.',
    url: 'https://fiahoustonhamilton.com',
    siteName: 'Figure It Out with Fia',
    images: [
      {
        url: 'https://fiahoustonhamilton.com/images/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Figure It Out with Fia',
    description: 'Thinking. Communication. Creative Direction.',
    images: ['https://fiahoustonhamilton.com/images/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;700&family=Montserrat:wght@900&display=swap"
          rel="stylesheet"
          
        />
      </head>
      <body style={{ backgroundColor: 'var(--cream)' }}>
        <Navigation />
        <main>{children}</main>
        <Footer />
        <Script src="https://api.satorifunnels.co/js/form_embed.js" strategy="lazyOnload" />
        <Script
  src="https://www.googletagmanager.com/gtag/js?id=G-K94B9E4WM3"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-K94B9E4WM3');
  `}
</Script>
      </body>
    </html>
  );
}