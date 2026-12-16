"use client"

import { CircleHelp } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export type Pergunta = { q: string; a: string }

export function Faq({
  perguntas,
  cor = "magenta",
}: {
  perguntas: Pergunta[]
  cor?: "magenta" | "yellow" | "cyan"
}) {
  const tile = {
    magenta: "bg-magenta-soft text-magenta-ink",
    yellow: "bg-yellow-soft text-yellow-ink",
    cyan: "bg-cyan-soft text-cyan-ink",
  }[cor]
  return (
    <section id="duvidas" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="container mx-auto grid max-w-5xl gap-10 px-4 md:px-6 lg:grid-cols-[1fr_1.8fr]">
        <div>
          <span className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${tile}`}>
            <CircleHelp className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-ink/70">Perguntas frequentes</p>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Ficou alguma dúvida?
          </h2>
          <p className="mt-3 text-ink/75">Se a sua não estiver aqui, é só chamar a gente no WhatsApp.</p>
        </div>
        <Accordion type="single" collapsible className="rounded-3xl bg-white px-5 ring-1 ring-ink/10 md:px-7">
          {perguntas.map((p, i) => (
            <AccordionItem key={p.q} value={`p-${i}`} className="border-ink/10">
              <AccordionTrigger className="py-5 text-base font-bold text-ink hover:no-underline [&>svg]:text-ink/70">
                {p.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[15px] leading-relaxed text-ink/80">{p.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
