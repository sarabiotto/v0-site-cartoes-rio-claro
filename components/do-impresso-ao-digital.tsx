import Link from "next/link"
import { Printer, Instagram, Megaphone, QrCode, Palette, MapPin, ArrowRight, MessageCircle, Check } from "lucide-react"
import { linkWhatsApp } from "@/lib/produtos"

const cards = [
  {
    icon: Printer,
    title: "Gráfica",
    promessa: "Sua marca na mão do cliente",
    text: "Cartões de visita, folhetos 90g e banners em lona com bom preço e retirada grátis no nosso local.",
    bullets: ["Calculadora de preços na hora", "Editor de arte grátis", "Retirada seg. a sex., 8h às 18h"],
    link: { href: "/#servicos", label: "Ver produtos" },
    bar: "bg-cyan-cmyk",
    tile: "bg-cyan-cmyk text-ink",
    soft: "bg-cyan-soft",
    check: "text-cyan-ink",
    linkColor: "text-cyan-ink",
    glow: "group-hover:shadow-cyan-cmyk/25",
  },
  {
    icon: Instagram,
    title: "Redes Sociais",
    promessa: "Seu Instagram em dia, com cara profissional",
    text: "Posts, carrosséis, reels e stories com a identidade da sua marca, num pacote mensal do tamanho do seu negócio.",
    bullets: ["Plano de conteúdo do mês", "Criativos para datas especiais", "Preços abertos por item"],
    link: { href: "/redes-sociais#monte-seu-pacote", label: "Montar meu pacote" },
    bar: "bg-magenta-cmyk",
    tile: "bg-magenta-cmyk text-white",
    soft: "bg-magenta-soft",
    check: "text-magenta-ink",
    linkColor: "text-magenta-ink",
    glow: "group-hover:shadow-magenta-cmyk/25",
    novo: true,
  },
  {
    icon: Megaphone,
    title: "Tráfego Pago",
    promessa: "Anúncios para quem está perto de você",
    text: "Anúncios no Instagram, Facebook e Google mostrados para quem está perto de você, em Rio Claro e região.",
    bullets: ["Campanhas para chamar no WhatsApp", "Público por região", "Acompanhamento e relatório"],
    link: { href: "/trafego-pago", label: "Entender como funciona" },
    bar: "bg-yellow-cmyk",
    tile: "bg-yellow-cmyk text-ink",
    soft: "bg-yellow-soft",
    check: "text-yellow-ink",
    linkColor: "text-ink",
    glow: "group-hover:shadow-yellow-cmyk/30",
    novo: true,
  },
]

const passos = [
  {
    icon: QrCode,
    title: "O cartão leva ao Instagram",
    text: "QR code no cartão ou folheto direto para o seu perfil ou WhatsApp.",
    tile: "bg-cyan-cmyk text-ink",
  },
  {
    icon: Palette,
    title: "O post tem a cara do folheto",
    text: "Mesmas cores, fontes e logo em tudo o que você publica.",
    tile: "bg-magenta-cmyk text-white",
  },
  {
    icon: MapPin,
    title: "O anúncio traz quem está perto",
    text: "Campanhas para pessoas da sua região chamarem você no WhatsApp.",
    tile: "bg-yellow-cmyk text-ink",
  },
]

export function DoImpressoAoDigital() {
  return (
    <section id="do-impresso-ao-digital" className="relative scroll-mt-24 overflow-hidden bg-white py-16 md:py-24">
      <div className="bg-halftone pointer-events-none absolute -left-10 top-10 h-72 w-72 text-magenta-cmyk/15" aria-hidden="true" />
      <div className="bg-halftone pointer-events-none absolute -right-10 bottom-24 h-72 w-72 text-yellow-cmyk/40" aria-hidden="true" />

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta-ink">Do impresso ao digital</p>
          <h2 className="mb-4 text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Sua marca no papel e no Instagram, <span className="text-magenta-ink">com a mesma cara</span>
          </h2>
          <p className="text-pretty text-ink/75 md:text-lg">
            Cartão, folheto, banner, posts e anúncios feitos por quem já conhece sua marca. Tudo combinando, tudo por um
            só WhatsApp.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.title}
              className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${c.glow}`}
            >
              <div className={`h-2 w-full ${c.bar}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-md ${c.tile} transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                  >
                    <c.icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  {c.novo && (
                    <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                      Novo
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-ink">{c.title}</h3>
                <p className={`mb-3 text-sm font-semibold ${c.check}`}>{c.promessa}</p>
                <p className="mb-5 text-sm leading-relaxed text-ink/75">{c.text}</p>
                <ul className={`mb-6 space-y-2 rounded-2xl ${c.soft} p-4 text-sm text-ink/85`}>
                  {c.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${c.check}`} aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  href={c.link.href}
                  className={`mt-auto inline-flex items-center gap-1.5 text-sm font-bold ${c.linkColor} hover:underline`}
                >
                  {c.link.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Como uma coisa puxa a outra */}
        <div className="relative isolate mt-12 overflow-hidden rounded-[2rem] bg-ink px-6 py-10 text-white shadow-xl md:px-10 md:py-12">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-cyan-cmyk/25 blur-3xl" />
            <div className="absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-magenta-cmyk/25 blur-3xl" />
            <div className="bg-halftone absolute inset-0 text-white/[0.05]" />
          </div>
          <p className="mb-8 text-center text-sm font-bold uppercase tracking-widest text-yellow-cmyk">
            Como uma coisa puxa a outra
          </p>
          <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
            {passos.map((p, i) => (
              <li key={p.title} className="relative flex flex-col items-center text-center">
                <span
                  className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg ${p.tile} ${
                    i % 2 ? "rotate-3" : "-rotate-3"
                  }`}
                >
                  <p.icon className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 className="mb-1.5 text-lg font-bold">{p.title}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-white/80">{p.text}</p>
                {i < passos.length - 1 && (
                  <ArrowRight
                    className="absolute -right-5 top-5 hidden h-7 w-7 text-white/50 md:block"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
          <div className="mt-10 flex justify-center">
            <a
              href={linkWhatsApp(
                'Olá! Vi no site a parte "Do impresso ao digital" e quero conversar sobre minha marca (impressos, Instagram e anúncios).',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-cmyk px-7 py-3.5 font-bold text-ink shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Conversar sobre minha marca
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
