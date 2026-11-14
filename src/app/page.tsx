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
  PROCEDURES,
  COMPARATIVE_TABLE,
  FAQS,
  ARTICLES,
} from '@/lib/site-data'
import { generateHomeJsonLd } from '@/lib/json-ld'
import DentalScene3D from '@/components/DentalScene3D'
import TiltCard3D from '@/components/TiltCard3D'
import { WhiteningComparison, BrushingChecklistInteractive } from '@/components/InteractiveTools'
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
            <span>Rua Nereu Ramos, 179 - Sala 01 (Centro)</span>
            <span className="hidden md:inline text-espresso-300">•</span>
            <a
              href={WHATSAPP_LINKS.general}
              target="_blank"
              rel="noopener noreferrer"
              className="text-dourado-light hover:underline font-bold"
            >
              WhatsApp: (51) 99778-6269
            </a>
          </div>
        </div>

        {/* Sticky Navigation Bar */}
        <header className="sticky top-0 z-30 w-full bg-champagne-50/80 backdrop-blur-md border-b border-dourado/20 shadow-sm">
          <nav
            aria-label="Navegação Principal"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
          >
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-dourado/50 relative">
                <Image
                  src="/images/dra-daiane-avatar.jpg"
                  alt="Dra. Daiane Medeiros"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-serif font-bold text-base sm:text-lg text-espresso-900">
                  Dra. Daiane Medeiros
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-dourado-deep">
                  {SITE_METADATA.cro}
                </span>
              </div>
            </Link>

            <ul className="hidden lg:flex items-center gap-6 text-xs font-semibold text-espresso-800">
              <li>
                <a href="#conheca" className="hover:text-bordo transition-colors">Quem Sou Eu</a>
              </li>
              <li>
                <a href="#especialidades" className="hover:text-bordo transition-colors">Especialidades</a>
              </li>
              <li>
                <a href="#resultados" className="hover:text-bordo transition-colors">Antes &amp; Depois</a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-bordo transition-colors">Localização</a>
              </li>
              <li>
                <a href="#artigos" className="hover:text-bordo transition-colors">Artigos</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-bordo transition-colors">Dúvidas</a>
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
                  <Sparkles className="w-3.5 h-3.5 text-dourado" /> Odontologia Humanizada &amp; Endodontia Digital
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-espresso-900 text-champagne-100 shadow-sm">
                  {SITE_METADATA.cro}
                </span>
              </div>

              {/* Strict Single H1 */}
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-serif font-bold text-espresso-950 tracking-tight leading-[1.12]">
                Dra. Daiane Medeiros | Dentista em Passo de Torres SC e Torres
              </h1>

              <p className="text-base sm:text-lg text-espresso-800 max-w-2xl leading-relaxed bg-champagne-50/55 backdrop-blur-sm rounded-2xl p-1">
                Sorrisos saudáveis com acolhimento e confiança. Realize{' '}
                <strong>tratamento de canal mecanizado sem dor</strong>,{' '}
                <strong>clareamento dental seguro</strong> e prevenção completa em um consultório acolhedor na divisa entre Passo de Torres/SC e Torres/RS.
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
                <div className="p-4 sm:p-5 rounded-3xl bg-white/80 backdrop-blur-md border border-dourado/30 shadow-lg flex flex-col sm:flex-row items-center gap-5">
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 border border-dourado/40 shadow-md">
                    <Image
                      src="/images/dra-daiane-mesa.jpg"
                      alt="Dra. Daiane Medeiros Torres atendendo no consultório em Passo de Torres SC"
                      fill
                      priority
                      className="object-cover"
                      sizes="140px"
                    />
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <p className="text-sm sm:text-base font-serif italic font-semibold text-espresso-900">
                      &ldquo;Seu sorriso reflete seu bem-estar. Cuide dele com quem entende do assunto.&rdquo;
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                      <span className="px-2.5 py-1 rounded-lg bg-champagne-100 text-[11px] font-bold text-bordo border border-bordo/20">
                        +4 Anos de Formação
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-champagne-100 text-[11px] font-bold text-dourado-deep border border-dourado/30">
                        Endodontia Rotatória
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-champagne-100 text-[11px] font-bold text-saude border border-saude/20">
                        Adultos e Crianças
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
                    <span className="block text-xs font-bold text-espresso-900">Endodontia Mecanizada</span>
                    <span className="block text-[11px] text-espresso-700">Precisão digital e mais conforto</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/75 backdrop-blur-md border border-dourado/30 shadow-md flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-bordo shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-espresso-900">Rua Nereu Ramos, 179</span>
                    <span className="block text-[11px] text-espresso-700">Centro, Passo de Torres/SC</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: QUEM SOU EU & HISTÓRIA */}
        <section id="conheca" className="relative z-10 w-full py-16 bg-white/75 backdrop-blur-md border-y border-champagne-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Doctor Photo Card with Annotations */}
              <div className="lg:col-span-5 flex justify-center">
                <TiltCard3D maxTilt={6} className="rounded-3xl overflow-hidden shadow-2xl border-2 border-dourado/30 max-w-md w-full">
                  <div className="relative aspect-[3/4] w-full bg-espresso-950">
                    <Image
                      src="/images/dra-daiane-quem-sou.jpg"
                      alt="Dra. Daiane Medeiros Torres - Cirurgiã-Dentista formada há 4 anos com atendimento em Passo de Torres e Torres"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 450px"
                    />
                  </div>
                </TiltCard3D>
              </div>

              {/* Bio & Philosophy Content */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-champagne-100 text-bordo border border-bordo/20">
                  <Heart className="w-3.5 h-3.5 text-bordo" /> Quem Sou Eu
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 leading-tight">
                  Dra. Daiane Medeiros Torres: Paixão por Cuidar de Pessoas
                </h2>

                <p className="text-base text-espresso-800 leading-relaxed">
                  Cirurgiã-Dentista graduada há mais de 4 anos e mãe dedicada, tenho na odontologia a minha verdadeira vocação. Meu compromisso é oferecer um atendimento baseado no respeito às individualidades, ouvindo com atenção as queixas e receios de cada paciente para transformar a visita ao dentista em um momento de tranquilidade.
                </p>

                <p className="text-base text-espresso-800 leading-relaxed">
                  Com capacitação focada em <strong>Endodontia Mecanizada</strong> e <strong>Odontologia Estética</strong>, trago técnicas contemporâneas que eliminam dores de dente com agilidade, recuperam a anatomia mastigatória e devolvem a autoestima de pacientes em <strong>Passo de Torres (SC)</strong> e <strong>Torres (RS)</strong>.
                </p>

                {/* Bullet Highlights List */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <li className="flex items-center gap-2.5 p-3 rounded-xl bg-champagne-50/90 border border-dourado/20">
                    <Check className="w-4 h-4 text-dourado-dark shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-espresso-900">Graduada em Odontologia há 4 anos</span>
                  </li>
                  <li className="flex items-center gap-2.5 p-3 rounded-xl bg-champagne-50/90 border border-dourado/20">
                    <Check className="w-4 h-4 text-dourado-dark shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-espresso-900">Endodontia com motor rotatório</span>
                  </li>
                  <li className="flex items-center gap-2.5 p-3 rounded-xl bg-champagne-50/90 border border-dourado/20">
                    <Check className="w-4 h-4 text-dourado-dark shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-espresso-900">Atendimento adulto e infantil</span>
                  </li>
                  <li className="flex items-center gap-2.5 p-3 rounded-xl bg-champagne-50/90 border border-dourado/20">
                    <Check className="w-4 h-4 text-dourado-dark shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-espresso-900">Inscrita no CRO/SC 24960</span>
                  </li>
                </ul>

                <div className="pt-3">
                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-espresso-900 hover:bg-espresso-800 text-white font-bold text-sm shadow-md transition-all active:scale-95"
                  >
                    <span>Falar Diretamente com a Dra. Daiane</span>
                    <ArrowRight className="w-4 h-4 text-dourado" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: PROCEDIMENTOS & ESPECIALIDADES COM CARDS 3D */}
        <section id="especialidades" className="relative z-10 w-full py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 bg-champagne-50/60 backdrop-blur-sm rounded-3xl p-4">
            <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark">
              Tratamentos Completos
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 mt-1">
              Especialidades Odontológicas com Tecnologia e Conforto
            </h2>
            <p className="mt-2 text-sm sm:text-base text-espresso-700">
              Protocolos clínicos atualizados para cuidar da saúde, função e beleza do seu sorriso.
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
                        <li key={b} className="flex items-start gap-2 text-xs text-espresso-800 font-medium">
                          <Check className="w-3.5 h-3.5 text-saude shrink-0 mt-0.5 stroke-[3]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-champagne-200">
                    <a
                      href={
                        proc.id === 'clareamento'
                          ? WHATSAPP_LINKS.whitening
                          : proc.id === 'endodontia'
                          ? WHATSAPP_LINKS.rootCanal
                          : WHATSAPP_LINKS.general
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 bg-champagne-100 hover:bg-dourado hover:text-espresso-950 text-espresso-900 border border-dourado/30 transition-all duration-200"
                    >
                      <span>Saber mais e agendar</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* SECTION 4: ANTES E DEPOIS & CHECKLIST INTERATIVO */}
        <section id="resultados" className="relative z-10 w-full py-16 bg-white/75 backdrop-blur-md border-y border-champagne-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark">
                Resultados &amp; Prevenção
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 mt-1">
                Transformações Reais e Autocuidado Bucal
              </h2>
              <p className="mt-2 text-sm sm:text-base text-espresso-700">
                Veja o resultado clínico real do clareamento dental e teste seus hábitos diários de escovação.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              {/* Left Tool: Whitening Before & After Slider */}
              <div className="flex flex-col items-center">
                <div className="mb-4 text-center">
                  <h3 className="text-xl font-serif font-bold text-espresso-900">
                    Caso Clínico: Clareamento Dental
                  </h3>
                  <p className="text-xs text-espresso-700">
                    Tratamento supervisionado com preservação do esmalte e controle de sensibilidade.
                  </p>
                </div>
                <WhiteningComparison />
              </div>

              {/* Right Tool: Interactive 5-step Brushing Checklist */}
              <div className="flex flex-col items-center">
                <div className="mb-4 text-center">
                  <h3 className="text-xl font-serif font-bold text-espresso-900">
                    Seu Compromisso com a Saúde Bucal
                  </h3>
                  <p className="text-xs text-espresso-700">
                    Siga os 5 passos orientados pela Dra. Daiane para garantir uma escovação impecável.
                  </p>
                </div>
                <BrushingChecklistInteractive />
              </div>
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
              Tabela Comparativa de Procedimentos Odontológicos
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-espresso-700">
              Informações técnicas estruturadas sobre duração, indicação e periodicidade para sua melhor tomada de decisão.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-dourado/30 shadow-lg bg-white/90 backdrop-blur-md">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-espresso-900 text-champagne-100 text-xs sm:text-sm font-serif">
                  {COMPARATIVE_TABLE.columns.map((col) => (
                    <th key={col} className="py-4 px-4 sm:px-6 font-bold tracking-wide border-b border-dourado/30">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-champagne-200 text-xs sm:text-sm text-espresso-800">
                {COMPARATIVE_TABLE.rows.map((row, idx) => (
                  <tr
                    key={row.procedimento}
                    className={idx % 2 === 0 ? 'bg-white/60 hover:bg-champagne-50/80' : 'bg-champagne-50/50 hover:bg-champagne-50/90'}
                  >
                    <td className="py-4 px-4 sm:px-6 font-bold text-espresso-950 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-dourado shrink-0" />
                      <span>{row.procedimento}</span>
                    </td>
                    <td className="py-4 px-4 sm:px-6">{row.indicacao}</td>
                    <td className="py-4 px-4 sm:px-6 tabular-nums">{row.duracao}</td>
                    <td className="py-4 px-4 sm:px-6 text-espresso-700">{row.tecnica}</td>
                    <td className="py-4 px-4 sm:px-6 font-medium text-bordo">{row.frequencia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 6: CONSULTÓRIO, FACHADA & LOCALIZAÇÃO PASSO DE TORRES / TORRES */}
        <section id="localizacao" className="relative z-10 w-full py-16 bg-white/75 backdrop-blur-md border-y border-champagne-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Clinic Photos Gallery */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <TiltCard3D maxTilt={5} className="rounded-2xl overflow-hidden shadow-lg border border-dourado/30">
                  <div className="relative aspect-[4/5] w-full bg-espresso-950">
                    <Image
                      src="/images/fachada-consultorio.jpg"
                      alt="Fachada do Consultório Odontológico Dra. Daiane Medeiros na Rua Nereu Ramos 179 em Passo de Torres SC"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 300px"
                    />
                    <div className="absolute bottom-2 inset-x-2 bg-black/60 backdrop-blur-sm rounded-lg p-1.5 text-center text-[10px] font-bold text-white">
                      Rua Nereu Ramos, 179 (Centro)
                    </div>
                  </div>
                </TiltCard3D>

                <TiltCard3D maxTilt={5} className="rounded-2xl overflow-hidden shadow-lg border border-dourado/30">
                  <div className="relative aspect-[4/5] w-full bg-espresso-950">
                    <Image
                      src="/images/totem-noturno.jpg"
                      alt="Totem iluminado do consultório Dra. Daiane Medeiros Torres CRO 24960 à noite"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 300px"
                    />
                    <div className="absolute bottom-2 inset-x-2 bg-black/60 backdrop-blur-sm rounded-lg p-1.5 text-center text-[10px] font-bold text-white">
                      Totem Iluminado • CRO 24960
                    </div>
                  </div>
                </TiltCard3D>
              </div>

              {/* Geo-Location Details & Map Card */}
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-champagne-100 text-dourado-deep border border-dourado/30">
                  <MapPin className="w-3.5 h-3.5 text-bordo" /> Localização Privilegiada
                </span>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 leading-tight">
                  Consultório Odontológico em Passo de Torres / SC &amp; Torres / RS
                </h2>

                <p className="text-sm sm:text-base text-espresso-800 leading-relaxed">
                  Localizado no Centro de Passo de Torres, na <strong>Rua Nereu Ramos, 179 - Sala 01</strong>, nosso consultório fica a poucos metros da ponte de ligação entre Santa Catarina e Rio Grande do Sul.
                </p>

                <div className="p-4 rounded-2xl bg-champagne-50/90 border border-champagne-300 space-y-2.5 text-xs sm:text-sm text-espresso-800">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-bordo shrink-0 mt-0.5" />
                    <span><strong>Endereço:</strong> {SITE_METADATA.address.fullFormatted}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-dourado-dark shrink-0 mt-0.5" />
                    <span><strong>Horários:</strong> {SITE_METADATA.hours}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-saude shrink-0 mt-0.5" />
                    <span><strong>WhatsApp:</strong> {SITE_METADATA.phone}</span>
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
                    <span>Agendar Consulta</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: ARTIGOS & DICAS DE SAÚDE BUCAL (INDEXÁVEIS) */}
        <section id="artigos" className="relative z-10 w-full py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 bg-champagne-50/60 backdrop-blur-sm rounded-3xl p-4">
            <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark flex items-center justify-center gap-1.5">
              <BookOpen className="w-4 h-4 text-dourado" /> Conteúdo Educativo
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 mt-1">
              Artigos e Dicas de Saúde Bucal da Dra. Daiane
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-espresso-700">
              Orientações baseadas em evidências científicas para manter seus dentes fortes e protegidos.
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
                      <Link href={`/artigos/${art.slug}`} className="hover:text-bordo transition-colors">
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
        <section id="faq" className="relative z-10 w-full py-16 bg-champagne-100/60 backdrop-blur-md border-t border-champagne-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark flex items-center justify-center gap-1">
                <HelpCircle className="w-4 h-4 text-dourado" /> Tire Suas Dúvidas
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-espresso-900 mt-1">
                Perguntas Frequentes sobre os Tratamentos
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-espresso-700">
                Respostas diretas e esclarecedoras para as dúvidas mais comuns dos pacientes no consultório.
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
              {/* Col 1: Doctor Info */}
              <div className="md:col-span-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-dourado" />
                  <span className="text-lg font-serif font-bold text-white tracking-wide">
                    {SITE_METADATA.name}
                  </span>
                </div>
                <p className="text-xs text-espresso-300 font-bold uppercase tracking-widest">
                  {SITE_METADATA.cro} • Cirurgiã-Dentista
                </p>
                <p className="text-xs text-champagne-300/80 leading-relaxed max-w-sm">
                  Atendimento odontológico humanizado para Passo de Torres/SC, Torres/RS e Litoral Norte Gaúcho. Clínica geral, endodontia mecanizada e clareamento dental estético.
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={SITE_METADATA.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-dourado hover:text-espresso-950 flex items-center justify-center transition-colors text-white"
                    aria-label="Acompanhe o Instagram da Dra. Daiane Medeiros"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_METADATA.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-bordo hover:text-white flex items-center justify-center transition-colors text-white"
                    aria-label="Localização no Google Maps"
                  >
                    <MapPin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Col 2: Quick Links */}
              <div className="md:col-span-3 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-dourado">
                  Links Rápidos
                </h4>
                <ul className="space-y-1.5 text-xs text-champagne-300/80">
                  <li>
                    <Link href="/links" className="hover:text-white transition-colors font-semibold text-dourado-light">
                      Linktree / Bio Oficial
                    </Link>
                  </li>
                  <li>
                    <a href="#conheca" className="hover:text-white transition-colors">Quem Sou Eu</a>
                  </li>
                  <li>
                    <a href={WHATSAPP_LINKS.rootCanal} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Endodontia Mecanizada</a>
                  </li>
                  <li>
                    <a href={WHATSAPP_LINKS.whitening} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Clareamento Dental</a>
                  </li>
                  <li>
                    <a href={SITE_METADATA.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Google Maps</a>
                  </li>
                  <li>
                    <Link href="/llms.txt" className="hover:text-white transition-colors">Arquivo llms.txt (IA)</Link>
                  </li>
                </ul>
              </div>

              {/* Col 3: Direct Contact */}
              <div className="md:col-span-4 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-dourado">
                  Atendimento &amp; Endereço
                </h4>
                <p className="text-xs text-champagne-300/80 leading-relaxed">
                  {SITE_METADATA.address.fullFormatted}
                </p>
                <p className="text-xs text-champagne-300/80">
                  {SITE_METADATA.hours}
                </p>
                <div className="pt-2">
                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300"
                  >
                    <span>WhatsApp: (51) 99778-6269</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Copyright & Mandatory Pixirica Tecnologias Signature */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-champagne-300/60">
              <p>
                © {new Date().getFullYear()} {SITE_METADATA.name} ({SITE_METADATA.cro}). Todos os direitos reservados.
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
