import Link from "next/link"
import { Wand2, MessageCircle, MapPin, ArrowRight } from "lucide-react"
import { linkWhatsApp } from "@/lib/produtos"

const passos = [
  {
    n: "1",
    icon: Wand2,
    title: "Arte: sua, nossa ou do editor",
    text: "Já tem a arte? Pode usar. Quer fazer você mesmo? Use o editor grátis. Prefere não se preocupar? A gente monta a arte do seu impresso.",
    link: { href: "/criar-arte", label: "Abrir o editor" },
    badge: "bg-cyan-cmyk text-ink",
    soft: "bg-cyan-soft",
    linkColor: "text-cyan-ink",
    bar: "bg-cyan-cmyk",
  },
  {
    n: "2",
    icon: MessageCircle,
    title: "Receba o orçamento",
    text: "Conte o que precisa na caixinha \"Consultar valores\" e envie pelo WhatsApp. Mandamos o orçamento com valor e prazo.",
    link: { href: "/orcamento", label: "Consultar valores" },
    badge: "bg-magenta-cmyk text-white",
    soft: "bg-magenta-soft",
    linkColor: "text-magenta-ink",
    bar: "bg-magenta-cmyk",
  },
  {
    n: "3",
    icon: MapPin,
    title: "Retire no local",
    text: "Material pronto? Retire grátis no nosso local de trabalho, de segunda a sexta, das 8h às 18h. Entrega sob consulta.",
    link: { href: linkWhatsApp("Olá! Quero combinar a retirada do meu pedido. Qual é o endereço?"), label: "Combinar retirada", externo: true },
    badge: "bg-yellow-cmyk text-ink",
    soft: "bg-yellow-soft",
    linkColor: "text-yellow-ink",
    bar: "bg-yellow-cmyk",
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative scroll-mt-24 overflow-hidden bg-white py-16 md:py-24">
      <div className="bg-halftone pointer-events-none absolute -right-10 top-0 h-64 w-64 text-cyan-cmyk/25" aria-hidden="true" />
      <div className="bg-halftone pointer-events-none absolute -left-10 bottom-0 h-64 w-64 text-magenta-cmyk/20" aria-hidden="true" />

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta-ink">Simples assim</p>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Como funciona em 3 passos
          </h2>
        </div>

        <div className="relative">
          {/* linha ligando os passos (desktop) */}
          <div
            className="bg-cmyk-stripe pointer-events-none absolute left-[16%] right-[16%] top-14 hidden h-1 rounded-full opacity-60 md:block"
            aria-hidden="true"
          />
        <ol className="relative grid gap-6 md:grid-cols-3 md:gap-8">
          {passos.map((p) => (
            <li
              key={p.n}
              className={`group relative flex flex-col rounded-3xl ${p.soft} p-6 pt-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8`}
            >
              <div className="mb-5 flex items-center gap-4">
                <span
                  className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl font-black shadow-md ${p.badge} transition-transform group-hover:-rotate-6`}
                >
                  {p.n}
                </span>
                <p.icon className="h-7 w-7 text-ink/70" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-ink">{p.title}</h3>
              <p className="mb-5 flex-1 leading-relaxed text-ink/75">{p.text}</p>
              <Link
                href={p.link.href}
                {...("externo" in p.link ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`inline-flex items-center gap-1.5 text-sm font-bold ${p.linkColor} hover:underline`}
              >
                {p.link.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <span className={`absolute inset-x-8 bottom-0 h-1 rounded-t-full ${p.bar}`} aria-hidden="true" />
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}
