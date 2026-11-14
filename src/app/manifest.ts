import type { MetadataRoute } from 'next'
import { SITE_METADATA } from '@/lib/site-data'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Dra. Daiane Medeiros - Odontologia',
    short_name: 'Dra. Daiane',
    description: SITE_METADATA.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF7F2',
    theme_color: '#1C1512',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
