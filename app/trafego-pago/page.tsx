import type { Metadata } from "next"
import Link from "next/link"
import {
  MapPin,
  MessageCircle,
  FileBarChart,
  Smartphone,
  Search,
  MousePointerClick,
  ClipboardList,
  Stethoscope,
  Crosshair,
  Palette,
  Rocket,
  Wallet,
  Settings2,
  Info,
  ListChecks,
  ArrowDown,
  Plus,
  Megaphone,
} from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { linkWhatsApp } from "@/lib/produtos"
import { AdFeedMockup, RaioMapa } from "@/components/servicos/mockups"
import { Faq } from "@/components/servicos/faq"
import { SectionTitle, Etapas, InclusoLista, ComboRedesTrafego, CtaFinal } from "@/components/servicos/blocos"
import { MSG_COMBO_REDES_TRAFEGO } from "@/components/servicos/frentes"

export const metadata: Metadata = {
  title: "Tráfego Pago: anúncios no Instagram, Facebook e Google | Cartões Rio Claro",
  description:
    "Gestão de anúncios no Instagram, Facebook e Google para negócios de qualquer cidade, com atendimento online. Campanhas para WhatsApp, alcance local, tráfego e cadastros. Preço da gestão sob consulta.",
  alternates: { canonical: "/trafego-pago" },
}

const destaques = [
  { icon: MapPin, label: "Público por localização", color: "text-yellow-cmyk" },
  { icon: MessageCircle, label: "Campanhas para WhatsApp", color: "text-magenta-cmyk" },
  { icon: FileBarChart, label: "Relatório de acompanhamento", color: "text-cyan-cmyk" },
]

const objetivos = [
  {
    icon: MessageCircle,
    title: "Chamar no WhatsApp",
    text: "Para quem quer receber pedidos, orçamentos e agendamentos direto na conversa.",
    tile: "bg-magenta-cmyk text-white",
  },
  {
    icon: MapPin,
    title: "Alcance local",
    text: "Para mostrar sua loja, promoção ou evento para o maior número de pessoas perto de você.",
    tile: "bg-yellow-cmyk text-ink",
  },
  {
    icon: MousePointerClick,
    title: "Tráfego",
    text: "Para levar pessoas ao seu perfil, site ou cardápio.",
    tile: "bg-cyan-cmyk text-ink",
  },
  {
    icon: ClipboardList,
    title: "Cadastros (leads)",
    text: "Para coletar contatos de interessados por meio de um formulário.",
    tile: "bg-ink text-white",
  },
]

const etapas = [
  {
    icon: Stethoscope,
    title: "Diagnóstico",
    text: "Entendemos seu negócio, seu objetivo, quem é seu cliente e quanto você quer investir. Também olhamos seu perfil e o que a concorrência local anuncia.",
  },
  {
    icon: Crosshair,
    title: "Público e localização",
    text: "Definimos quem vai ver o anúncio: raio ao redor do seu negócio ou bairros e cidades que você escolher, faixa de idade e interesses.",
  },
  {
    icon: Palette,
    title: "Material do anúncio",
    text: "Os anúncios usam as artes e vídeos que você já tem. Se quiser que a gente crie os criativos, isso fica no pacote Criativos + Tráfego, combinado numa conversa.",
  },
  {
    icon: Rocket,
    title: "Campanha no ar",
    text: "Configuramos a campanha na plataforma escolhida com o objetivo certo e a verba combinada.",
  },
  {
    icon: FileBarChart,
    title: "Acompanhamento e relatório",
    text: "Acompanhamos os números, fazemos ajustes durante a campanha e te mandamos um relatório com o que aconteceu e os próximos passos.",
  },
]

const faq = [
  {
    q: "Quanto custa o tráfego pago?",
    a: "São dois valores: a verba do anúncio, que você define e paga direto à Meta ou ao Google, e a nossa gestão, que é sob consulta conforme o tamanho da campanha.",
  },
  {
    q: "Qual verba mínima preciso para anunciar?",
    a: "Dá para começar com uma verba pequena e aumentar conforme os resultados aparecem. No diagnóstico a gente conversa sobre um valor que faça sentido para o seu objetivo.",
  },
  {
    q: "Vocês garantem vendas?",
    a: "Nenhum anúncio tem resultado garantido. O que a gente faz é planejar, acompanhar de perto, ajustar e te mostrar no relatório o que está funcionando.",
  },
  {
    q: "Dá para anunciar só para a minha cidade?",
    a: "Dá. Os anúncios podem ser mostrados só para quem está na sua cidade, dentro de um raio ao redor do seu negócio ou em bairros e cidades que você escolher. E atendemos negócios de qualquer lugar do Brasil, tudo online.",
  },
  {
    q: "Meta Ads ou Google Ads: qual é melhor para mim?",
    a: "Depende do seu negócio. Instagram e Facebook são bons para mostrar produtos e promoções para quem mora perto; o Google é bom para quem já está procurando o que você vende. No diagnóstico a gente indica por onde começar.",
  },
  {
    q: "Preciso ter a gestão de redes sociais para anunciar?",
    a: "Não é obrigatório, mas ajuda: quem vê o anúncio costuma visitar seu perfil. Por isso oferecemos o pacote Criativos + Tráfego.",
  },
  {
    q: "Vocês criam as artes dos anúncios?",
    a: "A gestão de tráfego é só tráfego: você envia as artes e vídeos que já tem. Se quiser que a gente crie os criativos, a gente conversa e monta o pacote Criativos + Tráfego para você.",
  },
]

export default function TrafegoPagoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 overflow-x-clip">
        {/* 1. Hero */}
        <section className="relative isolate overflow-hidden bg-ink py-16 md:py-24">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="animate-float absolute -left-24 -top-24 h-80 w-80 rounded-full bg-yellow-cmyk/25 blur-3xl" />
            <div className="animate-float-slow absolute right-[-6rem] top-10 h-96 w-96 rounded-full bg-magenta-cmyk/30 blur-3xl" />
            <div className="bg-halftone absolute inset-0 text-white/[0.06]" />
          </div>
          <div className="container relative mx-auto px-4 md:px-6">
            <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
              <div className="text-center lg:text-left">
                <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/20 backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-yellow-cmyk" aria-hidden="true" />
                  Tráfego Pago · Atendimento online
                </span>
                <h1 className="mb-6 text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
                  Anúncios para quem está <span className="text-gradient-cmyk">perto do seu negócio</span>
                </h1>
                <p className="mx-auto mb-8 max-w-xl text-pretty text-lg text-white/85 md:text-xl lg:mx-0">
                  A gente cria e acompanha campanhas no Instagram, Facebook e Google para levar gente da sua região até
                  o seu WhatsApp, seu perfil ou sua porta.
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                  <a
                    href={linkWhatsApp(
                      "Olá! Vim pela página de Tráfego Pago do site e quero anunciar meu negócio. Podemos conversar?",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-yellow-cmyk px-8 text-base font-bold text-ink shadow-lg shadow-yellow-cmyk/20 transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]"
                  >
                    <Megaphone className="h-5 w-5" aria-hidden="true" />
                    Quero anunciar
                  </a>
                  <a
                    href="#como-funciona"
                    className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-cyan-cmyk px-7 text-base font-semibold text-white transition-colors hover:bg-cyan-cmyk hover:text-ink"
                  >
                    <ArrowDown className="h-5 w-5" aria-hidden="true" />
                    Como funciona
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
              <AdFeedMockup />
            </div>
          </div>
        </section>
        <div className="bg-cmyk-stripe h-1.5 w-full" aria-hidden="true" />

        {/* 2. Onde seus anúncios aparecem + mapa de raio */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <SectionTitle
              eyebrow="Plataformas"
              eyebrowClass="text-magenta-ink"
              title="Onde seus anúncios aparecem"
              sub="Por onde começar é definido com você no diagnóstico, conforme o seu negócio e o seu objetivo."
            />
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
              <div className="grid gap-5">
                <article className="group relative overflow-hidden rounded-3xl bg-magenta-soft p-6 transition-all hover:-translate-y-1 hover:shadow-xl md:p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-magenta-cmyk text-white shadow-md">
                      <Smartphone className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-bold text-ink">Meta Ads: Instagram e Facebook</h3>
                  </div>
                  <p className="leading-relaxed text-ink/80">
                    Anúncios no feed, stories e reels para pessoas da sua região, usando as artes e
                    vídeos do seu negócio.
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-magenta-ink">
                    {["Feed", "Stories", "Reels"].map((t) => (
                      <li key={t} className="rounded-full bg-white px-3 py-1">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
                <article className="group relative overflow-hidden rounded-3xl bg-cyan-soft p-6 transition-all hover:-translate-y-1 hover:shadow-xl md:p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-cmyk text-ink shadow-md">
                      <Search className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-bold text-ink">Google Ads</h3>
                  </div>
                  <p className="leading-relaxed text-ink/80">
                    Seu negócio aparecendo para quem pesquisa no Google pelo que você vende ou pelo serviço que você
                    presta.
                  </p>
                  {/* busca estilizada */}
                  <div className="mt-4 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm text-ink/70 shadow-sm" aria-hidden="true">
                    <Search className="h-4 w-4 text-cyan-ink" />
                    <span>barbearia perto de mim</span>
                    <span className="ml-auto h-4 w-px animate-pulse bg-ink/60" />
                  </div>
                </article>
              </div>
              <div>
                <RaioMapa />
                <p className="mt-4 text-center text-sm text-ink/70">
                  Ilustração: o anúncio aparece para quem está dentro da região que você escolher.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Objetivos */}
        <section className="relative overflow-hidden bg-yellow-soft py-16 md:py-24">
          <div className="bg-halftone pointer-events-none absolute right-0 top-0 h-72 w-72 text-yellow-cmyk/60" aria-hidden="true" />
          <div className="container relative mx-auto px-4 md:px-6">
            <SectionTitle
              eyebrow="Objetivos de campanha"
              eyebrowClass="text-yellow-ink"
              title="O que você quer que o anúncio faça?"
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {objetivos.map((o) => (
                <article
                  key={o.title}
                  className="group flex gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:block sm:p-6"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md sm:mb-5 ${o.tile} transition-transform group-hover:-rotate-6 group-hover:scale-110`}
                  >
                    <o.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="mb-1.5 text-lg font-bold text-ink sm:mb-2">{o.title}</h3>
                    <p className="text-sm leading-relaxed text-ink/75">{o.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Como funciona */}
        <section id="como-funciona" className="scroll-mt-24 bg-white py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <SectionTitle eyebrow="Passo a passo" eyebrowClass="text-cyan-ink" title="Do diagnóstico ao acompanhamento" />
            <Etapas etapas={etapas} />
          </div>
        </section>

        {/* 5. Verba x gestão */}
        <section className="bg-white pb-16 md:pb-24">
          <div className="container mx-auto max-w-5xl px-4 md:px-6">
            <div className="rounded-[2rem] border-4 border-yellow-cmyk bg-white p-6 shadow-lg md:p-10">
              <div className="mb-8 text-center">
                <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-cmyk text-ink">
                  <Info className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mb-2 text-sm font-bold uppercase tracking-widest text-yellow-ink">Verba x gestão</p>
                <h2 className="text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                  Entenda os dois valores
                </h2>
              </div>
              <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
                <div className="rounded-3xl bg-yellow-soft p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-cmyk text-ink">
                      <Wallet className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-ink">Verba de anúncio</h3>
                      <p className="text-xs font-semibold text-yellow-ink">Vai para a plataforma</p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-ink/80">
                    É o valor que vai para a Meta ou o Google para mostrar seus anúncios. Você define quanto quer
                    investir e paga direto à plataforma, no seu cartão ou boleto/Pix conforme a plataforma permitir.
                  </p>
                </div>
                <div className="flex items-center justify-center" aria-hidden="true">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white">
                    <Plus className="h-5 w-5" />
                  </span>
                </div>
                <div className="rounded-3xl bg-ink p-6 text-white">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-magenta-cmyk text-white">
                      <Settings2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">Gestão</h3>
                      <p className="text-xs font-semibold text-yellow-cmyk">É o nosso trabalho</p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-white/85">
                    Diagnóstico, público, configuração, acompanhamento e relatório.{" "}
                    <strong className="text-white">Valor sob consulta</strong>, de acordo com o tamanho e o número de
                    campanhas.
                  </p>
                </div>
              </div>
              <p className="mt-6 flex items-start justify-center gap-2 text-center text-sm font-semibold text-ink/80">
                Assim você sabe exatamente quanto vai para o anúncio e quanto é pelo serviço.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Incluso / para começar */}
        <section className="bg-cyan-soft py-16 md:py-24">
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <SectionTitle eyebrow="Sem surpresa" eyebrowClass="text-cyan-ink" title="O que entra na gestão" />
            <div className="grid gap-6 lg:grid-cols-3">
              <InclusoLista
                tipo="sim"
                titulo="Na gestão está incluso"
                itens={[
                  "Diagnóstico do negócio e do objetivo",
                  "Definição de público e localização",
                  "Configuração das campanhas",
                  "Acompanhamento e ajustes",
                  "Relatório de resultados",
                  "Atendimento pelo WhatsApp",
                ]}
              />
              <InclusoLista
                tipo="nao"
                titulo="Não está incluso"
                itens={[
                  "Verba de anúncio (paga por você direto à plataforma)",
                  "Criação de criativos (artes e vídeos dos anúncios): só no pacote Criativos + Tráfego, combinado com você",
                  <>
                    Gestão do Instagram (posts do dia a dia): veja{" "}
                    <Link href="/redes-sociais" className="font-bold text-magenta-ink underline underline-offset-2">
                      Redes Sociais
                    </Link>
                  </>,
                ]}
              />
              <div className="rounded-3xl bg-yellow-cmyk p-6 shadow-md md:p-8">
                <h3 className="mb-5 flex items-center gap-3 text-xl font-bold text-ink">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-yellow-cmyk">
                    <ListChecks className="h-5 w-5" aria-hidden="true" />
                  </span>
                  Para começar você vai precisar de
                </h3>
                <ol className="space-y-4">
                  {[
                    "Instagram como conta profissional e página no Facebook (para Meta Ads)",
                    "Conta de anúncios no seu nome, com forma de pagamento cadastrada (a gente ajuda a configurar)",
                    "Artes ou vídeos para os anúncios (ou o pacote Criativos + Tráfego, se quiser que a gente crie)",
                    "WhatsApp do negócio para receber os contatos",
                  ].map((t, i) => (
                    <li key={t} className="flex items-start gap-3 text-ink">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-black">
                        {i + 1}
                      </span>
                      <span className="font-medium">{t}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Combo */}
        <ComboRedesTrafego
          titulo="Anúncio rende mais com perfil cuidado"
          texto="Quem clica no anúncio vai olhar seu Instagram. No pacote Criativos + Tráfego, a gente cria as artes dos anúncios e cuida do perfil com a mesma identidade. Combinamos tudo numa conversa."
          mensagem={MSG_COMBO_REDES_TRAFEGO}
          link={{ href: "/redes-sociais", label: "Ver gestão de redes sociais" }}
        />

        {/* 8. FAQ */}
        <Faq perguntas={faq} cor="yellow" />

        {/* 9. CTA final */}
        <CtaFinal
          titulo="Vamos colocar seu negócio na tela de quem está por perto?"
          texto="Conte pra gente o que você quer anunciar. O primeiro papo é sem compromisso."
        >
          <a
            href={linkWhatsApp("Olá! Quero anunciar meu negócio no Instagram/Facebook/Google. Meu objetivo é: ")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-yellow-cmyk px-7 py-3.5 font-bold text-ink shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Falar sobre anúncios no WhatsApp
          </a>
        </CtaFinal>
      </main>
      <Footer chamada={false} mensagemWhatsApp="Olá! Vim pela página de Tráfego Pago do site e tenho uma dúvida." />
      <WhatsAppFloat mensagem="Olá! Vim pela página de Tráfego Pago do site e quero saber mais sobre anúncios para o meu negócio." />
    </div>
  )
}
