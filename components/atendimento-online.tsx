import Link from "next/link"
import { Sofa, Clock, Smartphone, Wallet, MessageCircle } from "lucide-react"
import { linkWhatsApp } from "@/lib/produtos"

const vantagens = [
  {
    icon: Sofa,
    title: "Sem sair de casa",
    text: "Resolva tudo do sofá, do escritório ou do balcão da sua loja. Nada de fila nem trânsito.",
    tile: "bg-cyan-cmyk text-ink",
    card: "bg-cyan-soft",
  },
  {
    icon: Clock,
    title: "Na hora que der para você",
    text: "Mande sua mensagem no intervalo do trabalho ou à noite. A gente responde em horário comercial.",
    tile: "bg-magenta-cmyk text-white",
    card: "bg-magenta-soft",
  },
  {
    icon: Smartphone,
    title: "Tudo pelo celular",
    text: "Orçamento, arte, aprovação e acompanhamento do pedido, tudo pelo WhatsApp.",
    tile: "bg-yellow-cmyk text-ink",
    card: "bg-yellow-soft",
  },
  {
    icon: Wallet,
    title: "Mais tempo e economia",
    text: "Sem deslocamento e sem estacionamento: você ganha tempo para cuidar do seu negócio.",
    tile: "bg-ink text-white",
    card: "bg-white",
  },
]

export function AtendimentoOnline() {
  return (
    <section id="atendimento-online" className="relative scroll-mt-24 overflow-hidden bg-white py-16 md:py-24">
      <div className="bg-halftone pointer-events-none absolute -right-10 top-10 h-72 w-72 text-cyan-cmyk/20" aria-hidden="true" />
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-ink">Atendimento 100% online</p>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Resolva tudo <span className="text-gradient-cmyk">sem sair do conforto</span> de casa ou do trabalho
          </h2>
          <div className="mx-auto mt-5 h-1.5 w-24 rounded-full bg-cmyk-stripe" aria-hidden="true" />
          <p className="mt-5 text-pretty text-ink/75 md:text-lg">
            Cartões, folhetos, banners, redes sociais e anúncios: você pede, aprova e acompanha pelo celular, no seu
            tempo. A gente cuida do resto.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {vantagens.map((v) => (
            <div
              key={v.title}
              className={`group flex flex-col gap-3 rounded-3xl ${v.card} p-6 ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-md ${v.tile} transition-transform group-hover:scale-110`}
              >
                <v.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-ink">{v.title}</h3>
              <p className="text-sm leading-relaxed text-ink/75">{v.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={linkWhatsApp("Olá! Vim pelo site e quero atendimento online.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Começar pelo WhatsApp
          </Link>
        </div>
      </div>
    </section>
  )
}
