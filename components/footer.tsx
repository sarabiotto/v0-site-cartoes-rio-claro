import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer id="localizacao" className="border-t border-border bg-[#1a2744] text-white">
      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Description */}
          <div className="space-y-4">
            <Image
              src="/logo.png"
              alt="Cartoes Rio Claro"
              width={180}
              height={70}
              className="h-16 w-auto"
              unoptimized
            />
            <p className="text-sm leading-relaxed text-white/70">
              Cartões Rio Claro - Representação Gráfica. Atendimento online para Rio Claro e região.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold">Links Rápidos</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/#servicos" className="transition-colors hover:text-white">
                  Produtos
                </Link>
              </li>
              <li>
                <Link href="/#sobre" className="transition-colors hover:text-white">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/orcamento" className="transition-colors hover:text-white">
                  Calculadora de Preços
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 font-semibold">Contato</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5D000]" />
                <span>
                  Rio Claro - SP
                  <br />
                  Atendimento Online
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#F5D000]" />
                <span>cartoesrioclaro@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#F5D000]" />
                <Link
                  href="https://wa.me/5519996124615"
                  target="_blank"
                  className="transition-colors hover:text-white"
                >
                  Duvidas Técnicas:
                  (19) 99612-4615
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h3 className="mb-4 font-semibold">Horário de Atendimento</h3>
            <ul className="mb-6 space-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#F5D000]" />
                <span>Segunda a Sexta: 8h as 18h</span>
              </li>
            </ul>

            <h3 className="mb-3 font-semibold">Redes Sociais</h3>
            <div className="flex gap-3">
              <Link
                href="https://www.facebook.com/cartoes.rioclaro"
                target="_blank"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#F5D000] hover:text-[#1a2744]"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.instagram.com/cartoes.rioclaro"
                target="_blank"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#F5D000] hover:text-[#1a2744]"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          <p>
            © {new Date().getFullYear()} Cartões Rio Claro - Representação Gráfica. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
