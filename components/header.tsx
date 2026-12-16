"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Truck, Calculator, Wand2, ChevronDown } from "lucide-react"
import { useState } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { frentes } from "@/components/servicos/frentes"

const navLinks = [
  { href: "/#como-funciona", label: "Como funciona", dot: "bg-cyan-cmyk" },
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
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger className="group flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-ink/80 outline-none transition-colors hover:bg-ink/5 hover:text-ink focus-visible:ring-2 focus-visible:ring-cyan-cmyk data-[state=open]:bg-ink/5 data-[state=open]:text-ink">
                <span className="h-2 w-2 rounded-full bg-magenta-cmyk transition-transform group-hover:scale-150" aria-hidden="true" />
                Serviços
                <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                sideOffset={10}
                className="w-[22rem] overflow-hidden rounded-2xl border-ink/10 bg-white p-2 shadow-xl"
              >
                {frentes.map((f) => (
                  <DropdownMenuItem key={f.id} asChild className="cursor-pointer rounded-xl p-0 focus:bg-ink/5">
                    <Link href={f.href} className="flex items-center gap-3 px-3 py-2.5">
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${f.tile}`}>
                        <f.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="flex flex-col">
                        <span className="flex items-center gap-2 text-sm font-bold text-ink">
                          {f.label}
                          {f.id !== "grafica" && (
                            <span className="rounded-full bg-magenta-soft px-1.5 py-px text-[10px] font-bold uppercase tracking-wide text-magenta-ink">
                              Novo
                            </span>
                          )}
                        </span>
                        <span className="text-xs text-ink/70">{f.desc}</span>
                      </span>
                    </Link>
                  </DropdownMenuItem>
                ))}
                <div className="bg-cmyk-stripe mx-1 mt-2 h-1 rounded-full" aria-hidden="true" />
              </DropdownMenuContent>
            </DropdownMenu>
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
          <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink/10 bg-white lg:hidden">
            <nav className="container mx-auto flex flex-col gap-1 px-4 py-4" aria-label="Principal (celular)">
              <p className="px-3 pb-1 text-xs font-bold uppercase tracking-widest text-ink/60">Serviços</p>
              <ul className="mb-2 grid gap-1">
                {frentes.map((f) => (
                  <li key={f.id}>
                    <Link
                      href={f.href}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-ink/5"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${f.tile}`}>
                        <f.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-base font-semibold text-ink">{f.label}</span>
                        <span className="text-xs text-ink/70">{f.desc}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mx-3 mb-1 h-px bg-ink/10" aria-hidden="true" />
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
