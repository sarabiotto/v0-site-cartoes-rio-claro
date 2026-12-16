import Image from "next/image"
import Link from "next/link"
import { MapPin, Mail, Clock, Facebook, Instagram, MessageCircle, Calculator, ArrowRight } from "lucide-react"
import { linkWhatsApp } from "@/lib/produtos"
import { frentes } from "@/components/servicos/frentes"
import { BotaoAvisoPrivacidade } from "@/components/aviso-privacidade"
import { EMPRESA, identificacaoLegal } from "@/lib/empresa"

// `chamada`: mostra o bloco "Pronto para imprimir?" no topo do rodapé. Páginas que já
// terminam com um CTA próprio (serviços) ou que são a própria calculadora passam `false`.
// `mensagemWhatsApp`: texto pré-preenchido dos links de WhatsApp do rodapé.
export function Footer({
  chamada = true,
  mensagemWhatsApp = "Olá! Vim pelo site da Cartões Rio Claro e gostaria de tirar uma dúvida.",
}: {
  chamada?: boolean
  mensagemWhatsApp?: string
} = {}) {
  const whatsHref = linkWhatsApp(mensagemWhatsApp)
  return (
    <footer id="localizacao" className="relative scroll-mt-24 overflow-hidden bg-ink text-white">
      <div className="bg-cmyk-stripe h-1.5 w-full" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-magenta-cmyk/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-cyan-cmyk/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4 py-12 md:px-6 md:py-16">
        {/* Chamada final */}
        {chamada && (
        <div className="mb-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-white/5 p-6 text-center ring-1 ring-white/10 md:flex-row md:p-8 md:text-left">
          <div>
            <p className="text-2xl font-extrabold tracking-tight md:text-3xl">
              Pronto para <span className="text-yellow-cmyk">imprimir</span>?
            </p>
            <p className="mt-1 text-white/75">Calcule o valor agora e peça pelo WhatsApp.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/orcamento"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-cmyk px-6 py-3 font-bold text-ink transition-transform hover:-translate-y-0.5"
            >
              <Calculator className="h-5 w-5" aria-hidden="true" />
              Calcular preço
            </Link>
            <a
              href={whatsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/25 px-6 py-3 font-bold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
        )}

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Logo e descrição */}
          <div className="space-y-4">
            <div className="inline-block rounded-2xl bg-white p-3 shadow-lg">
              <Image src="/logo.png" alt="Cartões Rio Claro" width={180} height={70} className="h-14 w-auto" unoptimized />
            </div>
            <p className="text-sm leading-relaxed text-white/75">
              Cartões Rio Claro - Representação Gráfica. Atendimento online para clientes de qualquer lugar do Brasil.
            </p>
          </div>

          {/* Serviços */}
          <div>
            <h3 className="mb-4 font-bold text-white">Serviços</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {frentes.map((f) => (
                <li key={f.id}>
                  <Link href={f.href} className="group inline-flex items-center gap-2 transition-colors hover:text-yellow-cmyk">
                    <span className={`h-2 w-2 rounded-full ${f.dot}`} aria-hidden="true" />
                    {f.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#combo" className="group inline-flex items-center gap-2 transition-colors hover:text-yellow-cmyk">
                  <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                  Combo Marca Completa
                </Link>
              </li>
            </ul>
          </div>

          {/* Links rápidos */}
          <div>
            <h3 className="mb-4 font-bold text-white">Links rápidos</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { href: "/#como-funciona", label: "Como funciona" },
                { href: "/#sobre", label: "Sobre nós" },
                { href: "/orcamento", label: "Calculadora de Preços" },
                { href: "/criar-arte", label: "Criar minha arte" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center gap-1.5 transition-colors hover:text-yellow-cmyk">
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="mb-4 font-bold text-white">Contato</h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-cmyk" aria-hidden="true" />
                <span>
                  Atendimento online
                  <br />
                  para todo o Brasil
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-magenta-cmyk" aria-hidden="true" />
                <a href="mailto:cartoesrioclaro@gmail.com" className="break-all transition-colors hover:text-white">
                  cartoesrioclaro@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-yellow-cmyk" aria-hidden="true" />
                <Link
                  href={whatsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp: (19) 99612-4615
                </Link>
              </li>
            </ul>
          </div>

          {/* Horário e redes */}
          <div>
            <h3 className="mb-4 font-bold text-white">Horário de atendimento</h3>
            <ul className="mb-6 space-y-2 text-sm text-white/75">
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-cyan-cmyk" aria-hidden="true" />
                <span>Segunda a sexta: 8h às 18h</span>
              </li>
            </ul>

            <h3 className="mb-3 font-bold text-white">Redes sociais</h3>
            <div className="flex gap-3">
              <Link
                href="https://www.facebook.com/cartoes.rioclaro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-cyan-cmyk hover:text-ink"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.instagram.com/cartoes.rioclaro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-magenta-cmyk"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/60">
          <p>© {new Date().getFullYear()} {EMPRESA.nomeFantasia}. Todos os direitos reservados.</p>
          {identificacaoLegal() && <p className="mt-1">{identificacaoLegal()}</p>}
          <nav aria-label="Informações legais" className="mt-3">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <li>
                <Link href="/privacidade" className="underline-offset-4 transition-colors hover:text-white hover:underline">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/termos" className="underline-offset-4 transition-colors hover:text-white hover:underline">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <BotaoAvisoPrivacidade className="underline-offset-4 transition-colors hover:text-white hover:underline" />
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
