import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, FileText, Image, Briefcase } from "lucide-react"

const services = [
  {
    icon: CreditCard,
    title: "Cartões de Visita",
    description:
      "Cartões profissionais com acabamentos premium como verniz localizado, laminação fosca e hot stamping.",
  },
  {
    icon: FileText,
    title: "Panfletos",
    description:
      "Flyers e panfletos promocionais com impressão de alta definição e cores vibrantes.",
  },
  {
    icon: Image,
    title: "Banners",
    description:
      "Banners de grande formato para eventos, feiras e exposições com materiais resistentes.",
  },
  {
    icon: Briefcase,
    title: "Papelaria Corporativa",
    description:
      "Timbrados, envelopes, pastas e toda a papelaria para sua identidade visual corporativa.",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Nossos Serviços
          </h2>
          <p className="text-muted-foreground">
            Soluções completas em impressão para fortalecer sua marca e
            comunicação visual.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
