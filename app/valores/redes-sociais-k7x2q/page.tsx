import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { SimuladorRedes } from "@/components/servicos/simulador-redes"

/* Página ESCONDIDA: não aparece em nenhum menu nem no Google.
   O link é enviado pelo WhatsApp a quem pede os valores de redes sociais.
   Endereço: /valores/redes-sociais-k7x2q */
export const metadata: Metadata = {
  title: "Valores de redes sociais | Cartões Rio Claro",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
}

export default function ValoresRedesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 overflow-x-clip">
        <SimuladorRedes />
      </main>
      <Footer chamada={false} mensagemWhatsApp="Olá! Vi os valores de redes sociais e tenho uma dúvida." />
      <WhatsAppFloat mensagem="Olá! Vi os valores de redes sociais e quero fechar um pacote." />
    </div>
  )
}
