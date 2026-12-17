"use client"

import { useState } from "react"
import {
  Image as ImageIcon,
  GalleryHorizontal,
  Clapperboard,
  Smartphone,
  Minus,
  Plus,
  Calculator,
  MessageCircle,
  Sprout,
  TrendingUp,
  Star,
  Check,
  RotateCcw,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { linkWhatsApp } from "@/lib/produtos"

const formatarReais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

type ItemId = "post" | "carrossel" | "reel" | "story"
type Quantidades = Record<ItemId, number>

const ITENS: {
  id: ItemId
  nome: string
  plural: string
  curto: [string, string] // singular, plural (para a mensagem do pacote)
  desc: string
  preco: number
  icon: LucideIcon
  tile: string
}[] = [
  {
    id: "post",
    nome: "Post estático",
    plural: "posts estáticos",
    curto: ["post", "posts"],
    desc: "Feed, arte única + legenda",
    preco: 35,
    icon: ImageIcon,
    tile: "bg-cyan-cmyk text-ink",
  },
  {
    id: "carrossel",
    nome: "Carrossel",
    plural: "carrosséis",
    curto: ["carrossel", "carrosséis"],
    desc: "Várias telas + legenda",
    preco: 60,
    icon: GalleryHorizontal,
    tile: "bg-magenta-cmyk text-white",
  },
  {
    id: "reel",
    nome: "Reel com edição simples",
    plural: "reels com edição simples",
    curto: ["reel", "reels"],
    desc: "Vídeo fornecido por você",
    preco: 90,
    icon: Clapperboard,
    tile: "bg-yellow-cmyk text-ink",
  },
  {
    id: "story",
    nome: "Story",
    plural: "stories",
    curto: ["story", "stories"],
    desc: "Arte estática",
    preco: 15,
    icon: Smartphone,
    tile: "bg-ink text-white",
  },
]

const MAX = 99
const VAZIO: Quantidades = { post: 0, carrossel: 0, reel: 0, story: 0 }

const PACOTES: {
  id: string
  nome: string
  sub: string
  qtd: Quantidades
  notas: Partial<Record<ItemId, string>>
  icon: LucideIcon
  bar: string
  tile: string
  soft: string
  check: string
  selo?: string
}[] = [
  {
    id: "presenca",
    nome: "Presença",
    sub: "Para manter o perfil ativo",
    qtd: { post: 8, carrossel: 0, reel: 0, story: 8 },
    notas: { post: "2 por semana" },
    icon: Sprout,
    bar: "bg-cyan-cmyk",
    tile: "bg-cyan-cmyk text-ink",
    soft: "bg-cyan-soft",
    check: "text-cyan-ink",
  },
  {
    id: "movimento",
    nome: "Movimento",
    sub: "Para postar com variedade",
    qtd: { post: 8, carrossel: 4, reel: 0, story: 12 },
    notas: { carrossel: "1 por semana" },
    icon: TrendingUp,
    bar: "bg-magenta-cmyk",
    tile: "bg-magenta-cmyk text-white",
    soft: "bg-magenta-soft",
    check: "text-magenta-ink",
    selo: "Mais equilibrado",
  },
  {
    id: "destaque",
    nome: "Destaque",
    sub: "Para quem quer vídeo toda semana",
    qtd: { post: 8, carrossel: 4, reel: 4, story: 20 },
    notas: {},
    icon: Star,
    bar: "bg-yellow-cmyk",
    tile: "bg-yellow-cmyk text-ink",
    soft: "bg-yellow-soft",
    check: "text-yellow-ink",
  },
]

function totalDe(q: Quantidades) {
  return ITENS.reduce((s, i) => s + q[i.id] * i.preco, 0)
}

function iguais(a: Quantidades, b: Quantidades) {
  return ITENS.every((i) => a[i.id] === b[i.id])
}

function listaCurta(q: Quantidades) {
  const partes = ITENS.filter((i) => q[i.id] > 0).map((i) => `${q[i.id]} ${q[i.id] === 1 ? i.curto[0] : i.curto[1]}`)
  if (partes.length <= 1) return partes.join("")
  return `${partes.slice(0, -1).join(", ")} e ${partes[partes.length - 1]}`
}

export function mensagemSimulador(q: Quantidades) {
  const linhas = ITENS.filter((i) => q[i.id] > 0).map(
    (i) => `- ${q[i.id]}x ${i.nome} (${formatarReais(q[i.id] * i.preco)})`,
  )
  return [
    "Olá! Montei um pacote de redes sociais no site:",
    ...linhas,
    `Total de referência: ${formatarReais(totalDe(q))}/mês`,
    "Meu negócio é: ",
    "Meu Instagram: @",
  ].join("\n")
}

function mensagemPacote(nome: string, q: Quantidades) {
  return `Olá! Tenho interesse no pacote ${nome} de redes sociais (${listaCurta(q)}, ${formatarReais(
    totalDe(q),
  )}/mês de referência). Podemos conversar?`
}

export function SimuladorRedes() {
  const [qtd, setQtd] = useState<Quantidades>(PACOTES[1].qtd)
  const total = totalDe(qtd)
  const selecionados = ITENS.filter((i) => qtd[i.id] > 0)
  const pacoteAtual = PACOTES.find((p) => iguais(p.qtd, qtd))

  function alterar(id: ItemId, delta: number) {
    setQtd((q) => ({ ...q, [id]: Math.min(MAX, Math.max(0, q[id] + delta)) }))
  }

  function usarPacote(q: Quantidades) {
    setQtd(q)
    document.getElementById("monte-seu-pacote")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <>
      {/* 4. Monte seu pacote */}
      <section
        id="monte-seu-pacote"
        className="relative scroll-mt-24 overflow-hidden bg-magenta-soft py-16 md:py-24"
        aria-labelledby="titulo-simulador"
      >
        <div className="bg-halftone pointer-events-none absolute right-0 top-0 h-72 w-72 text-magenta-cmyk/20" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-cmyk/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta-ink">Monte seu pacote</p>
            <h2 id="titulo-simulador" className="text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              Escolha quanto quer postar no mês
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-pretty text-ink/75">
              Ajuste as quantidades e veja o total mensal. Os valores são de referência por item; no pacote fechado a
              gente conversa uma condição melhor.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            {/* Itens */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-ink/75">Começar de um pacote:</span>
                {PACOTES.map((p) => {
                  const ativo = pacoteAtual?.id === p.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setQtd(p.qtd)}
                      aria-pressed={ativo}
                      className={`rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors ${
                        ativo ? `${p.tile} shadow` : "bg-white text-ink ring-1 ring-ink/15 hover:ring-ink/40"
                      }`}
                    >
                      <span className="sr-only">Usar pacote </span>
                      {p.nome}
                    </button>
                  )
                })}
                <button
                  type="button"
                  onClick={() => setQtd(VAZIO)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-ink/75 hover:bg-white hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Zerar
                </button>
              </div>

              <ul className="space-y-3">
                {ITENS.map((item) => {
                  const n = qtd[item.id]
                  return (
                    <li
                      key={item.id}
                      data-item={item.id}
                      className={`flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm ring-1 transition-shadow sm:flex-row sm:items-center sm:p-5 ${
                        n > 0 ? "ring-magenta-cmyk/40 shadow-md" : "ring-ink/5"
                      }`}
                    >
                      <div className="flex flex-1 items-center gap-4">
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow ${item.tile}`}>
                          <item.icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-bold text-ink">{item.nome}</p>
                          <p className="text-sm text-ink/70">{item.desc}</p>
                        </div>
                        <p className="ml-auto whitespace-nowrap text-right sm:ml-0 sm:hidden">
                          <span className="block text-lg font-extrabold text-ink">{formatarReais(item.preco)}</span>
                          <span className="text-xs text-ink/70">por item</span>
                        </p>
                      </div>
                      <p className="hidden whitespace-nowrap text-right sm:block">
                        <span className="block text-lg font-extrabold text-ink">{formatarReais(item.preco)}</span>
                        <span className="text-xs text-ink/70">por item</span>
                      </p>
                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <div className="flex items-center rounded-full bg-ink/5 p-1">
                          <button
                            type="button"
                            onClick={() => alterar(item.id, -1)}
                            disabled={n === 0}
                            aria-label={`Diminuir ${item.nome}`}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-colors hover:bg-magenta-cmyk hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-ink"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <output
                            aria-live="polite"
                            aria-label={`Quantidade de ${item.nome}`}
                            data-qtd={item.id}
                            className="w-12 text-center text-lg font-extrabold tabular-nums text-ink"
                          >
                            {n}
                          </output>
                          <button
                            type="button"
                            onClick={() => alterar(item.id, 1)}
                            disabled={n >= MAX}
                            aria-label={`Aumentar ${item.nome}`}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-magenta-cmyk text-white shadow-sm transition-colors hover:bg-magenta-ink disabled:opacity-40"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="w-24 text-right text-sm font-semibold tabular-nums text-ink/75 sm:hidden">
                          {formatarReais(n * item.preco)}
                        </span>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Resumo */}
            <aside className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white shadow-xl lg:sticky lg:top-28 md:p-7">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-magenta-cmyk/30 blur-2xl" aria-hidden="true" />
              <div className="relative">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-lg font-bold">
                    <Calculator className="h-5 w-5 text-yellow-cmyk" aria-hidden="true" />
                    Seu pacote no mês
                  </p>
                  {pacoteAtual && (
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-white ring-1 ring-white/20">
                      = {pacoteAtual.nome}
                    </span>
                  )}
                </div>
                {selecionados.length === 0 ? (
                  <p className="rounded-2xl bg-white/5 p-4 text-sm text-white/75">
                    Nenhum item ainda. Use o + para adicionar posts, carrosséis, reels ou stories.
                  </p>
                ) : (
                  <ul className="space-y-2.5 text-sm" data-testid="resumo">
                    {selecionados.map((i) => (
                      <li key={i.id} className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2.5">
                        <span className="text-white/85">
                          {qtd[i.id]} {qtd[i.id] === 1 ? i.nome.toLowerCase() : i.plural}
                        </span>
                        <span className="whitespace-nowrap font-semibold tabular-nums">
                          {formatarReais(qtd[i.id] * i.preco)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-5 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/75">Total mensal de referência</p>
                  <p className="mt-1 text-4xl font-black tabular-nums text-yellow-cmyk" data-testid="total" aria-live="polite">
                    {formatarReais(total)}
                    <span className="text-base font-bold text-white/75">/mês</span>
                  </p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-white/75">
                  Valor de referência pela soma dos itens. Desconto por pacote é combinado pelo WhatsApp. Gestão de
                  anúncios não está inclusa (veja{" "}
                  <a href="/trafego-pago" className="font-semibold text-white underline underline-offset-2">
                    Tráfego Pago
                  </a>
                  ).
                </p>
                {total > 0 ? (
                  <a
                    href={linkWhatsApp(mensagemSimulador(qtd))}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="enviar-pacote"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-magenta-cmyk px-6 py-3.5 font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#c8006d]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Enviar meu pacote pelo WhatsApp
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    data-testid="enviar-pacote"
                    className="mt-5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-white/15 px-6 py-3.5 font-bold text-white/80"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Escolha pelo menos 1 item
                  </button>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. Pacotes sugeridos */}
      <section id="pacotes" className="scroll-mt-24 bg-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-ink">Pacotes sugeridos</p>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              Não sabe por onde começar? Veja 3 sugestões
            </h2>
            <p className="mt-3 text-pretty text-ink/75">
              Pontos de partida montados com os preços de referência. Dá para mudar qualquer item.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 md:items-stretch">
            {PACOTES.map((p) => {
              const t = totalDe(p.qtd)
              return (
                <article
                  key={p.id}
                  data-pacote={p.id}
                  className={`relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    p.selo ? "ring-2 ring-magenta-cmyk md:-translate-y-2" : "ring-ink/10"
                  }`}
                >
                  <div className={`h-2 ${p.bar}`} aria-hidden="true" />
                  {p.selo && (
                    <span className="absolute right-4 top-5 rounded-full bg-magenta-cmyk px-3 py-1 text-xs font-bold text-white">
                      {p.selo}
                    </span>
                  )}
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <span className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl shadow ${p.tile}`}>
                      <p.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="text-2xl font-extrabold text-ink">{p.nome}</h3>
                    <p className="mb-5 text-sm text-ink/70">{p.sub}</p>
                    <ul className={`mb-5 space-y-2.5 rounded-2xl ${p.soft} p-4 text-sm`}>
                      {ITENS.filter((i) => p.qtd[i.id] > 0).map((i) => (
                        <li key={i.id} className="flex items-start gap-2 text-ink/85">
                          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.check}`} aria-hidden="true" />
                          <span className="flex-1">
                            <strong className="text-ink">
                              {p.qtd[i.id]} {i.plural}
                            </strong>
                            {p.notas[i.id] && <span className="text-ink/70"> ({p.notas[i.id]})</span>}
                            <span className="block text-xs text-ink/70">
                              {p.qtd[i.id]} × {formatarReais(i.preco)} = {formatarReais(p.qtd[i.id] * i.preco)}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink/70">Total de referência</p>
                      <p className="mb-5 text-3xl font-black tabular-nums text-ink" data-testid={`total-${p.id}`}>
                        {formatarReais(t)}
                        <span className="text-base font-bold text-ink/70">/mês</span>
                      </p>
                      <div className="grid gap-2">
                        <button
                          type="button"
                          onClick={() => usarPacote(p.qtd)}
                          className="w-full rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-ink-deep"
                        >
                          Usar este pacote
                        </button>
                        <a
                          href={linkWhatsApp(mensagemPacote(p.nome, p.qtd))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-magenta-cmyk/40 px-5 py-2.5 text-sm font-bold text-magenta-ink transition-colors hover:border-magenta-cmyk hover:bg-magenta-soft"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          Pedir pelo WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
          <p className="mt-8 text-center text-sm text-ink/70">
            Valores pela soma dos itens. No pacote fechado, a condição é combinada com você pelo WhatsApp.
          </p>
        </div>
      </section>
    </>
  )
}
