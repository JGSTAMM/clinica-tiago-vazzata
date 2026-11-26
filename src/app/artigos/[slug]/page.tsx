import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  MessageCircle,
} from 'lucide-react'
import { ARTICLES, SITE_METADATA, SITE_URL, WHATSAPP_LINKS } from '@/lib/site-data'
import { generateArticleJsonLd } from '@/lib/json-ld'

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = ARTICLES.find((a) => a.slug === slug)

  if (!article) {
    return {
      title: 'Artigo Não Encontrado | Clínica Tiago Vazzata',
      description:
        'Artigo não encontrado na Clínica Tiago Vazzata em Passo de Torres/SC.',
    }
  }

  const articleUrl = `${SITE_URL}/artigos/${article.slug}`

  return {
    title: article.title,
    description: article.description,
    authors: [{ name: SITE_METADATA.name, url: SITE_URL }],
    creator: 'Pixirica Tecnologias',
    publisher: 'Pixirica Tecnologias',
    alternates: {
      canonical: `/artigos/${article.slug}`,
      languages: {
        'pt-BR': `/artigos/${article.slug}`,
        'x-default': `/artigos/${article.slug}`,
      },
    },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      url: articleUrl,
      title: article.title,
      description: article.description,
      siteName: 'Clínica Tiago Vazzata Odontologia',
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      authors: [SITE_METADATA.name],
      images: [
        {
          url: `${SITE_URL}/images/og-cover.jpg?v=2`,
          secureUrl: `${SITE_URL}/images/og-cover.jpg?v=2`,
          width: 1200,
          height: 630,
          alt: article.title,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: [`${SITE_URL}/images/og-cover.jpg?v=2`],
    },
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = ARTICLES.find((a) => a.slug === slug)

  if (!article) {
    notFound()
  }

  const jsonLd = generateArticleJsonLd(article)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="min-h-screen bg-champagne-50 text-espresso-900 pb-20">
        {/* Navigation Bar */}
        <nav className="w-full py-4 px-4 sm:px-6 bg-white border-b border-champagne-200 sticky top-0 z-30 shadow-sm">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-espresso-900 hover:text-bordo transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-dourado" />
              <span>Voltar ao Início</span>
            </Link>

            <span className="text-xs font-semibold text-dourado-deep uppercase tracking-wider">
              {SITE_METADATA.epao} • {SITE_METADATA.cro}
            </span>
          </div>
        </nav>

        {/* Article Header */}
        <header className="w-full pt-12 pb-8 px-4 sm:px-6 max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-dourado-deep mb-4">
            <span className="px-3 py-1 rounded-full bg-champagne-100 border border-dourado/30">
              {article.category}
            </span>
            <span className="flex items-center gap-1 text-espresso-700">
              <Clock className="w-3.5 h-3.5 text-espresso-700" /> {article.readingTime}
            </span>
            <span className="flex items-center gap-1 text-espresso-700">
              <Calendar className="w-3.5 h-3.5 text-espresso-700" /> Atualizado em 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-espresso-950 leading-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-espresso-700 font-serif italic border-l-2 border-dourado pl-4 leading-relaxed">
            {article.excerpt}
          </p>

          {/* Author Badge */}
          <div className="mt-6 flex items-center gap-3.5 pt-4 border-t border-champagne-200">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-dourado/40 shadow-sm relative shrink-0">
              <Image
                src="/images/dr-tiago-avatar.jpg"
                alt="Dr. Tiago B. Vazzata - Cirurgião-Dentista CRO/SC 9675"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="block text-sm font-bold text-espresso-900">
                {SITE_METADATA.name}
              </span>
              <span className="text-xs text-espresso-700 font-medium">
                {SITE_METADATA.cro} • {SITE_METADATA.epao} • Passo de Torres/SC &amp; Torres/RS
              </span>
            </div>
          </div>
        </header>

        {/* Key Takeaways Box */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 mb-8">
          <div className="p-6 rounded-3xl bg-white border border-dourado/30 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-dourado" />
              <h2 className="text-base font-serif font-bold text-espresso-900">
                Destaques Principais deste Artigo
              </h2>
            </div>
            <ul className="space-y-2">
              {article.keyTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-espresso-800">
                  <CheckCircle2 className="w-4 h-4 text-saude shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Article Body Content */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 text-base sm:text-lg text-espresso-800 leading-relaxed font-sans">
          {article.content.map((paragraph, idx) => (
            <p key={idx} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>

        {/* Contextual WhatsApp Booking Banner */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-12">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-espresso-900 via-espresso-800 to-bordo text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-dourado-light">
                Atendimento Sem Pressa
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                Ficou com alguma dúvida sobre este tratamento?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-champagne-200 leading-relaxed">
                Converse pelo WhatsApp da Clínica Tiago Vazzata ({SITE_METADATA.phoneDisplay}). Estamos na {SITE_METADATA.address.street} - Centro, Passo de Torres/SC.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_LINKS.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-espresso-950 font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-espresso-950/20" />
                  <span>Agendar Avaliação no WhatsApp</span>
                </a>

                <Link
                  href="/"
                  className="py-3 px-5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm transition-all flex items-center gap-2 border border-white/20"
                >
                  <span>Ver Todos os Serviços</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Article Footer with Pixirica Signature */}
        <footer className="max-w-4xl mx-auto px-4 sm:px-6 mt-16 pt-8 border-t border-champagne-200 text-center text-xs text-espresso-700">
          <p>
            © {new Date().getFullYear()} Clínica Tiago Vazzata ({SITE_METADATA.epao} • RT: {SITE_METADATA.name} — {SITE_METADATA.cro}).
          </p>
          <p className="mt-1 font-medium text-espresso-900">
            Desenvolvido com excelência por{' '}
            <a
              href={SITE_METADATA.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-dourado-deep hover:underline"
            >
              {SITE_METADATA.developer.name}
            </a>
          </p>
        </footer>
      </article>
    </>
  )
}
