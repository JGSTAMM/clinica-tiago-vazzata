import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  MapPin,
  Clock,
  Phone,
  Sparkles,
  ShieldCheck,
  Check,
  ArrowRight,
  HelpCircle,
  BookOpen,
  Heart,
  Award,
  MessageCircle,
  Link2,
} from 'lucide-react'
import { InstagramIcon } from '@/components/Icons'
import {
  SITE_METADATA,
  WHATSAPP_LINKS,
  TEAM_MEMBERS,
  PROCEDURES,
  COMPARATIVE_TABLE,
  FAQS,
  ARTICLES,
} from '@/lib/site-data'
import { generateHomeJsonLd } from '@/lib/json-ld'
import DentalScene3D from '@/components/DentalScene3D'
import TiltCard3D from '@/components/TiltCard3D'
import {
  SmileAlertDiagnostic,
  RehabJourneyInteractive,
} from '@/components/InteractiveTools'
import StickyMobileCta from '@/components/StickyMobileCta'

export default function HomePage() {
  const jsonLd = generateHomeJsonLd()

  return (
    <>
      {/* Structured Data JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Main Container */}
      <div className="relative min-h-screen flex flex-col bg-champagne-50 text-espresso-900 pb-20 lg:pb-0">
        {/* Subtle Ambient Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-30 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px]"
        />

        {/* Full-Page Interactive 3D Anatomical Tooth Background */}
        <DentalScene3D variant="landing" />

        {/* Top Announcement Bar */}
        <div className="relative z-20 w-full py-2 px-4 bg-espresso-900 text-champagne-100 text-xs font-medium text-center border-b border-dourado/30">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3">
            <span className="flex items-center gap-1.5 text-dourado-light">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Atendimento em Passo de Torres/SC &amp; Torres/RS
            </span>
            <span className="hidden md:inline text-espresso-300">•</span>
            <span>Rua Guilherme Rodrigues da Silva, 362 (Centro)</span>
            <span className="hidden md:inline text-espresso-300">•</span>
            <a
              href={WHATSAPP_LINKS.general}
              target="_blank"
              rel="noopener noreferrer"
              className="text-dourado-light hover:underline font-bold"
            >
              WhatsApp: {SITE_METADATA.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Sticky Navigation Bar */}
        <header className="sticky top-0 z-30 w-full bg-champagne-50/85 backdrop-blur-md border-b border-dourado/20 shadow-sm">
          <nav
            aria-label="Navegação Principal"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
          >
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-dourado/50 relative bg-bordo-dark">
                <Image
                  src="/images/dr-tiago-avatar.jpg"
                  alt="Dr. Tiago B. Vazzata - Clínica Tiago Vazzata"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-serif font-bold text-base sm:text-lg text-espresso-900">
                  Clínica Tiago Vazzata
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-dourado-deep">
                  {SITE_METADATA.cro} • {SITE_METADATA.epao}
                </span>
              </div>
            </Link>

            <ul className="hidden lg:flex items-center gap-6 text-xs font-semibold text-espresso-800">
              <li>
                <a href="#equipe" className="hover:text-bordo transition-colors">
                  Quem Somos
                </a>
              </li>
              <li>
                <a href="#especialidades" className="hover:text-bordo transition-colors">
                  Especialidades
                </a>
              </li>
              <li>
                <a href="#avaliacao" className="hover:text-bordo transition-colors">
                  Autoavaliação
                </a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-bordo transition-colors">
                  Localização
                </a>
              </li>
              <li>
                <a href="#artigos" className="hover:text-bordo transition-colors">
                  Artigos
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-bordo transition-colors">
                  Dúvidas
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/links"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white/85 hover:bg-white text-espresso-900 border border-dourado/35 shadow-sm transition-all"
              >
                <Link2 className="w-3.5 h-3.5 text-bordo" />
                <span>Links Rápidos</span>
              </Link>

              <a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-espresso-900 hover:bg-bordo text-white shadow-sm transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Agendar</span>
              </a>
            </div>
          </nav>
        </header>

        {/* SECTION 1: EDITORIAL LANDING PAGE HERO WITH OPEN 3D TOOTH STAGE */}
        <section className="relative z-10 w-full min-h-[calc(100vh-7rem)] flex items-center py-10 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            {/* Left Column: Editorial Proposal, CTAs & Doctor Card */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white/85 backdrop-blur-md text-dourado-deep border border-dourado/40 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-dourado" /> Implantes • Próteses • Facetas • Reabilitação Oral
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-espresso-900 text-champagne-100 shadow-sm">
                  {SITE_METADATA.epao} | {SITE_METADATA.cro}
                </span>
              </div>

              {/* Strict Single H1 */}
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-serif font-bold text-espresso-950 tracking-tight leading-[1.12]">
                Clínica Tiago Vazzata | Dentista em Passo de Torres SC e Torres
              </h1>

              <p className="text-base sm:text-lg text-espresso-800 max-w-2xl leading-relaxed bg-champagne-50/60 backdrop-blur-sm rounded-2xl p-1">
                Devolver confiança e conforto para sorrir e mastigar sem dor. Realize{' '}
                <strong>implantes dentários</strong>,{' '}
                <strong>próteses de alta adaptação</strong>,{' '}
                <strong>facetas de porcelana com naturalidade</strong> e{' '}
                <strong>reabilitação oral</strong> no Centro de Passo de Torres/SC, ao lado de Torres/RS.
              </p>

              {/* Primary Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={WHATSAPP_LINKS.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all active:scale-95"
                >
                  <MessageCircle className="w-5 h-5 fill-white/20" />
                  <span>Agendar Avaliação no WhatsApp</span>
                </a>

                <a
                  href="#especialidades"
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl bg-white/85 backdrop-blur-md hover:bg-white text-espresso-900 font-bold text-sm border border-dourado/40 shadow-sm transition-all"
                >
                  <span>Ver Especialidades</span>
                  <ArrowRight className="w-4 h-4 text-bordo" />
                </a>

                <Link
                  href="/links"
                  className="inline-flex items-center gap-1.5 px-4 py-4 rounded-2xl text-xs font-bold text-bordo hover:text-bordo-light underline underline-offset-4"
                >
                  <Link2 className="w-4 h-4" />
                  <span>Abrir Linktree (Bio)</span>
                </Link>
              </div>

              {/* Doctor Photo Showcase Card */}
              <TiltCard3D maxTilt={4} scale={1.01} className="rounded-3xl max-w-2xl">
                <div className="p-4 sm:p-5 rounded-3xl bg-white/85 backdrop-blur-md border border-dourado/30 shadow-lg flex flex-col sm:flex-row items-center gap-5">
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 border border-dourado/40 shadow-md bg-bordo-dark">
                    <Image
                      src="/images/dr-tiago-retrato.jpg"
                      alt="Dr. Tiago B. Vazzata - Cirurgião-Dentista CRO/SC 9675 em Passo de Torres/SC"
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="140px"
                    />
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <p className="text-sm sm:text-base font-serif italic font-semibold text-espresso-900">
                      &ldquo;Não é só o dente que muda, é o sorriso, a postura, a autoestima. Devolver confiança é o que nos move.&rdquo;
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                      <span className="px-2.5 py-1 rounded-lg bg-champagne-100 text-[11px] font-bold text-bordo border border-bordo/20">
                        RT: Dr. Tiago Vazzata ({SITE_METADATA.cro})
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-champagne-100 text-[11px] font-bold text-dourado-deep border border-dourado/30">
                        +20 Anos em Prótese na Equipe
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-champagne-100 text-[11px] font-bold text-saude border border-saude/20">
                        Atendimento Sem Pressa
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </div>

            {/* Right Column: Open Stage Showing the Full-Page 3D Molar Tooth in the Background */}
            <div className="hidden lg:flex lg:col-span-5 flex-col justify-between min-h-[480px] relative pointer-events-none select-none">
              <div className="flex justify-end">
                <div className="px-4 py-2 rounded-2xl bg-white/75 backdrop-blur-md border border-dourado/35 shadow-md flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-saude animate-pulse" />
                  <span className="text-xs font-bold text-espresso-900">
                    Dente 3D Interativo • Mova o mouse e role a página
                  </span>
                </div>
              </div>

              <div className="space-y-3 self-end max-w-xs mt-auto">
                <div className="p-3.5 rounded-2xl bg-white/75 backdrop-blur-md border border-dourado/30 shadow-md flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-saude shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-espresso-900">
                      Reabilitação Oral &amp; Implantes
                    </span>
                    <span className="block text-[11px] text-espresso-700">
                      Naturalidade e firmeza ao mastigar
                    </span>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/75 backdrop-blur-md border border-dourado/30 shadow-md flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-bordo shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-espresso-900">
                      Rua Guilherme R. da Silva, 362
                    </span>
                    <span className="block text-[11px] text-espresso-700">
                      Centro, Passo de Torres/SC
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: QUEM SOMOS NÓS & CORPO CLÍNICO */}
        <section
          id="equipe"
          className="relative z-10 w-full py-16 bg-white/75 backdrop-blur-md border-y border-champagne-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-champagne-100 text-bordo border border-bordo/20">
                <Heart className="w-3.5 h-3.5 text-bordo" /> Quem Somos Nós
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 mt-2">
                Por Trás de Cada Cadeira Tem Uma Vida Que Merece Atenção de Verdade
              </h2>
              <p className="mt-3 text-sm sm:text-base text-espresso-700 leading-relaxed">
                Nosso compromisso na <strong>Clínica Tiago Vazzata ({SITE_METADATA.epao})</strong> é fazer você se sentir seguro, ouvido e respeitado. Unimos técnica apurada e cuidado humano para transformar cada sorriso sem pressa.
              </p>
            </div>

            {/* Two-Doctor Clinical Team Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {TEAM_MEMBERS.map((member) => (
                <TiltCard3D
                  key={member.id}
                  maxTilt={4}
                  scale={1.01}
                  className="rounded-3xl h-full"
                >
                  <div className="h-full flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-white/90 border border-dourado/30 shadow-lg">
                    <div>
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                        <div className="sm:col-span-5 relative aspect-[3/4] rounded-2xl overflow-hidden border border-dourado/30 shadow-md bg-espresso-950">
                          <Image
                            src={member.photo}
                            alt={member.alt}
                            fill
                            className="object-cover object-top"
                            sizes="(max-width: 768px) 100vw, 260px"
                          />
                        </div>

                        <div className="sm:col-span-7 space-y-3">
                          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-espresso-900 text-champagne-100">
                            {member.credentials}
                          </span>
                          <h3 className="text-2xl font-serif font-bold text-espresso-900">
                            {member.name}
                          </h3>
                          <p className="text-xs font-bold uppercase tracking-wide text-bordo">
                            {member.role}
                          </p>
                          <p className="text-xs sm:text-sm text-espresso-700 leading-relaxed">
                            {member.bio}
                          </p>
                        </div>
                      </div>

                      <blockquote className="mt-5 p-4 rounded-2xl bg-champagne-50 border-l-4 border-bordo text-xs sm:text-sm font-serif italic text-espresso-900">
                        &ldquo;{member.quote}&rdquo;
                      </blockquote>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5">
                        {member.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-center gap-2 p-2.5 rounded-xl bg-champagne-50/80 border border-dourado/20"
                          >
                            <Check className="w-4 h-4 text-dourado-dark shrink-0 stroke-[3]" />
                            <span className="text-xs font-semibold text-espresso-900">
                              {highlight}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-5 border-t border-champagne-200 flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-dourado/30 shrink-0">
                        <Image
                          src={member.actionPhoto}
                          alt={member.actionAlt}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-espresso-700">
                          Agende uma conversa individualizada e conheça o plano ideal para o seu caso.
                        </p>
                        <a
                          href={WHATSAPP_LINKS.general}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 mt-1.5 text-xs font-bold text-bordo hover:text-bordo-light transition-colors"
                        >
                          <span>Falar com a equipe no WhatsApp</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: PROCEDIMENTOS & ESPECIALIDADES COM CARDS 3D */}
        <section
          id="especialidades"
          className="relative z-10 w-full py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-12 bg-champagne-50/60 backdrop-blur-sm rounded-3xl p-4">
            <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark">
              Reabilitação &amp; Estética Dental
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 mt-1">
              Especialidades Odontológicas Para Devolver Função e Confiança
            </h2>
            <p className="mt-2 text-sm sm:text-base text-espresso-700">
              Implantes, próteses confortáveis, facetas de porcelana e cuidado preventivo com técnica e acolhimento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCEDURES.map((proc) => (
              <TiltCard3D key={proc.id} maxTilt={6} className="h-full rounded-3xl">
                <div className="h-full flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-white/85 backdrop-blur-md border border-champagne-300 shadow-sm hover:shadow-xl transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-champagne-100 text-dourado-deep border border-dourado/30">
                        {proc.subtitle}
                      </span>
                      {proc.featured && (
                        <span className="text-xs font-bold text-bordo flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" /> Destaque
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-serif font-bold text-espresso-900">
                      {proc.name}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm text-espresso-700 leading-relaxed">
                      {proc.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-champagne-200 pt-4">
                      {proc.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs text-espresso-800 font-medium"
                        >
                          <Check className="w-3.5 h-3.5 text-saude shrink-0 mt-0.5 stroke-[3]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-champagne-200">
                    <a
                      href={
                        proc.id === 'implantes'
                          ? WHATSAPP_LINKS.implants
                          : proc.id === 'proteses'
                          ? WHATSAPP_LINKS.prosthesis
                          : proc.id === 'facetas'
                          ? WHATSAPP_LINKS.veneers
                          : proc.id === 'reabilitacao'
                          ? WHATSAPP_LINKS.rehab
                          : WHATSAPP_LINKS.general
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 bg-champagne-100 hover:bg-dourado hover:text-espresso-950 text-espresso-900 border border-dourado/30 transition-all duration-200"
                    >
                      <span>Agendar avaliação</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* SECTION 4: AUTOAVALIAÇÃO DE SINAIS & JORNADA DA REABILITAÇÃO */}
        <section
          id="avaliacao"
          className="relative z-10 w-full py-16 bg-white/75 backdrop-blur-md border-y border-champagne-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark">
                Orientação Clínica &amp; Cuidado
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 mt-1">
                Sinais de Alerta e Sua Jornada de Reabilitação Oral
              </h2>
              <p className="mt-2 text-sm sm:text-base text-espresso-700">
                Identifique o que mais incomoda no seu sorriso hoje e conheça nossas 5 etapas de atendimento sem pressa.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <SmileAlertDiagnostic />
              <RehabJourneyInteractive />
            </div>
          </div>
        </section>

        {/* SECTION 5: TABELA COMPARATIVA DE TRATAMENTOS (GEO 100/100) */}
        <section className="relative z-10 w-full py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 bg-champagne-50/60 backdrop-blur-sm rounded-3xl p-4">
            <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark">
              Transparência Clínica
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 mt-1">
              Tabela Comparativa de Implantes, Próteses e Estética
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-espresso-700">
              Informações estruturadas sobre indicação, objetivo clínico e manutenção para auxiliar sua decisão.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-dourado/30 shadow-lg bg-white/90 backdrop-blur-md">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-espresso-900 text-champagne-100 text-xs sm:text-sm font-serif">
                  {COMPARATIVE_TABLE.columns.map((col) => (
                    <th
                      key={col}
                      className="py-4 px-4 sm:px-6 font-bold tracking-wide border-b border-dourado/30"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-champagne-200 text-xs sm:text-sm text-espresso-800">
                {COMPARATIVE_TABLE.rows.map((row, idx) => (
                  <tr
                    key={row.procedimento}
                    className={
                      idx % 2 === 0
                        ? 'bg-white/60 hover:bg-champagne-50/80'
                        : 'bg-champagne-50/50 hover:bg-champagne-50/90'
                    }
                  >
                    <td className="py-4 px-4 sm:px-6 font-bold text-espresso-950 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-dourado shrink-0" />
                      <span>{row.procedimento}</span>
                    </td>
                    <td className="py-4 px-4 sm:px-6">{row.indicacao}</td>
                    <td className="py-4 px-4 sm:px-6">{row.duracao}</td>
                    <td className="py-4 px-4 sm:px-6 text-espresso-700">{row.tecnica}</td>
                    <td className="py-4 px-4 sm:px-6 font-medium text-bordo">{row.frequencia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 6: CONSULTÓRIO, FACHADA & LOCALIZAÇÃO PASSO DE TORRES / TORRES */}
        <section
          id="localizacao"
          className="relative z-10 w-full py-16 bg-white/75 backdrop-blur-md border-y border-champagne-200/80"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Clinic Photos Gallery */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <TiltCard3D
                  maxTilt={5}
                  className="rounded-2xl overflow-hidden shadow-lg border border-dourado/30"
                >
                  <div className="relative aspect-[4/5] w-full bg-espresso-950">
                    <Image
                      src="/images/fachada-clinica.jpg"
                      alt="Fachada da Clínica Tiago Vazzata na Rua Guilherme Rodrigues da Silva 362 em Passo de Torres SC"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 300px"
                    />
                    <div className="absolute bottom-2 inset-x-2 bg-black/65 backdrop-blur-sm rounded-lg p-1.5 text-center text-[10px] font-bold text-white">
                      Rua Guilherme R. da Silva, 362
                    </div>
                  </div>
                </TiltCard3D>

                <TiltCard3D
                  maxTilt={5}
                  className="rounded-2xl overflow-hidden shadow-lg border border-dourado/30"
                >
                  <div className="relative aspect-[4/5] w-full bg-espresso-950">
                    <Image
                      src="/images/totem-compromisso.jpg"
                      alt="Totem da Clínica Odontológica Tiago Vazzata com jardim na entrada em Passo de Torres SC"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 300px"
                    />
                    <div className="absolute bottom-2 inset-x-2 bg-black/65 backdrop-blur-sm rounded-lg p-1.5 text-center text-[10px] font-bold text-white">
                      {SITE_METADATA.epao} • {SITE_METADATA.cro}
                    </div>
                  </div>
                </TiltCard3D>
              </div>

              {/* Geo-Location Details & Map Card */}
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-champagne-100 text-dourado-deep border border-dourado/30">
                  <MapPin className="w-3.5 h-3.5 text-bordo" /> Aonde Estamos
                </span>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 leading-tight">
                  Clínica Odontológica em Passo de Torres / SC &amp; Torres / RS
                </h2>

                <p className="text-sm sm:text-base text-espresso-800 leading-relaxed">
                  Estamos localizados no Centro de Passo de Torres, na{' '}
                  <strong>Rua Guilherme Rodrigues da Silva, 362</strong>, prontos para receber você e sua família com atenção exclusiva e fácil acesso para moradores de Torres/RS e região.
                </p>

                <div className="p-4 rounded-2xl bg-champagne-50/90 border border-champagne-300 space-y-2.5 text-xs sm:text-sm text-espresso-800">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-bordo shrink-0 mt-0.5" />
                    <span>
                      <strong>Endereço:</strong> {SITE_METADATA.address.fullFormatted}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-dourado-dark shrink-0 mt-0.5" />
                    <span>
                      <strong>Horários:</strong> {SITE_METADATA.hours}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-saude shrink-0 mt-0.5" />
                    <span>
                      <strong>Telefone / WhatsApp:</strong> {SITE_METADATA.phone}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={SITE_METADATA.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-2xl bg-gradient-to-r from-bordo to-bordo-light hover:brightness-110 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Abrir Rota no Google Maps</span>
                  </a>

                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
                  >
                    <span>Agendar Avaliação</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: ARTIGOS & ORIENTAÇÕES CLÍNICAS (INDEXÁVEIS) */}
        <section
          id="artigos"
          className="relative z-10 w-full py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-12 bg-champagne-50/60 backdrop-blur-sm rounded-3xl p-4">
            <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark flex items-center justify-center gap-1.5">
              <BookOpen className="w-4 h-4 text-dourado" /> Conteúdo Educativo
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 mt-1">
              Artigos Sobre Implantes, Próteses e Estética do Sorriso
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-espresso-700">
              Explicações claras e honestas da nossa equipe para ajudar você a cuidar da saúde bucal sem medos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTICLES.map((art) => (
              <TiltCard3D key={art.slug} maxTilt={5} className="h-full rounded-3xl">
                <article className="h-full flex flex-col justify-between p-6 rounded-3xl bg-white/85 backdrop-blur-md border border-champagne-300 shadow-sm hover:shadow-xl transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between text-xs text-dourado-deep font-semibold mb-2">
                      <span>{art.category}</span>
                      <span>{art.readingTime}</span>
                    </div>

                    <h3 className="text-lg font-serif font-bold text-espresso-900 leading-snug">
                      <Link
                        href={`/artigos/${art.slug}`}
                        className="hover:text-bordo transition-colors"
                      >
                        {art.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-xs text-espresso-700 leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-champagne-200">
                    <Link
                      href={`/artigos/${art.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-bordo hover:text-bordo-light transition-colors"
                    >
                      <span>Ler artigo completo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* SECTION 8: PERGUNTAS FREQUENTES (FAQ) & SCHEMA FAQPAGE */}
        <section
          id="faq"
          className="relative z-10 w-full py-16 bg-champagne-100/60 backdrop-blur-md border-t border-champagne-200"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark flex items-center justify-center gap-1">
                <HelpCircle className="w-4 h-4 text-dourado" /> Tire Suas Dúvidas
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 mt-1">
                Perguntas Frequentes Sobre Implantes, Próteses e Facetas
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-espresso-700">
                Respostas diretas para as dúvidas mais comuns dos pacientes na Clínica Tiago Vazzata.
              </p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div
                  key={faq.question}
                  className="p-5 sm:p-6 rounded-2xl bg-white/90 border border-champagne-300 shadow-sm"
                >
                  <h3 className="text-base sm:text-lg font-serif font-bold text-espresso-900 flex items-start gap-3">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-champagne-100 text-bordo shrink-0 mt-1">
                      0{idx + 1}
                    </span>
                    <span>{faq.question}</span>
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-espresso-700 leading-relaxed pl-8">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: RODAPÉ INSTITUCIONAL & ASSINATURA OBRIGATÓRIA PIXIRICA TECNOLOGIAS */}
        <footer className="relative z-10 w-full bg-espresso-950 text-champagne-200 pt-16 pb-12 border-t-2 border-dourado/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-espresso-800">
              {/* Col 1: Clinic Info */}
              <div className="md:col-span-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-dourado" />
                  <span className="text-lg font-serif font-bold text-white tracking-wide">
                    Clínica Tiago Vazzata
                  </span>
                </div>
                <p className="text-xs text-espresso-300 font-bold uppercase tracking-widest">
                  {SITE_METADATA.epao} • RT: {SITE_METADATA.name} ({SITE_METADATA.cro})
                </p>
                <p className="text-xs text-champagne-300/80 leading-relaxed max-w-sm">
                  Atendimento odontológico focado em Implantes, Próteses, Facetas de Porcelana e Reabilitação Oral para Passo de Torres/SC e Torres/RS.
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={SITE_METADATA.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-dourado hover:text-espresso-950 flex items-center justify-center transition-colors text-white"
                    aria-label="Acompanhe o Instagram da Clínica Tiago Vazzata"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_METADATA.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-bordo hover:text-white flex items-center justify-center transition-colors text-white"
                    aria-label="Localização da Clínica no Google Maps"
                  >
                    <MapPin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Col 2: Quick Links */}
              <div className="md:col-span-3 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-dourado">
                  Links Rápidos
                </h3>
                <ul className="space-y-1.5 text-xs text-champagne-300/80">
                  <li>
                    <Link
                      href="/links"
                      className="hover:text-white transition-colors font-semibold text-dourado-light"
                    >
                      Linktree / Bio Oficial
                    </Link>
                  </li>
                  <li>
                    <a href="#equipe" className="hover:text-white transition-colors">
                      Corpo Clínico
                    </a>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_LINKS.implants}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      Implantes Dentários
                    </a>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_LINKS.prosthesis}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      Próteses Dentárias
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_METADATA.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      Google Maps
                    </a>
                  </li>
                  <li>
                    <Link href="/llms.txt" className="hover:text-white transition-colors">
                      Arquivo llms.txt (IA)
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 3: Direct Contact */}
              <div className="md:col-span-4 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-dourado">
                  Atendimento &amp; Endereço
                </h3>
                <p className="text-xs text-champagne-300/80 leading-relaxed">
                  {SITE_METADATA.address.fullFormatted}
                </p>
                <p className="text-xs text-champagne-300/80">{SITE_METADATA.hours}</p>
                <div className="pt-2">
                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300"
                  >
                    <span>WhatsApp: {SITE_METADATA.phoneDisplay}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Copyright & Mandatory Pixirica Tecnologias Signature */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-champagne-300/60">
              <p>
                © {new Date().getFullYear()} Clínica Tiago Vazzata ({SITE_METADATA.epao} • {SITE_METADATA.cro}). Todos os direitos reservados.
              </p>
              <p className="font-medium text-champagne-200">
                Desenvolvido com excelência por{' '}
                <a
                  href={SITE_METADATA.developer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-dourado hover:underline transition-colors"
                >
                  {SITE_METADATA.developer.name}
                </a>
              </p>
            </div>
          </div>
        </footer>

        {/* Sticky Mobile Conversion Bar */}
        <StickyMobileCta />
      </div>
    </>
  )
}
