import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calculator } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2744] via-[#1e3a5f] to-[#234b7a] py-20 md:py-32">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Impressão de Alta Qualidade em Rio Claro
          </h1>
          <p className="mb-8 text-pretty text-lg text-white/80 md:text-xl">
            Representação gráfica com atendimento online para Rio Claro e região. Cartões de visita, panfletos e grande variedade de materiais gráficos com acabamento impecável.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-[#F5D000] text-[#1a2744] hover:bg-[#E5C200] font-semibold px-8"
            >
              <Link href="/orcamento" className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Calculadora de Preços
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="#servicos">Conhecer Serviços</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
