import type { Metadata } from "next"
import { Tag } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { FormConsulta } from "@/components/consultar"

export const metadata: Metadata = {
  title: "Consultar valores | Cartões Rio Claro",
  description: "Escolha o que você precisa e receba os valores pelo WhatsApp.",
  alternates: { canonical: "/orcamento" },
}

export default function OrcamentoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-cyan-soft py-10 md:py-16">
        <div className="container mx-auto max-w-2xl px-4 md:px-6">
          <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-ink/5">
            <div className="bg-cmyk-stripe h-1.5 w-full" aria-hidden="true" />
            <div className="p-5 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-yellow-cmyk text-ink">
                  <Tag className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight text-ink md:text-3xl">Consultar valores</h1>
                  <p className="text-sm text-ink/70">Escolha o que precisa e receba os valores pelo WhatsApp.</p>
                </div>
              </div>
              <FormConsulta />
            </div>
          </div>
        </div>
      </main>
      <Footer chamada={false} />
      <WhatsAppFloat />
    </div>
  )
}
