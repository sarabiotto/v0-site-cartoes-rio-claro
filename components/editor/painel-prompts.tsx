"use client"

// Prompts prontos de fundo (por ramo) e o formulário "Monte seu prompt".

import { useState } from "react"
import { Check, ClipboardCopy, Wand2 } from "lucide-react"
import { PROMPTS_CARTAO, promptPersonalizado, promptsFolheto } from "./prompt-fundo"
import type { FormatoId } from "./modelos"
import { classeBtn } from "./ui"

type LadoTexto = "esquerda" | "direita" | "centro" | "topo" | "base"

async function copiarTexto(t: string) {
  try {
    await navigator.clipboard.writeText(t)
    return true
  } catch {
    const ta = document.createElement("textarea")
    ta.value = t
    ta.style.position = "fixed"
    ta.style.opacity = "0"
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand("copy")
    } catch {}
    ta.remove()
    return ok
  }
}

function BotaoCopiar({ texto, rotulo = "Copiar", className = "" }: { texto: string; rotulo?: string; className?: string }) {
  const [estado, setEstado] = useState<"" | "ok" | "falhou">("")
  return (
    <button
      type="button"
      onClick={async () => {
        setEstado((await copiarTexto(texto)) ? "ok" : "falhou")
        setTimeout(() => setEstado(""), 2600)
      }}
      className={`${classeBtn(estado === "ok")} ${className}`}
    >
      {estado === "ok" ? <Check className="h-4 w-4" /> : <ClipboardCopy className="h-4 w-4" />}{" "}
      {estado === "ok" ? "Copiado!" : estado === "falhou" ? "Não copiou: use Ver e copie" : rotulo}
    </button>
  )
}

export function PainelPrompts({ formato }: { formato: FormatoId }) {
  const cartao = formato === "cartao"
  const lista = formato === "cartao" ? PROMPTS_CARTAO : promptsFolheto(formato)
  const [aberto, setAberto] = useState<string | null>(null)
  const [f, setF] = useState({ ramo: "", elementos: "", cores: "", estilo: "", lado: (cartao ? "esquerda" : "base") as LadoTexto })
  const gerado = promptPersonalizado({ ...f, formato })

  return (
    <div className="space-y-5">
      <div data-testid="prompts-prontos">
        <p className="mb-2 text-sm font-semibold text-[#1a2744]">Prompts prontos para {cartao ? "cartões" : "folhetos"}</p>
        <div className="space-y-2">
          {lista.map((p) => (
            <div key={p.id} className="rounded-lg border p-2.5">
              <p className="text-sm font-medium text-[#1a2744]">{p.titulo}</p>
              <p className="mt-0.5 text-xs text-slate-500">{p.descricao}</p>
              {aberto === p.id && <p className="mt-2 rounded bg-slate-50 p-2 font-mono text-[11px] leading-snug text-slate-700">{p.prompt}</p>}
              <div className="mt-2 flex gap-2">
                <BotaoCopiar texto={p.prompt} className="flex-1 !h-9" />
                <button type="button" onClick={() => setAberto(aberto === p.id ? null : p.id)} className={`${classeBtn()} !h-9 text-xs`}>
                  {aberto === p.id ? "Ocultar" : "Ver"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border bg-slate-50 p-3" data-testid="monte-prompt">
        <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#1a2744]"><Wand2 className="h-4 w-4" /> Monte seu prompt</p>
        <div className="space-y-2 text-xs">
          <label className="block">
            Ramo / negócio
            <input value={f.ramo} onChange={(e) => setF({ ...f, ramo: e.target.value })} placeholder="Ex.: pet shop, advocacia, confeitaria" className="mt-1 h-10 w-full rounded-md border bg-white px-2 text-sm" />
          </label>
          <label className="block">
            Elementos da imagem
            <input value={f.elementos} onChange={(e) => setF({ ...f, elementos: e.target.value })} placeholder="Ex.: patinhas, ossinhos, folhas" className="mt-1 h-10 w-full rounded-md border bg-white px-2 text-sm" />
          </label>
          <label className="block">
            Cores
            <input value={f.cores} onChange={(e) => setF({ ...f, cores: e.target.value })} placeholder="Ex.: azul-marinho e dourado" className="mt-1 h-10 w-full rounded-md border bg-white px-2 text-sm" />
          </label>
          <label className="block">
            Estilo
            <input value={f.estilo} onChange={(e) => setF({ ...f, estilo: e.target.value })} placeholder="Ex.: aquarela, minimalista, fotográfico" className="mt-1 h-10 w-full rounded-md border bg-white px-2 text-sm" />
          </label>
          <label className="block">
            Onde ficarão os textos
            <select value={f.lado} onChange={(e) => setF({ ...f, lado: e.target.value as LadoTexto })} className="mt-1 h-10 w-full rounded-md border bg-white px-2 text-sm">
              <option value="esquerda">À esquerda</option>
              <option value="direita">À direita</option>
              <option value="centro">No centro</option>
              <option value="topo">Em cima</option>
              <option value="base">Embaixo</option>
            </select>
          </label>
        </div>
        <textarea readOnly value={gerado} rows={6} className="mt-2 w-full resize-y rounded-md border bg-white p-2 font-mono text-[11px] leading-snug text-slate-700" aria-label="Prompt gerado" />
        <BotaoCopiar texto={gerado} rotulo="Copiar meu prompt" className="mt-1 w-full" />
      </div>
    </div>
  )
}
