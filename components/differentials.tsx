import { CheckCircle, Truck, HeadphonesIcon } from "lucide-react"

const differentials = [
  {
    icon: CheckCircle,
    title: "Qualidade 300dpi",
    description:
      "Impressão em alta resolução que garante nitidez e cores vibrantes em todos os materiais.",
  },
  {
    icon: Truck,
    title: "Entrega Rápida",
    description:
      "Prazos ágeis sem comprometer a qualidade. Seu material pronto quando você precisa.",
  },
  {
    icon: HeadphonesIcon,
    title: "Atendimento Personalizado",
    description:
      "Equipe especializada para orientar você na escolha dos melhores materiais e acabamentos.",
  },
]

export function Differentials() {
  return (
    <section className="bg-gradient-to-br from-[#1a2744] via-[#1e3a5f] to-[#234b7a] py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Por que nos escolher?
          </h2>
          <p className="text-white/70">
            Qualidade, agilidade e atendimento que fazem a diferença no seu
            projeto.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {differentials.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-[#F5D000]">
                <item.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="leading-relaxed text-white/70">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
