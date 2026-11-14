'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import confetti from 'canvas-confetti'
import { Check, Sparkles, Award } from 'lucide-react'
import { CHECKLIST_ESCOVACAO } from '@/lib/site-data'
import TiltCard3D from './TiltCard3D'

export function WhiteningComparison() {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left
    const percent = Math.min(Math.max((x / rect.width) * 100, 0), 100)
    setSliderPosition(percent)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    handleMove(e.touches[0].clientX, rect)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging && e.buttons !== 1) return
    const rect = e.currentTarget.getBoundingClientRect()
    handleMove(e.clientX, rect)
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <TiltCard3D maxTilt={4} scale={1.01} className="w-full rounded-2xl overflow-hidden shadow-xl border border-dourado/30">
        <div
          className="relative w-full aspect-[4/3] select-none cursor-ew-resize overflow-hidden bg-espresso-950"
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          {/* Base Layer: Original Image showing both Before & After */}
          <div className="absolute inset-0">
            <Image
              src="/images/clareamento-antes-depois.jpg"
              alt="Caso clínico de clareamento dental realizado pela Dra. Daiane Medeiros"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 600px"
            />
          </div>

          {/* Interactive Split Divider */}
          <div
            className="absolute top-0 bottom-0 z-20 w-1 bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-dourado text-espresso-950 shadow-lg flex items-center justify-center font-bold text-xs border-2 border-white">
              ↔
            </div>
          </div>

          {/* Badges on the image */}
          <div className="absolute top-3 left-3 z-10 pointer-events-none">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-espresso-900/80 backdrop-blur-md text-champagne-100 border border-white/20 shadow-md">
              Caso Clínico Real
            </span>
          </div>
          <div className="absolute top-3 right-3 z-10 pointer-events-none">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-dourado/90 backdrop-blur-md text-espresso-950 shadow-md flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Clareamento Dental
            </span>
          </div>

          <div className="absolute bottom-3 inset-x-3 z-10 flex justify-between pointer-events-none text-xs font-bold text-white drop-shadow-md">
            <span className="bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-sm">Resultado Superior: Pós-Clareamento</span>
            <span className="bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-sm">Arraste para comparar</span>
          </div>
        </div>
      </TiltCard3D>
      <p className="mt-3 text-center text-xs text-espresso-700 font-medium">
        Foto real de tratamento de clareamento conduzido no consultório da Dra. Daiane Medeiros em Passo de Torres/SC.
      </p>
    </div>
  )
}

export function BrushingChecklistInteractive() {
  const [checkedItems, setCheckedItems] = useState<number[]>([1, 2])
  const [isAllCompleted, setIsAllCompleted] = useState(false)

  const toggleItem = (step: number) => {
    let next: number[]
    if (checkedItems.includes(step)) {
      next = checkedItems.filter((s) => s !== step)
    } else {
      next = [...checkedItems, step]
    }
    setCheckedItems(next)

    if (next.length === CHECKLIST_ESCOVACAO.length) {
      setIsAllCompleted(true)
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#C5A059', '#721828', '#1B807E', '#25D366'],
      })
    } else {
      setIsAllCompleted(false)
    }
  }

  const progressPercent = Math.round((checkedItems.length / CHECKLIST_ESCOVACAO.length) * 100)

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl p-6 md:p-8 border border-dourado/25 shadow-xl">
      {/* Header with live score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-champagne-200">
        <div>
          <span className="text-xs font-bold tracking-wider uppercase text-dourado-dark flex items-center gap-1.5">
            <Award className="w-4 h-4 text-dourado" /> Guia Educativo da Dra. Daiane
          </span>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-espresso-900 mt-1">
            Checklist para uma Escovação Perfeita
          </h3>
          <p className="text-xs md:text-sm text-espresso-700 mt-0.5">
            Marque os hábitos que você já pratica diariamente para medir sua saúde bucal:
          </p>
        </div>

        {/* Circular / Bar Progress */}
        <div className="flex items-center gap-3 bg-champagne-50 px-4 py-2.5 rounded-2xl border border-dourado/20 shrink-0">
          <div className="text-right">
            <span className="block text-[11px] font-semibold text-espresso-700 uppercase tracking-wider">
              Autocuidado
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

      {/* Semantic Checklist List (Required for GEO and structured snippets) */}
      <ul className="mt-6 space-y-3.5">
        {CHECKLIST_ESCOVACAO.map((item) => {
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
                      Passo {item.step}
                    </span>
                    <h4 className="font-bold text-sm md:text-base text-espresso-900">
                      {item.title}
                    </h4>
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
        <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3 animate-fade-in">
          <Sparkles className="w-6 h-6 text-emerald-600 shrink-0" />
          <p className="text-xs md:text-sm font-semibold">
            Parabéns! Seus hábitos diários estão alinhados com o protocolo da Dra. Daiane Medeiros para um sorriso saudável e protegido!
          </p>
        </div>
      )}
    </div>
  )
}
