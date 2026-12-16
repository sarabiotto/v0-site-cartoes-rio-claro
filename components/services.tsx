import Link from "next/link"
import { CreditCard, FileText, Flag, Award, ArrowRight, Check } from "lucide-react"
import { produtos, formatarReais } from "@/lib/produtos"

// Menor preço total da tabela, para o selo "a partir de".
function aPartirDe(ids: string[]) {
  const valores = produtos
    .filter((p) => ids.includes(p.id))
    .flatMap((p) => p.opcoes.flatMap((o) => Object.values(o.precos)))
  return valores.length ? formatarReais(Math.min(...valores)) : null
}

const services = [
  {
    icon: CreditCard,
    title: "Cartões de Visita",
    description: "Cartões coloridos só na frente ou frente e verso, para causar boa impressão desde o primeiro contato.",
    itens: ["Frente (4x0), frente e verso (4x4) ou verso P&B (4x1)", "Opção fosco com verniz localizado", "A partir de 250 unidades"],
    preco: aPartirDe(["cartao", "cartao-verniz"]),
    accent: {
      bar: "bg-cyan-cmyk",
      icon: "bg-cyan-cmyk text-ink",
      soft: "bg-cyan-soft",
      check: "text-cyan-ink",
      glow: "group-hover:shadow-cyan-cmyk/25",
    },
  },
  {
    icon: FileText,
    title: "Folhetos 90g",
    description: "Folhetos promocionais em papel 90g com impressão colorida, ideais para divulgar ofertas e eventos.",
    itens: ["Tamanhos 10 x 14 cm e 14 x 20 cm", "Colorido frente ou frente e verso", "A partir de 1.000 unidades"],
    preco: aPartirDe(["folheto"]),
    accent: {
      bar: "bg-magenta-cmyk",
      icon: "bg-magenta-cmyk text-white",
      soft: "bg-magenta-soft",
      check: "text-magenta-ink",
      glow: "group-hover:shadow-magenta-cmyk/25",
    },
  },
  {
    icon: Flag,
    title: "Banners em Lona",
    description: "Lona brilho de alta resistência com acabamento reforçado, para uso interno ou externo.",
    itens: ["De 30 x 40 cm até 150 x 200 cm", "Acompanha bastão de madeira e cordão", "A partir de 1 unidade"],
    preco: aPartirDe(["banner"]),
    accent: {
      bar: "bg-yellow-cmyk",
      icon: "bg-yellow-cmyk text-ink",
      soft: "bg-yellow-soft",
      check: "text-yellow-ink",
      glow: "group-hover:shadow-yellow-cmyk/30",
    },
  },
]

export function Services() {
  return (
    <section id="servicos" className="relative scroll-mt-24 overflow-hidden bg-cyan-soft py-16 md:py-24">
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-cmyk/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-magenta-cmyk/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-ink">Nossos produtos</p>
          <h2 className="mb-4 text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Tudo o que seu negócio precisa para aparecer
          </h2>
          <p className="text-pretty text-ink/75">
            Como representantes, trabalhamos com grandes parques gráficos do país para garantir bom preço e qualidade
            de impressão.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${service.accent.glow}`}
            >
              <div className={`h-2 w-full ${service.accent.bar}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-md ${service.accent.icon} transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                  >
                    <service.icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  {service.preco && (
                    <div className={`rounded-2xl px-3 py-2 text-right ${service.accent.soft}`}>
                      <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink/70">
                        a partir de
                      </span>
                      <span className="block text-lg font-extrabold leading-tight text-ink">{service.preco}</span>
                    </div>
                  )}
                </div>
                <h3 className="mb-2 text-xl font-bold text-ink">{service.title}</h3>
                <p className="mb-5 text-sm leading-relaxed text-ink/75">{service.description}</p>
                <ul className="mb-6 space-y-2 text-sm text-ink/85">
                  {service.itens.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${service.accent.check}`} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/orcamento"
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:underline"
                >
                  Calcular preço
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Destaque de representação */}
        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-4 rounded-3xl bg-ink p-6 text-center text-white shadow-lg sm:flex-row sm:text-left md:p-7">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-yellow-cmyk text-ink">
            <Award className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="text-sm leading-relaxed text-white/85 md:text-base">
            <strong className="text-yellow-cmyk">Vantagem de representação:</strong> conectamos você a grandes parques
            gráficos do Brasil, negociando bons preços com atendimento personalizado e online, onde você estiver.
          </p>
        </div>
      </div>
    </section>
  )
}
