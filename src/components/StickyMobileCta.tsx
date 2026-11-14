'use client'

import React from 'react'
import { MessageCircle, MapPin } from 'lucide-react'
import { WHATSAPP_LINKS, SITE_METADATA } from '@/lib/site-data'

export default function StickyMobileCta() {
  return (
    <aside
      aria-label="Ações rápidas de contato e localização"
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 p-3 pb-5 bg-white/95 backdrop-blur-md border-t border-champagne-300 shadow-[0_-8px_20px_rgba(28,21,18,0.1)]"
    >
      <div className="max-w-md mx-auto flex items-center gap-2">
        {/* Map Route button */}
        <a
          href={SITE_METADATA.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-2xl bg-champagne-100 text-espresso-900 border border-champagne-300 hover:bg-champagne-200 transition-colors flex items-center justify-center shrink-0"
          title="Ver no Google Maps"
          aria-label="Abrir localização no Google Maps"
        >
          <MapPin className="w-5 h-5 text-bordo" />
        </a>

        {/* Primary WhatsApp Booking Button */}
        <a
          href={WHATSAPP_LINKS.general}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all duration-150"
        >
          <MessageCircle className="w-5 h-5 fill-white/20" />
          <span>Agendar no WhatsApp</span>
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
        </a>
      </div>
    </aside>
  )
}
