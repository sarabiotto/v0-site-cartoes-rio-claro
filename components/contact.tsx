"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"

export function Contact() {
  return (
    <section id="orcamento" className="bg-secondary/50 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Solicite um Orçamento
            </h2>
            <p className="text-muted-foreground">
              Preencha o formulário abaixo e entraremos em contato em até 24
              horas.
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-foreground"
                >
                  Nome
                </label>
                <Input
                  id="name"
                  placeholder="Seu nome completo"
                  className="bg-card"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="text-sm font-medium text-foreground"
                >
                  Telefone
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(19) 99999-9999"
                  className="bg-card"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-foreground"
              >
                E-mail
              </label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                className="bg-card"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="service"
                className="text-sm font-medium text-foreground"
              >
                Serviço de Interesse
              </label>
              <Input
                id="service"
                placeholder="Ex: Cartões de Visita, Panfletos..."
                className="bg-card"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-foreground"
              >
                Detalhes do Projeto
              </label>
              <Textarea
                id="message"
                placeholder="Descreva seu projeto, quantidade, tamanho, acabamentos desejados..."
                rows={5}
                className="resize-none bg-card"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-[#F5D000] text-[#1a2744] hover:bg-[#E5C200] font-semibold"
            >
              <Send className="mr-2 h-4 w-4" />
              Enviar Solicitação
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
