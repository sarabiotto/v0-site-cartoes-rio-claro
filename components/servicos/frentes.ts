import { Printer, Instagram, Megaphone } from "lucide-react"
import type { LucideIcon } from "lucide-react"

// As 3 frentes do site (menu, home e rodapé usam a mesma lista).
export type Frente = {
  id: "grafica" | "redes" | "trafego"
  href: string
  label: string
  desc: string
  icon: LucideIcon
  dot: string
  tile: string
}

export const frentes: Frente[] = [
  {
    id: "grafica",
    href: "/#servicos",
    label: "Gráfica",
    desc: "Cartões, folhetos e banners",
    icon: Printer,
    dot: "bg-cyan-cmyk",
    tile: "bg-cyan-cmyk text-ink",
  },
  {
    id: "redes",
    href: "/redes-sociais",
    label: "Redes Sociais",
    desc: "Posts, carrosséis, reels e stories",
    icon: Instagram,
    dot: "bg-magenta-cmyk",
    tile: "bg-magenta-cmyk text-white",
  },
  {
    id: "trafego",
    href: "/trafego-pago",
    label: "Tráfego Pago",
    desc: "Anúncios no Instagram, Facebook e Google",
    icon: Megaphone,
    dot: "bg-yellow-cmyk",
    tile: "bg-yellow-cmyk text-ink",
  },
]

// Mensagens de WhatsApp compartilhadas entre páginas.
export const MSG_COMBO_REDES_TRAFEGO =
  "Olá! Tenho interesse no combo Redes Sociais + Tráfego Pago. Podemos conversar sobre o meu negócio?"
