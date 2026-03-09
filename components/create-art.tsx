import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Sparkles, Wand2, Zap, ThumbsUp } from "lucide-react"

export function CreateArt() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2744] via-[#1e3a5f] to-[#234b7a] py-16 md:py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-[#F5D000]/30 blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl">
          {/* Main Banner */}
          <div className="mb-10 rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm md:p-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F5D000]/20 px-4 py-2 text-sm font-medium text-[#F5D000]">
              <Sparkles className="h-4 w-4" />
              Ferramenta de IA
            </div>
            
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              Crie a arte voce mesmo, exatamente do seu jeito!
            </h2>
            
            <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-white/80">
              Nao dependa de ninguem para tirar sua ideia do papel. Com nossa ferramenta de IA, voce tem total liberdade para criar cartoes e panfletos incriveis em minutos. Rapido, facil e profissional.
            </p>

            {/* CTA Button with Badge */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <div className="relative">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#F5D000] text-[#1a2744] hover:bg-[#E5C200] font-bold px-10 py-6 text-lg"
                >
                  <Link href="/criar-arte" className="flex items-center gap-2">
                    <Wand2 className="h-5 w-5" />
                    Crie sua arte do seu jeito
                  </Link>
                </Button>
                {/* Badge */}
                <span className="absolute -right-3 -top-3 flex items-center gap-1 rounded-full bg-green-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
                  <Zap className="h-3 w-3" />
                  Gratis
                </span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5D000]/20">
                <Zap className="h-6 w-6 text-[#F5D000]" />
              </div>
              <h3 className="font-semibold text-white">Super Rapido</h3>
              <p className="text-sm text-white/70">Crie sua arte em poucos minutos, sem complicacao</p>
            </div>
            
            <div className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5D000]/20">
                <ThumbsUp className="h-6 w-6 text-[#F5D000]" />
              </div>
              <h3 className="font-semibold text-white">Facil de Usar</h3>
              <p className="text-sm text-white/70">Nao precisa ser designer, a IA faz o trabalho pesado</p>
            </div>
            
            <div className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5D000]/20">
                <Sparkles className="h-6 w-6 text-[#F5D000]" />
              </div>
              <h3 className="font-semibold text-white">Resultado Profissional</h3>
              <p className="text-sm text-white/70">Artes com qualidade de impressao garantida</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
