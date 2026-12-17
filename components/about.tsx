import { Monitor, Users, BadgePercent } from "lucide-react"

const diferenciais = [
  {
    icon: Monitor,
    title: "Atendimento 100% online",
    text: "Resolva tudo sem sair de casa",
    tile: "bg-cyan-cmyk text-ink",
    card: "bg-cyan-soft",
  },
  {
    icon: Users,
    title: "Atendimento personalizado",
    text: "Suporte dedicado para seu projeto",
    tile: "bg-magenta-cmyk text-white",
    card: "bg-magenta-soft",
  },
  {
    icon: BadgePercent,
    title: "Bons preços",
    text: "Negociação direta com as gráficas",
    tile: "bg-yellow-cmyk text-ink",
    card: "bg-yellow-soft",
  },
]

export function About() {
  return (
    <section id="sobre" className="relative scroll-mt-24 overflow-hidden bg-white py-16 md:py-24">
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-ink">Representação gráfica</p>
          <h2 className="mb-6 text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Sobre a Cartões Rio Claro
          </h2>
          <div className="mx-auto mb-8 h-1.5 w-24 rounded-full bg-cmyk-stripe" aria-hidden="true" />
          <div className="space-y-4 text-pretty leading-relaxed text-ink/75 md:text-lg">
            <p>
              A <strong className="text-ink">Cartões Rio Claro - Representação Gráfica</strong> oferece atendimento
              online e personalizado para clientes de qualquer lugar do Brasil. Trabalhamos como representantes de grandes parques
              gráficos do país, garantindo a você acesso a preços competitivos e qualidade de impressão.
            </p>
            <p>
              Nossa missão é simplificar sua experiência: você nos envia o projeto, nós cuidamos de todo o processo
              junto às gráficas parceiras e o material pronto fica à sua espera para retirada no nosso local de
              trabalho, em horário comercial, ou chega até você com entrega sob consulta. Arquivos, aprovação de artes e atendimento são feitos online, pelo WhatsApp e e-mail, para clientes de qualquer cidade.
            </p>
          </div>
        </div>

        {/* Diferenciais */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-3">
          {diferenciais.map((d) => (
            <div
              key={d.title}
              className={`group flex flex-col items-center gap-3 rounded-3xl ${d.card} p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-md ${d.tile} transition-transform group-hover:scale-110`}
              >
                <d.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold text-ink">{d.title}</span>
              <span className="text-sm text-ink/75">{d.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
