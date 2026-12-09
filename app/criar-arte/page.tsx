"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowLeft, Wand2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const Editor = dynamic(() => import("@/components/editor/editor"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[520px] items-center justify-center rounded-2xl border bg-white text-slate-500">
      Carregando o editor…
    </div>
  ),
})

export default function CriarArtePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-background py-8 md:py-10">
        <div className="container mx-auto px-4 md:px-6">
          <Link href="/" className="mb-4 inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Voltar ao início
          </Link>
          <h1 className="mb-1 flex items-center gap-3 text-3xl font-bold text-[#1a2744] md:text-4xl">
            <Wand2 className="h-8 w-8" /> Crie sua arte
          </h1>
          <p className="mb-6 text-foreground/70">
            Escolha um modelo, troque textos, cores, ícones e logo, e baixe o PDF pronto para impressão. Seu trabalho fica
            salvo neste navegador.
          </p>
          <Editor />
          <p className="mt-4 text-sm text-foreground/60">
            Quer saber o valor?{" "}
            <Link href="/orcamento" className="font-semibold text-[#1a2744] underline">
              Use a calculadora de preços
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
