"use client"

// Peças de interface do editor: botão com dica, popover, seletor de cor e de fonte.

import { useEffect, useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react"
import { ChevronDown, Pipette } from "lucide-react"
import { CORES, GRUPOS_FONTES } from "./modelos"

export const classeBtn = (ligado = false) =>
  `inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-md border px-2.5 text-sm transition disabled:pointer-events-none disabled:opacity-40 ${
    ligado ? "border-[#1a2744] bg-[#1a2744] text-white" : "bg-white text-[#1a2744] hover:bg-slate-100"
  }`

// ---------- botão com dica (tooltip com atalho) ----------
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { dica: string; atalho?: string; ligado?: boolean }

export function Dica({ texto, atalho }: { texto: string; atalho?: string }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute left-1/2 top-full z-50 mt-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[11px] font-medium text-white shadow-lg [@media(hover:hover)]:group-hover:block"
    >
      {texto}
      {atalho && <kbd className="ml-1.5 rounded bg-white/15 px-1 font-sans text-[10px]">{atalho}</kbd>}
    </span>
  )
}

export function Btn({ dica, atalho, ligado, className, children, ...props }: BtnProps) {
  return (
    <span className="group relative inline-flex">
      <button type="button" aria-label={dica} aria-pressed={ligado} className={`${classeBtn(ligado)} ${className ?? ""}`} {...props}>
        {children}
      </button>
      <Dica texto={dica} atalho={atalho} />
    </span>
  )
}

// ---------- popover posicionado na tela ----------
export function Popover({
  rotulo, dica, children, largura = 288, ligado, className, testid,
}: {
  rotulo: ReactNode; dica: string; children: ReactNode | ((fechar: () => void) => ReactNode); largura?: number; ligado?: boolean; className?: string; testid?: string
}) {
  const [aberto, setAberto] = useState(false)
  const [pos, setPos] = useState({ left: 0, top: 0, w: largura, maxH: 600 })
  const btnRef = useRef<HTMLButtonElement>(null)
  const painelRef = useRef<HTMLDivElement>(null)

  const posicionar = () => {
    const r = btnRef.current?.getBoundingClientRect()
    if (!r) return
    const w = Math.min(largura, window.innerWidth - 16)
    const left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8))
    // abre para cima quando não cabe embaixo (ex.: botões no fim da página)
    const abaixo = window.innerHeight - r.bottom - 14
    const acima = r.top - 14
    const altura = Math.min(painelRef.current?.scrollHeight ?? 0, window.innerHeight * 0.7)
    if (altura > abaixo && acima > abaixo) {
      const maxH = Math.min(acima, window.innerHeight * 0.7)
      setPos({ left, top: r.top - 6 - Math.min(altura, maxH), w, maxH })
    } else {
      setPos({ left, top: r.bottom + 6, w, maxH: Math.max(160, Math.min(abaixo, window.innerHeight * 0.7)) })
    }
  }

  useLayoutEffect(() => {
    if (!aberto) return
    posicionar()
    // mede de novo depois que o painel já tem conteúdo
    const id = requestAnimationFrame(posicionar)
    return () => cancelAnimationFrame(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberto])

  useEffect(() => {
    if (!aberto) return
    const fora = (e: Event) => {
      const t = e.target as Node
      if (painelRef.current?.contains(t) || btnRef.current?.contains(t)) return
      setAberto(false)
    }
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false)
    const rolar = (e: Event) => {
      if (painelRef.current?.contains(e.target as Node)) return
      posicionar()
    }
    document.addEventListener("pointerdown", fora)
    document.addEventListener("keydown", tecla)
    window.addEventListener("scroll", rolar, true)
    window.addEventListener("resize", posicionar)
    return () => {
      document.removeEventListener("pointerdown", fora)
      document.removeEventListener("keydown", tecla)
      window.removeEventListener("scroll", rolar, true)
      window.removeEventListener("resize", posicionar)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberto])

  const fechar = () => setAberto(false)
  return (
    <span className="group relative inline-flex">
      <button
        ref={btnRef}
        type="button"
        aria-label={dica}
        aria-expanded={aberto}
        data-testid={testid}
        onClick={() => setAberto(!aberto)}
        className={`${classeBtn(ligado)} ${className ?? ""}`}
      >
        {rotulo}
      </button>
      {!aberto && <Dica texto={dica} />}
      {aberto && (
        <div
          ref={painelRef}
          role="dialog"
          aria-label={dica}
          className="fixed z-[60] overflow-y-auto rounded-xl border bg-white p-3 text-[#1a2744] shadow-2xl"
          style={{ left: pos.left, top: pos.top, width: pos.w, maxHeight: pos.maxH }}
        >
          {typeof children === "function" ? children(fechar) : children}
        </div>
      )}
    </span>
  )
}

// ---------- controle deslizante com rótulo ----------
export function Faixa({
  rotulo, valor, min, max, passo = 1, aoMudar, sufixo = "",
}: { rotulo: string; valor: number; min: number; max: number; passo?: number; aoMudar: (v: number) => void; sufixo?: string }) {
  return (
    <label className="block py-1 text-xs text-slate-600">
      <span className="flex justify-between">
        {rotulo}
        <span className="font-mono text-slate-500">{Math.round(valor * 100) / 100}{sufixo}</span>
      </span>
      <input type="range" min={min} max={max} step={passo} value={valor} onChange={(e) => aoMudar(Number(e.target.value))} className="mt-1 h-6 w-full accent-[#1a2744]" aria-label={rotulo} />
    </label>
  )
}

// ---------- seletor de cor ----------
type EyeDropperCtor = new () => { open: () => Promise<{ sRGBHex: string }> }

export function PainelCor({
  valor, aoMudar, coresDoc, transparente,
}: { valor: string; aoMudar: (c: string) => void; coresDoc: string[]; transparente?: boolean }) {
  const [hex, setHex] = useState(valor)
  useEffect(() => setHex(valor), [valor])
  const temConta = typeof window !== "undefined" && "EyeDropper" in window
  const amostra = (c: string, i: number) => (
    <button
      key={c + i}
      type="button"
      onClick={() => aoMudar(c)}
      aria-label={`Cor ${c}`}
      title={c}
      className={`h-8 w-8 rounded-full border ${valor.toLowerCase() === c.toLowerCase() ? "ring-2 ring-[#1a2744] ring-offset-2" : ""}`}
      style={{ background: c }}
    />
  )
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <input type="color" value={/^#[\da-f]{6}$/i.test(valor) ? valor : "#000000"} onChange={(e) => aoMudar(e.target.value)} className="h-10 w-12 cursor-pointer rounded border" aria-label="Escolher cor livre" />
        <input
          value={hex}
          onChange={(e) => {
            const v = e.target.value.trim()
            setHex(v)
            const n = v.startsWith("#") ? v : "#" + v
            if (/^#[\da-f]{6}$/i.test(n)) aoMudar(n.toLowerCase())
          }}
          className="h-10 w-24 rounded-md border px-2 font-mono text-sm uppercase"
          aria-label="Código hexadecimal da cor"
          maxLength={7}
        />
        {temConta && (
          <button
            type="button"
            onClick={async () => {
              try {
                const r = await new (window as unknown as { EyeDropper: EyeDropperCtor }).EyeDropper().open()
                aoMudar(r.sRGBHex)
              } catch {}
            }}
            className={classeBtn()}
            aria-label="Conta-gotas: pegar cor da tela"
            title="Conta-gotas: pegar cor da tela"
          >
            <Pipette className="h-4 w-4" />
          </button>
        )}
      </div>
      {coresDoc.length > 0 && (
        <div>
          <p className="mb-1.5 text-xs font-semibold text-slate-500">Cores do documento</p>
          <div className="flex flex-wrap gap-1.5">{coresDoc.map(amostra)}</div>
        </div>
      )}
      <div>
        <p className="mb-1.5 text-xs font-semibold text-slate-500">Paleta</p>
        <div className="flex flex-wrap gap-1.5">
          {transparente && (
            <button
              type="button"
              onClick={() => aoMudar("transparent")}
              aria-label="Sem cor"
              title="Sem cor"
              className={`h-8 w-8 rounded-full border ${valor === "transparent" ? "ring-2 ring-[#1a2744] ring-offset-2" : ""}`}
              style={{ background: "linear-gradient(135deg,#fff 45%,#e11d48 45% 55%,#fff 55%)" }}
            />
          )}
          {CORES.map(amostra)}
        </div>
      </div>
    </div>
  )
}

export function SeletorCor({
  valor, aoMudar, dica, coresDoc, transparente, rotulo, borda,
}: { valor: string; aoMudar: (c: string) => void; dica: string; coresDoc: () => string[]; transparente?: boolean; rotulo?: string; borda?: boolean }) {
  const fundo = valor === "transparent" ? "repeating-linear-gradient(45deg,#ddd 0 3px,#fff 3px 6px)" : valor
  return (
    <Popover
      dica={dica}
      largura={300}
      rotulo={
        <>
          {borda ? (
            <span className="h-5 w-5 rounded-sm border-[3px]" style={{ borderColor: valor === "transparent" ? "#ccc" : valor }} />
          ) : (
            <span className="h-5 w-5 rounded-sm border" style={{ background: fundo }} />
          )}
          {rotulo && <span className="hidden sm:inline">{rotulo}</span>}
        </>
      }
    >
      {() => <PainelCor valor={valor} aoMudar={aoMudar} coresDoc={coresDoc()} transparente={transparente} />}
    </Popover>
  )
}

// ---------- seletor de fonte com prévia ----------
export function SeletorFonte({ valor, aoEscolher }: { valor: string; aoEscolher: (f: string) => void }) {
  return (
    <Popover
      dica="Fonte"
      largura={260}
      className="w-40 justify-between sm:w-44"
      rotulo={
        <>
          <span className="truncate text-base" style={{ fontFamily: `"${valor}"` }}>{valor}</span>
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
        </>
      }
    >
      {(fechar) => (
        <div role="listbox" className="-m-2">
          {GRUPOS_FONTES.map((g) => (
            <div key={g.nome}>
              <p className="px-2 pb-1 pt-2 text-xs font-semibold text-slate-400">{g.nome}</p>
              {g.fontes.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="option"
                  aria-selected={f === valor}
                  onClick={() => {
                    aoEscolher(f)
                    fechar()
                  }}
                  className={`block w-full rounded px-2 py-1.5 text-left text-lg text-[#1a2744] hover:bg-slate-100 ${f === valor ? "bg-[#F5D000]/30" : ""}`}
                  style={{ fontFamily: `"${f}"` }}
                >
                  {f}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </Popover>
  )
}
