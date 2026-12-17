import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { CreateArt } from "@/components/create-art"
import { Logistics } from "@/components/logistics"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { AtendimentoOnline } from "@/components/atendimento-online"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <AtendimentoOnline />
        <HowItWorks />
        <Services />
        <CreateArt />
        <Logistics />
        <About />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
