import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans, Montserrat } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Script from 'next/script'
import { siteName, siteOrigin } from '@/lib/route-registry'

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
  metadataBase: new URL(siteOrigin),
  title: siteName,
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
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
      </body>
    </html>
  )
}