import Link from "next/link"
import { Wand2, Zap } from "lucide-react"

export function CreateArt() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-yellow-cmyk px-6 py-10 text-center shadow-xl md:px-12 md:py-14">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="animate-float-slow absolute -right-20 -top-24 h-72 w-72 rounded-full border-[28px] border-magenta-cmyk/15" />
            <div className="bg-halftone absolute inset-y-0 left-0 w-1/2 text-ink/[0.07]" />
          </div>
          <h2 className="text-balance text-3xl font-black tracking-tight text-ink md:text-4xl">
            Crie sua arte grátis, do seu jeito
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-pretty font-medium text-ink/80 md:text-lg">
            Modelos prontos para cartões e folhetos. Monte em minutos e peça pelo WhatsApp.
          </p>
          <div className="relative mt-7 inline-block">
            <Link
              href="/criar-arte"
              className="inline-flex h-14 items-center gap-2 rounded-full bg-ink px-8 text-base font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 md:text-lg"
            >
              <Wand2 className="h-5 w-5" aria-hidden="true" />
              Criar minha arte
            </Link>
            <span className="absolute -right-3 -top-3 flex items-center gap-1 rounded-full bg-magenta-cmyk px-3 py-1 text-xs font-bold text-white shadow-md">
              <Zap className="h-3 w-3" aria-hidden="true" />
              Grátis
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
