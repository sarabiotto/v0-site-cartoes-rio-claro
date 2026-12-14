"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Truck, Calculator, Wand2 } from "lucide-react"
import { useState } from "react"

const navLinks = [
  { href: "/#como-funciona", label: "Como funciona", dot: "bg-cyan-cmyk" },
  { href: "/#servicos", label: "Produtos", dot: "bg-magenta-cmyk" },
  { href: "/#sobre", label: "Sobre", dot: "bg-yellow-cmyk" },
  { href: "/#localizacao", label: "Contato", dot: "bg-cyan-cmyk" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Faixa superior - Entrega */}
      <div className="relative w-full bg-ink py-2 text-center text-xs text-white sm:text-sm">
        <div className="container mx-auto flex items-center justify-center gap-2 px-4">
          <Truck className="h-4 w-4 shrink-0 text-yellow-cmyk" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-yellow-cmyk">Retirada grátis</strong> no nosso local em horário
            comercial · Entrega sob consulta pelo WhatsApp
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-50 w-full bg-white/95 shadow-[0_1px_0_rgba(26,39,68,0.08)] backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:h-[72px] md:px-6">
          <Link href="/" className="flex items-center transition-transform hover:-rotate-2 hover:scale-105">
            <Image
              src="/logo.png"
              alt="Cartões Rio Claro"
              width={180}
              height={60}
              className="h-11 w-auto md:h-14"
              priority
              unoptimized
            />
          </Link>

          {/* Navegação desktop */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <span
                  className={`h-2 w-2 rounded-full ${link.dot} transition-transform group-hover:scale-150`}
                  aria-hidden="true"
                />
                {link.label}
              </Link>
            ))}
            <Link
              href="/criar-arte"
              className="ml-2 flex items-center gap-2 rounded-full border-2 border-magenta-cmyk/30 px-4 py-2 text-sm font-semibold text-magenta-ink transition-colors hover:border-magenta-cmyk hover:bg-magenta-soft"
            >
              <Wand2 className="h-4 w-4" aria-hidden="true" />
              Criar arte
            </Link>
            <Button
              asChild
              className="ml-2 rounded-full bg-yellow-cmyk font-semibold text-ink shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633] hover:shadow-md"
            >
              <Link href="/orcamento" className="flex items-center gap-2">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                Calculadora de Preços
              </Link>
            </Button>
          </nav>

          {/* Botão do menu mobile */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        <div className="bg-cmyk-stripe h-1 w-full" aria-hidden="true" />

        {/* Navegação mobile */}
        {mobileMenuOpen && (
          <div className="border-t border-ink/10 bg-white lg:hidden">
            <nav className="container mx-auto flex flex-col gap-1 px-4 py-4" aria-label="Principal (celular)">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium text-ink/85 transition-colors hover:bg-ink/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${link.dot}`} aria-hidden="true" />
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-full border-2 border-magenta-cmyk/40 font-semibold text-magenta-ink hover:bg-magenta-soft hover:text-magenta-ink"
                >
                  <Link href="/criar-arte" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2">
                    <Wand2 className="h-4 w-4" />
                    Criar minha arte
                  </Link>
                </Button>
                <Button
                  asChild
                  className="w-full rounded-full bg-yellow-cmyk font-semibold text-ink hover:bg-[#ffe633]"
                >
                  <Link href="/orcamento" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2">
                    <Calculator className="h-4 w-4" />
                    Calculadora de Preços
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
