import './globals.css'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import MotionProvider from '@/components/MotionProvider'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Chatbot from '@/components/Chatbot'
import SiteBackground from '@/components/SiteBackground'
import JsonLd from '@/components/JsonLd'
import { profile, site } from '@/lib/data'
import { siteJsonLd } from '@/lib/seo'

const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${profile.name}` },
  description: site.description,
  applicationName: profile.name,
  keywords: site.keywords,
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  publisher: profile.company,
  category: 'technology',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: profile.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
    firstName: profile.firstName,
    lastName: profile.lastName,
    username: 'zaid-ashfaq',
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
  // Paste the verification codes from Google Search Console / Bing Webmaster Tools into .env
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '9aV_NTgG67MslmHtZPD2UDRfnxpiPQ7G30BEJM-s7mk',
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={siteJsonLd()} />
        <MotionProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-ink">
            Skip to content
          </a>
          <SiteBackground />
          <Header />
          <main id="main" className="relative overflow-x-clip">
            {children}
          </main>
          <Footer />
          <Chatbot />
        </MotionProvider>
      </body>
    </html>
  )
}
