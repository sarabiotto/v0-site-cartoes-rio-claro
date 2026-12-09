import { Monitor, Users, Zap } from "lucide-react"

export function About() {
  return (
    <section id="sobre" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Sobre a Cartões Rio Claro
          </h2>
          <p className="mb-2 text-lg font-medium text-primary">
            Representação Gráfica
          </p>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              A <strong className="text-foreground">Cartões Rio Claro - Representação Gráfica</strong> oferece
              atendimento online e personalizado para Rio Claro e região. Trabalhamos como representantes
              dos melhores parques gráficos do país, garantindo a você acesso a preços competitivos e qualidade
              de impressão premium.
            </p>
            <p>
              Nossa missão é simplificar sua experiência: você nos envia o projeto, nós cuidamos de todo o
              processo junto às gráficas parceiras e o material pronto fica à sua espera para retirada
              no nosso local de trabalho, em horário comercial, ou chega até você com entrega sob consulta.
            </p>
          </div>

          {/* Diferenciais */}
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-center gap-2 rounded-lg bg-secondary p-6">
              <Monitor className="h-8 w-8 text-primary" />
              <span className="font-semibold text-foreground">Atendimento Online</span>
              <span className="text-sm text-muted-foreground">Praticidade sem complicação</span>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-lg bg-secondary p-6">
              <Users className="h-8 w-8 text-primary" />
              <span className="font-semibold text-foreground">Atendimento Personalizado</span>
              <span className="text-sm text-muted-foreground">Suporte dedicado para seu projeto</span>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-lg bg-secondary p-6">
              <Zap className="h-8 w-8 text-primary" />
              <span className="font-semibold text-foreground">Melhores Preços</span>
              <span className="text-sm text-muted-foreground">Negociação direta com gráficas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
