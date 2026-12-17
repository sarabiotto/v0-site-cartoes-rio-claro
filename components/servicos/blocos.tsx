import type { LucideIcon } from "lucide-react"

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

/** Três passos curtos, em uma linha no computador. */
export function PassosCurtos({ passos }: { passos: { title: string; text: string }[] }) {
  const cores = ["bg-cyan-cmyk text-ink", "bg-magenta-cmyk text-white", "bg-yellow-cmyk text-ink"]
  const fundos = ["bg-cyan-soft", "bg-magenta-soft", "bg-yellow-soft"]
  return (
    <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
      {passos.map((p, i) => (
        <li key={p.title} className={`flex items-center gap-4 rounded-3xl ${fundos[i % 3]} p-5 md:p-6`}>
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl font-black shadow-md ${cores[i % 3]}`}
          >
            {i + 1}
          </span>
          <div>
            <h3 className="text-lg font-bold text-ink">{p.title}</h3>
            <p className="text-sm text-ink/75">{p.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** Grade de cartões curtos (ícone + título + uma linha). */
export function CartoesCurtos({
  itens,
}: {
  itens: { icon: LucideIcon; title: string; text: string; tile: string }[]
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {itens.map((s) => (
        <article key={s.title} className="flex flex-col gap-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
          <span className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-md ${s.tile}`}>
            <s.icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-ink">{s.title}</h3>
          <p className="text-sm text-ink/75">{s.text}</p>
        </article>
      ))}
    </div>
  )
}
