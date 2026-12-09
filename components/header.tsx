"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Truck, Calculator } from "lucide-react"
import { useState } from "react"

const navLinks = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#localizacao", label: "Localização" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Top Banner - Entrega */}
      <div className="w-full bg-primary py-2 text-center text-sm text-primary-foreground">
        <div className="container mx-auto flex items-center justify-center gap-2 px-4">
          <Truck className="h-4 w-4" />
          Entrega sob consulta: Entregamos em sua porta ou em pontos de retirada. Calcule o frete no fechamento do pedido.
        </div>
      </div>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Cartoes Rio Claro"
            width={180}
            height={60}
            className="h-10 w-auto md:h-12"
            priority
            unoptimized
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Button
            asChild
            className="bg-[#F5D000] text-[#1a2744] hover:bg-[#E5C200] font-semibold"
          >
            <Link href="/orcamento" className="flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              Calculadora de Preços
            </Link>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-border/40 bg-card md:hidden">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button
              asChild
              className="w-full bg-[#F5D000] text-[#1a2744] hover:bg-[#E5C200] font-semibold"
            >
              <Link href="/orcamento" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2">
                <Calculator className="h-4 w-4" />
                Calculadora de Preços
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
    </>
  )
}
