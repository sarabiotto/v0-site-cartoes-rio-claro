"use client"

// Painéis dos popovers da barra contextual (efeitos, filtros, recorte, borda, posição).

import { useState } from "react"
import * as fabric from "fabric"
import {
  AlignCenterHorizontal, AlignCenterVertical, AlignEndHorizontal, AlignEndVertical, AlignHorizontalDistributeCenter,
  AlignStartHorizontal, AlignStartVertical, AlignVerticalDistributeCenter, ArrowDown, ArrowUp, BringToFront, FlipHorizontal2,
  FlipVertical2, SendToBack,
} from "lucide-react"
import {
  EFEITOS, PRESETS_FILTRO, aplicarEfeito, aplicarFiltros, aplicarMascara, comAlfa, corDoEfeito, corPadraoEfeito, ex, lerFiltros,
  lerMascara, paraHex, type Alinhamento, type Efeito, type Filtros, type Mascara,
} from "./ferramentas"
import { Faixa, PainelCor, classeBtn } from "./ui"

const titulo = "mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500"

// prévia visual de cada efeito de texto
const PREV_EFEITO: Record<Efeito, React.CSSProperties> = {
  nenhum: {},
  sombra: { textShadow: "2px 2px 3px rgba(0,0,0,.45)" },
  elevar: { textShadow: "0 3px 8px rgba(0,0,0,.35)" },
  contorno: { WebkitTextStroke: "1.5px #111", color: "#F5D000", paintOrder: "stroke fill" },
  vazado: { WebkitTextStroke: "1.2px #1a2744", color: "transparent" },
  neon: { color: "#fff", textShadow: "0 0 4px #22d3ee, 0 0 8px #22d3ee, 0 0 12px #22d3ee" },
  eco: { textShadow: "3px 3px 0 rgba(26,39,68,.35), 6px 6px 0 rgba(26,39,68,.18)" },
  realce: { background: "#F5D000", padding: "0 4px" },
}

export function EfeitosTexto({ t, coresDoc, aoMudar }: { t: fabric.Textbox; coresDoc: string[]; aoMudar: () => void }) {
  const [int, setInt] = useState(50)
  const efeito = (ex(t).efeito ?? "nenhum") as Efeito
  const cor = corDoEfeito(t)
  const aplicar = (e: Efeito, c: string, i: number) => {
    aplicarEfeito(t, e, c, i)
    aoMudar()
  }
  return (
    <div className="space-y-3" data-testid="painel-efeitos">
      <p className={titulo}>Efeitos de texto</p>
      <div className="grid grid-cols-4 gap-2">
        {EFEITOS.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => aplicar(e.id, corPadraoEfeito(t, e.id), int)}
            className={`flex flex-col items-center gap-1 rounded-lg border p-1.5 text-[11px] ${efeito === e.id ? "border-[#1a2744] ring-2 ring-[#1a2744]/30" : "hover:bg-slate-50"}`}
          >
            <span
              className={`flex h-10 w-full items-center justify-center rounded text-xl font-black ${e.id === "neon" ? "bg-slate-900" : "bg-slate-100"}`}
              style={{ color: "#1a2744", ...PREV_EFEITO[e.id] }}
            >
              Aa
            </span>
            {e.nome}
          </button>
        ))}
      </div>
      {efeito !== "nenhum" && (
        <>
          {efeito !== "realce" && <Faixa rotulo="Intensidade" valor={int} min={5} max={100} aoMudar={(v) => { setInt(v); aplicar(efeito, cor, v) }} />}
          <p className={titulo}>Cor do efeito</p>
          <PainelCor valor={cor} coresDoc={coresDoc} aoMudar={(c) => aplicar(efeito, c, int)} />
        </>
      )}
    </div>
  )
}

export function EspacamentoTexto({ t, aoMudar }: { t: fabric.Textbox; aoMudar: () => void }) {
  return (
    <div data-testid="painel-espacamento">
      <p className={titulo}>Espaçamento</p>
      <Faixa rotulo="Entre letras" valor={t.charSpacing ?? 0} min={-100} max={800} passo={10} aoMudar={(v) => { t.set("charSpacing", v); aoMudar() }} />
      <Faixa rotulo="Altura da linha" valor={t.lineHeight ?? 1.16} min={0.6} max={2.5} passo={0.02} aoMudar={(v) => { t.set("lineHeight", v); aoMudar() }} />
    </div>
  )
}

export function FiltrosImagem({ img, aoMudar }: { img: fabric.FabricImage; aoMudar: () => void }) {
  const [f, setF] = useState<Filtros>(() => lerFiltros(img))
  const mudar = (n: Filtros) => {
    setF(n)
    aplicarFiltros(img, n)
    aoMudar()
  }
  return (
    <div className="space-y-2" data-testid="painel-filtros">
      <p className={titulo}>Filtros prontos</p>
      <div className="grid grid-cols-3 gap-1.5">
        {PRESETS_FILTRO.map((p) => (
          <button key={p.nome} type="button" onClick={() => mudar(p.f)} className={`${classeBtn(JSON.stringify(p.f) === JSON.stringify(f))} text-xs`}>
            {p.nome}
          </button>
        ))}
      </div>
      <p className={`${titulo} pt-2`}>Ajustes</p>
      <Faixa rotulo="Brilho" valor={f.brilho} min={-0.6} max={0.6} passo={0.02} aoMudar={(v) => mudar({ ...f, brilho: v })} />
      <Faixa rotulo="Contraste" valor={f.contraste} min={-0.6} max={0.6} passo={0.02} aoMudar={(v) => mudar({ ...f, contraste: v })} />
      <Faixa rotulo="Saturação" valor={f.saturacao} min={-1} max={1} passo={0.05} aoMudar={(v) => mudar({ ...f, saturacao: v })} />
      <Faixa rotulo="Desfoque" valor={f.desfoque} min={0} max={0.5} passo={0.01} aoMudar={(v) => mudar({ ...f, desfoque: v })} />
      <div className="flex gap-2 pt-1">
        <button type="button" onClick={() => mudar({ ...f, pb: !f.pb, sepia: false })} className={`${classeBtn(f.pb)} flex-1`}>Preto e branco</button>
        <button type="button" onClick={() => mudar({ ...f, sepia: !f.sepia, pb: false })} className={`${classeBtn(f.sepia)} flex-1`}>Sépia</button>
      </div>
    </div>
  )
}

export function RecorteImagem({ img, coresDoc, aoMudar }: { img: fabric.FabricImage; coresDoc: string[]; aoMudar: () => void }) {
  const [m, setM] = useState(() => lerMascara(img))
  const mudar = (tipo: Mascara, raio: number) => {
    setM({ tipo, raio })
    aplicarMascara(img, tipo, raio)
    aoMudar()
  }
  const temBorda = !!img.stroke && img.strokeWidth > 0
  const espessura = temBorda ? img.strokeWidth : 0
  const corBorda = paraHex(img.stroke, "#ffffff")
  const borda = (cor: string, w: number) => {
    img.set({ stroke: w > 0 ? cor : null, strokeWidth: w, strokeUniform: true })
    img.set("dirty", true)
    aoMudar()
  }
  return (
    <div className="space-y-3" data-testid="painel-recorte">
      <p className={titulo}>Recortar em forma</p>
      <div className="grid grid-cols-3 gap-1.5">
        {([["nenhuma", "Nenhum"], ["arred", "Arredondado"], ["circulo", "Círculo"]] as [Mascara, string][]).map(([id, nome]) => (
          <button key={id} type="button" onClick={() => mudar(id, id === "arred" ? m.raio || 25 : m.raio)} className={`${classeBtn(m.tipo === id)} text-xs`}>
            {nome}
          </button>
        ))}
      </div>
      {m.tipo === "arred" && <Faixa rotulo="Cantos arredondados" valor={m.raio} min={2} max={100} aoMudar={(v) => mudar("arred", v)} sufixo="%" />}
      <p className={titulo}>Borda</p>
      <Faixa rotulo="Espessura" valor={espessura} min={0} max={60} aoMudar={(v) => borda(corBorda, v)} />
      {temBorda && <PainelCor valor={corBorda} coresDoc={coresDoc} aoMudar={(c) => borda(c, espessura || 12)} />}
    </div>
  )
}

export function BordaForma({ o, coresDoc, aoMudar }: { o: fabric.FabricObject; coresDoc: string[]; aoMudar: () => void }) {
  const temBorda = !!o.stroke && o.strokeWidth > 0
  const cor = paraHex(o.stroke, "#111111")
  const ehRet = o instanceof fabric.Rect
  const set = (p: Record<string, unknown>) => {
    o.set(p as Partial<fabric.FabricObject>)
    o.set("dirty", true)
    o.setCoords()
    aoMudar()
  }
  return (
    <div className="space-y-3" data-testid="painel-borda">
      <p className={titulo}>Borda</p>
      <Faixa rotulo="Espessura" valor={temBorda ? Math.round(o.strokeWidth) : 0} min={0} max={60} aoMudar={(v) => set({ stroke: v > 0 ? cor : null, strokeWidth: v, strokeUniform: true })} />
      {temBorda && (
        <>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!o.strokeDashArray?.length} onChange={(e) => set({ strokeDashArray: e.target.checked ? [o.strokeWidth * 3, o.strokeWidth * 2] : null })} />
            Tracejada
          </label>
          <PainelCor valor={cor} coresDoc={coresDoc} aoMudar={(c) => set({ stroke: c })} />
        </>
      )}
      {ehRet && (
        <>
          <p className={titulo}>Cantos</p>
          <Faixa
            rotulo="Arredondamento"
            valor={Math.round((o as fabric.Rect).rx ?? 0)}
            min={0}
            max={Math.round(Math.min(o.width, o.height) / 2)}
            aoMudar={(v) => set({ rx: v, ry: v })}
          />
        </>
      )}
    </div>
  )
}

export function LinhaPainel({ l, aoMudar }: { l: fabric.Line; aoMudar: () => void }) {
  const set = (p: Record<string, unknown>) => {
    l.set(p as Partial<fabric.Line>)
    l.set("dirty", true)
    aoMudar()
  }
  return (
    <div data-testid="painel-linha">
      <p className={titulo}>Linha</p>
      <Faixa rotulo="Espessura" valor={Math.round(l.strokeWidth)} min={1} max={60} aoMudar={(v) => set({ strokeWidth: v, strokeDashArray: l.strokeDashArray?.length ? [v * 3, v * 2] : null })} />
      <label className="mt-2 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={!!l.strokeDashArray?.length} onChange={(e) => set({ strokeDashArray: e.target.checked ? [l.strokeWidth * 3, l.strokeWidth * 2] : null })} />
        Tracejada
      </label>
    </div>
  )
}

export function TransparenciaPainel({ o, texto, aoMudar }: { o: fabric.FabricObject; texto: boolean; aoMudar: () => void }) {
  const temSombra = !!o.shadow
  const tam = Math.max(o.width * Math.abs(o.scaleX), o.height * Math.abs(o.scaleY))
  return (
    <div data-testid="painel-transparencia">
      <p className={titulo}>Transparência</p>
      <Faixa rotulo="Opacidade" valor={Math.round((o.opacity ?? 1) * 100)} min={5} max={100} sufixo="%" aoMudar={(v) => { o.set("opacity", v / 100); aoMudar() }} />
      {!texto && (
        <label className="mt-3 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={temSombra}
            onChange={(e) => {
              o.set(
                "shadow",
                e.target.checked
                  ? new fabric.Shadow({ color: comAlfa("#000000", 0.35), blur: tam * 0.06 / Math.abs(o.scaleX || 1), offsetX: 0, offsetY: tam * 0.025 / Math.abs(o.scaleY || 1) })
                  : null,
              )
              o.set("dirty", true)
              aoMudar()
            }}
          />
          Sombra suave
        </label>
      )}
    </div>
  )
}

export function PosicaoPainel({
  multiplo, qtd, aoAlinhar, aoDistribuir, aoOrdem, aoInverter,
}: {
  multiplo: boolean; qtd: number; aoAlinhar: (a: Alinhamento) => void; aoDistribuir: (e: "h" | "v") => void
  aoOrdem: (d: "frente" | "avancar" | "recuar" | "tras") => void; aoInverter: (e: "x" | "y") => void
}) {
  const al: [Alinhamento, string, React.ReactNode][] = [
    ["esq", "Esquerda", <AlignStartVertical key="a" className="h-4 w-4" />],
    ["centroH", "Centro", <AlignCenterVertical key="b" className="h-4 w-4" />],
    ["dir", "Direita", <AlignEndVertical key="c" className="h-4 w-4" />],
    ["topo", "Topo", <AlignStartHorizontal key="d" className="h-4 w-4" />],
    ["meio", "Meio", <AlignCenterHorizontal key="e" className="h-4 w-4" />],
    ["base", "Base", <AlignEndHorizontal key="f" className="h-4 w-4" />],
  ]
  const item = "flex h-10 items-center gap-2 rounded-md border px-2 text-xs hover:bg-slate-50 disabled:opacity-40"
  return (
    <div className="space-y-3" data-testid="painel-posicao">
      <div>
        <p className={titulo}>Alinhar {multiplo ? "entre os selecionados" : "na arte"}</p>
        <div className="grid grid-cols-3 gap-1.5">
          {al.map(([id, nome, ic]) => (
            <button key={id} type="button" onClick={() => aoAlinhar(id)} className={item} data-alinhar={id}>
              {ic} {nome}
            </button>
          ))}
        </div>
      </div>
      {multiplo && (
        <div>
          <p className={titulo}>Distribuir espaço</p>
          <div className="grid grid-cols-2 gap-1.5">
            <button type="button" disabled={qtd < 3} onClick={() => aoDistribuir("h")} className={item}><AlignHorizontalDistributeCenter className="h-4 w-4" /> Horizontal</button>
            <button type="button" disabled={qtd < 3} onClick={() => aoDistribuir("v")} className={item}><AlignVerticalDistributeCenter className="h-4 w-4" /> Vertical</button>
          </div>
          {qtd < 3 && <p className="mt-1 text-[11px] text-slate-400">Selecione 3 ou mais itens para distribuir.</p>}
        </div>
      )}
      {!multiplo && (
        <div>
          <p className={titulo}>Ordem das camadas</p>
          <div className="grid grid-cols-2 gap-1.5">
            <button type="button" onClick={() => aoOrdem("frente")} className={item}><BringToFront className="h-4 w-4" /> Trazer p/ frente</button>
            <button type="button" onClick={() => aoOrdem("tras")} className={item}><SendToBack className="h-4 w-4" /> Enviar p/ trás</button>
            <button type="button" onClick={() => aoOrdem("avancar")} className={item}><ArrowUp className="h-4 w-4" /> Avançar</button>
            <button type="button" onClick={() => aoOrdem("recuar")} className={item}><ArrowDown className="h-4 w-4" /> Recuar</button>
          </div>
        </div>
      )}
      <div>
        <p className={titulo}>Inverter</p>
        <div className="grid grid-cols-2 gap-1.5">
          <button type="button" onClick={() => aoInverter("x")} className={item}><FlipHorizontal2 className="h-4 w-4" /> Horizontal</button>
          <button type="button" onClick={() => aoInverter("y")} className={item}><FlipVertical2 className="h-4 w-4" /> Vertical</button>
        </div>
      </div>
    </div>
  )
}
