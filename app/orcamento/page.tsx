"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Calculator, MessageCircle, AlertTriangle, CreditCard, Sparkles, FileText, Flag, Info, Wand2, Check, Instagram, ArrowRight } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { produtos, condicoes, formatarReais, linkWhatsApp, PRECOS_CONFIRMADOS } from "@/lib/produtos"

// Visual de cada produto (só aparência; dados e preços vêm de lib/produtos).
const estilos: { icon: LucideIcon; tile: string; ativo: string; borda: string }[] = [
  { icon: CreditCard, tile: "bg-cyan-cmyk text-ink", ativo: "border-cyan-cmyk bg-cyan-soft ring-2 ring-cyan-cmyk", borda: "hover:border-cyan-cmyk" },
  { icon: Sparkles, tile: "bg-magenta-cmyk text-white", ativo: "border-magenta-cmyk bg-magenta-soft ring-2 ring-magenta-cmyk", borda: "hover:border-magenta-cmyk" },
  { icon: FileText, tile: "bg-yellow-cmyk text-ink", ativo: "border-yellow-cmyk bg-yellow-soft ring-2 ring-yellow-cmyk", borda: "hover:border-yellow-cmyk" },
  { icon: Flag, tile: "bg-ink text-white", ativo: "border-ink bg-ink/5 ring-2 ring-ink", borda: "hover:border-ink" },
]

function Passo({ n, cor, children }: { n: string; cor: string; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2.5 text-base font-bold text-ink">
      <span className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-black ${cor}`}>{n}</span>
      {children}
    </span>
  )
}

export default function OrcamentoPage() {
  const [produtoId, setProdutoId] = useState(produtos[0].id)
  const produto = produtos.find((p) => p.id === produtoId)!
  const [opcaoId, setOpcaoId] = useState(produto.opcoes[0].id)
  const opcao = produto.opcoes.find((o) => o.id === opcaoId) ?? produto.opcoes[0]
  const quantidades = Object.keys(opcao.precos).map(Number)
  const [quantidade, setQuantidade] = useState(quantidades[0])
  const qtd = quantidades.includes(quantidade) ? quantidade : quantidades[0]
  const total = opcao.precos[qtd]

  function escolherProduto(id: string) {
    const p = produtos.find((x) => x.id === id)!
    setProdutoId(id)
    setOpcaoId(p.opcoes[0].id)
    setQuantidade(Number(Object.keys(p.opcoes[0].precos)[0]))
  }

  function escolherOpcao(id: string) {
    const o = produto.opcoes.find((x) => x.id === id)!
    setOpcaoId(id)
    const qs = Object.keys(o.precos).map(Number)
    if (!qs.includes(qtd)) setQuantidade(qs[0])
  }

  const mensagem = `Olá! Quero fazer um pedido pelo site.\n\nProduto: ${produto.nome}\nOpção: ${opcao.label}\nQuantidade: ${qtd.toLocaleString("pt-BR")}\nPrazo: ${produto.prazo}\nValor estimado: ${formatarReais(total)}\n\nPode confirmar o valor e o prazo?`

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-white">
        {/* Topo colorido */}
        <section className="relative isolate overflow-hidden bg-ink pb-24 pt-10 text-white md:pb-28 md:pt-14">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="animate-float absolute -left-20 -top-24 h-72 w-72 rounded-full bg-cyan-cmyk/35 blur-3xl" />
            <div className="animate-float-slow absolute -right-16 top-0 h-80 w-80 rounded-full bg-magenta-cmyk/30 blur-3xl" />
            <div className="absolute -bottom-24 left-1/2 h-64 w-64 rounded-full bg-yellow-cmyk/20 blur-3xl" />
            <div className="bg-halftone absolute inset-0 text-white/[0.06]" />
          </div>
          <div className="container mx-auto max-w-3xl px-4 md:px-6">
            <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-yellow-cmyk">
              <ArrowLeft className="h-4 w-4" /> Voltar ao início
            </Link>
            <h1 className="mb-3 flex items-center gap-3 text-3xl font-extrabold tracking-tight md:text-5xl">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-yellow-cmyk text-ink shadow-lg md:h-14 md:w-14">
                <Calculator className="h-6 w-6 md:h-7 md:w-7" aria-hidden="true" />
              </span>
              Calculadora de Preços
            </h1>
            <p className="max-w-xl text-white/85 md:text-lg">
              Escolha o produto e a quantidade para ver o valor estimado. Valores para pagamento à vista.
            </p>
          </div>
        </section>

        <div className="container relative mx-auto -mt-16 max-w-3xl px-4 pb-14 md:-mt-20 md:px-6 md:pb-20">
          {!PRECOS_CONFIRMADOS && (
            <div className="mb-6 flex items-start gap-2 rounded-2xl border border-amber-400 bg-amber-50 p-4 text-sm text-amber-900 shadow-sm">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              Valores de exemplo, ainda não confirmados. Confirme o preço final pelo WhatsApp.
            </div>
          )}

          <div className="space-y-8 overflow-hidden rounded-3xl bg-white p-5 shadow-2xl shadow-ink/10 ring-1 ring-ink/5 md:p-8">
            <fieldset>
              <legend className="mb-4">
                <Passo n="1" cor="bg-cyan-cmyk text-ink">Produto</Passo>
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {produtos.map((p, i) => {
                  const e = estilos[i % estilos.length]
                  const ativo = p.id === produtoId
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => escolherProduto(p.id)}
                      aria-pressed={ativo}
                      className={`group relative flex items-start gap-3 rounded-2xl border-2 p-3.5 text-left text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                        ativo ? e.ativo : `border-ink/10 bg-white ${e.borda}`
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm transition-transform group-hover:-rotate-6 ${e.tile}`}
                      >
                        <e.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold text-ink">{p.nome}</span>
                        <span className="mt-0.5 block text-xs text-ink/70">{p.descricao}</span>
                      </span>
                      {ativo && (
                        <span className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor="opcao" className="mb-3 block">
                <Passo n="2" cor="bg-magenta-cmyk text-white">Tamanho / acabamento</Passo>
              </label>
              <select
                id="opcao"
                value={opcao.id}
                onChange={(e) => escolherOpcao(e.target.value)}
                className="h-12 w-full cursor-pointer rounded-xl border-2 border-ink/10 bg-white px-3 text-sm font-medium text-ink transition-colors hover:border-magenta-cmyk focus:border-magenta-cmyk focus:outline-none focus:ring-2 focus:ring-magenta-cmyk/30"
              >
                {produto.opcoes.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className="mb-3">
                <Passo n="3" cor="bg-yellow-cmyk text-ink">Quantidade</Passo>
              </legend>
              <div className="flex flex-wrap gap-2">
                {quantidades.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuantidade(q)}
                    aria-pressed={q === qtd}
                    className={`rounded-full border-2 px-5 py-2 text-sm font-bold transition-all duration-200 ${
                      q === qtd
                        ? "border-yellow-cmyk bg-yellow-cmyk text-ink shadow-md"
                        : "border-ink/10 bg-white text-ink hover:-translate-y-0.5 hover:border-yellow-cmyk"
                    }`}
                  >
                    {q.toLocaleString("pt-BR")}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="relative overflow-hidden rounded-2xl bg-ink p-6 text-white">
              <div className="bg-cmyk-stripe absolute inset-x-0 top-0 h-1.5" aria-hidden="true" />
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-magenta-cmyk/30 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-white/80">Valor estimado</p>
                  <p className="text-4xl font-extrabold tracking-tight text-yellow-cmyk md:text-5xl" aria-live="polite">
                    {formatarReais(total)}
                  </p>
                </div>
                <div className="text-sm text-white/80 sm:text-right">
                  <p>
                    <strong className="text-white">{qtd.toLocaleString("pt-BR")}</strong> un. ·{" "}
                    {formatarReais(total / qtd)} por unidade
                  </p>
                  <p>prazo {produto.prazo} · arte e frete não inclusos</p>
                </div>
              </div>
            </div>
            {produto.nota && (
              <p className="flex items-start gap-2 rounded-xl bg-cyan-soft p-3 text-sm text-ink/80">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-ink" aria-hidden="true" />
                {produto.nota}
              </p>
            )}

            <Button
              asChild
              size="lg"
              className="h-14 w-full rounded-full bg-[#15803d] text-base font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#116932]"
            >
              <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" /> Pedir pelo WhatsApp
              </a>
            </Button>
            <Link
              href="/criar-arte"
              className="group flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-magenta-cmyk/40 p-3 text-center text-sm text-ink/80 transition-colors hover:border-magenta-cmyk hover:bg-magenta-soft"
            >
              <Wand2 className="h-4 w-4 text-magenta-ink" aria-hidden="true" />
              Ainda não tem a arte? <span className="font-bold text-magenta-ink underline">Crie a sua aqui, grátis</span>
            </Link>
          </div>

          <div className="mt-6 rounded-3xl bg-yellow-soft p-5 text-sm text-ink/80 md:p-6">
            <h2 className="mb-3 flex items-center gap-2 font-bold text-ink">
              <Info className="h-4 w-4 text-yellow-ink" aria-hidden="true" />
              Informações importantes
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 marker:text-magenta-cmyk">
              {condicoes.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <Link
            href="/redes-sociais"
            className="group mt-6 flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-magenta-cmyk/25 transition-all hover:-translate-y-0.5 hover:shadow-md hover:ring-magenta-cmyk/60 md:p-6"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-magenta-cmyk text-white">
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex-1 text-sm text-ink/80">
              Seu cartão pode levar o cliente direto ao seu Instagram. Quer que a gente cuide dos seus posts também?{" "}
              <span className="inline-flex items-center gap-1 font-bold text-magenta-ink group-hover:underline">
                Conhecer Redes Sociais
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </div>
      </main>
      <Footer chamada={false} />
    </div>
  )
}
