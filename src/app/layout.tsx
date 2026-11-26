import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { SITE_METADATA, SITE_URL } from '@/lib/site-data'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#1C1512',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  applicationName: 'Clínica Tiago Vazzata Odontologia',
  authors: [{ name: SITE_METADATA.name, url: SITE_URL }],
  generator: 'Next.js',
  keywords: [
    'Dentista Passo de Torres',
    'Clínica Tiago Vazzata',
    'Dr Tiago Vazzata',
    'Implantes Dentários Passo de Torres',
    'Prótese Dentária Passo de Torres',
    'Facetas de Porcelana Torres RS',
    'Reabilitação Oral Passo de Torres SC',
    'Rua Guilherme Rodrigues da Silva 362',
  ],
  creator: 'Pixirica Tecnologias',
  publisher: 'Pixirica Tecnologias',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
    languages: {
      'pt-BR': '/',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: 'Clínica Tiago Vazzata Odontologia',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [
      {
        url: `${SITE_URL}/images/og-cover.jpg?v=2`,
        secureUrl: `${SITE_URL}/images/og-cover.jpg?v=2`,
        width: 1200,
        height: 630,
        alt: 'Clínica Tiago Vazzata - Implantes, Próteses, Facetas e Reabilitação Oral em Passo de Torres/SC',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [`${SITE_URL}/images/og-cover.jpg?v=2`],
    creator: '@clinicadr.tiagovazzata',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  other: {
    'geo.region': SITE_METADATA.geo.region,
    'geo.placename': SITE_METADATA.geo.placename,
    'geo.position': `${SITE_METADATA.geo.latitude};${SITE_METADATA.geo.longitude}`,
    ICBM: `${SITE_METADATA.geo.latitude}, ${SITE_METADATA.geo.longitude}`,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-champagne-50 text-espresso-900 selection:bg-dourado selection:text-espresso-950">
        {children}
      </body>
    </html>
  )
}
