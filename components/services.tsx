import Link from "next/link"
import { CreditCard, FileText, Flag, Instagram, Megaphone, ArrowRight, Tag } from "lucide-react"
import { BotaoConsultar, BotaoValoresWhats } from "@/components/consultar"

const servicos = [
  {
    id: "cartao",
    icon: CreditCard,
    title: "Cartões de visita",
    text: "Coloridos, frente e verso ou com verniz.",
    tile: "bg-cyan-cmyk text-ink",
    bar: "bg-cyan-cmyk",
  },
  {
    id: "folheto",
    icon: FileText,
    title: "Folhetos",
    text: "Para divulgar ofertas e eventos.",
    tile: "bg-magenta-cmyk text-white",
    bar: "bg-magenta-cmyk",
  },
  {
    id: "banner",
    icon: Flag,
    title: "Banners em lona",
    text: "Com bastão e cordão, uso interno ou externo.",
    tile: "bg-yellow-cmyk text-ink",
    bar: "bg-yellow-cmyk",
  },
  {
    id: "redes",
    icon: Instagram,
    title: "Redes sociais",
    text: "Posts, reels e stories com a cara da sua marca.",
    tile: "bg-magenta-cmyk text-white",
    bar: "bg-magenta-cmyk",
    saibaMais: "/redes-sociais",
  },
  {
    id: "trafego",
    icon: Megaphone,
    title: "Tráfego pago",
    text: "Anúncios para quem está perto de você.",
    tile: "bg-yellow-cmyk text-ink",
    bar: "bg-yellow-cmyk",
    saibaMais: "/trafego-pago",
  },
]

export function Services() {
  return (
    <section id="servicos" className="relative scroll-mt-24 overflow-hidden bg-cyan-soft py-14 md:py-20">
      <div className="container relative mx-auto px-4 md:px-6">
        <h2 className="mb-8 text-center text-3xl font-extrabold tracking-tight text-ink md:mb-10 md:text-4xl">
          O que fazemos
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {servicos.map((s) => (
            <article
              key={s.id}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`h-1.5 w-full ${s.bar}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-5">
                <span
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl shadow-md ${s.tile} transition-transform group-hover:-rotate-6`}
                >
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mb-1 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mb-5 text-sm text-ink/70">{s.text}</p>
                <div className="mt-auto flex flex-col gap-2">
                  {s.id === "redes" || s.id === "trafego" ? (
                    <BotaoValoresWhats
                      servico={s.id}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                  
                    >
                    <Tag className="h-4 w-4" aria-hidden="true" />
                    Consultar valores
                                      </BotaoValoresWhats>
                  ) : (
                    <BotaoConsultar
                      item={s.id}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                  
                    >
                    <Tag className="h-4 w-4" aria-hidden="true" />
                    Consultar valores
                                      </BotaoConsultar>
                  )}
                  {s.saibaMais ? (
                    <Link
                      href={s.saibaMais}
                      className="inline-flex items-center justify-center gap-1 text-sm font-bold text-ink/80 hover:text-ink hover:underline"
                    >
                      Saiba mais
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className="hidden h-5 lg:block" aria-hidden="true" />
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
