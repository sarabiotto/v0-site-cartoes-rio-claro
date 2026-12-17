import type { Metadata } from "next"
import Link from "next/link"
import {
  CalendarDays,
  Palette,
  Tag,
  MessageCircle,
  Store,
  Scissors,
  Beer,
  UtensilsCrossed,
  Wrench,
  Rocket,
  Search,
  CheckCircle2,
  Send,
} from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { linkWhatsApp } from "@/lib/produtos"
import { BotaoValoresWhats } from "@/components/consultar"
import { PhoneFeed, StoriesStrip } from "@/components/servicos/mockups"
import { Faq } from "@/components/servicos/faq"
import { SectionTitle, Etapas, InclusoLista, CtaFinal } from "@/components/servicos/blocos"

export const metadata: Metadata = {
  title: "Gestão de Redes Sociais para o seu negócio | Cartões Rio Claro",
  description:
    "Gestão de Instagram para negócios de qualquer cidade, com atendimento online: posts, carrosséis, reels e stories com a cara da sua marca. Consulte os valores pelo WhatsApp.",
  alternates: { canonical: "/redes-sociais" },
}

const destaques = [
  { icon: CalendarDays, label: "Plano de conteúdo do mês", color: "text-cyan-cmyk" },
  { icon: Palette, label: "Mesma identidade dos seus impressos", color: "text-magenta-cmyk" },
  { icon: Tag, label: "Preços abertos por item", color: "text-yellow-cmyk" },
]

const publico = [
  { icon: Store, label: "Lojas" },
  { icon: Scissors, label: "Barbearias e salões" },
  { icon: Beer, label: "Bares e cervejarias" },
  { icon: UtensilsCrossed, label: "Restaurantes e lanchonetes" },
  { icon: Wrench, label: "Prestadores de serviço" },
  { icon: Rocket, label: "Quem está abrindo o negócio" },
]

const etapas = [
  {
    icon: MessageCircle,
    title: "Conversa no WhatsApp",
    text: "Você conta sobre o seu negócio, seu público e o que quer com o Instagram.",
  },
  {
    icon: Search,
    title: "Análise do perfil e da concorrência",
    text: "A gente olha seu perfil e o de negócios parecidos para entender o que funciona.",
  },
  {
    icon: CalendarDays,
    title: "Plano do mês",
    text: "Você recebe o plano de conteúdo com temas, formatos e datas.",
  },
  {
    icon: CheckCircle2,
    title: "Criação e aprovação",
    text: "Criamos as artes e legendas e você aprova antes de ir ao ar.",
  },
  {
    icon: Send,
    title: "Próximo mês",
    text: "Com o mês rodando, o plano seguinte já é montado com base no que deu certo.",
  },
]

const faq = [
  {
    q: "Preciso escolher um pacote pronto?",
    a: "Não. Você conta o que precisa (posts, carrosséis, reels, stories) e a gente monta o pacote do tamanho do seu negócio, com os valores pelo WhatsApp.",
  },
  {
    q: "Eu preciso gravar os vídeos dos reels?",
    a: "Sim, nos reels com edição simples você grava no celular e manda pra gente; nós cuidamos dos cortes, textos e música. Se preferir, o pacote pode ter só posts, carrosséis e stories.",
  },
  {
    q: "Vou ver as artes antes de publicar?",
    a: "Vai. Você recebe o plano do mês e as artes para aprovar antes de irem ao ar.",
  },
  {
    q: "A gestão inclui anúncios pagos?",
    a: "Não. Anúncios são um serviço à parte, o Tráfego Pago, com a verba paga por você direto à plataforma. Dá para combinar os dois.",
  },
  {
    q: "Atendem negócios de qualquer cidade?",
    a: "Sim. Todo o atendimento é online, pelo WhatsApp: você aprova o plano e as artes de onde estiver, em qualquer cidade do Brasil.",
  },
  {
    q: "Vocês fazem posts para datas especiais?",
    a: "Fazemos. O plano do mês já considera as datas importantes para o seu ramo, como Natal, Dia das Mães e Black Friday.",
  },
]

export default function RedesSociaisPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 overflow-x-clip">
        {/* 1. Hero */}
        <section className="relative isolate overflow-hidden bg-ink py-16 md:py-24">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="animate-float absolute -left-24 -top-24 h-80 w-80 rounded-full bg-magenta-cmyk/35 blur-3xl" />
            <div className="animate-float-slow absolute right-[-6rem] top-10 h-96 w-96 rounded-full bg-cyan-cmyk/30 blur-3xl" />
            <div className="bg-halftone absolute inset-0 text-white/[0.06]" />
          </div>
          <div className="container relative mx-auto px-4 md:px-6">
            <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
              <div className="text-center lg:text-left">
                <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/20 backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-magenta-cmyk" aria-hidden="true" />
                  Redes Sociais · Atendimento online
                </span>
                <h1 className="mb-6 text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
                  Seu Instagram em dia, <span className="text-gradient-cmyk">com a cara da sua marca</span>
                </h1>
                <p className="mx-auto mb-8 max-w-xl text-pretty text-lg text-white/85 md:text-xl lg:mx-0">
                  A gente planeja, cria e organiza os posts do seu negócio todo mês. Você escolhe o que precisa, consulta os
                  valores e acompanha tudo pelo WhatsApp.
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                  <BotaoValoresWhats servico="redes" className="inline-flex h-12 items-center gap-2 rounded-full bg-yellow-cmyk px-8 text-base font-bold text-ink shadow-lg shadow-yellow-cmyk/20 transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]" />
                  <a
                    href={linkWhatsApp(
                      "Olá! Vim pela página de Redes Sociais do site e quero saber mais sobre a gestão do meu Instagram.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-cyan-cmyk px-7 text-base font-semibold text-white transition-colors hover:bg-cyan-cmyk hover:text-ink"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Falar no WhatsApp
                  </a>
                </div>
                <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-white/90 lg:justify-start">
                  {destaques.map((d) => (
                    <li key={d.label} className="flex items-center gap-2">
                      <d.icon className={`h-4 w-4 ${d.color}`} aria-hidden="true" />
                      {d.label}
                    </li>
                  ))}
                </ul>
              </div>
              <PhoneFeed />
            </div>
          </div>
        </section>
        <div className="bg-cmyk-stripe h-1.5 w-full" aria-hidden="true" />

        {/* 2. Para quem é */}
        <section className="bg-white py-14 md:py-20">
          <div className="container mx-auto grid items-center gap-10 px-4 md:px-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="min-w-0">
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-ink">Para quem é</p>
              <h2 className="text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                Feito para o comércio da cidade
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-ink/75 md:text-lg">
                Para quem tem loja, barbearia, salão, bar, cervejaria, restaurante ou presta serviço e sabe que precisa
                aparecer no Instagram, mas não tem tempo de cuidar disso toda semana.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {publico.map((p, i) => (
                  <li
                    key={p.label}
                    className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold text-ink ${
                      ["bg-cyan-soft", "bg-magenta-soft", "bg-yellow-soft"][i % 3]
                    }`}
                  >
                    <p.icon
                      className={`h-4 w-4 ${["text-cyan-ink", "text-magenta-ink", "text-yellow-ink"][i % 3]}`}
                      aria-hidden="true"
                    />
                    {p.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 rounded-[2rem] bg-cyan-soft px-4 py-10">
              <StoriesStrip />
              <p className="mt-8 text-center text-sm font-semibold text-ink/75">
                Stories, posts e reels com a cara do seu negócio
              </p>
            </div>
          </div>
        </section>

        {/* 6. Como funciona */}
        <section id="como-funciona" className="scroll-mt-24 bg-yellow-soft py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <SectionTitle
              eyebrow="Passo a passo"
              eyebrowClass="text-yellow-ink"
              title="Como funciona, do primeiro papo à arte aprovada"
            />
            <Etapas etapas={etapas} />
          </div>
        </section>

        {/* 7. Incluso / não incluso */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto max-w-5xl px-4 md:px-6">
            <SectionTitle eyebrow="Sem surpresa" eyebrowClass="text-cyan-ink" title="O que entra e o que fica de fora" />
            <div className="grid gap-6 md:grid-cols-2">
              <InclusoLista
                tipo="sim"
                titulo="Está incluso no pacote"
                itens={[
                  "Planejamento do conteúdo do mês",
                  "Criação das artes com a identidade da sua marca",
                  "Legendas para os posts e carrosséis",
                  "Edição simples dos reels (vídeo enviado por você)",
                  "Datas comemorativas e campanhas do seu ramo",
                  "Aprovação das artes por você antes de irem ao ar",
                  "Atendimento pelo WhatsApp",
                ]}
              />
              <div className="flex flex-col gap-6">
                <InclusoLista
                  tipo="nao"
                  titulo="Não está incluso"
                  itens={[
                    <>
                      Gestão de anúncios pagos: veja{" "}
                      <Link href="/trafego-pago" className="font-bold text-magenta-ink underline underline-offset-2">
                        Tráfego Pago
                      </Link>
                    </>,
                    "Verba de impulsionamento/anúncio",
                    "Gravação de vídeo e fotos no local",
                  ]}
                />
                <p className="rounded-2xl bg-cyan-soft p-4 text-sm text-ink/80">
                  Tem alguma necessidade diferente? Conte pra gente no WhatsApp e combinamos com você o que faz sentido
                  para o seu negócio.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <Faq perguntas={faq} cor="magenta" />

        {/* 10. CTA final */}
        <CtaFinal
          titulo="Bora deixar seu Instagram em dia?"
          texto="Consulte os valores ou chame a gente no WhatsApp. A conversa é sem compromisso."
        >
          <BotaoValoresWhats servico="redes" className="inline-flex items-center gap-2 rounded-full bg-yellow-cmyk px-7 py-3.5 font-bold text-ink shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]" />
          <a
            href={linkWhatsApp("Olá! Quero deixar o Instagram do meu negócio em dia. Podemos conversar?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-cyan-cmyk px-7 py-3 font-bold text-white transition-colors hover:bg-cyan-cmyk hover:text-ink"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Chamar no WhatsApp
          </a>
        </CtaFinal>
      </main>
      <Footer chamada={false} mensagemWhatsApp="Olá! Vim pela página de Redes Sociais do site e tenho uma dúvida." />
      <WhatsAppFloat mensagem="Olá! Vim pela página de Redes Sociais do site e quero saber mais sobre a gestão do meu Instagram." />
    </div>
  )
}
