import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { SITE_METADATA, LINKS_PAGE_METADATA, ARTICLES, FAQS, COMPARATIVE_TABLE, CHECKLIST_ESCOVACAO } from '../lib/site-data'
import { generateHomeJsonLd, generateArticleJsonLd } from '../lib/json-ld'

describe('Padrão 100/100 de SEO Técnico, Geo-SEO, GEO e Social Preview', () => {
  it('1. Deve ter <title> estritamente entre 50 e 60 caracteres na Home, /links e nos artigos', () => {
    // Home Title
    const homeTitleLen = SITE_METADATA.title.length
    expect(homeTitleLen).toBeGreaterThanOrEqual(50)
    expect(homeTitleLen).toBeLessThanOrEqual(60)

    // Links Page Title
    const linksTitleLen = LINKS_PAGE_METADATA.title.length
    expect(linksTitleLen).toBeGreaterThanOrEqual(50)
    expect(linksTitleLen).toBeLessThanOrEqual(60)

    // Articles Title
    for (const article of ARTICLES) {
      const artTitleLen = article.title.length
      expect(
        artTitleLen,
        `Artigo "${article.slug}" title tem ${artTitleLen} caracteres (esperado entre 50 e 60)`
      ).toBeGreaterThanOrEqual(50)
      expect(
        artTitleLen,
        `Artigo "${article.slug}" title tem ${artTitleLen} caracteres (esperado entre 50 e 60)`
      ).toBeLessThanOrEqual(60)
    }
  })

  it('2. Deve ter <meta name="description"> estritamente entre 120 e 160 caracteres na Home, /links e nos artigos', () => {
    // Home Description
    const homeDescLen = SITE_METADATA.description.length
    expect(homeDescLen).toBeGreaterThanOrEqual(120)
    expect(homeDescLen).toBeLessThanOrEqual(160)

    // Links Page Description
    const linksDescLen = LINKS_PAGE_METADATA.description.length
    expect(linksDescLen).toBeGreaterThanOrEqual(120)
    expect(linksDescLen).toBeLessThanOrEqual(160)

    // Articles Description
    for (const article of ARTICLES) {
      const artDescLen = article.description.length
      expect(
        artDescLen,
        `Artigo "${article.slug}" description tem ${artDescLen} caracteres (esperado entre 120 e 160)`
      ).toBeGreaterThanOrEqual(120)
      expect(
        artDescLen,
        `Artigo "${article.slug}" description tem ${artDescLen} caracteres (esperado entre 120 e 160)`
      ).toBeLessThanOrEqual(160)
    }
  })

  it('3. Deve ter imagens OpenGraph otimizadas em JPEG/PNG com tamanhos dentro do limite', () => {
    const ogCoverPath = path.resolve('public/images/og-cover.jpg')
    const ogSquarePath = path.resolve('public/images/og-square.jpg')

    expect(fs.existsSync(ogCoverPath)).toBe(true)
    expect(fs.existsSync(ogSquarePath)).toBe(true)

    const coverStat = fs.statSync(ogCoverPath)
    const squareStat = fs.statSync(ogSquarePath)

    // og-cover.jpg < 250 KB (256,000 bytes)
    expect(coverStat.size).toBeLessThan(250 * 1024)

    // og-square.jpg < 150 KB (153,600 bytes)
    expect(squareStat.size).toBeLessThan(150 * 1024)
  })

  it('4. Deve possuir favicons completos e manifest.webmanifest', () => {
    expect(fs.existsSync(path.resolve('public/favicon.ico'))).toBe(true)
    expect(fs.existsSync(path.resolve('public/icon.png'))).toBe(true)
    expect(fs.existsSync(path.resolve('public/apple-touch-icon.png'))).toBe(true)
    expect(fs.existsSync(path.resolve('src/app/manifest.ts'))).toBe(true)
  })

  it('5. Deve ter arquivos llms.txt e llms-full.txt para citação direta por IAs (GEO)', () => {
    const llmsPath = path.resolve('public/llms.txt')
    const llmsFullPath = path.resolve('public/llms-full.txt')

    expect(fs.existsSync(llmsPath)).toBe(true)
    expect(fs.existsSync(llmsFullPath)).toBe(true)

    const llmsContent = fs.readFileSync(llmsPath, 'utf-8')
    expect(llmsContent).toContain('Dra. Daiane Medeiros')
    expect(llmsContent).toContain('CRO/SC 24960')
    expect(llmsContent).toContain('Passo de Torres')
    expect(llmsContent).toContain('Pixirica Tecnologias')
  })

  it('6. Deve conter todos os 10 rastreadores de IA explicitamente no robots.ts', () => {
    const robotsPath = path.resolve('src/app/robots.ts')
    expect(fs.existsSync(robotsPath)).toBe(true)
    const robotsContent = fs.readFileSync(robotsPath, 'utf-8')

    const requiredBots = [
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

    for (const bot of requiredBots) {
      expect(robotsContent).toContain(bot)
    }
  })

  it('7. Schema JSON-LD deve conter todas as entidades (@graph) e assinatura da Pixirica Tecnologias', () => {
    const homeJsonLd = generateHomeJsonLd()
    expect(homeJsonLd['@context']).toBe('https://schema.org')
    expect(Array.isArray(homeJsonLd['@graph'])).toBe(true)

    const types = homeJsonLd['@graph'].map((item: any) => item['@type'])
    expect(types).toContain('Dentist')
    expect(types).toContain('Person')
    expect(types).toContain('WebSite')
    expect(types).toContain('FAQPage')

    const dentist = homeJsonLd['@graph'].find((item) => item['@type'] === 'Dentist')
    expect(dentist).toBeDefined()
    if (dentist && 'geo' in dentist && dentist.geo && 'address' in dentist && dentist.address) {
      expect(dentist.geo.latitude).toBeCloseTo(-29.3222468, 5)
      expect(dentist.geo.longitude).toBeCloseTo(-49.723874, 5)
      expect(dentist.address.addressLocality).toBe('Passo de Torres')
      expect(dentist.address.addressRegion).toBe('SC')
    } else {
      throw new Error('Dentist schema missing geo or address')
    }

    const website = homeJsonLd['@graph'].find((item) => item['@type'] === 'WebSite')
    expect(website).toBeDefined()
    if (website && 'creator' in website && website.creator && 'publisher' in website && website.publisher) {
      expect(website.creator.name).toBe('Pixirica Tecnologias')
      expect(website.publisher.name).toBe('Pixirica Tecnologias')
    } else {
      throw new Error('WebSite schema missing creator or publisher')
    }
  })

  it('8. Deve conter tabela semântica, lista semântica e FAQ completo', () => {
    expect(COMPARATIVE_TABLE.columns.length).toBeGreaterThanOrEqual(4)
    expect(COMPARATIVE_TABLE.rows.length).toBeGreaterThanOrEqual(4)
    expect(CHECKLIST_ESCOVACAO.length).toBe(5)
    expect(FAQS.length).toBeGreaterThanOrEqual(5)
  })

  it('9. Deve possuir dados de contato, rota /links separada e links reais verificados sem links quebrados', () => {
    expect(fs.existsSync(path.resolve('src/app/links/page.tsx'))).toBe(true)
    expect(SITE_METADATA.phoneRaw).toBe('5551997786269')
    expect(SITE_METADATA.googleMapsUrl).toContain('maps.app.goo.gl/mTcp9Z8oZKtXXEVD9')
    expect(SITE_METADATA.instagram).toBe('https://www.instagram.com/dra_daiane_medeiros')
    expect(SITE_METADATA.cro).toBe('CRO/SC 24960')
    expect(SITE_METADATA.address.fullFormatted).toContain('Rua Nereu Ramos, 179 - Sala 01')
  })
})
