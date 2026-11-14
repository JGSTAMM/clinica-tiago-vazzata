import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site-data'

export default function robots(): MetadataRoute.Robots {
  const aiBots = [
    'GPTBot',
    'ChatGPT-User',
    'OAI-SearchBot',
    'ClaudeBot',
    'Claude-Web',
    'anthropic-ai',
    'PerplexityBot',
    'CCBot',
    'Google-Extended',
    'Applebot-Extended',
  ]

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      ...aiBots.map((bot) => ({
        userAgent: bot,
        allow: '/',
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
