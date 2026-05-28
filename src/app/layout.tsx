import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans, Montserrat } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Script from 'next/script'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-body',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['900'],
  variable: '--font-montserrat',
  display: 'swap',
})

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
        url: 'https://fiahoustonhamilton.com/images/og-image.webp',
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
    images: ['https://fiahoustonhamilton.com/images/og-image.webp'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"  data-scroll-behavior="smooth" 
      className={`${cormorantGaramond.variable} ${dmSans.variable} ${montserrat.variable}`}
    >
      <head />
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
  )
}