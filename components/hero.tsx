import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Calculator, Wand2, MapPin, MessageCircle, Sparkles, Instagram, Printer, Megaphone } from "lucide-react"

const materials = [
  { src: "/cartoes-visita.webp", label: "Cartões de Visita", ring: "ring-cyan-cmyk", tag: "bg-cyan-cmyk text-ink" },
  { src: "/panfletos.webp", label: "Folhetos", ring: "ring-magenta-cmyk", tag: "bg-magenta-cmyk text-white" },
  { src: "/banners.webp", label: "Banners em Lona", ring: "ring-yellow-cmyk", tag: "bg-yellow-cmyk text-ink" },
  { src: "/taloes.webp", label: "Talões", ring: "ring-white/60", tag: "bg-white text-ink" },
]

const destaques = [
  { icon: Wand2, label: "Editor de arte grátis", color: "text-cyan-cmyk" },
  { icon: MessageCircle, label: "Pedido pelo WhatsApp", color: "text-magenta-cmyk" },
  { icon: MapPin, label: "Retirada grátis no local", color: "text-yellow-cmyk" },
  { icon: Instagram, label: "Gestão de redes sociais", color: "text-magenta-cmyk", href: "/redes-sociais" },
]

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-16 md:py-24">
      {/* Manchas de cor CMYK */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="animate-float absolute -left-24 -top-24 h-80 w-80 rounded-full bg-cyan-cmyk/35 blur-3xl" />
        <div className="animate-float-slow absolute right-[-6rem] top-10 h-96 w-96 rounded-full bg-magenta-cmyk/30 blur-3xl" />
        <div className="animate-float absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-yellow-cmyk/20 blur-3xl [animation-delay:-4s]" />
        <div className="bg-halftone absolute inset-0 text-white/[0.06]" />
      </div>

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Texto */}
          <div className="text-center lg:text-left">
            <nav
              aria-label="Nossos serviços"
              className="mb-6 inline-block max-w-full overflow-hidden rounded-2xl bg-white text-left shadow-xl shadow-black/30 ring-1 ring-white/20"
            >
              <div className="bg-cmyk-stripe h-1.5 w-full" aria-hidden="true" />
              <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 px-3 py-3 text-[15px] font-extrabold leading-none text-ink sm:px-4 sm:text-base lg:justify-start">
                <span className="inline-flex items-center">
                  <Link
                    href="/#servicos"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-cmyk px-3 py-2 text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    Serviços gráficos
                  </Link>
                  <span>,</span>
                </span>
                <span className="inline-flex items-center">
                  <Link
                    href="/redes-sociais"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-magenta-cmyk px-3 py-2 text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    redes sociais
                  </Link>
                  <span className="ml-1.5">e</span>
                </span>
                <Link
                  href="/trafego-pago"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-cmyk px-3 py-2 text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <Megaphone className="h-4 w-4" aria-hidden="true" />
                  tráfego pago
                </Link>
              </p>
            </nav>
            <h1 className="mb-6 text-balance text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
              Impressos que dão <span className="text-gradient-cmyk">cor ao seu negócio</span>
            </h1>
            <p className="mx-auto mb-8 max-w-xl text-pretty text-lg text-white/85 md:text-xl lg:mx-0">
              Cartões de visita, folhetos e banners em lona com atendimento 100% online: você resolve tudo do sofá ou do trabalho. Calcule o
              preço na hora, crie sua arte grátis e retire no nosso local. E agora também cuidamos do{" "}
              <Link href="/redes-sociais" className="font-semibold text-white underline decoration-magenta-cmyk decoration-2 underline-offset-4 hover:decoration-white">
                seu Instagram
              </Link>{" "}
              e dos{" "}
              <Link href="/trafego-pago" className="font-semibold text-white underline decoration-yellow-cmyk decoration-2 underline-offset-4 hover:decoration-white">
                seus anúncios
              </Link>
              .
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-yellow-cmyk px-8 text-base font-bold text-ink shadow-lg shadow-yellow-cmyk/20 transition-transform hover:-translate-y-0.5 hover:bg-[#ffe633]"
              >
                <Link href="/orcamento" className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Calculadora de Preços
                </Link>
              </Button>
              <div className="relative">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full border-2 border-cyan-cmyk bg-transparent px-7 text-base font-semibold text-white transition-colors hover:bg-cyan-cmyk hover:text-ink"
                >
                  <Link href="/criar-arte" className="flex items-center gap-2">
                    <Wand2 className="h-5 w-5" />
                    Crie sua arte do seu jeito
                  </Link>
                </Button>
                <span className="absolute -right-2 -top-3 flex items-center gap-1 rounded-full bg-magenta-cmyk px-2.5 py-0.5 text-xs font-bold text-white shadow-md">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Grátis
                </span>
              </div>
            </div>

            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-white/90 lg:justify-start">
              {destaques.map((d) => (
                <li key={d.label}>
                  {"href" in d && d.href ? (
                    <Link href={d.href} className="flex items-center gap-2 hover:text-white hover:underline">
                      <d.icon className={`h-4 w-4 ${d.color}`} aria-hidden="true" />
                      {d.label}
                    </Link>
                  ) : (
                    <span className="flex items-center gap-2">
                      <d.icon className={`h-4 w-4 ${d.color}`} aria-hidden="true" />
                      {d.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Materiais com "folhas" coloridas atrás, como no logo */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute inset-4 rotate-6 rounded-3xl bg-magenta-cmyk/90" />
              <div className="absolute inset-4 rotate-3 rounded-3xl bg-cyan-cmyk/90" />
              <div className="absolute inset-4 -rotate-2 rounded-3xl bg-yellow-cmyk" />
            </div>
            <div className="relative grid grid-cols-2 gap-3 p-6 sm:gap-4 sm:p-8">
              {materials.map((material) => (
                <div
                  key={material.label}
                  className={`group relative overflow-hidden rounded-2xl bg-white shadow-xl ring-4 ${material.ring} transition-transform duration-300 hover:z-10 hover:-translate-y-1 hover:rotate-1 hover:scale-[1.03]`}
                >
                  <Image
                    src={material.src || "/placeholder.svg"}
                    alt={material.label}
                    width={400}
                    height={300}
                    className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-40 md:h-44"
                  />
                  <span
                    className={`absolute bottom-2 left-2 rounded-full px-2.5 py-1 text-xs font-bold shadow ${material.tag}`}
                  >
                    {material.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
