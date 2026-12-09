"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Calculator, MessageCircle, AlertTriangle } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { produtos, condicoes, formatarReais, linkWhatsApp, PRECOS_CONFIRMADOS } from "@/lib/produtos"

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
      <main className="flex-1 bg-background py-10 md:py-14">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Voltar ao início
          </Link>
          <h1 className="mb-2 flex items-center gap-3 text-3xl font-bold text-[#1a2744] md:text-4xl">
            <Calculator className="h-8 w-8" /> Calculadora de Preços
          </h1>
          <p className="mb-8 text-foreground/70">
            Escolha o produto e a quantidade para ver o valor estimado. Valores para pagamento à vista.
          </p>

          {!PRECOS_CONFIRMADOS && (
            <div className="mb-6 flex items-start gap-2 rounded-lg border border-amber-400 bg-amber-50 p-4 text-sm text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              Valores de exemplo, ainda não confirmados. Confirme o preço final pelo WhatsApp.
            </div>
          )}

          <div className="space-y-6 rounded-2xl border bg-card p-5 shadow-sm md:p-8">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-[#1a2744]">1. Produto</legend>
              <div className="grid grid-cols-2 gap-3">
                {produtos.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => escolherProduto(p.id)}
                    aria-pressed={p.id === produtoId}
                    className={`rounded-lg border p-3 text-left text-sm transition-colors ${
                      p.id === produtoId
                        ? "border-[#1a2744] bg-[#1a2744] text-white"
                        : "hover:border-[#1a2744]/50"
                    }`}
                  >
                    <span className="block font-semibold">{p.nome}</span>
                    <span className={`mt-1 block text-xs ${p.id === produtoId ? "text-white/70" : "text-foreground/60"}`}>
                      {p.descricao}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="opcao" className="mb-2 block text-sm font-semibold text-[#1a2744]">
                2. Tamanho / acabamento
              </label>
              <select
                id="opcao"
                value={opcao.id}
                onChange={(e) => escolherOpcao(e.target.value)}
                className="h-11 w-full rounded-md border bg-background px-3 text-sm"
              >
                {produto.opcoes.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-[#1a2744]">3. Quantidade</legend>
              <div className="flex flex-wrap gap-2">
                {quantidades.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuantidade(q)}
                    aria-pressed={q === qtd}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      q === qtd ? "border-[#1a2744] bg-[#1a2744] text-white" : "hover:border-[#1a2744]/50"
                    }`}
                  >
                    {q.toLocaleString("pt-BR")}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="rounded-xl bg-[#1a2744] p-5 text-white">
              <p className="text-sm text-white/70">Valor estimado</p>
              <p className="text-4xl font-bold text-[#F5D000]">{formatarReais(total)}</p>
              <p className="mt-1 text-xs text-white/60">
                {formatarReais(total / qtd)} por unidade · prazo {produto.prazo} · arte não inclusa
              </p>
            </div>
            {produto.nota && <p className="text-sm text-foreground/70">{produto.nota}</p>}

            <Button
              asChild
              size="lg"
              className="w-full bg-green-600 font-semibold text-white hover:bg-green-700"
            >
              <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" /> Pedir pelo WhatsApp
              </a>
            </Button>
            <p className="text-center text-sm text-foreground/60">
              Ainda não tem a arte?{" "}
              <Link href="/criar-arte" className="font-semibold text-[#1a2744] underline">
                Crie a sua aqui
              </Link>
            </p>
          </div>

          <div className="mt-6 rounded-xl border bg-card p-5 text-sm text-foreground/70">
            <h2 className="mb-2 font-semibold text-[#1a2744]">Informações importantes</h2>
            <ul className="list-disc space-y-1 pl-5">
              {condicoes.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
