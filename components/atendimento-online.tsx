import { Sofa, Clock, Smartphone, Wallet } from "lucide-react"

const vantagens = [
  { icon: Sofa, title: "Sem sair de casa", tile: "bg-cyan-cmyk text-ink" },
  { icon: Clock, title: "Na hora que der para você", tile: "bg-magenta-cmyk text-white" },
  { icon: Smartphone, title: "Tudo pelo celular", tile: "bg-yellow-cmyk text-ink" },
  { icon: Wallet, title: "Sem trânsito nem fila", tile: "bg-white text-ink" },
]

export function AtendimentoOnline() {
  return (
    <section id="atendimento-online" className="scroll-mt-24 bg-ink py-12 text-white md:py-14">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="mb-8 text-balance text-center text-2xl font-extrabold tracking-tight md:text-3xl">
          Atendimento <span className="text-gradient-cmyk">100% online</span>
        </h2>
        <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {vantagens.map((v) => (
            <li key={v.title} className="flex flex-col items-center gap-3 text-center">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-md ${v.tile}`}>
                <v.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold md:text-base">{v.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
