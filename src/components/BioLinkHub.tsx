'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import confetti from 'canvas-confetti'
import {
  MessageCircle,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Calendar,
  Clock,
  ArrowRight,
  Globe,
} from 'lucide-react'
import { InstagramIcon } from '@/components/Icons'
import { SITE_METADATA, WHATSAPP_LINKS, QUICK_LINKS } from '@/lib/site-data'
import TiltCard3D from './TiltCard3D'

export default function BioLinkHub() {
  const [reminderConfirmed, setReminderConfirmed] = useState(false)

  const handleReminderClick = () => {
    setReminderConfirmed(true)
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C5A059', '#721828', '#25D366', '#FFFFFF'],
    })

    setTimeout(() => {
      window.open(WHATSAPP_LINKS.routine, '_blank', 'noopener,noreferrer')
    }, 600)
  }

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageCircle':
        return <MessageCircle className="w-6 h-6 text-emerald-600" />
      case 'AlertCircle':
        return <AlertCircle className="w-6 h-6 text-bordo-light" />
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-dourado-dark" />
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-saude" />
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-rose-600" />
      case 'Instagram':
        return <InstagramIcon className="w-6 h-6 text-purple-600" />
      default:
        return <ArrowRight className="w-6 h-6 text-dourado" />
    }
  }

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      {/* Profile Header */}
      <div className="relative flex flex-col items-center text-center mb-6">
        {/* Avatar with luxury golden gradient border */}
        <div className="relative group">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-dourado via-bordo-light to-dourado-dark opacity-80 blur-[2px] group-hover:opacity-100 transition duration-300" />
          <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-white shadow-xl">
            <Image
              src="/images/dra-daiane-avatar.jpg"
              alt="Dra. Daiane Medeiros Torres - Cirurgiã-Dentista em Passo de Torres e Torres"
              width={160}
              height={160}
              priority
              className="w-full h-full object-cover object-center"
            />
          </div>
          {/* Online status indicator */}
          <span
            className="absolute bottom-1 right-2 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center shadow-md"
            title="Atendimento Disponível"
          >
            <span className="w-2 h-2 bg-white rounded-full animate-ping" />
          </span>
        </div>

        {/* Doctor Name & CRO */}
        <div className="mt-4 flex flex-col items-center">
          <div className="flex items-center gap-1.5">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-espresso-900 tracking-tight">
              {SITE_METADATA.name}
            </h1>
            <CheckCircle2 className="w-5 h-5 text-dourado-dark inline fill-dourado-light/30" />
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wider uppercase bg-espresso-900 text-champagne-100 shadow-sm">
              {SITE_METADATA.cro}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-dourado-light/20 text-dourado-deep border border-dourado/30">
              Clínica Geral &amp; Endodontia
            </span>
          </div>

          <p className="mt-2 text-sm text-espresso-700 max-w-md font-medium leading-relaxed">
            Sorrisos saudáveis com acolhimento e confiança!
          </p>

          {/* Location Badges */}
          <div className="mt-2.5 flex items-center gap-3 text-xs font-medium text-espresso-800">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-bordo" /> Passo de Torres / SC
            </span>
            <span className="text-espresso-300">•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-dourado-dark" /> Torres / RS
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Reminder Card (Exact replica from Dra. Daiane's real post) */}
      <div className="w-full mb-6">
        <TiltCard3D maxTilt={6} scale={1.01} className="w-full rounded-2xl">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-champagne-50 to-champagne-100 p-5 border border-dourado/30 shadow-md">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-bordo/10 flex items-center justify-center shrink-0 border border-bordo/20">
                <Calendar className="w-5 h-5 text-bordo" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-bordo">
                    Lembrete Clínico
                  </span>
                  <span className="text-[11px] text-espresso-700 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-espresso-700" /> Prevenção Anual
                  </span>
                </div>
                <p className="mt-1 text-sm md:text-base font-semibold text-espresso-900 leading-snug">
                  Você já agendou uma consulta de revisão este ano?
                </p>
                <p className="text-xs text-espresso-700 mt-0.5">
                  Prevenir problemas silenciosos é o segredo para manter o sorriso radiante.
                </p>

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={handleReminderClick}
                    className="w-full py-2.5 px-4 rounded-xl font-bold text-xs md:text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-sm bg-gradient-to-r from-bordo to-bordo-light hover:brightness-110 active:scale-95 text-white"
                  >
                    {reminderConfirmed ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                        Abrindo WhatsApp para Agendar...
                      </>
                    ) : (
                      <>
                        <span>Agendar Revisão Agora</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </TiltCard3D>
      </div>

      {/* Main Linktree Action Buttons */}
      <div className="w-full space-y-3.5">
        {QUICK_LINKS.map((link) => (
          <TiltCard3D key={link.title} maxTilt={5} scale={1.015} className="w-full rounded-2xl">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center justify-between p-4 rounded-2xl border backdrop-blur-md transition-all duration-300 shadow-sm ${
                link.highlight
                  ? 'bg-gradient-to-r from-espresso-900/95 via-espresso-800/95 to-bordo/95 text-white border-dourado/50 shadow-soft-glow hover:border-dourado'
                  : 'bg-white/85 hover:bg-white text-espresso-900 border-champagne-300/80 hover:border-dourado/50 hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                    link.highlight ? 'bg-white/10 border border-white/20' : 'bg-champagne-100/70 border border-dourado/20'
                  }`}
                >
                  {getIcon(link.icon)}
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-semibold text-sm md:text-base leading-tight tracking-tight ${
                        link.highlight ? 'text-white' : 'text-espresso-900 group-hover:text-bordo'
                      }`}
                    >
                      {link.title}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-0.5 line-clamp-1 ${
                      link.highlight ? 'text-champagne-200' : 'text-espresso-700'
                    }`}
                  >
                    {link.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 ml-2">
                {link.badge && (
                  <span
                    className={`hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase ${
                      link.highlight
                        ? 'bg-dourado text-espresso-950'
                        : 'bg-champagne-100 text-espresso-700 border border-champagne-300'
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 ${
                    link.highlight ? 'bg-white/15 text-white' : 'bg-champagne-100 text-espresso-700'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </a>
          </TiltCard3D>
        ))}

        {/* Link to Full Landing Page */}
        <TiltCard3D maxTilt={5} scale={1.015} className="w-full rounded-2xl">
          <Link
            href="/"
            className="group flex items-center justify-between p-4 rounded-2xl border backdrop-blur-md bg-champagne-100/85 hover:bg-white text-espresso-900 border-dourado/40 hover:border-dourado shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-dourado/20 border border-dourado/30 transition-transform duration-300 group-hover:scale-110">
                <Globe className="w-6 h-6 text-dourado-deep" />
              </div>
              <div className="text-left">
                <span className="font-semibold text-sm md:text-base leading-tight tracking-tight text-espresso-900 group-hover:text-bordo">
                  Acessar Site Completo &amp; Tratamentos
                </span>
                <p className="text-xs mt-0.5 line-clamp-1 text-espresso-700">
                  Conheça o consultório, antes e depois, especialidades e dicas
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-2">
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase bg-espresso-900 text-champagne-100">
                Site Oficial
              </span>
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white text-espresso-800 transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </TiltCard3D>
      </div>
    </div>
  )
}
