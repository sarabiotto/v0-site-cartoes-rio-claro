import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Sparkles, Wand2, Zap, LayoutTemplate, Type, ImagePlus, Lightbulb, Palette } from "lucide-react"
import { BotaoConsultar } from "@/components/consultar"

const recursos = [
  { icon: LayoutTemplate, label: "Modelos prontos" },
  { icon: Type, label: "Textos e elementos" },
  { icon: ImagePlus, label: "Seu logo e suas imagens" },
]

export function CreateArt() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-yellow-cmyk shadow-xl">
          {/* Formas decorativas */}
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="animate-float-slow absolute -right-20 -top-24 h-72 w-72 rounded-full border-[28px] border-magenta-cmyk/15" />
            <div className="animate-float absolute -bottom-16 left-[45%] h-40 w-40 rounded-full border-[18px] border-ink/10" />
            <div className="bg-halftone absolute inset-y-0 left-0 w-1/2 text-ink/[0.07]" />
          </div>

          <div className="grid items-center gap-10 px-6 py-10 md:px-12 md:py-14 lg:grid-cols-[1.2fr_1fr]">
            {/* Texto */}
            <div className="text-center lg:text-left">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-yellow-cmyk">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Editor online grátis
              </div>
              <h2 className="text-balance text-3xl font-black leading-tight tracking-tight text-ink md:text-4xl lg:text-5xl">
                Crie a arte você mesmo, do seu jeito!
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty font-medium text-ink/85 md:text-lg lg:mx-0">
                Não dependa de ninguém. No nosso editor você monta cartões e folhetos em minutos, direto no navegador,
                e depois é só fazer o pedido pelo WhatsApp.
              </p>

              <ul className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                {recursos.map((r) => (
                  <li
                    key={r.label}
                    className="flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-ink/10"
                  >
                    <r.icon className="h-4 w-4 text-magenta-ink" aria-hidden="true" />
                    {r.label}
                  </li>
                ))}
              </ul>

              <div className="relative mt-8 inline-block">
                <Button
                  asChild
                  size="lg"
                  className="h-14 rounded-full bg-ink px-8 text-base font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-ink-deep md:text-lg"
                >
                  <Link href="/criar-arte" className="flex items-center gap-2">
                    <Wand2 className="h-5 w-5" aria-hidden="true" />
                    Criar minha arte
                  </Link>
                </Button>
                <span className="absolute -right-3 -top-3 flex items-center gap-1 rounded-full bg-magenta-cmyk px-3 py-1 text-xs font-bold text-white shadow-md">
                  <Zap className="h-3 w-3" aria-hidden="true" />
                  Grátis
                </span>
              </div>
            </div>

            {/* Dica: fundo com IA */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-3xl bg-cyan-cmyk" aria-hidden="true" />
              <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-1 rounded-3xl bg-magenta-cmyk" aria-hidden="true" />
              <div className="relative rounded-3xl bg-white p-6 shadow-lg md:p-7">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-cmyk text-ink">
                    <Lightbulb className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-bold uppercase tracking-wide text-magenta-ink">Dica de ouro</p>
                </div>
                <h3 className="mb-2 text-xl font-bold text-ink">Fundo exclusivo feito com IA</h3>
                <p className="text-sm leading-relaxed text-ink/80">
                  Crie uma imagem <strong>sem texto</strong> na sua IA de imagens preferida e envie como imagem de
                  fundo no editor. Lá você encontra um <strong>prompt pronto para copiar</strong>. Depois é só colocar
                  seus textos e seu logo por cima.
                </p>
                <p className="mt-3 rounded-xl bg-cyan-soft px-3 py-2 text-xs text-ink/80">
                  Artes feitas com IA precisam estar nos padrões gráficos: evite letras pequenas ou borradas.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Arte feita por nós */}
        <div className="mt-6 flex flex-col items-center gap-5 rounded-[2rem] bg-ink px-6 py-8 text-center shadow-xl md:flex-row md:px-10 md:text-left">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-magenta-cmyk text-white">
            <Palette className="h-7 w-7" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <h3 className="text-balance text-2xl font-extrabold text-white">Sem tempo? A gente monta a arte para você</h3>
            <p className="mt-1 text-pretty text-white/80">
              Conte o que precisa e mande seu logo e suas informações. Montamos a arte do seu impresso e enviamos o
              orçamento pelo WhatsApp.
            </p>
          </div>
          <BotaoConsultar className="inline-flex items-center justify-center gap-2 h-12 shrink-0 rounded-full bg-yellow-cmyk px-7 text-base font-bold text-ink transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]">
            <Palette className="h-5 w-5" aria-hidden="true" />
            Quero que montem minha arte
          </BotaoConsultar>
        </div>
      </div>
    </section>
  )
}
