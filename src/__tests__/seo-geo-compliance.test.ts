import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import {
  SITE_METADATA,
  LINKS_PAGE_METADATA,
  ARTICLES,
  FAQS,
  COMPARATIVE_TABLE,
  REHAB_STEPS,
} from '../lib/site-data'
import { generateHomeJsonLd, generateArticleJsonLd } from '../lib/json-ld'

function walkFiles(dir: string): string[] {
  const results: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath))
    } else if (entry.isFile()) {
      results.push(fullPath)
    }
  }
  return results
}

describe('Padrão 100/100 de SEO Técnico, Geo-SEO, GEO e Social Preview', () => {
  it('1. Deve ter <title> estritamente entre 50 e 60 caracteres na Home, /links e nos artigos', () => {
    const homeTitleLen = SITE_METADATA.title.length
    expect(homeTitleLen).toBeGreaterThanOrEqual(50)
    expect(homeTitleLen).toBeLessThanOrEqual(60)

    const linksTitleLen = LINKS_PAGE_METADATA.title.length
    expect(linksTitleLen).toBeGreaterThanOrEqual(50)
    expect(linksTitleLen).toBeLessThanOrEqual(60)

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
    const homeDescLen = SITE_METADATA.description.length
    expect(homeDescLen).toBeGreaterThanOrEqual(120)
    expect(homeDescLen).toBeLessThanOrEqual(160)

    const linksDescLen = LINKS_PAGE_METADATA.description.length
    expect(linksDescLen).toBeGreaterThanOrEqual(120)
    expect(linksDescLen).toBeLessThanOrEqual(160)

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

    expect(coverStat.size).toBeLessThan(250 * 1024)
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
    expect(llmsContent).toContain('Clínica Tiago Vazzata')
    expect(llmsContent).toContain('CRO/SC 9675')
    expect(llmsContent).toContain('EPAO 5335')
    expect(llmsContent).toContain('Franciele Ribas')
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
    expect(types).toContain('Organization')
    expect(types).toContain('Dentist')
    expect(types).toContain('Person')
    expect(types).toContain('WebSite')
    expect(types).toContain('FAQPage')

    const dentist = homeJsonLd['@graph'].find((item) => item['@type'] === 'Dentist')
    expect(dentist).toBeDefined()
    if (dentist && 'geo' in dentist && dentist.geo && 'address' in dentist && dentist.address) {
      expect(dentist.geo.latitude).toBeCloseTo(-29.323753, 5)
      expect(dentist.geo.longitude).toBeCloseTo(-49.720588, 5)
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

    const articleJsonLd = generateArticleJsonLd(ARTICLES[0])
    expect(articleJsonLd.author.identifier).toBe('CRO/SC 9675')
    expect(articleJsonLd.publisher.creator.name).toBe('Pixirica Tecnologias')
  })

  it('8. Deve conter tabela semântica, lista semântica e FAQ completo', () => {
    expect(COMPARATIVE_TABLE.columns.length).toBeGreaterThanOrEqual(4)
    expect(COMPARATIVE_TABLE.rows.length).toBeGreaterThanOrEqual(4)
    expect(REHAB_STEPS.length).toBe(5)
    expect(FAQS.length).toBeGreaterThanOrEqual(5)
  })

  it('9. Deve possuir dados oficiais do Dr. Tiago Vazzata e zero ocorrências residuais antigas', () => {
    expect(fs.existsSync(path.resolve('src/app/links/page.tsx'))).toBe(true)
    expect(SITE_METADATA.phoneRaw).toBe('554835480846')
    expect(SITE_METADATA.instagram).toBe('https://www.instagram.com/clinicadr.tiagovazzata')
    expect(SITE_METADATA.cro).toBe('CRO/SC 9675')
    expect(SITE_METADATA.epao).toBe('EPAO 5335')
    expect(SITE_METADATA.address.fullFormatted).toContain('Rua Guilherme Rodrigues da Silva, 362')

    const filesToScan = [...walkFiles(path.resolve('src')), ...walkFiles(path.resolve('public'))].filter(
      (f) => !f.endsWith('seo-geo-compliance.test.ts') && /\.(ts|tsx|txt|md|json)$/i.test(f)
    )

    const forbiddenTokens = ['Daiane', '24960', 'Nereu Ramos', '99778-6269']
    for (const file of filesToScan) {
      const content = fs.readFileSync(file, 'utf-8')
      for (const token of forbiddenTokens) {
        expect(content, `Resíduo "${token}" encontrado em ${file}`).not.toContain(token)
      }
    }
  })
})
