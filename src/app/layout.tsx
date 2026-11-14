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
  applicationName: 'Dra. Daiane Medeiros Odontologia',
  authors: [{ name: SITE_METADATA.name, url: SITE_URL }],
  generator: 'Next.js',
  keywords: [
    'Dentista Passo de Torres',
    'Dentista Torres RS',
    'Dra Daiane Medeiros',
    'Endodontia mecanizada Passo de Torres',
    'Tratamento de canal sem dor',
    'Clareamento dental Passo de Torres',
    'Clínica odontológica Passo de Torres SC',
    'Consultório odontológico Rua Nereu Ramos',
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
    siteName: 'Dra. Daiane Medeiros Odontologia',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [
      {
        url: '/images/og-cover.jpg',
        width: 1200,
        height: 630,
        alt: 'Dra. Daiane Medeiros Torres - Dentista em Passo de Torres SC e Torres RS - CRO/SC 24960',
        type: 'image/jpeg',
      },
      {
        url: '/images/og-square.jpg',
        width: 600,
        height: 600,
        alt: 'Dra. Daiane Medeiros - Odontologia e Endodontia Mecanizada',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: ['/images/og-cover.jpg'],
    creator: '@dra_daiane_medeiros',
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
