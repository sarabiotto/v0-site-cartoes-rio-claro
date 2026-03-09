import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Logistics } from "@/components/logistics"
import { Services } from "@/components/services"
import { Differentials } from "@/components/differentials"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Logistics />
        <Services />
        <Differentials />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
