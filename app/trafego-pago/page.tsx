import type { Metadata } from "next"
import { MapPin, MessageCircle, MousePointerClick, Smartphone, Search, Tag } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { linkWhatsApp } from "@/lib/produtos"
import { AdFeedMockup } from "@/components/servicos/mockups"
import { Faq } from "@/components/servicos/faq"
import { SectionTitle, PassosCurtos, CartoesCurtos, CtaFinal } from "@/components/servicos/blocos"
import { BotaoConsultar } from "@/components/consultar"

export const metadata: Metadata = {
  title: "Tráfego Pago: anúncios no Instagram, Facebook e Google | Cartões Rio Claro",
  description:
    "Gestão de anúncios no Instagram, Facebook e Google para negócios de qualquer cidade, com atendimento online pelo WhatsApp.",
  alternates: { canonical: "/trafego-pago" },
}

const objetivos = [
  { icon: MessageCircle, title: "Mensagens no WhatsApp", text: "Pedidos e orçamentos direto na conversa.", tile: "bg-magenta-cmyk text-white" },
  { icon: MapPin, title: "Clientes da região", text: "Anúncio para quem está perto de você.", tile: "bg-yellow-cmyk text-ink" },
  { icon: Smartphone, title: "Instagram e Facebook", text: "No feed, nos stories e nos reels.", tile: "bg-cyan-cmyk text-ink" },
  { icon: Search, title: "Google", text: "Para quem já procura o que você vende.", tile: "bg-ink text-white" },
]

const passos = [
  { title: "Diagnóstico", text: "Entendemos seu negócio e seu objetivo." },
  { title: "Campanha no ar", text: "Montamos o público e configuramos tudo." },
  { title: "Relatório", text: "Acompanhamos, ajustamos e te mostramos os resultados." },
]

const faq = [
  {
    q: "A verba dos anúncios está inclusa?",
    a: "Não. A verba você define e paga direto à Meta ou ao Google. A nossa parte é a gestão.",
  },
  {
    q: "Vocês criam as artes dos anúncios?",
    a: "A gestão de tráfego é só tráfego: você envia as artes e vídeos que já tem. Se quiser que a gente crie, conversamos sobre o pacote Criativos + Tráfego.",
  },
  {
    q: "Dá para anunciar só para a minha cidade?",
    a: "Dá. O anúncio pode aparecer só para quem está na sua cidade ou num raio ao redor do seu negócio.",
  },
  {
    q: "Vocês garantem vendas?",
    a: "Nenhum anúncio tem resultado garantido. A gente planeja, acompanha, ajusta e te mostra o que está funcionando.",
  },
]

export default function TrafegoPagoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 overflow-x-clip">
        <section className="relative isolate overflow-hidden bg-ink py-14 md:py-20">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="animate-float absolute -left-24 -top-24 h-80 w-80 rounded-full bg-yellow-cmyk/25 blur-3xl" />
            <div className="animate-float-slow absolute right-[-6rem] top-10 h-96 w-96 rounded-full bg-magenta-cmyk/30 blur-3xl" />
            <div className="bg-halftone absolute inset-0 text-white/[0.06]" />
          </div>
          <div className="container relative mx-auto px-4 md:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
              <div className="text-center lg:text-left">
                <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/20">
                  <span className="h-2 w-2 rounded-full bg-yellow-cmyk" aria-hidden="true" />
                  Tráfego Pago
                </span>
                <h1 className="mb-5 text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
                  Anúncios para quem está <span className="text-gradient-cmyk">perto do seu negócio</span>
                </h1>
                <p className="mx-auto mb-8 max-w-xl text-pretty text-lg text-white/85 md:text-xl lg:mx-0">
                  Campanhas no Instagram, Facebook e Google que levam clientes até o seu WhatsApp.
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                  <BotaoConsultar
                    item="trafego"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-yellow-cmyk px-8 text-base font-bold text-ink shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]"
                  />
                  <a
                    href={linkWhatsApp("Olá! Quero anunciar meu negócio. Podemos conversar?")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-cyan-cmyk px-7 text-base font-semibold text-white transition-colors hover:bg-cyan-cmyk hover:text-ink"
                  >
                    <MousePointerClick className="h-5 w-5" aria-hidden="true" />
                    Falar no WhatsApp
                  </a>
                </div>
              </div>
              <AdFeedMockup />
            </div>
          </div>
        </section>
        <div className="bg-cmyk-stripe h-1.5 w-full" aria-hidden="true" />

        <section className="bg-yellow-soft py-14 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <SectionTitle title="O que o anúncio faz por você" />
            <CartoesCurtos itens={objetivos} />
          </div>
        </section>

        <section id="como-funciona" className="scroll-mt-24 bg-white py-14 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <SectionTitle title="Como funciona" />
            <PassosCurtos passos={passos} />
          </div>
        </section>

        <Faq perguntas={faq} cor="yellow" />

        <CtaFinal titulo="Vamos colocar seu negócio na tela de quem está por perto?" texto="O primeiro papo é sem compromisso.">
          <BotaoConsultar
            item="trafego"
            className="inline-flex items-center gap-2 rounded-full bg-yellow-cmyk px-7 py-3.5 font-bold text-ink shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]"
          >
            <Tag className="h-5 w-5" aria-hidden="true" />
            Consultar valores
          </BotaoConsultar>
        </CtaFinal>
      </main>
      <Footer chamada={false} mensagemWhatsApp="Olá! Vim pela página de Tráfego Pago do site e tenho uma dúvida." />
      <WhatsAppFloat mensagem="Olá! Quero saber mais sobre anúncios para o meu negócio." />
    </div>
  )
}
