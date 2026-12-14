import Link from "next/link"
import { Check, X, MessageCircle, ArrowRight } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { linkWhatsApp } from "@/lib/produtos"

/* Blocos reaproveitados pelas páginas de serviço (/redes-sociais e /trafego-pago). */

export function Eyebrow({ children, className = "text-magenta-ink" }: { children: React.ReactNode; className?: string }) {
  return <p className={`mb-3 text-sm font-bold uppercase tracking-widest ${className}`}>{children}</p>
}

export function SectionTitle({
  eyebrow,
  eyebrowClass,
  title,
  sub,
  id,
}: {
  eyebrow?: string
  eyebrowClass?: string
  title: React.ReactNode
  sub?: React.ReactNode
  id?: string
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
      {eyebrow && <Eyebrow className={eyebrowClass}>{eyebrow}</Eyebrow>}
      <h2 id={id} className="text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {sub && <p className="mx-auto mt-3 max-w-xl text-pretty text-ink/75">{sub}</p>}
    </div>
  )
}

export type Etapa = { icon: LucideIcon; title: string; text: string }

const etapaCores = [
  "bg-cyan-cmyk text-ink",
  "bg-magenta-cmyk text-white",
  "bg-yellow-cmyk text-ink",
  "bg-ink text-white",
  "bg-cyan-cmyk text-ink",
]

export function Etapas({ etapas }: { etapas: Etapa[] }) {
  return (
    <div className="relative">
      <div
        className="bg-cmyk-stripe pointer-events-none absolute left-[10%] right-[10%] top-8 hidden h-1 rounded-full opacity-50 lg:block"
        aria-hidden="true"
      />
      <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {etapas.map((e, i) => (
          <li
            key={e.title}
            className="group relative flex gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5 transition-all hover:-translate-y-1 hover:shadow-lg sm:flex-col sm:gap-0 lg:items-center lg:text-center"
          >
            <div className="flex shrink-0 items-start sm:mb-4 lg:flex-col lg:items-center">
              <span
                className={`relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-md ${etapaCores[i % etapaCores.length]} transition-transform group-hover:-rotate-6`}
              >
                <e.icon className="h-6 w-6" aria-hidden="true" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-black text-ink shadow ring-1 ring-ink/10">
                  {i + 1}
                </span>
              </span>
            </div>
            <div>
              <h3 className="mb-1.5 font-bold text-ink">{e.title}</h3>
              <p className="text-sm leading-relaxed text-ink/75">{e.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function InclusoLista({
  titulo,
  itens,
  tipo,
}: {
  titulo: string
  itens: React.ReactNode[]
  tipo: "sim" | "nao"
}) {
  const sim = tipo === "sim"
  return (
    <div className={`rounded-3xl p-6 md:p-8 ${sim ? "bg-white shadow-md ring-1 ring-cyan-cmyk/30" : "bg-white/60 ring-1 ring-ink/10"}`}>
      <h3 className="mb-5 flex items-center gap-3 text-xl font-bold text-ink">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl ${sim ? "bg-cyan-cmyk text-ink" : "bg-magenta-soft text-magenta-ink"}`}
        >
          {sim ? <Check className="h-5 w-5" aria-hidden="true" /> : <X className="h-5 w-5" aria-hidden="true" />}
        </span>
        {titulo}
      </h3>
      <ul className="space-y-3">
        {itens.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-ink/85">
            {sim ? (
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-cyan-ink" aria-hidden="true" />
            ) : (
              <X className="mt-0.5 h-5 w-5 shrink-0 text-magenta-ink" aria-hidden="true" />
            )}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ComboRedesTrafego({
  titulo,
  texto,
  mensagem,
  link,
}: {
  titulo: string
  texto: string
  mensagem: string
  link: { href: string; label: string }
}) {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-10 text-white shadow-xl md:px-12 md:py-14">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-magenta-cmyk/35 blur-3xl" />
            <div className="absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-yellow-cmyk/20 blur-3xl" />
            <div className="bg-halftone absolute inset-0 text-white/[0.05]" />
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider ring-1 ring-white/20">
                <span className="h-2 w-2 rounded-full bg-magenta-cmyk" aria-hidden="true" />
                Redes Sociais
                <span className="text-white/60">+</span>
                <span className="h-2 w-2 rounded-full bg-yellow-cmyk" aria-hidden="true" />
                Tráfego Pago
              </span>
              <h2 className="text-balance text-3xl font-black tracking-tight md:text-4xl">{titulo}</h2>
              <p className="mt-3 max-w-2xl text-pretty text-white/85 md:text-lg">{texto}</p>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <a
                href={linkWhatsApp(mensagem)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-cmyk px-7 py-3.5 font-bold text-ink shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Quero o pacote Criativos + Tráfego
              </a>
              <Link
                href={link.href}
                className="inline-flex items-center justify-center gap-1.5 text-sm font-bold text-white underline-offset-4 hover:underline"
              >
                {link.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CtaFinal({
  titulo,
  texto,
  children,
}: {
  titulo: string
  texto: string
  children: React.ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-16 text-white md:py-20">
      <div className="bg-cmyk-stripe absolute inset-x-0 top-0 h-1.5" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="animate-float absolute -left-20 top-0 h-72 w-72 rounded-full bg-cyan-cmyk/25 blur-3xl" />
        <div className="animate-float-slow absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-magenta-cmyk/25 blur-3xl" />
        <div className="bg-halftone absolute inset-0 text-white/[0.05]" />
      </div>
      <div className="container mx-auto max-w-3xl px-4 text-center md:px-6">
        <h2 className="text-balance text-3xl font-black tracking-tight md:text-5xl">{titulo}</h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-white/85 md:text-lg">{texto}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">{children}</div>
      </div>
    </section>
  )
}
