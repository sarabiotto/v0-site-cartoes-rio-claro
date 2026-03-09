import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { CreateArt } from "@/components/create-art"
import { Logistics } from "@/components/logistics"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <CreateArt />
        <Logistics />
        <Services />
        <About />
      </main>
      <Footer />
    </div>
  )
}
