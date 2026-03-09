import { Truck, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function Logistics() {
  return (
    <section className="bg-secondary py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Logística Conveniente
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Escolha a opção que melhor se adapta às suas necessidades
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Entrega VIP */}
          <Card className="relative overflow-hidden border-2 border-primary/20 bg-card transition-shadow hover:shadow-lg">
            <div className="absolute right-0 top-0 rounded-bl-lg bg-primary px-3 py-1">
              <span className="text-xs font-semibold text-primary-foreground">VIP</span>
            </div>
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">Entrega VIP</h3>
              <p className="mb-4 text-muted-foreground">
                Receba seu material com conforto na porta de casa.
              </p>
              <div className="rounded-lg bg-accent/30 px-4 py-2">
                <span className="text-sm text-muted-foreground">Taxa única de apenas</span>
                <p className="text-2xl font-bold text-primary">R$ 10,00</p>
                <span className="text-xs text-muted-foreground">para toda a região</span>
              </div>
            </CardContent>
          </Card>

          {/* Retirada Grátis */}
          <Card className="relative overflow-hidden border-2 border-green-500/30 bg-card transition-shadow hover:shadow-lg">
            <div className="absolute right-0 top-0 rounded-bl-lg bg-green-600 px-3 py-1">
              <span className="text-xs font-semibold text-white">GRÁTIS</span>
            </div>
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">Retirada Grátis</h3>
              <p className="mb-4 text-muted-foreground">
                Economize no frete! Escolha um de nossos pontos de retirada parceiros.
              </p>
              <div className="rounded-lg bg-green-500/10 px-4 py-2">
                <span className="text-sm text-muted-foreground">Você não paga</span>
                <p className="text-2xl font-bold text-green-600">R$ 0,00</p>
                <span className="text-xs text-muted-foreground">pela entrega</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Nota de rodapé */}
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">
          * Verifique a disponibilidade de pontos de retirada gratuitos para sua cidade no momento do fechamento.
        </p>
      </div>
    </section>
  )
}
