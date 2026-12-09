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
            Retire no nosso local ou combine a entrega
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Entrega em Casa */}
          <Card className="relative overflow-hidden border-2 border-primary/20 bg-card transition-shadow hover:shadow-lg">
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">Entrega em Casa</h3>
              <p className="mb-4 text-muted-foreground">
                Receba seu material com conforto na porta de casa.
              </p>
              <div className="rounded-lg bg-accent/30 px-4 py-3">
                <span className="text-sm font-medium text-foreground">Frete sob consulta</span>
                <p className="mt-1 text-xs text-muted-foreground">
                  Solicite o cálculo para sua localização
                </p>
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
              <h3 className="mb-2 text-xl font-bold text-foreground">Retirada no Local</h3>
              <p className="mb-4 text-muted-foreground">
                Economize no frete! Retire seu material diretamente no nosso local de trabalho.
              </p>
              <div className="rounded-lg bg-green-500/10 px-4 py-3">
                <span className="text-sm font-medium text-green-700">Você não paga nada</span>
                <p className="mt-1 text-xs text-muted-foreground">
                  Segunda a sexta, das 8h às 18h
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Nota de rodapé */}
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">
          * Combine o endereço e o horário da retirada pelo WhatsApp ao fechar o pedido.
        </p>
      </div>
    </section>
  )
}
