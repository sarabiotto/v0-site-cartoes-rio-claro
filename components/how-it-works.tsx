import Link from "next/link"
import { Tag, Wand2, Package } from "lucide-react"
import { BotaoConsultar } from "@/components/consultar"
import { linkWhatsApp } from "@/lib/produtos"

const passos = [
  { n: "1", icon: Tag, title: "Consulte os valores", text: "Escolha o que precisa e envie pelo WhatsApp.", badge: "bg-cyan-cmyk text-ink", soft: "bg-cyan-soft" },
  { n: "2", icon: Wand2, title: "Envie ou crie sua arte", text: "Use a sua ou monte grátis no nosso editor.", badge: "bg-magenta-cmyk text-white", soft: "bg-magenta-soft" },
  { n: "3", icon: Package, title: "Retire ou receba", text: "Retirada grátis em horário comercial. Entrega sob consulta.", badge: "bg-yellow-cmyk text-ink", soft: "bg-yellow-soft" },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative scroll-mt-24 bg-white py-14 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="mb-8 text-center text-3xl font-extrabold tracking-tight text-ink md:mb-10 md:text-4xl">
          Como funciona
        </h2>
        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {passos.map((p) => (
            <li key={p.n} className={`flex items-center gap-4 rounded-3xl ${p.soft} p-5 md:p-6`}>
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl font-black shadow-md ${p.badge}`}
              >
                {p.n}
              </span>
              <div>
                <h3 className="text-lg font-bold text-ink">{p.title}</h3>
                <p className="text-sm text-ink/75">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BotaoConsultar className="inline-flex items-center gap-2 rounded-full bg-yellow-cmyk px-7 py-3 font-bold text-ink shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]" />
          <Link
            href={linkWhatsApp("Olá! Quero combinar a retirada do meu pedido.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-ink/75 underline-offset-4 hover:text-ink hover:underline"
          >
            Combinar retirada ou entrega
          </Link>
        </div>
      </div>
    </section>
  )
}
