import { Truck, MapPin, Clock, MessageCircle } from "lucide-react"
import { linkWhatsApp } from "@/lib/produtos"

export function Logistics() {
  return (
    <section className="relative overflow-hidden bg-magenta-soft py-16 md:py-24">
      <div className="bg-halftone pointer-events-none absolute right-0 top-0 h-72 w-72 text-magenta-cmyk/20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-yellow-cmyk/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta-ink">Retirada e entrega</p>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Logística conveniente
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/75">Retire no nosso local ou combine a entrega.</p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Retirada grátis (destaque) */}
          <article className="group relative overflow-hidden rounded-3xl bg-ink p-8 text-white shadow-xl transition-transform duration-300 hover:-translate-y-1">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-cmyk/25 blur-2xl"
              aria-hidden="true"
            />
            <span className="absolute right-5 top-5 rounded-full bg-yellow-cmyk px-3 py-1 text-xs font-extrabold tracking-wide text-ink">
              GRÁTIS
            </span>
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-cmyk text-ink shadow-lg transition-transform group-hover:-rotate-6">
              <MapPin className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="mb-2 text-2xl font-bold">Retirada no local</h3>
            <p className="mb-6 text-white/80">
              Economize no frete! Retire seu material diretamente no nosso local de trabalho.
            </p>
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
              <Clock className="h-5 w-5 shrink-0 text-yellow-cmyk" aria-hidden="true" />
              <div>
                <span className="block text-sm font-semibold">Segunda a sexta, das 8h às 18h</span>
                <span className="block text-xs text-white/70">Você não paga nada pela retirada</span>
              </div>
            </div>
          </article>

          {/* Entrega */}
          <article className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-magenta-cmyk text-white shadow-lg transition-transform group-hover:-rotate-6">
              <Truck className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="mb-2 text-2xl font-bold text-ink">Entrega sob consulta</h3>
            <p className="mb-6 text-ink/75">Prefere receber no seu endereço? Consulte o frete para a sua localização. Atendemos clientes de qualquer lugar: arquivos e atendimento são feitos online, pelo WhatsApp.</p>
            <a
              href={linkWhatsApp("Olá! Gostaria de consultar o valor da entrega para o meu endereço.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-magenta-soft px-4 py-2.5 text-sm font-bold text-magenta-ink transition-colors hover:bg-magenta-cmyk hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Consultar frete pelo WhatsApp
            </a>
          </article>
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink/70">
          * Combine o endereço e o horário da retirada pelo WhatsApp ao fechar o pedido.
        </p>
      </div>
    </section>
  )
}
