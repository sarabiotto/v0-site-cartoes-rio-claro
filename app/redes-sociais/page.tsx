import type { Metadata } from "next"
import { CalendarDays, MessageCircle, Image as ImageIcon, Gift, Clapperboard, Tag } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { linkWhatsApp } from "@/lib/produtos"
import { PhoneFeed } from "@/components/servicos/mockups"
import { Faq } from "@/components/servicos/faq"
import { SectionTitle, PassosCurtos, CartoesCurtos, CtaFinal } from "@/components/servicos/blocos"
import { BotaoConsultar } from "@/components/consultar"

export const metadata: Metadata = {
  title: "Gestão de Redes Sociais para o seu negócio | Cartões Rio Claro",
  description:
    "Gestão de Instagram para negócios de qualquer cidade: posts, carrosséis, reels e stories com a cara da sua marca. Atendimento online pelo WhatsApp.",
  alternates: { canonical: "/redes-sociais" },
}

const servicos = [
  { icon: CalendarDays, title: "Plano do mês", text: "O que vai ao ar, com as datas importantes do seu ramo.", tile: "bg-cyan-cmyk text-ink" },
  { icon: ImageIcon, title: "Posts e carrosséis", text: "Com as cores, fontes e logo da sua marca.", tile: "bg-magenta-cmyk text-white" },
  { icon: Clapperboard, title: "Reels e stories", text: "Você grava no celular, a gente edita.", tile: "bg-yellow-cmyk text-ink" },
  { icon: Gift, title: "Datas especiais", text: "Natal, Dia das Mães, Black Friday e mais.", tile: "bg-ink text-white" },
]

const passos = [
  { title: "Conversa no WhatsApp", text: "Você conta sobre o seu negócio." },
  { title: "Plano e artes", text: "A gente planeja e cria o conteúdo do mês." },
  { title: "Você aprova", text: "Nada vai ao ar sem o seu ok." },
]

const faq = [
  {
    q: "Vou ver as artes antes de publicar?",
    a: "Vai. Você recebe o plano do mês e as artes para aprovar antes de irem ao ar.",
  },
  {
    q: "Preciso gravar os vídeos dos reels?",
    a: "Sim. Você grava no celular e manda pra gente; nós cuidamos dos cortes, textos e música.",
  },
  {
    q: "A gestão inclui anúncios pagos?",
    a: "Não. Anúncios são o serviço de Tráfego Pago, à parte. Dá para combinar os dois.",
  },
  {
    q: "Atendem negócios de qualquer cidade?",
    a: "Sim. Todo o atendimento é online, pelo WhatsApp.",
  },
]

export default function RedesSociaisPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 overflow-x-clip">
        <section className="relative isolate overflow-hidden bg-ink py-14 md:py-20">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="animate-float absolute -left-24 -top-24 h-80 w-80 rounded-full bg-magenta-cmyk/35 blur-3xl" />
            <div className="animate-float-slow absolute right-[-6rem] top-10 h-96 w-96 rounded-full bg-cyan-cmyk/30 blur-3xl" />
            <div className="bg-halftone absolute inset-0 text-white/[0.06]" />
          </div>
          <div className="container relative mx-auto px-4 md:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
              <div className="text-center lg:text-left">
                <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/20">
                  <span className="h-2 w-2 rounded-full bg-magenta-cmyk" aria-hidden="true" />
                  Redes Sociais
                </span>
                <h1 className="mb-5 text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
                  Seu Instagram em dia, <span className="text-gradient-cmyk">com a cara da sua marca</span>
                </h1>
                <p className="mx-auto mb-8 max-w-xl text-pretty text-lg text-white/85 md:text-xl lg:mx-0">
                  A gente planeja e cria os posts do seu negócio todo mês.
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                  <BotaoConsultar
                    item="redes"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-yellow-cmyk px-8 text-base font-bold text-ink shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]"
                  />
                  <a
                    href={linkWhatsApp("Olá! Quero saber mais sobre a gestão do meu Instagram.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-cyan-cmyk px-7 text-base font-semibold text-white transition-colors hover:bg-cyan-cmyk hover:text-ink"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Falar no WhatsApp
                  </a>
                </div>
              </div>
              <PhoneFeed />
            </div>
          </div>
        </section>
        <div className="bg-cmyk-stripe h-1.5 w-full" aria-hidden="true" />

        <section className="bg-cyan-soft py-14 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <SectionTitle title="O que a gente faz" />
            <CartoesCurtos itens={servicos} />
          </div>
        </section>

        <section id="como-funciona" className="scroll-mt-24 bg-white py-14 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <SectionTitle title="Como funciona" />
            <PassosCurtos passos={passos} />
          </div>
        </section>

        <Faq perguntas={faq} cor="magenta" />

        <CtaFinal titulo="Bora deixar seu Instagram em dia?" texto="A conversa é sem compromisso.">
          <BotaoConsultar
            item="redes"
            className="inline-flex items-center gap-2 rounded-full bg-yellow-cmyk px-7 py-3.5 font-bold text-ink shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]"
          >
            <Tag className="h-5 w-5" aria-hidden="true" />
            Consultar valores
          </BotaoConsultar>
        </CtaFinal>
      </main>
      <Footer chamada={false} mensagemWhatsApp="Olá! Vim pela página de Redes Sociais do site e tenho uma dúvida." />
      <WhatsAppFloat mensagem="Olá! Quero saber mais sobre a gestão do meu Instagram." />
    </div>
  )
}
