"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"
import { Check, CreditCard, FileText, Flag, MessageCircle, MoreHorizontal, Tag } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { itensConsulta, mensagemConsulta, type Escolhas } from "@/lib/consulta"
import { linkWhatsApp, MSG_VALORES } from "@/lib/produtos"

/* ------------------------------------------------------------------
   Caixinha "Consultar valores": a pessoa escolhe o que quer (ou escreve)
   e envia tudo pronto pelo WhatsApp. Abre por cima de qualquer página
   e também aparece inteira na página /orcamento.
------------------------------------------------------------------- */

const visual: Record<string, { icon: LucideIcon; tile: string; ring: string }> = {
  cartao: { icon: CreditCard, tile: "bg-cyan-cmyk text-ink", ring: "ring-cyan-cmyk bg-cyan-soft" },
  folheto: { icon: FileText, tile: "bg-magenta-cmyk text-white", ring: "ring-magenta-cmyk bg-magenta-soft" },
  banner: { icon: Flag, tile: "bg-yellow-cmyk text-ink", ring: "ring-yellow-cmyk bg-yellow-soft" },
  outro: { icon: MoreHorizontal, tile: "bg-ink text-white", ring: "ring-ink bg-ink/5" },
}

export function FormConsulta({ inicial, aoEnviar }: { inicial?: string; aoEnviar?: () => void }) {
  const [selecionados, setSelecionados] = useState<string[]>(inicial ? [inicial] : [])
  const [escolhas, setEscolhas] = useState<Record<string, Escolhas>>({})
  const [detalhes, setDetalhes] = useState("")
  const [nome, setNome] = useState("")

  const alternarItem = (id: string) =>
    setSelecionados((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  const marcar = (item: string, grupo: string, opcao: string, multi?: boolean) =>
    setEscolhas((atual) => {
      const g = atual[item]?.[grupo] ?? { marcadas: [], outro: "" }
      const ja = g.marcadas.includes(opcao)
      const marcadas = multi ? (ja ? g.marcadas.filter((m) => m !== opcao) : [...g.marcadas, opcao]) : ja ? [] : [opcao]
      return { ...atual, [item]: { ...atual[item], [grupo]: { ...g, marcadas } } }
    })

  const digitarOutro = (item: string, grupo: string, texto: string) =>
    setEscolhas((atual) => {
      const g = atual[item]?.[grupo] ?? { marcadas: ["Outro"], outro: "" }
      return { ...atual, [item]: { ...atual[item], [grupo]: { ...g, outro: texto } } }
    })

  const podeEnviar = selecionados.length > 0 || detalhes.trim().length > 0
  const href = podeEnviar ? linkWhatsApp(mensagemConsulta(selecionados, escolhas, detalhes, nome)) : undefined

  return (
    <div className="flex flex-col gap-6">
      {/* 1. O que você quer */}
      <fieldset>
        <legend className="mb-3 text-sm font-bold text-ink">1. O que você quer? (pode marcar mais de um)</legend>
        <div className="grid grid-cols-2 gap-2">
          {itensConsulta.map((item) => {
            const v = visual[item.id]
            const ativo = selecionados.includes(item.id)
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={ativo}
                onClick={() => alternarItem(item.id)}
                className={`relative flex items-center gap-2.5 rounded-2xl p-2.5 pr-7 text-left text-sm font-bold text-ink transition-all ${
                  ativo ? `ring-[3px] ${v.ring}` : "bg-white ring-2 ring-ink/10 hover:ring-ink/30"
                }`}
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${v.tile}`}>
                  <v.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="leading-tight">{item.nome}</span>
                {ativo && (
                  <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <p className="mt-3 text-xs text-ink/70">
          Redes sociais ou tráfego pago? Peça os valores pelo WhatsApp:{" "}
          <a href={linkWhatsApp(MSG_VALORES.redes)} target="_blank" rel="noopener noreferrer" className="font-bold text-magenta-ink underline underline-offset-2">
            redes sociais
          </a>{" "}
          ou{" "}
          <a href={linkWhatsApp(MSG_VALORES.trafego)} target="_blank" rel="noopener noreferrer" className="font-bold text-ink underline underline-offset-2">
            tráfego pago
          </a>
          .
        </p>
      </fieldset>

      {/* 2. Opções de cada item escolhido */}
      {itensConsulta
        .filter((i) => selecionados.includes(i.id) && i.grupos.length > 0)
        .map((item) => (
          <fieldset key={item.id} className="rounded-2xl bg-ink/[0.03] p-4 ring-1 ring-ink/10">
            <legend className="sr-only">Opções de {item.nome}</legend>
            <p className="mb-3 text-sm font-extrabold text-ink">{item.nome}</p>
            <div className="flex flex-col gap-3">
              {item.grupos.map((g) => {
                const e = escolhas[item.id]?.[g.id]
                const opcoes = g.outro ? [...g.opcoes, "Outro"] : g.opcoes
                return (
                  <div key={g.id}>
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink/60">
                      {g.titulo}
                      {g.multi && <span className="normal-case tracking-normal"> (pode marcar mais de um)</span>}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {opcoes.map((op) => {
                        const ativo = e?.marcadas.includes(op) ?? false
                        return (
                          <button
                            key={op}
                            type="button"
                            aria-pressed={ativo}
                            onClick={() => marcar(item.id, g.id, op, g.multi)}
                            className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                              ativo ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-ink/15 hover:ring-ink/40"
                            }`}
                          >
                            {op}
                          </button>
                        )
                      })}
                    </div>
                    {e?.marcadas.includes("Outro") && (
                      <input
                        type="text"
                        value={e.outro}
                        onChange={(ev) => digitarOutro(item.id, g.id, ev.target.value)}
                        placeholder={`Qual ${g.titulo.toLowerCase()}?`}
                        aria-label={`Outro: ${g.titulo}`}
                        maxLength={60}
                        className="mt-2 w-full rounded-xl bg-white px-3 py-2 text-sm text-ink ring-1 ring-ink/15 outline-none focus:ring-2 focus:ring-cyan-cmyk"
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </fieldset>
        ))}

      {/* 3. Detalhes e nome */}
      <div className="grid gap-3">
        <label className="grid gap-1.5">
          <span className="text-sm font-bold text-ink">
            {selecionados.length ? "2. Quer contar mais alguma coisa? (opcional)" : "Ou escreva o que você precisa"}
          </span>
          <textarea
            value={detalhes}
            onChange={(e) => setDetalhes(e.target.value)}
            rows={3}
            maxLength={500}
            placeholder="Ex.: preciso de 500 cartões para o meu salão"
            className="w-full resize-none rounded-xl bg-white px-3 py-2 text-sm text-ink ring-1 ring-ink/15 outline-none focus:ring-2 focus:ring-cyan-cmyk"
          />
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-bold text-ink">Seu nome (opcional)</span>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            maxLength={60}
            autoComplete="name"
            className="w-full rounded-xl bg-white px-3 py-2 text-sm text-ink ring-1 ring-ink/15 outline-none focus:ring-2 focus:ring-cyan-cmyk"
          />
        </label>
      </div>

      <div className="flex flex-col items-center gap-2">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!podeEnviar}
          onClick={(e) => {
            if (!podeEnviar) e.preventDefault()
            else aoEnviar?.()
          }}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold text-white shadow-lg transition-all ${
            podeEnviar ? "bg-[#15803d] hover:-translate-y-0.5 hover:bg-[#116932]" : "cursor-not-allowed bg-ink/30"
          }`}
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Enviar pelo WhatsApp
        </a>
        <p className="text-center text-xs text-ink/60">
          {podeEnviar
            ? "Abre o WhatsApp com sua mensagem pronta. Respondemos com os valores."
            : "Escolha um item ou escreva o que precisa."}
        </p>
      </div>
    </div>
  )
}

/* ------------------------ caixinha flutuante ------------------------ */

type Ctx = { abrir: (item?: string) => void }
const ConsultaContext = createContext<Ctx>({ abrir: () => {} })

export function ConsultaProvider({ children }: { children: React.ReactNode }) {
  const [aberto, setAberto] = useState(false)
  const [inicial, setInicial] = useState<string | undefined>()
  const [chave, setChave] = useState(0)

  const abrir = useCallback((item?: string) => {
    setInicial(item)
    setChave((k) => k + 1) // recomeça o formulário a cada abertura
    setAberto(true)
  }, [])
  const valor = useMemo(() => ({ abrir }), [abrir])

  return (
    <ConsultaContext.Provider value={valor}>
      {children}
      <Dialog open={aberto} onOpenChange={setAberto}>
        <DialogContent className="max-h-[92dvh] overflow-y-auto rounded-3xl border-0 p-0 sm:max-w-xl">
          <div className="bg-cmyk-stripe h-1.5 w-full" aria-hidden="true" />
          <div className="px-5 pb-6 pt-4 sm:px-7">
            <div className="mb-5 flex items-center gap-3 pr-8">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-yellow-cmyk text-ink">
                <Tag className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <DialogTitle className="text-xl font-extrabold text-ink">Consultar valores</DialogTitle>
                <DialogDescription className="text-sm text-ink/70">
                  Escolha o que precisa e receba os valores pelo WhatsApp.
                </DialogDescription>
              </div>
            </div>
            <FormConsulta key={chave} inicial={inicial} aoEnviar={() => setAberto(false)} />
          </div>
        </DialogContent>
      </Dialog>
    </ConsultaContext.Provider>
  )
}

export function useConsulta() {
  return useContext(ConsultaContext)
}

/** Botão que abre a caixinha. `item` já deixa um produto marcado. */
export function BotaoConsultar({
  item,
  className = "",
  children,
  onClick,
}: {
  item?: string
  className?: string
  children?: React.ReactNode
  onClick?: () => void
}) {
  const { abrir } = useConsulta()
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.()
        abrir(item)
      }}
      className={className}
    >
      {children ?? (
        <>
          <Tag className="h-5 w-5" aria-hidden="true" />
          Consultar valores
        </>
      )}
    </button>
  )
}

/** Redes sociais e tráfego: o botão só abre o WhatsApp; o link dos valores é enviado na conversa. */
export function BotaoValoresWhats({
  servico,
  className = "",
  children,
}: {
  servico: "redes" | "trafego"
  className?: string
  children?: React.ReactNode
}) {
  return (
    <a href={linkWhatsApp(MSG_VALORES[servico])} target="_blank" rel="noopener noreferrer" className={className}>
      {children ?? (
        <>
          <Tag className="h-5 w-5" aria-hidden="true" />
          Consultar valores
        </>
      )}
    </a>
  )
}
