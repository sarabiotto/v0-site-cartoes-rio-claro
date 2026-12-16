"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ShieldCheck } from "lucide-react"

// Aviso de privacidade (LGPD). O site NÃO usa cookies: só armazenamento local necessário
// (projeto do editor /criar-arte e a chave deste aviso) e a Vercel Web Analytics, que é
// agregada e não grava nada no aparelho. Pelo Guia Orientativo de Cookies da ANPD (2022),
// isso dispensa consentimento; basta um aviso informativo com "Entendi".
// ATENÇÃO: se um dia entrar Meta Pixel, Google Analytics, Google Ads ou similar, este aviso
// precisa virar um banner de consentimento (aceitar/recusar) ANTES de carregar esses scripts.
const CHAVE = "cartoes-aviso-privacidade"
const EVENTO_ABRIR = "abrir-aviso-privacidade"

export function AvisoPrivacidade() {
  const [visivel, setVisivel] = useState(false)
  const botaoRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    try {
      if (localStorage.getItem(CHAVE) !== "ok") setVisivel(true)
    } catch {
      setVisivel(true)
    }
    const abrir = () => {
      setVisivel(true)
      // Reaberto pelo usuário: leva o foco ao botão para facilitar a navegação por teclado.
      requestAnimationFrame(() => botaoRef.current?.focus())
    }
    window.addEventListener(EVENTO_ABRIR, abrir)
    return () => window.removeEventListener(EVENTO_ABRIR, abrir)
  }, [])

  function entendi() {
    try {
      localStorage.setItem(CHAVE, "ok")
    } catch {
      // navegador sem armazenamento: só fecha o aviso nesta visita
    }
    setVisivel(false)
  }

  if (!visivel) return null

  return (
    <div
      role="region"
      aria-label="Aviso de privacidade"
      className="fixed inset-x-3 bottom-3 z-[45] max-sm:[body:has([data-whatsapp-float])_&]:bottom-[5.5rem] mx-auto max-w-md animate-in fade-in slide-in-from-bottom-4 duration-300 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:mx-0 md:bottom-6 md:left-6"
    >
      <div className="overflow-hidden rounded-2xl bg-ink text-white shadow-2xl shadow-black/30 ring-1 ring-white/15">
        <div className="bg-cmyk-stripe h-1 w-full" aria-hidden="true" />
        <div className="flex items-start gap-3 p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-yellow-cmyk" aria-hidden="true" />
          <div className="flex-1">
            <p className="text-sm leading-relaxed text-white/90">
              Este site não usa cookies. Guardamos no seu navegador só o necessário (seu projeto no editor de arte e
              este aviso) e contamos as visitas de forma agregada, sem identificar você. Saiba mais na{" "}
              <Link
                href="/privacidade"
                className="font-semibold text-white underline decoration-yellow-cmyk decoration-2 underline-offset-2 hover:decoration-white"
              >
                Política de Privacidade
              </Link>
              .
            </p>
            <button
              ref={botaoRef}
              type="button"
              onClick={entendi}
              className="mt-3 inline-flex h-10 items-center justify-center rounded-full bg-yellow-cmyk px-6 text-sm font-bold text-ink transition-colors hover:bg-[#ffe633] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Entendi
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Botão do rodapé para reabrir o aviso a qualquer momento.
export function BotaoAvisoPrivacidade({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(EVENTO_ABRIR))} className={className}>
      Aviso de privacidade
    </button>
  )
}
