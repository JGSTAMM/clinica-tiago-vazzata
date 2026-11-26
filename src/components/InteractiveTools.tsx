'use client'

import React, { useState } from 'react'
import confetti from 'canvas-confetti'
import {
  Check,
  Sparkles,
  Award,
  Stethoscope,
  MessageCircle,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react'
import { REHAB_STEPS, SMILE_ALERTS } from '@/lib/site-data'
import TiltCard3D from './TiltCard3D'

export function SmileAlertDiagnostic() {
  const [selectedId, setSelectedId] = useState<string>(SMILE_ALERTS[0].id)
  const activeOption =
    SMILE_ALERTS.find((item) => item.id === selectedId) ?? SMILE_ALERTS[0]

  return (
    <div className="w-full max-w-2xl mx-auto">
      <TiltCard3D
        maxTilt={3}
        scale={1.005}
        className="w-full rounded-3xl bg-white p-6 md:p-8 border border-dourado/25 shadow-xl"
      >
        <div className="pb-5 border-b border-champagne-200">
          <span className="text-xs font-bold tracking-wider uppercase text-bordo flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-bordo" /> Autoavaliação Clínica
          </span>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-espresso-900 mt-1">
            O que você sente ou deseja melhorar hoje?
          </h3>
          <p className="text-xs md:text-sm text-espresso-700 mt-0.5">
            Selecione um sinal abaixo para receber a orientação direta da nossa equipe:
          </p>
        </div>

        <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Sinais clínicos e objetivos">
          {SMILE_ALERTS.map((option) => {
            const isSelected = option.id === activeOption.id
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedId(option.id)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-start gap-3 ${
                  isSelected
                    ? 'bg-bordo/5 border-bordo/50 shadow-sm'
                    : 'bg-champagne-50/40 hover:bg-champagne-50 border-champagne-200'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                    isSelected
                      ? 'bg-bordo border-bordo text-white'
                      : 'bg-white border-espresso-300'
                  }`}
                >
                  {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                </span>
                <div className="flex-1">
                  <span className="block text-sm font-bold text-espresso-900 leading-snug">
                    {option.title}
                  </span>
                  <span className="block text-xs text-espresso-700 mt-0.5">
                    {option.subtitle}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Tailored Clinical Guidance Box */}
        <div className="mt-5 p-5 rounded-2xl bg-gradient-to-br from-espresso-900 via-espresso-800 to-bordo-dark text-white border border-dourado/35 shadow-md">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dourado-light">
            <Stethoscope className="w-4 h-4" />
            <span>{activeOption.specialist}</span>
          </div>
          <p className="mt-2 text-xs sm:text-sm text-champagne-100 leading-relaxed">
            {activeOption.recommendation}
          </p>
          <div className="mt-4">
            <a
              href={activeOption.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-espresso-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-espresso-950/20" />
              <span>Agendar Avaliação Para Este Caso</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </TiltCard3D>
    </div>
  )
}

export function RehabJourneyInteractive() {
  const [checkedItems, setCheckedItems] = useState<number[]>([1, 2])
  const [isAllCompleted, setIsAllCompleted] = useState(false)

  const toggleItem = (step: number) => {
    const next = checkedItems.includes(step)
      ? checkedItems.filter((s) => s !== step)
      : [...checkedItems, step]
    setCheckedItems(next)

    if (next.length === REHAB_STEPS.length) {
      setIsAllCompleted(true)
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#C5A059', '#721828', '#DFC17B', '#25D366'],
      })
    } else {
      setIsAllCompleted(false)
    }
  }

  const progressPercent = Math.round((checkedItems.length / REHAB_STEPS.length) * 100)

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl p-6 md:p-8 border border-dourado/25 shadow-xl">
      {/* Header with live progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-champagne-200">
        <div>
          <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark flex items-center gap-1.5">
            <Award className="w-4 h-4 text-dourado" /> Protocolo Clínica Tiago Vazzata
          </span>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-espresso-900 mt-1">
            5 Etapas da Reabilitação Sem Pressa
          </h3>
          <p className="text-xs md:text-sm text-espresso-700 mt-0.5">
            Acompanhe como conduzimos cada etapa para devolver conforto e confiança:
          </p>
        </div>

        <div className="flex items-center gap-3 bg-champagne-50 px-4 py-2.5 rounded-2xl border border-dourado/20 shrink-0">
          <div className="text-right">
            <span className="block text-[11px] font-semibold text-espresso-700 uppercase tracking-wider">
              Jornada
            </span>
            <span className="text-lg font-bold text-bordo tabular-nums">{progressPercent}%</span>
          </div>
          <div className="w-12 h-12 relative flex items-center justify-center">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-champagne-200"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-dourado transition-all duration-500 ease-out"
                strokeDasharray={`${progressPercent}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-[10px] font-bold text-espresso-900">
              {checkedItems.length}/5
            </span>
          </div>
        </div>
      </div>

      {/* Semantic Checklist List */}
      <ul className="mt-6 space-y-3.5">
        {REHAB_STEPS.map((item) => {
          const isChecked = checkedItems.includes(item.step)
          return (
            <li key={item.step}>
              <button
                type="button"
                onClick={() => toggleItem(item.step)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-start gap-4 ${
                  isChecked
                    ? 'bg-champagne-50/70 border-dourado/40 shadow-sm'
                    : 'bg-white hover:bg-champagne-50/40 border-champagne-200'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200 ${
                    isChecked
                      ? 'bg-gradient-to-br from-dourado to-dourado-dark text-white shadow-sm'
                      : 'border-2 border-espresso-300 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-dourado-dark tabular-nums">
                      Etapa 0{item.step}
                    </span>
                    <span className="font-bold text-sm md:text-base text-espresso-900">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-espresso-700 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </button>
            </li>
          )
        })}
      </ul>

      {isAllCompleted && (
        <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-emerald-600 shrink-0" />
          <p className="text-xs md:text-sm font-semibold">
            Tudo pronto! Nossa equipe na Clínica Tiago Vazzata aguarda você para conduzir cada etapa com atenção verdadeira.
          </p>
        </div>
      )}
    </div>
  )
}
