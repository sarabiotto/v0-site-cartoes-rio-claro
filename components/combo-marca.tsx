import { Layers, Check, BadgePercent, MessageCircle, CreditCard, FileText, Instagram } from "lucide-react"
import { linkWhatsApp } from "@/lib/produtos"

const itens = [
  "Cartões de visita com QR code para o seu Instagram ou WhatsApp",
  "Folhetos 90g para divulgar sua promoção ou serviço",
  "Gestão de Instagram com pacote montado para você",
  "Opcional: banner em lona e anúncios (Tráfego Pago)",
]

export function ComboMarca() {
  return (
    <section id="combo" className="scroll-mt-24 bg-white pb-6 md:pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-magenta-soft ring-1 ring-magenta-cmyk/15">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-magenta-cmyk/15 blur-3xl" />
            <div className="bg-halftone absolute inset-y-0 right-0 w-1/2 text-magenta-cmyk/10" />
          </div>
          <div className="grid items-center gap-10 px-6 py-10 md:px-12 md:py-14 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-magenta-cmyk px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Combo Marca Completa
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-cmyk px-3 py-1.5 text-xs font-bold text-ink">
                  <BadgePercent className="h-3.5 w-3.5" aria-hidden="true" />
                  Condição especial sob consulta
                </span>
              </div>
              <h2 className="text-balance text-3xl font-black leading-tight tracking-tight text-ink md:text-4xl">
                Cartão, folheto e Instagram num pacote só
              </h2>
              <p className="mt-3 max-w-xl text-pretty text-ink/80 md:text-lg">
                Para quem quer resolver a marca de uma vez: impressos e redes sociais feitos juntos, com a mesma
                identidade e um só contato.
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {itens.map((i) => (
                  <li key={i} className="flex items-start gap-2 rounded-2xl bg-white/80 p-3 text-sm font-medium text-ink/85 ring-1 ring-ink/5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-magenta-ink" aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col items-start gap-3">
                <a
                  href={linkWhatsApp(
                    "Olá! Tenho interesse no Combo Marca Completa (cartões, folhetos e gestão do Instagram). Podemos conversar sobre uma condição para o meu negócio?",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-magenta-cmyk px-7 py-3.5 font-bold text-white shadow-lg shadow-magenta-cmyk/20 transition-transform hover:-translate-y-0.5 hover:bg-magenta-ink"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Quero o Combo Marca Completa
                </a>
                <p className="text-xs text-ink/70">
                  A condição do combo é combinada pelo WhatsApp conforme as quantidades e o pacote escolhido.
                </p>
              </div>
            </div>

            {/* Ilustração: cartão + folheto + post com a mesma identidade */}
            <div className="relative mx-auto hidden h-96 w-full max-w-sm sm:block" aria-hidden="true">
              <div className="absolute left-0 top-2 w-40 -rotate-6 rounded-2xl bg-white p-3 shadow-xl ring-1 ring-ink/5 sm:w-52">
                <div className="flex h-28 flex-col justify-between rounded-xl bg-ink p-3 sm:h-40">
                  <div className="flex items-center gap-1.5">
                    <span className="h-4 w-4 rounded-full bg-magenta-cmyk" />
                    <span className="h-2 w-14 rounded-full bg-white/80" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="block h-3 w-24 rounded-full bg-yellow-cmyk" />
                    <span className="block h-2 w-20 rounded-full bg-white/50" />
                    <span className="block h-2 w-16 rounded-full bg-white/50" />
                  </div>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-ink">
                  <FileText className="h-3.5 w-3.5 text-magenta-ink" />
                  Folheto
                </p>
              </div>
              <div className="absolute bottom-2 left-2 z-10 w-48 rotate-3 rounded-xl bg-white p-3 shadow-xl ring-1 ring-ink/5 sm:left-14">
                <div className="flex items-center justify-between rounded-lg bg-ink p-3">
                  <div className="space-y-1.5">
                    <span className="block h-2.5 w-16 rounded-full bg-yellow-cmyk" />
                    <span className="block h-1.5 w-12 rounded-full bg-white/60" />
                    <span className="block h-1.5 w-14 rounded-full bg-white/60" />
                  </div>
                  <span className="grid h-10 w-10 grid-cols-3 gap-0.5 rounded bg-white p-1">
                    {Array.from({ length: 9 }).map((_, k) => (
                      <span key={k} className={[0, 2, 4, 6, 7].includes(k) ? "bg-ink" : "bg-transparent"} />
                    ))}
                  </span>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-ink">
                  <CreditCard className="h-3.5 w-3.5 text-cyan-ink" />
                  Cartão com QR code
                </p>
              </div>
              <div className="absolute right-0 top-0 w-40 rotate-6 rounded-[1.6rem] bg-ink p-2 shadow-2xl sm:w-44">
                <div className="overflow-hidden rounded-[1.2rem] bg-white">
                  <div className="flex items-center gap-1.5 px-2.5 py-2">
                    <span className="h-5 w-5 rounded-full bg-gradient-to-tr from-yellow-cmyk via-magenta-cmyk to-cyan-cmyk p-[2px]">
                      <span className="block h-full w-full rounded-full bg-ink" />
                    </span>
                    <span className="h-1.5 w-14 rounded-full bg-ink/30" />
                  </div>
                  <div className="flex aspect-square flex-col justify-end bg-ink p-3">
                    <span className="mb-1.5 block h-3 w-20 rounded-full bg-yellow-cmyk" />
                    <span className="block h-2 w-16 rounded-full bg-white/60" />
                  </div>
                  <p className="flex items-center gap-1.5 px-2.5 py-2 text-xs font-bold text-ink">
                    <Instagram className="h-3.5 w-3.5 text-magenta-ink" />
                    Post
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
