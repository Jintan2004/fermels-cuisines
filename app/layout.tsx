import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import { siteUrl } from '@/lib/site-url'

const siteTitle = "Fermel's Cuisine | Good Food, Gathered Around"
const siteDescription =
  "Fermel's Cuisine is a Filipino family kitchen with branches in Commonwealth, Batasan, Visayas Avenue, and Camarin. Browse the menu with prices, group feast packages, and find your nearest branch."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Fermel's Cuisine",
  },
  description: siteDescription,
  icons: {
    icon: [{ url: '/icon-32x32.png', type: 'image/png', sizes: '32x32' }],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    siteName: "Fermel's Cuisine",
    locale: 'en_PH',
    images: [
      {
        url: '/images/og.jpg',
        width: 1200,
        height: 630,
        alt: "Fermel's Cuisine — Good food, gathered around.",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/images/og.jpg'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8f5ec',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body id="top" className="font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {/* Analytics runs on Vercel deployments; the script 404s on other hosts. */}
        {process.env.NODE_ENV === 'production' && process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
