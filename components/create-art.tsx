import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Sparkles, Wand2, Zap } from "lucide-react"

export function CreateArt() {
  return (
    <section className="bg-background py-10 md:py-14">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-[#F5D000] shadow-xl">
          {/* Accent stripes */}
          <div className="absolute left-0 top-0 h-1.5 w-full bg-[#1a2744]" />
          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-[#1a2744]" />

          {/* Subtle background glow */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/30 blur-3xl" />

          <div className="relative flex flex-col items-center gap-6 px-6 py-8 text-center md:flex-row md:gap-8 md:px-10 md:py-10 md:text-left">
            {/* Text content */}
            <div className="flex-1">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#1a2744] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#F5D000]">
                <Sparkles className="h-3.5 w-3.5" />
                Novidade • Ferramenta de IA
              </div>
              <h2 className="text-balance text-2xl font-black leading-tight tracking-tight text-[#1a2744] md:text-3xl lg:text-4xl">
                Crie a arte você mesmo, do seu jeito!
              </h2>
              <p className="mt-2 max-w-xl text-pretty text-sm font-medium text-[#1a2744]/80 md:text-base">
                Não dependa de ninguém. Com nossa ferramenta de IA, você cria cartões e panfletos incríveis em
                minutos. Rápido, fácil e profissional.
              </p>
            </div>

            {/* CTA Button with badge */}
            <div className="relative shrink-0">
              <Button
                asChild
                size="lg"
                className="bg-[#1a2744] px-8 py-6 text-base font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#0f1829] md:text-lg"
              >
                <Link href="/criar-arte" className="flex items-center gap-2">
                  <Wand2 className="h-5 w-5" />
                  Criar minha arte
                </Link>
              </Button>
              <span className="absolute -right-3 -top-3 flex items-center gap-1 rounded-full bg-green-600 px-3 py-1 text-xs font-bold text-white shadow-md">
                <Zap className="h-3 w-3" />
                Grátis
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
