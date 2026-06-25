import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Sparkles, Wand2, Zap, ThumbsUp } from "lucide-react"

export function CreateArt() {
  return (
    <section className="relative overflow-hidden bg-[#F5D000] py-20 md:py-28">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute right-1/4 top-1/4 h-80 w-80 rounded-full bg-[#1a2744]/20 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 h-72 w-72 rounded-full bg-white/40 blur-3xl" />
      </div>

      {/* Diagonal accent stripes top and bottom */}
      <div className="absolute left-0 top-0 h-2 w-full bg-[#1a2744]" />
      <div className="absolute bottom-0 left-0 h-2 w-full bg-[#1a2744]" />

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl">
          {/* Main Banner */}
          <div className="mb-10 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#1a2744] px-5 py-2 text-sm font-bold uppercase tracking-wide text-[#F5D000] shadow-lg">
              <Sparkles className="h-4 w-4" />
              Novidade • Ferramenta de IA
            </div>

            <h2 className="mb-6 text-balance text-4xl font-black leading-tight tracking-tight text-[#1a2744] md:text-5xl lg:text-6xl">
              Crie a arte você mesmo,
              <br className="hidden md:block" /> exatamente do seu jeito!
            </h2>

            <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg font-medium text-[#1a2744]/80 md:text-xl">
              Não dependa de ninguém para tirar sua ideia do papel. Com nossa ferramenta de IA, você tem total
              liberdade para criar cartões e panfletos incríveis em minutos. Rápido, fácil e profissional.
            </p>

            {/* CTA Button with Badge */}
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#1a2744] text-white hover:bg-[#0f1829] font-bold px-12 py-7 text-xl shadow-2xl transition-transform hover:scale-105"
                >
                  <Link href="/criar-arte" className="flex items-center gap-3">
                    <Wand2 className="h-6 w-6" />
                    Crie sua arte do seu jeito
                  </Link>
                </Button>
                {/* Badge */}
                <span className="absolute -right-4 -top-4 flex items-center gap-1 rounded-full bg-green-600 px-4 py-1.5 text-sm font-bold text-white shadow-lg">
                  <Zap className="h-4 w-4" />
                  Grátis
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#1a2744]/70">
                Sem cadastro complicado • Pronto em minutos
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-center gap-3 rounded-xl border-2 border-[#1a2744]/10 bg-white p-6 text-center shadow-md">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5D000]">
                <Zap className="h-7 w-7 text-[#1a2744]" />
              </div>
              <h3 className="text-lg font-bold text-[#1a2744]">Super Rápido</h3>
              <p className="text-sm text-[#1a2744]/70">Crie sua arte em poucos minutos, sem complicação</p>
            </div>

            <div className="flex flex-col items-center gap-3 rounded-xl border-2 border-[#1a2744]/10 bg-white p-6 text-center shadow-md">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5D000]">
                <ThumbsUp className="h-7 w-7 text-[#1a2744]" />
              </div>
              <h3 className="text-lg font-bold text-[#1a2744]">Fácil de Usar</h3>
              <p className="text-sm text-[#1a2744]/70">Não precisa ser designer, a IA faz o trabalho pesado</p>
            </div>

            <div className="flex flex-col items-center gap-3 rounded-xl border-2 border-[#1a2744]/10 bg-white p-6 text-center shadow-md">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5D000]">
                <Sparkles className="h-7 w-7 text-[#1a2744]" />
              </div>
              <h3 className="text-lg font-bold text-[#1a2744]">Resultado Profissional</h3>
              <p className="text-sm text-[#1a2744]/70">Artes com qualidade de impressão garantida</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
