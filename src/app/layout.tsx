import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CookieBanner from '@/components/CookieBanner'
import PageTransition from '@/components/PageTransition'
import { SITE_URL } from '@/siteUrl'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  weight: 'variable',
  style: ['normal', 'italic'],
  axes: ['opsz'],
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['300', '400', '500', '600'],
})


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Nieuw Niveau — Ambulante begeleiding in Amersfoort, Utrecht Zuidoost en Hilversum',
    template: '%s — Nieuw Niveau',
  },
  description:
    'Nieuw Niveau biedt ambulante WMO-begeleiding in de regio\'s Amersfoort, Utrecht Zuidoost en Hilversum & Gooi. Individuele begeleiding voor volwassenen die vastlopen, thuis en op maat.',
  keywords: [
    'ambulante begeleiding',
    'ambulante begeleiding Amersfoort',
    'ambulante begeleiding Utrecht Zuidoost',
    'ambulante begeleiding Hilversum',
    'WMO begeleiding',
    'thuisbegeleiding GGZ',
    'PGB begeleiding',
    'bemoeizorg',
    'individuele begeleiding',
    'begeleiding Zeist De Bilt Bunnik Utrechtse Heuvelrug Wijk bij Duurstede',
    'begeleiding Soest Baarn Bunschoten',
    'begeleiding Gooi Laren Blaricum Gooise Meren',
    'zorgbegeleiding thuis',
  ],
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    siteName: 'Nieuw Niveau Begeleiding',
    title: 'Nieuw Niveau — Ambulante begeleiding in Amersfoort, Utrecht Zuidoost en Hilversum',
    description:
      'Individuele WMO-begeleiding voor volwassenen die vastlopen. Thuis, op jouw tempo, met jouw regie. Regio Amersfoort, Utrecht Zuidoost en Hilversum & Gooi.',
    images: [{ url: '/images/hero.jpeg', width: 1200, height: 630, alt: 'Nieuw Niveau Begeleiding' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nieuw Niveau — Ambulante begeleiding in Amersfoort, Utrecht Zuidoost en Hilversum',
    description: 'Individuele WMO-begeleiding voor volwassenen die vastlopen.',
    images: ['/images/hero.jpeg'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Nieuw Niveau Begeleiding',
    description: 'Ambulante WMO-begeleiding voor volwassenen in de regio\'s Amersfoort, Utrecht Zuidoost en Hilversum & Gooi.',
    telephone: '+31614375889',
    email: 'info@nieuwniveau.nl',
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/logo.png`,
    identifier: { '@type': 'PropertyValue', name: 'KvK', value: '42035269' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Amersfoort',
      addressRegion: 'Utrecht',
      addressCountry: 'NL',
    },
    // Zelfde gemeenten als in components/Werkgebied.tsx
    areaServed: [
      'Amersfoort', 'Soest', 'Baarn', 'Bunschoten',
      'Utrechtse Heuvelrug', 'Wijk bij Duurstede', 'Zeist', 'De Bilt', 'Bunnik', 'Rhenen', 'Veenendaal',
      'Hilversum', 'Laren', 'Blaricum', 'Gooise Meren',
    ],
    knowsAbout: [
      'Ambulante begeleiding', 'WMO begeleiding', 'GGZ begeleiding',
      'PGB begeleiding', 'Thuisbegeleiding', 'Bemoeizorg',
    ],
    priceRange: 'Via WMO indicatie of PGB',
  }

  // Vertelt Google hoe de website heet, zodat hij als één site met één naam wordt getoond.
  const websiteData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Nieuw Niveau Begeleiding',
    alternateName: ['Nieuw Niveau', 'nieuwniveau.nl'],
    url: `${SITE_URL}/`,
  }

  return (
    <html lang="nl" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
        />
      </head>
      <body>
        <Nav />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  )
}
