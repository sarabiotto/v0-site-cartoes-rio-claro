import { MessageCircle } from "lucide-react"
import { linkWhatsApp } from "@/lib/produtos"

// Botão flutuante de WhatsApp. Cada página pode passar a mensagem pré-preenchida.
export function WhatsAppFloat({
  mensagem = "Olá! Vim pelo site e gostaria de fazer um orçamento.",
}: {
  mensagem?: string
} = {}) {
  return (
    <a
      href={linkWhatsApp(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      data-whatsapp-float
      className="group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full bg-[#15803d] px-4 text-white shadow-xl shadow-black/20 ring-4 ring-white transition-all hover:-translate-y-0.5 hover:bg-[#116932] md:bottom-6 md:right-6"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden text-sm font-bold sm:inline">WhatsApp</span>
    </a>
  )
}
