"use client"

import { useCallback, useEffect, useReducer, useRef, useState } from "react"
import * as fabric from "fabric"
import { jsPDF } from "jspdf"
import QRCode from "qrcode"
import {
  AlignCenter, AlignLeft, AlignRight, ArrowDownToLine, ArrowUpToLine, Bold, Copy, Download, FileDown,
  Image as ImageIcon, Italic, LayoutTemplate, MessageCircle, MoveHorizontal, MoveVertical, PaintBucket,
  Redo2, Shapes, Trash2, Type, Underline, Undo2, QrCode, Upload, AlertTriangle, Pencil, ChevronDown, Lightbulb, ClipboardCopy, Search,
} from "lucide-react"
import {
  COMBOS, CORES, FORMAS, FORMATOS, GOOGLE_FONTS_URL, GRUPOS_FONTES, GRUPOS_ICONES, ICONES, MARGEM_MM, MODELOS, PATHS,
  iconeSvg, mmParaPx, type El, type FormatoId, type Lado, type Modelo,
} from "./modelos"
import { PROMPT_FUNDO } from "./prompt-fundo"
import { linkWhatsApp } from "@/lib/produtos"

type Aba = "modelos" | "texto" | "elementos" | "imagens" | "fundo"
type Paginas = Record<Lado, string | null>

const EXTRA = ["name"]
const chave = (f: FormatoId) => `editor-arte:${f}`

// ---------- utilidades ----------
const ehTexto = (o?: fabric.FabricObject | null): o is fabric.Textbox => !!o && o instanceof fabric.Textbox
const ehIcone = (o?: fabric.FabricObject | null) => !!o && (o as unknown as { name?: string }).name === "icone"
const ehLinha = (o?: fabric.FabricObject | null) => !!o && o instanceof fabric.Line
const ehImagem = (o?: fabric.FabricObject | null) => !!o && o instanceof fabric.FabricImage
const pxParaPt = (px: number) => (px / 300) * 72
const ptParaPx = (pt: number) => (pt / 72) * 300

function luminancia(hex: string) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex || "")
  if (!m) return 1
  const [r, g, b] = [m[1], m[2], m[3]].map((h) => parseInt(h, 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function paraHex(cor: unknown, padrao = "#000000") {
  if (typeof cor !== "string") return padrao
  if (/^#[\da-f]{6}$/i.test(cor)) return cor
  if (/^#[\da-f]{3}$/i.test(cor)) return "#" + cor.slice(1).split("").map((c) => c + c).join("")
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(cor)
  if (m) return "#" + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("")
  return padrao
}

async function carregarFontes(familias: string[]) {
  if (typeof document === "undefined" || !document.fonts) return
  await Promise.all(
    [...new Set(familias)].flatMap((f) => [
      document.fonts.load(`400 40px "${f}"`),
      document.fonts.load(`700 40px "${f}"`),
      document.fonts.load(`italic 400 40px "${f}"`),
    ]),
  ).catch(() => {})
  fabric.cache.clearFontCache()
}

function ajustarControles(o: fabric.FabricObject) {
  if (ehImagem(o) || ehIcone(o) || o instanceof fabric.Circle) {
    o.setControlsVisibility({ mt: false, mb: false, ml: false, mr: false })
  }
}

async function criarIcone(id: string, cor: string, tamanho: number) {
  const { objects, options } = await fabric.loadSVGFromString(iconeSvg(id, cor))
  const obj = fabric.util.groupSVGElements(objects.filter(Boolean) as fabric.FabricObject[], options)
  obj.scaleToHeight(tamanho)
  obj.set({ name: "icone" } as Partial<fabric.FabricObject>)
  ajustarControles(obj)
  return obj
}

function corIcone(o: fabric.FabricObject) {
  const filhos = o instanceof fabric.Group ? o.getObjects() : [o]
  return paraHex(filhos[0]?.stroke, "#000000")
}

function pintarIcone(o: fabric.FabricObject, cor: string) {
  const filhos = o instanceof fabric.Group ? o.getObjects() : [o]
  filhos.forEach((f) => f.set("stroke", cor))
  o.set("dirty", true)
}

function degrade(cores: [string, string], dir: "v" | "h" | "d" = "v") {
  const coords = dir === "h" ? { x1: 0, y1: 0, x2: 1, y2: 0 } : dir === "d" ? { x1: 0, y1: 0, x2: 1, y2: 1 } : { x1: 0, y1: 0, x2: 0, y2: 1 }
  return new fabric.Gradient({
    type: "linear", gradientUnits: "percentage", coords,
    colorStops: [{ offset: 0, color: cores[0] }, { offset: 1, color: cores[1] }],
  })
}

function pontosEstrela(r: number, n: number, interno: number) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const raio = i % 2 === 0 ? r : r * interno
    const a = (Math.PI / n) * i - Math.PI / 2
    return { x: raio * Math.cos(a), y: raio * Math.sin(a) }
  })
}

function caminho(d: keyof typeof PATHS, w: number, h: number, props: Partial<fabric.FabricObject> = {}) {
  const p = new fabric.Path(PATHS[d], props as fabric.TOptions<fabric.PathProps>)
  p.set({ scaleX: w / p.width, scaleY: h / p.height })
  return p
}

async function construir(el: El, W: number, H: number, tinta = "#111111"): Promise<fabric.FabricObject> {
  const X = (p: number) => (p / 100) * W
  const Y = (p: number) => (p / 100) * H
  const c = (v?: string) => (v === "@ink" ? tinta : v)
  const tracejado = (sw: number) => [sw * 3, sw * 2]
  switch (el.t) {
    case "text":
      return new fabric.Textbox(el.text, {
        left: X(el.x), top: Y(el.y), width: X(el.w), fontSize: Y(el.size), fontFamily: el.font, fill: c(el.color),
        fontWeight: el.bold ? "bold" : "normal", fontStyle: el.italic ? "italic" : "normal",
        textAlign: el.align ?? "left", lineHeight: el.lh ?? 1.16, charSpacing: el.cs ?? 0,
      })
    case "rect":
      return new fabric.Rect({
        left: X(el.x), top: Y(el.y), width: X(el.w), height: Y(el.h), fill: el.grad ? degrade(el.grad, el.gdir) : c(el.fill),
        rx: Y(el.rx ?? 0), ry: Y(el.rx ?? 0), stroke: c(el.stroke), strokeWidth: el.stroke ? Y(el.sw ?? 0.5) : 0, opacity: el.opacity ?? 1,
        strokeDashArray: el.dash ? tracejado(Y(el.sw ?? 0.5)) : undefined,
      })
    case "circle": {
      const circ = new fabric.Circle({
        left: X(el.x), top: Y(el.y), radius: Y(el.r), originX: "center", originY: "center", fill: el.grad ? degrade(el.grad) : c(el.fill),
        stroke: c(el.stroke), strokeWidth: el.stroke ? Y(el.sw ?? 0.5) : 0, opacity: el.opacity ?? 1,
        strokeDashArray: el.dash ? tracejado(Y(el.sw ?? 0.5)) : undefined,
      })
      ajustarControles(circ)
      return circ
    }
    case "line":
      return new fabric.Line([X(el.x1), Y(el.y1), X(el.x2), Y(el.y2)], {
        stroke: c(el.stroke), strokeWidth: Y(el.sw), strokeDashArray: el.dash ? tracejado(Y(el.sw)) : undefined,
      })
    case "icon": {
      const ic = await criarIcone(el.icon, c(el.color)!, Y(el.size))
      ic.set({ left: X(el.x), top: Y(el.y), opacity: el.opacity ?? 1 })
      return ic
    }
    case "poly":
      return new fabric.Polygon(el.pts.map(([x, y]) => ({ x: X(x), y: Y(y) })), { fill: c(el.fill), opacity: el.opacity ?? 1 })
    case "path": {
      const p = caminho(el.d, X(el.w), Y(el.h), {
        fill: el.grad ? degrade(el.grad) : c(el.fill), opacity: el.opacity ?? 1, flipX: !!el.flipX, flipY: !!el.flipY,
      })
      p.set({ left: X(el.x), top: Y(el.y) })
      return p
    }
    case "burst": {
      const b = new fabric.Polygon(pontosEstrela(Y(el.r), el.n ?? 16, el.inner ?? 0.82), { fill: c(el.fill), opacity: el.opacity ?? 1 })
      b.setPositionByOrigin(new fabric.Point(X(el.x), Y(el.y)), "center", "center")
      ajustarControles(b)
      return b
    }
  }
}

async function montarModelo(alvo: fabric.StaticCanvas, m: Modelo, W: number, H: number) {
  alvo.clear()
  alvo.backgroundColor = m.bg
  for (const el of m.els) alvo.add(await construir(el, W, H))
}

function vazia(json: string | null) {
  if (!json) return true
  try {
    return (JSON.parse(json).objects ?? []).length === 0
  } catch {
    return true
  }
}

// ---------- seletor de fonte com prévia ----------
function SeletorFonte({ valor, aoEscolher }: { valor: string; aoEscolher: (f: string) => void }) {
  const [aberto, setAberto] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!aberto) return
    const fora = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setAberto(false)
    }
    document.addEventListener("mousedown", fora)
    return () => document.removeEventListener("mousedown", fora)
  }, [aberto])
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        aria-label="Fonte"
        aria-expanded={aberto}
        className="inline-flex h-9 w-44 items-center justify-between gap-1 rounded-md border bg-white px-2 text-left text-sm text-[#1a2744] hover:bg-slate-50"
      >
        <span className="truncate text-base" style={{ fontFamily: `"${valor}"` }}>{valor}</span>
        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
      </button>
      {aberto && (
        <div className="absolute left-0 top-10 z-30 max-h-80 w-64 overflow-y-auto rounded-lg border bg-white p-1 shadow-xl" role="listbox">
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
                    setAberto(false)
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
    </div>
  )
}

// prévias das formas (viewBox 0 0 40 30)
const PREV_FORMAS: Record<string, string> = {
  ret: '<rect x="4" y="6" width="32" height="18"/>',
  arred: '<rect x="4" y="6" width="32" height="18" rx="5"/>',
  circ: '<circle cx="20" cy="15" r="11"/>',
  anel: '<circle cx="20" cy="15" r="10" fill="none" stroke-width="3"/>',
  tri: '<path d="M20 3 L34 27 H6 Z"/>',
  losango: '<path d="M20 2 L32 15 L20 28 L8 15 Z"/>',
  hexagono: '<path d="M13 4 H27 L34 15 L27 26 H13 L6 15 Z"/>',
  estrela: '<path d="M20 2 L23.5 11 L33 11.5 L25.5 17.5 L28 27 L20 21.5 L12 27 L14.5 17.5 L7 11.5 L16.5 11 Z"/>',
  selo: '<path d="M20 2 L22.4 6.6 L27.3 4.9 L27.6 10.1 L32.8 10.6 L30.7 15 L34 19 L29.1 20.7 L29.4 25.9 L24.3 25 L22 29.6 L20 28 L18 29.6 L15.7 25 L10.6 25.9 L10.9 20.7 L6 19 L9.3 15 L7.2 10.6 L12.4 10.1 L12.7 4.9 L17.6 6.6 Z"/>',
  coracao: '<path d="M20 27 C10 20 5 15 5 10 C5 6 8 3 12 3 C15 3 18 5 20 8 C22 5 25 3 28 3 C32 3 35 6 35 10 C35 15 30 20 20 27 Z"/>',
  seta: '<path d="M4 12 H24 V6 L36 15 L24 24 V18 H4 Z"/>',
  etiqueta: '<path d="M4 7 H27 L36 15 L27 23 H4 Z"/>',
  faixa: '<path d="M3 8 H37 L33 15 L37 22 H3 L7 15 Z"/>',
  balao: '<path d="M6 4 H34 A3 3 0 0 1 37 7 V19 A3 3 0 0 1 34 22 H17 L10 28 L12 22 H6 A3 3 0 0 1 3 19 V7 A3 3 0 0 1 6 4 Z"/>',
  onda: '<path d="M2 16 C8 8 15 8 20 15 C25 22 32 22 38 13 V28 H2 Z"/>',
  mancha: '<path d="M22 3 C31 4 37 11 35 18 C33 25 25 29 17 27 C9 25 3 19 5 12 C7 6 14 2 22 3 Z"/>',
  borda: '<rect x="5" y="6" width="30" height="18" fill="none" stroke-width="2"/>',
  linha: '<line x1="4" y1="15" x2="36" y2="15" stroke-width="2.5"/>',
  tracejada: '<line x1="4" y1="15" x2="36" y2="15" stroke-width="2.5" stroke-dasharray="5 3"/>',
  degrade: '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F5D000"/><stop offset="1" stop-color="#f97316"/></linearGradient></defs><rect x="4" y="6" width="32" height="18" fill="url(#g)"/>',
}

// ---------- componente ----------
export default function Editor() {
  const canvasEl = useRef<HTMLCanvasElement>(null)
  const areaRef = useRef<HTMLDivElement>(null)
  const fc = useRef<fabric.Canvas | null>(null)
  const dims = useRef({ W: mmParaPx(90), H: mmParaPx(50) })
  const zoomRef = useRef(1)
  const ladoRef = useRef<Lado>("frente")
  const formatoRef = useRef<FormatoId>("cartao")
  const paginas = useRef<Paginas>({ frente: null, verso: null })
  const hist = useRef<{ pilha: string[]; i: number }>({ pilha: [], i: -1 })
  const carregando = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [formato, setFormato] = useState<FormatoId>("cartao")
  const [lado, setLado] = useState<Lado>("frente")
  const [aba, setAba] = useState<Aba>("modelos")
  const [sel, setSel] = useState<fabric.FabricObject | null>(null)
  const [guias, setGuias] = useState({ v: false, h: false })
  const [margem, setMargem] = useState(true)
  const [fundo, setFundo] = useState("#ffffff")
  const [miniaturas, setMiniaturas] = useState<Record<string, string>>({})
  const [qrTexto, setQrTexto] = useState("https://wa.me/5519999999999")
  const [qrCor, setQrCor] = useState("#111111")
  const [ocupado, setOcupado] = useState(false)
  const [, atualizar] = useReducer((x: number) => x + 1, 0)

  const fmt = FORMATOS[formato]

  // ---------- histórico e salvamento ----------
  const serializar = () => JSON.stringify(fc.current!.toObject(EXTRA))

  const persistir = useCallback(() => {
    try {
      localStorage.setItem(chave(formatoRef.current), JSON.stringify(paginas.current))
    } catch {
      /* armazenamento cheio: segue sem salvar */
    }
  }, [])

  const registrar = useCallback(() => {
    if (carregando.current || !fc.current) return
    const json = serializar()
    const h = hist.current
    if (h.pilha[h.i] === json) return
    h.pilha = h.pilha.slice(0, h.i + 1)
    h.pilha.push(json)
    if (h.pilha.length > 60) h.pilha.shift()
    h.i = h.pilha.length - 1
    paginas.current[ladoRef.current] = json
    persistir()
    atualizar()
  }, [persistir])

  const registrarDepois = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(registrar, 400)
  }, [registrar])

  const reiniciarHistorico = () => {
    hist.current = { pilha: [serializar()], i: 0 }
    paginas.current[ladoRef.current] = hist.current.pilha[0]
    persistir()
    atualizar()
  }

  // ---------- zoom ----------
  const ajustarZoom = useCallback(() => {
    const c = fc.current
    const area = areaRef.current
    if (!c || !area) return
    const { W, H } = dims.current
    const larg = Math.max(area.clientWidth - 32, 200)
    const alt = Math.max(window.innerHeight * (window.innerWidth < 1024 ? 0.5 : 0.62), 260)
    const z = Math.min(larg / W, alt / H)
    zoomRef.current = z
    c.setDimensions({ width: Math.round(W * z), height: Math.round(H * z) })
    c.setZoom(z)
    c.requestRenderAll()
  }, [])

  // ---------- carregar página ----------
  const carregarJSON = async (json: string) => {
    const c = fc.current!
    carregando.current = true
    await c.loadFromJSON(json)
    const fontes = c.getObjects().filter(ehTexto).map((t) => t.fontFamily)
    await carregarFontes(fontes)
    c.getObjects().forEach((o) => {
      if (ehTexto(o)) o.initDimensions()
      ajustarControles(o)
      o.setCoords()
    })
    carregando.current = false
    setFundo(paraHex(c.backgroundColor, "#ffffff"))
    c.requestRenderAll()
  }

  const aplicarModelo = async (m: Modelo) => {
    const c = fc.current!
    const { W, H } = dims.current
    carregando.current = true
    c.discardActiveObject()
    await carregarFontes(m.els.flatMap((e) => (e.t === "text" ? [e.font] : [])))
    await montarModelo(c, m, W, H)
    c.getObjects().forEach((o) => {
      if (ehTexto(o)) o.initDimensions()
      o.setCoords()
    })
    carregando.current = false
    setFundo(m.bg)
    setSel(null)
    c.requestRenderAll()
    registrar()
  }

  const abrir = async (f: FormatoId, l: Lado) => {
    const c = fc.current
    if (!c) return
    formatoRef.current = f
    ladoRef.current = l
    dims.current = { W: mmParaPx(FORMATOS[f].mmW), H: mmParaPx(FORMATOS[f].mmH) }
    ajustarZoom()
    c.discardActiveObject()
    setSel(null)
    const json = paginas.current[l]
    if (json) {
      await carregarJSON(json)
    } else if (l === "frente") {
      await aplicarModelo(MODELOS.find((m) => m.tipo === FORMATOS[f].tipo && m.lado === "frente")!)
    } else {
      carregando.current = true
      c.clear()
      c.backgroundColor = "#ffffff"
      carregando.current = false
      setFundo("#ffffff")
      c.requestRenderAll()
    }
    reiniciarHistorico()
  }

  // ---------- inicialização ----------
  useEffect(() => {
    Object.assign(fabric.FabricObject.ownDefaults, {
      transparentCorners: false, cornerColor: "#ffffff", cornerStrokeColor: "#1a2744", borderColor: "#1a2744",
      cornerSize: 11, cornerStyle: "circle", padding: 4, borderScaleFactor: 1.5,
    })
    const c = new fabric.Canvas(canvasEl.current!, { preserveObjectStacking: true, backgroundColor: "#ffffff" })
    fc.current = c

    const aoSelecionar = () => {
      setSel(c.getActiveObject() ?? null)
      atualizar()
    }
    c.on("selection:created", aoSelecionar)
    c.on("selection:updated", aoSelecionar)
    c.on("selection:cleared", aoSelecionar)
    c.on("text:changed", registrarDepois)
    c.on("object:modified", (e) => {
      const o = e.target
      // texto esticado pelos cantos vira tamanho de fonte de verdade
      if (ehTexto(o) && (o.scaleX !== 1 || o.scaleY !== 1)) {
        o.set({ fontSize: o.fontSize * o.scaleY, width: o.width * o.scaleX, scaleX: 1, scaleY: 1 })
        o.setCoords()
      }
      registrar()
    })
    c.on("object:moving", (e) => {
      const o = e.target
      const { W, H } = dims.current
      const lim = 8 / zoomRef.current
      let v = false
      let h = false
      let p = o.getCenterPoint()
      if (Math.abs(p.x - W / 2) < lim) {
        o.setPositionByOrigin(new fabric.Point(W / 2, p.y), "center", "center")
        v = true
      }
      p = o.getCenterPoint()
      if (Math.abs(p.y - H / 2) < lim) {
        o.setPositionByOrigin(new fabric.Point(p.x, H / 2), "center", "center")
        h = true
      }
      setGuias((g) => (g.v === v && g.h === h ? g : { v, h }))
    })
    c.on("mouse:up", () => setGuias({ v: false, h: false }))

    // carrega o trabalho salvo do formato inicial
    try {
      const salvo = localStorage.getItem(chave("cartao"))
      if (salvo) paginas.current = JSON.parse(salvo)
    } catch {}
    abrir("cartao", "frente")

    const ro = new ResizeObserver(() => ajustarZoom())
    if (areaRef.current) ro.observe(areaRef.current)
    return () => {
      ro.disconnect()
      c.dispose()
      fc.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // miniaturas dos modelos do formato atual
  useEffect(() => {
    let cancelado = false
    ;(async () => {
      const W = mmParaPx(fmt.mmW)
      const H = mmParaPx(fmt.mmH)
      await carregarFontes(MODELOS.filter((x) => x.tipo === fmt.tipo).flatMap((m) => m.els.flatMap((e) => (e.t === "text" ? [e.font] : []))))
      const el = document.createElement("canvas")
      const sc = new fabric.StaticCanvas(el, { width: W, height: H })
      const novas: Record<string, string> = {}
      for (const m of MODELOS.filter((x) => x.tipo === fmt.tipo)) {
        await montarModelo(sc, m, W, H)
        sc.renderAll()
        novas[m.id] = sc.toDataURL({ format: "png", multiplier: 260 / W })
        if (cancelado) break
      }
      sc.dispose()
      if (!cancelado) setMiniaturas(novas)
    })()
    return () => {
      cancelado = true
    }
  }, [fmt.mmW, fmt.mmH, fmt.tipo])

  // atalhos de teclado
  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      const c = fc.current
      const alvo = e.target as HTMLElement
      if (!c || ["INPUT", "TEXTAREA", "SELECT"].includes(alvo.tagName)) return
      const o = c.getActiveObject()
      const ctrl = e.ctrlKey || e.metaKey
      if (ctrl && e.key.toLowerCase() === "z") {
        e.preventDefault()
        if (e.shiftKey) refazer()
        else desfazer()
      } else if (ctrl && e.key.toLowerCase() === "y") {
        e.preventDefault()
        refazer()
      } else if (ctrl && e.key.toLowerCase() === "d" && o) {
        e.preventDefault()
        duplicar()
      } else if ((e.key === "Delete" || e.key === "Backspace") && o) {
        e.preventDefault()
        excluir()
      } else if (o && e.key.startsWith("Arrow")) {
        e.preventDefault()
        const passo = e.shiftKey ? 20 : 2
        if (e.key === "ArrowLeft") o.left -= passo
        if (e.key === "ArrowRight") o.left += passo
        if (e.key === "ArrowUp") o.top -= passo
        if (e.key === "ArrowDown") o.top += passo
        o.setCoords()
        c.requestRenderAll()
        registrarDepois()
      }
    }
    window.addEventListener("keydown", aoTeclar)
    return () => window.removeEventListener("keydown", aoTeclar)
  })

  // ---------- ações ----------
  const desfazer = async () => {
    const h = hist.current
    if (h.i <= 0) return
    h.i--
    await carregarJSON(h.pilha[h.i])
    paginas.current[ladoRef.current] = h.pilha[h.i]
    persistir()
    setSel(null)
    atualizar()
  }

  const refazer = async () => {
    const h = hist.current
    if (h.i >= h.pilha.length - 1) return
    h.i++
    await carregarJSON(h.pilha[h.i])
    paginas.current[ladoRef.current] = h.pilha[h.i]
    persistir()
    setSel(null)
    atualizar()
  }

  const adicionar = (o: fabric.FabricObject, centralizar = true) => {
    const c = fc.current!
    const { W, H } = dims.current
    if (centralizar) o.setPositionByOrigin(new fabric.Point(W / 2, H / 2), "center", "center")
    ajustarControles(o)
    c.add(o)
    c.setActiveObject(o)
    o.setCoords()
    c.requestRenderAll()
    registrar()
  }

  const corContraste = () => (luminancia(fundo) > 0.55 ? "#111111" : "#ffffff")

  const adicionarTexto = async (tipo: "titulo" | "subtitulo" | "corpo") => {
    const { W, H } = dims.current
    const base = Math.min(W, H)
    const cfg = {
      titulo: { t: "Seu título aqui", s: 0.13, b: true },
      subtitulo: { t: "Seu subtítulo", s: 0.08, b: false },
      corpo: { t: "Digite seu texto aqui", s: 0.055, b: false },
    }[tipo]
    await carregarFontes(["Montserrat"])
    const t = new fabric.Textbox(cfg.t, {
      width: W * 0.7, fontSize: base * cfg.s, fontFamily: "Montserrat", fill: corContraste(),
      fontWeight: cfg.b ? "bold" : "normal", textAlign: "center",
    })
    adicionar(t)
  }

  const adicionarForma = (tipo: string) => {
    const { W, H } = dims.current
    const s = Math.min(W, H) * 0.3
    const cor = "#F5D000"
    const ink = corContraste()
    let o: fabric.FabricObject
    let centro = true
    const poli = (pts: [number, number][]) => new fabric.Polygon(pts.map(([x, y]) => ({ x: x * s, y: y * s })), { fill: cor })
    switch (tipo) {
      case "ret": o = new fabric.Rect({ width: s * 1.4, height: s, fill: cor }); break
      case "arred": o = new fabric.Rect({ width: s * 1.4, height: s, fill: cor, rx: s * 0.15, ry: s * 0.15 }); break
      case "circ": o = new fabric.Circle({ radius: s / 2, fill: cor }); break
      case "anel": o = new fabric.Circle({ radius: s / 2, fill: "transparent", stroke: cor, strokeWidth: s * 0.08 }); break
      case "tri": o = new fabric.Triangle({ width: s, height: s, fill: cor }); break
      case "losango": o = poli([[0.5, 0], [1, 0.6], [0.5, 1.2], [0, 0.6]]); break
      case "hexagono": o = poli([[0.25, 0], [0.75, 0], [1, 0.5], [0.75, 1], [0.25, 1], [0, 0.5]]); break
      case "estrela": o = new fabric.Polygon(pontosEstrela(s / 2, 5, 0.45), { fill: cor }); break
      case "selo": o = new fabric.Polygon(pontosEstrela(s / 2, 18, 0.82), { fill: cor }); break
      case "coracao": o = caminho("coracao", s, s * 0.9, { fill: "#e11d48" }); break
      case "seta": o = caminho("seta", s * 1.4, s * 0.7, { fill: cor }); break
      case "etiqueta": o = caminho("etiqueta", s * 1.5, s * 0.75, { fill: "#dc2626" }); break
      case "faixa": o = caminho("faixa", s * 2, s * 0.5, { fill: "#dc2626" }); break
      case "balao": o = caminho("balao", s * 1.4, s, { fill: "#ffffff", stroke: "#111111", strokeWidth: 4 }); break
      case "mancha": o = caminho("mancha", s * 1.3, s * 1.1, { fill: cor, opacity: 0.8 }); break
      case "onda":
        o = caminho("onda", W, H * 0.35, { fill: cor })
        o.set({ left: 0, top: H * 0.65 })
        centro = false
        break
      case "degrade": o = new fabric.Rect({ width: s * 1.4, height: s, fill: degrade(["#F5D000", "#f97316"], "d") }); break
      case "borda": o = new fabric.Rect({ width: s * 1.4, height: s, fill: "transparent", stroke: ink, strokeWidth: s * 0.03 }); break
      case "tracejada": {
        const sw = Math.max(4, s * 0.025)
        o = new fabric.Line([0, 0, s * 1.4, 0], { stroke: ink, strokeWidth: sw, strokeDashArray: [sw * 3, sw * 2] })
        break
      }
      default: o = new fabric.Line([0, 0, s * 1.4, 0], { stroke: ink, strokeWidth: Math.max(4, s * 0.025) })
    }
    adicionar(o, centro)
  }

  const adicionarCombo = async (els: El[]) => {
    const c = fc.current!
    const { W, H } = dims.current
    const bh = Math.min(H * 0.6, W * 0.4)
    const bw = bh * 2
    const ox = (W - bw) / 2
    const oy = (H - bh) / 2
    await carregarFontes(els.flatMap((e) => (e.t === "text" ? [e.font] : [])))
    const objs: fabric.FabricObject[] = []
    for (const el of els) {
      const o = await construir(el, bw, bh, corContraste())
      o.set({ left: o.left + ox, top: o.top + oy })
      if (ehTexto(o)) o.initDimensions()
      ajustarControles(o)
      o.setCoords()
      c.add(o)
      objs.push(o)
    }
    c.setActiveObject(objs.length === 1 ? objs[0] : new fabric.ActiveSelection(objs, { canvas: c }))
    c.requestRenderAll()
    registrar()
  }

  const adicionarIcone = async (id: string) => {
    const { W, H } = dims.current
    adicionar(await criarIcone(id, corContraste(), Math.min(W, H) * 0.12))
  }

  const enviarImagem = (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0]
    e.target.value = ""
    if (!arquivo) return
    const leitor = new FileReader()
    leitor.onload = () => {
      const img = new Image()
      img.onload = async () => {
        // reduz imagens muito grandes para o editor continuar leve
        const max = 1600
        const esc = Math.min(1, max / Math.max(img.width, img.height))
        const cv = document.createElement("canvas")
        cv.width = Math.round(img.width * esc)
        cv.height = Math.round(img.height * esc)
        cv.getContext("2d")!.drawImage(img, 0, 0, cv.width, cv.height)
        const tipo = arquivo.type === "image/jpeg" ? "image/jpeg" : "image/png"
        const fimg = await fabric.FabricImage.fromURL(cv.toDataURL(tipo, 0.92))
        const { W, H } = dims.current
        fimg.scale(Math.min((W * 0.5) / fimg.width, (H * 0.5) / fimg.height))
        adicionar(fimg)
      }
      img.src = String(leitor.result)
    }
    leitor.readAsDataURL(arquivo)
  }

  const lerImagem = (arquivo: File) =>
    new Promise<string>((ok) => {
      const leitor = new FileReader()
      leitor.onload = () => {
        const img = new Image()
        img.onload = () => {
          const max = 2400
          const esc = Math.min(1, max / Math.max(img.width, img.height))
          const cv = document.createElement("canvas")
          cv.width = Math.round(img.width * esc)
          cv.height = Math.round(img.height * esc)
          cv.getContext("2d")!.drawImage(img, 0, 0, cv.width, cv.height)
          ok(cv.toDataURL(arquivo.type === "image/png" ? "image/png" : "image/jpeg", 0.92))
        }
        img.src = String(leitor.result)
      }
      leitor.readAsDataURL(arquivo)
    })

  const enviarFundo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0]
    e.target.value = ""
    if (!arquivo) return
    const c = fc.current!
    const { W, H } = dims.current
    const img = await fabric.FabricImage.fromURL(await lerImagem(arquivo))
    const esc = Math.max(W / img.width, H / img.height)
    img.set({ scaleX: esc, scaleY: esc, name: "fundo" } as Partial<fabric.FabricObject>)
    img.setPositionByOrigin(new fabric.Point(W / 2, H / 2), "center", "center")
    ajustarControles(img)
    c.add(img)
    c.sendObjectToBack(img)
    c.setActiveObject(img)
    img.setCoords()
    c.requestRenderAll()
    registrar()
  }

  const [copiado, setCopiado] = useState(false)
  const promptRef = useRef<HTMLTextAreaElement>(null)
  const copiarPrompt = async () => {
    try {
      await navigator.clipboard.writeText(PROMPT_FUNDO)
    } catch {
      const t = promptRef.current
      if (t) {
        t.focus()
        t.select()
        try {
          document.execCommand("copy")
        } catch {}
      }
    }
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2500)
  }

  const [buscaIcone, setBuscaIcone] = useState("")

  const adicionarQR = async () => {
    if (!qrTexto.trim()) return
    const url = await QRCode.toDataURL(qrTexto.trim(), { margin: 1, width: 800, color: { dark: qrCor, light: "#ffffff" } })
    const img = await fabric.FabricImage.fromURL(url)
    const { W, H } = dims.current
    img.scaleToHeight(Math.min(W, H) * 0.45)
    adicionar(img)
  }

  const mudarFundo = (cor: string) => {
    const c = fc.current!
    c.backgroundColor = cor
    setFundo(cor)
    c.requestRenderAll()
    registrarDepois()
  }

  const definir = async (props: Record<string, unknown>) => {
    const c = fc.current!
    const o = c.getActiveObject()
    if (!o) return
    if (typeof props.fontFamily === "string") await carregarFontes([props.fontFamily])
    o.set(props as Partial<fabric.FabricObject>)
    if (ehTexto(o)) o.initDimensions()
    o.setCoords()
    c.requestRenderAll()
    registrarDepois()
    atualizar()
  }

  const definirCorIcone = (cor: string) => {
    const o = fc.current!.getActiveObject()
    if (!o) return
    pintarIcone(o, cor)
    fc.current!.requestRenderAll()
    registrarDepois()
    atualizar()
  }

  const excluir = () => {
    const c = fc.current!
    const objs = c.getActiveObjects()
    if (objs.some((o) => (o as fabric.Textbox).isEditing)) return
    objs.forEach((o) => c.remove(o))
    c.discardActiveObject()
    c.requestRenderAll()
    registrar()
  }

  const duplicar = async () => {
    const c = fc.current!
    const objs = c.getActiveObjects()
    if (!objs.length) return
    c.discardActiveObject()
    const copias: fabric.FabricObject[] = []
    for (const o of objs) {
      const cp = await o.clone(EXTRA)
      cp.set({ left: o.left + 30, top: o.top + 30 })
      ajustarControles(cp)
      c.add(cp)
      copias.push(cp)
    }
    c.setActiveObject(copias.length === 1 ? copias[0] : new fabric.ActiveSelection(copias, { canvas: c }))
    c.requestRenderAll()
    registrar()
  }

  const camada = (dir: "frente" | "tras") => {
    const c = fc.current!
    const o = c.getActiveObject()
    if (!o) return
    if (dir === "frente") c.bringObjectToFront(o)
    else c.sendObjectToBack(o)
    c.requestRenderAll()
    registrar()
  }

  const centralizar = (eixo: "h" | "v") => {
    const c = fc.current!
    const o = c.getActiveObject()
    if (!o) return
    const { W, H } = dims.current
    const p = o.getCenterPoint()
    o.setPositionByOrigin(new fabric.Point(eixo === "h" ? W / 2 : p.x, eixo === "v" ? H / 2 : p.y), "center", "center")
    o.setCoords()
    c.requestRenderAll()
    registrar()
  }

  const editarTexto = () => {
    const o = fc.current!.getActiveObject()
    if (ehTexto(o)) {
      o.enterEditing()
      o.selectAll()
      fc.current!.requestRenderAll()
    }
  }

  const trocarFormato = async (f: FormatoId) => {
    if (f === formato) return
    registrar()
    try {
      const salvo = localStorage.getItem(chave(f))
      paginas.current = salvo ? JSON.parse(salvo) : { frente: null, verso: null }
    } catch {
      paginas.current = { frente: null, verso: null }
    }
    setFormato(f)
    setLado("frente")
    await abrir(f, "frente")
  }

  const trocarLado = async (l: Lado) => {
    if (l === lado) return
    registrar()
    setLado(l)
    await abrir(formato, l)
  }

  const comecarDoZero = () => {
    const c = fc.current!
    c.discardActiveObject()
    c.clear()
    c.backgroundColor = "#ffffff"
    setFundo("#ffffff")
    c.requestRenderAll()
    registrar()
  }

  // ---------- exportação ----------
  const renderizar = async (json: string) => {
    const { W, H } = dims.current
    const el = document.createElement("canvas")
    const sc = new fabric.StaticCanvas(el, { width: W, height: H })
    await sc.loadFromJSON(json)
    await carregarFontes(sc.getObjects().filter(ehTexto).map((t) => t.fontFamily))
    sc.getObjects().forEach((o) => ehTexto(o) && o.initDimensions())
    sc.renderAll()
    const url = sc.toDataURL({ format: "png", multiplier: 1 })
    sc.dispose()
    return url
  }

  const baixarPNG = async () => {
    setOcupado(true)
    try {
      fc.current!.discardActiveObject()
      registrar()
      const url = await renderizar(serializar())
      const a = document.createElement("a")
      a.href = url
      a.download = `arte-${formato}-${lado}.png`
      a.click()
    } finally {
      setOcupado(false)
    }
  }

  const baixarPDF = async () => {
    setOcupado(true)
    try {
      fc.current!.discardActiveObject()
      registrar()
      const { mmW, mmH } = fmt
      const orient = mmW > mmH ? "landscape" : "portrait"
      const pdf = new jsPDF({ orientation: orient, unit: "mm", format: [mmW, mmH] })
      pdf.addImage(await renderizar(paginas.current.frente ?? serializar()), "PNG", 0, 0, mmW, mmH)
      const verso = paginas.current.verso
      if (verso && !vazia(verso)) {
        pdf.addPage([mmW, mmH], orient)
        pdf.addImage(await renderizar(verso), "PNG", 0, 0, mmW, mmH)
      }
      pdf.save(`arte-${formato}.pdf`)
    } finally {
      setOcupado(false)
    }
  }

  // ---------- interface ----------
  const o = sel
  const ativo = fc.current?.getActiveObject() ?? null
  const multiplo = ativo instanceof fabric.ActiveSelection
  const tamanhoPt = ehTexto(ativo) ? Math.round(pxParaPt(ativo.fontSize * ativo.scaleY) * 2) / 2 : 0
  const textoPequeno = !!fc.current?.getObjects().some((x) => ehTexto(x) && pxParaPt(x.fontSize * x.scaleY) < 6)
  const temVerso = !vazia(paginas.current.verso)
  const msgWhats = `Olá! Criei uma arte no editor do site (${fmt.nome} ${fmt.medida}${temVerso ? ", frente e verso" : ", só frente"}) e quero imprimir. Vou enviar o PDF por aqui.`

  const abas: { id: Aba; nome: string; icone: React.ReactNode }[] = [
    { id: "modelos", nome: "Modelos", icone: <LayoutTemplate className="h-5 w-5" /> },
    { id: "texto", nome: "Texto", icone: <Type className="h-5 w-5" /> },
    { id: "elementos", nome: "Elementos", icone: <Shapes className="h-5 w-5" /> },
    { id: "imagens", nome: "Imagens", icone: <ImageIcon className="h-5 w-5" /> },
    { id: "fundo", nome: "Fundo", icone: <PaintBucket className="h-5 w-5" /> },
  ]

  const botao = (ligado = false) =>
    `inline-flex h-9 items-center justify-center gap-1.5 rounded-md border px-2.5 text-sm disabled:opacity-40 ${
      ligado ? "border-[#1a2744] bg-[#1a2744] text-white" : "bg-white text-[#1a2744] hover:bg-slate-100"
    }`
  const btn = botao()

  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href={GOOGLE_FONTS_URL} precedence="default" />

      {/* Barra superior: formato, lado, desfazer */}
      <div className="flex flex-wrap items-center gap-2 border-b bg-[#1a2744] px-3 py-2 text-white">
        <select
          value={formato}
          onChange={(e) => trocarFormato(e.target.value as FormatoId)}
          className="h-9 rounded-md border-0 bg-white/10 px-2 text-sm text-white [&>option]:text-black"
          aria-label="Formato"
        >
          {(Object.keys(FORMATOS) as FormatoId[]).map((f) => (
            <option key={f} value={f}>
              {FORMATOS[f].nome} · {FORMATOS[f].medida}
            </option>
          ))}
        </select>
        <div className="flex rounded-md bg-white/10 p-0.5">
          {(["frente", "verso"] as Lado[]).map((l) => (
            <button
              key={l}
              onClick={() => trocarLado(l)}
              className={`h-8 rounded px-3 text-sm capitalize ${lado === l ? "bg-[#F5D000] font-semibold text-[#1a2744]" : "text-white/80 hover:text-white"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1">
          <button onClick={desfazer} disabled={hist.current.i <= 0} className="rounded p-2 hover:bg-white/10 disabled:opacity-30" aria-label="Desfazer" title="Desfazer (Ctrl+Z)">
            <Undo2 className="h-5 w-5" />
          </button>
          <button onClick={refazer} disabled={hist.current.i >= hist.current.pilha.length - 1} className="rounded p-2 hover:bg-white/10 disabled:opacity-30" aria-label="Refazer" title="Refazer (Ctrl+Y)">
            <Redo2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        {/* Abas laterais */}
        <nav className="order-2 flex border-t bg-slate-50 lg:order-1 lg:w-20 lg:flex-col lg:border-r lg:border-t-0">
          {abas.map((a) => (
            <button
              key={a.id}
              onClick={() => setAba(a.id)}
              className={`flex flex-1 flex-col items-center gap-1 px-1 py-3 text-[11px] font-medium lg:flex-none ${aba === a.id ? "bg-white text-[#1a2744]" : "text-slate-500 hover:text-[#1a2744]"}`}
            >
              {a.icone}
              {a.nome}
            </button>
          ))}
        </nav>

        {/* Painel da aba */}
        <aside className="order-3 max-h-[420px] overflow-y-auto border-t p-4 lg:order-2 lg:max-h-[calc(62vh+120px)] lg:w-72 lg:border-r lg:border-t-0">
          {aba === "modelos" && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#1a2744]">Modelos para a {lado}</p>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                {MODELOS.filter((m) => m.tipo === fmt.tipo && m.lado === lado).map((m) => (
                  <button key={m.id} onClick={() => aplicarModelo(m)} className="group text-left">
                    <div className="overflow-hidden rounded-md border shadow-sm transition group-hover:ring-2 group-hover:ring-[#F5D000]">
                      {miniaturas[m.id] ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={miniaturas[m.id]} alt={m.nome} className="w-full" />
                      ) : (
                        <div className="w-full animate-pulse bg-slate-100" style={{ aspectRatio: `${fmt.mmW}/${fmt.mmH}` }} />
                      )}
                    </div>
                    <span className="mt-1 block text-xs text-slate-600">{m.nome}</span>
                  </button>
                ))}
              </div>
              <button onClick={comecarDoZero} className={`${btn} w-full`}>
                Começar do zero
              </button>
              <p className="text-xs text-slate-500">Trocar o modelo substitui a {lado}. Dá para voltar com Desfazer.</p>
            </div>
          )}

          {aba === "texto" && (
            <div className="space-y-2">
              <p className="mb-2 text-sm font-semibold text-[#1a2744]">Adicionar texto</p>
              <button onClick={() => adicionarTexto("titulo")} className="w-full rounded-md border px-3 py-3 text-left text-xl font-bold hover:bg-slate-50">Título</button>
              <button onClick={() => adicionarTexto("subtitulo")} className="w-full rounded-md border px-3 py-2.5 text-left text-base hover:bg-slate-50">Subtítulo</button>
              <button onClick={() => adicionarTexto("corpo")} className="w-full rounded-md border px-3 py-2 text-left text-sm hover:bg-slate-50">Texto comum</button>
              <p className="pt-4 text-sm font-semibold text-[#1a2744]">Combinações prontas</p>
              <div className="grid grid-cols-2 gap-2">
                {COMBOS.map((cb) => (
                  <button key={cb.id} onClick={() => adicionarCombo(cb.els)} className="flex h-16 items-center justify-center rounded-md border bg-slate-50 px-2 text-center text-xs font-medium text-[#1a2744] hover:border-[#1a2744]/40 hover:bg-white">
                    {cb.nome}
                  </button>
                ))}
              </div>
              <p className="pt-2 text-xs text-slate-500">Clique duas vezes num texto para editar. Use a barra acima da arte para trocar fonte, tamanho e cor.</p>
            </div>
          )}

          {aba === "elementos" && (
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Formas</p>
                <div className="grid grid-cols-4 gap-2">
                  {FORMAS.map((f) => (
                    <button key={f.id} onClick={() => adicionarForma(f.id)} title={f.nome} aria-label={f.nome} className="flex h-12 items-center justify-center rounded-md border hover:bg-slate-50">
                      <svg viewBox="0 0 40 30" className="h-7 w-9" fill="#1a2744" stroke="#1a2744" dangerouslySetInnerHTML={{ __html: PREV_FORMAS[f.id] ?? "" }} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Ícones</p>
                <label className="relative mb-2 block">
                  <Search className="pointer-events-none absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
                  <input value={buscaIcone} onChange={(e) => setBuscaIcone(e.target.value)} placeholder="Buscar: carro, pet, café…" className="h-9 w-full rounded-md border pl-8 pr-2 text-sm" />
                </label>
                {GRUPOS_ICONES.map((g) => {
                  const termo = buscaIcone.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                  const lista = Object.entries(ICONES).filter(
                    ([, ic]) => ic.grupo === g && (!termo || ic.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(termo)),
                  )
                  if (!lista.length) return null
                  return (
                    <div key={g} className="mb-3">
                      <p className="mb-1.5 text-xs text-slate-500">{g}</p>
                      <div className="grid grid-cols-5 gap-1.5">
                        {lista.map(([id, ic]) => (
                          <button key={id} onClick={() => adicionarIcone(id)} title={ic.nome} aria-label={ic.nome} className="flex h-11 items-center justify-center rounded-md border hover:bg-slate-50">
                            <span className="h-5 w-5" dangerouslySetInnerHTML={{ __html: iconeSvg(id, "#1a2744") }} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {aba === "imagens" && (
            <div className="space-y-5">
              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Imagem de fundo</p>
                <label className={`${btn} w-full cursor-pointer py-6`}>
                  <Upload className="h-4 w-4" /> Enviar imagem de fundo
                  <input type="file" accept="image/png,image/jpeg,image/webp" onChange={enviarFundo} className="sr-only" />
                </label>
                <p className="mt-2 text-xs text-slate-500">Ela cobre a arte inteira e fica atrás dos textos.</p>
              </div>

              <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
                <p className="mb-1 flex items-center gap-1.5 font-semibold"><Lightbulb className="h-4 w-4" /> Sugestão</p>
                Se não tiver imagens, crie sua imagem <strong>sem texto</strong>, como fundo (&ldquo;background&rdquo;), na sua IA preferida, no tamanho{" "}
                <strong>9 x 5 cm</strong> para cartões, ou <strong>10 x 14 cm</strong> ou <strong>14 x 20 cm</strong> para folhetos.
                <span className="mt-1 block">
                  Esta arte: <strong>{fmt.medida}</strong> ({fmt.mmW > fmt.mmH ? "horizontal" : "vertical"}). Depois, envie a imagem no botão acima.
                </span>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Se preferir, copie o prompt para a criação de fundos de imagens:</p>
                <textarea
                  ref={promptRef}
                  readOnly
                  value={PROMPT_FUNDO}
                  rows={7}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full resize-y rounded-md border bg-slate-50 p-2 font-mono text-[11px] leading-snug text-slate-700"
                  aria-label="Prompt para criação de fundos"
                />
                <button onClick={copiarPrompt} className={`${botao(copiado)} mt-2 w-full`}>
                  <ClipboardCopy className="h-4 w-4" /> {copiado ? "Prompt copiado!" : "Copiar prompt"}
                </button>
                <p className="mt-2 text-xs text-slate-500">Cole na IA de imagens (ChatGPT, Gemini, etc.) e preencha os campos entre colchetes.</p>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Logo ou foto</p>
                <label className={`${btn} w-full cursor-pointer py-4`}>
                  <Upload className="h-4 w-4" /> Enviar imagem
                  <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={enviarImagem} className="sr-only" />
                </label>
                <p className="mt-2 text-xs text-slate-500">Use imagens nítidas. Logo com fundo transparente (PNG) fica melhor.</p>
              </div>
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#1a2744]"><QrCode className="h-4 w-4" /> QR code</p>
                <input value={qrTexto} onChange={(e) => setQrTexto(e.target.value)} placeholder="Link, WhatsApp, Instagram…" className="mb-2 h-9 w-full rounded-md border px-2 text-sm" />
                <div className="flex gap-2">
                  <input type="color" value={qrCor} onChange={(e) => setQrCor(e.target.value)} className="h-9 w-12 cursor-pointer rounded border" aria-label="Cor do QR code" />
                  <button onClick={adicionarQR} className={`${btn} flex-1`}>Adicionar QR code</button>
                </div>
                <p className="mt-2 text-xs text-slate-500">Para o WhatsApp, use https://wa.me/55 + DDD + número.</p>
              </div>
            </div>
          )}

          {aba === "fundo" && (
            <div>
              <p className="mb-2 text-sm font-semibold text-[#1a2744]">Cor de fundo</p>
              <div className="grid grid-cols-6 gap-2">
                {CORES.map((c) => (
                  <button key={c} onClick={() => mudarFundo(c)} aria-label={c} className={`h-9 w-9 rounded-full border ${fundo.toLowerCase() === c.toLowerCase() ? "ring-2 ring-[#1a2744] ring-offset-2" : ""}`} style={{ background: c }} />
                ))}
              </div>
              <label className="mt-4 flex items-center gap-2 text-sm">
                <input type="color" value={fundo} onChange={(e) => mudarFundo(e.target.value)} className="h-9 w-12 cursor-pointer rounded border" />
                Outra cor
              </label>
            </div>
          )}
        </aside>

        {/* Área de trabalho */}
        <div className="order-1 min-w-0 flex-1 lg:order-3">
          {/* Barra de propriedades do item selecionado */}
          <div className="flex min-h-[52px] flex-wrap items-center gap-1.5 border-b bg-white px-3 py-2">
            {!o && <span className="text-sm text-slate-500">Clique num item da arte para editar. Arraste para mover.</span>}

            {o && ehTexto(ativo) && (
              <>
                <button onClick={editarTexto} className={btn} title="Editar texto"><Pencil className="h-4 w-4" /></button>
                <SeletorFonte valor={ativo.fontFamily} aoEscolher={(f) => definir({ fontFamily: f })} />
                <input
                  type="number" min={4} max={200} step={0.5} value={tamanhoPt}
                  onChange={(e) => { const pt = Number(e.target.value); if (pt > 0) definir({ fontSize: ptParaPx(pt) / ativo.scaleY }) }}
                  className="h-9 w-16 rounded-md border px-2 text-sm" aria-label="Tamanho em pontos" title="Tamanho (pt)"
                />
                <label className={btn} title="Cor do texto">
                  <span className="h-4 w-4 rounded-sm border" style={{ background: paraHex(ativo.fill) }} />
                  <input type="color" value={paraHex(ativo.fill)} onChange={(e) => definir({ fill: e.target.value })} className="sr-only" />
                </label>
                <button onClick={() => definir({ fontWeight: ativo.fontWeight === "bold" ? "normal" : "bold" })} className={botao(ativo.fontWeight === "bold")} aria-label="Negrito"><Bold className="h-4 w-4" /></button>
                <button onClick={() => definir({ fontStyle: ativo.fontStyle === "italic" ? "normal" : "italic" })} className={botao(ativo.fontStyle === "italic")} aria-label="Itálico"><Italic className="h-4 w-4" /></button>
                <button onClick={() => definir({ underline: !ativo.underline })} className={botao(ativo.underline)} aria-label="Sublinhado"><Underline className="h-4 w-4" /></button>
                {(["left", "center", "right"] as const).map((al) => (
                  <button key={al} onClick={() => definir({ textAlign: al })} className={botao(ativo.textAlign === al)} aria-label={`Alinhar ${al}`}>
                    {al === "left" ? <AlignLeft className="h-4 w-4" /> : al === "center" ? <AlignCenter className="h-4 w-4" /> : <AlignRight className="h-4 w-4" />}
                  </button>
                ))}
              </>
            )}

            {o && !multiplo && ehIcone(ativo) && (
              <label className={btn} title="Cor do ícone">
                <span className="h-4 w-4 rounded-sm border" style={{ background: corIcone(ativo!) }} /> Cor
                <input type="color" value={corIcone(ativo!)} onChange={(e) => definirCorIcone(e.target.value)} className="sr-only" />
              </label>
            )}

            {o && !multiplo && ativo && ehLinha(ativo) && (
              <>
                <label className={btn} title="Cor da linha">
                  <span className="h-4 w-4 rounded-sm border" style={{ background: paraHex(ativo.stroke) }} /> Cor
                  <input type="color" value={paraHex(ativo.stroke)} onChange={(e) => definir({ stroke: e.target.value })} className="sr-only" />
                </label>
                <label className="flex items-center gap-1 text-xs text-slate-600">
                  Espessura
                  <input type="range" min={1} max={40} value={ativo.strokeWidth} onChange={(e) => definir({ strokeWidth: Number(e.target.value) })} />
                </label>
              </>
            )}

            {o && !multiplo && ativo && !ehTexto(ativo) && !ehIcone(ativo) && !ehLinha(ativo) && !ehImagem(ativo) && (
              <>
                <label className={btn} title="Cor de preenchimento">
                  <span className="h-4 w-4 rounded-sm border" style={{ background: ativo.fill === "transparent" ? "repeating-linear-gradient(45deg,#ddd 0 3px,#fff 3px 6px)" : paraHex(ativo.fill) }} /> Preenchimento
                  <input type="color" value={paraHex(ativo.fill, "#ffffff")} onChange={(e) => definir({ fill: e.target.value })} className="sr-only" />
                </label>
                <label className={btn} title="Cor da borda">
                  <span className="h-4 w-4 rounded-sm border-2" style={{ borderColor: paraHex(ativo.stroke, "#cccccc") }} /> Borda
                  <input type="color" value={paraHex(ativo.stroke, "#000000")} onChange={(e) => definir({ stroke: e.target.value, strokeWidth: ativo.strokeWidth || 6 })} className="sr-only" />
                </label>
              </>
            )}

            {o && ativo && (
              <>
                <label className="ml-1 flex items-center gap-1 text-xs text-slate-600" title="Transparência">
                  Opacidade
                  <input type="range" min={10} max={100} value={Math.round((ativo.opacity ?? 1) * 100)} onChange={(e) => definir({ opacity: Number(e.target.value) / 100 })} className="w-20" />
                </label>
                <span className="mx-1 h-6 w-px bg-slate-200" />
                <button onClick={() => centralizar("h")} className={btn} title="Centralizar na horizontal"><MoveHorizontal className="h-4 w-4" /></button>
                <button onClick={() => centralizar("v")} className={btn} title="Centralizar na vertical"><MoveVertical className="h-4 w-4" /></button>
                <button onClick={() => camada("frente")} className={btn} title="Trazer para a frente"><ArrowUpToLine className="h-4 w-4" /></button>
                <button onClick={() => camada("tras")} className={btn} title="Enviar para trás"><ArrowDownToLine className="h-4 w-4" /></button>
                <button onClick={duplicar} className={btn} title="Duplicar (Ctrl+D)"><Copy className="h-4 w-4" /></button>
                <button onClick={excluir} className={`${btn} text-red-600`} title="Excluir (Delete)"><Trash2 className="h-4 w-4" /></button>
              </>
            )}
          </div>

          {/* Tela */}
          <div ref={areaRef} className="flex items-center justify-center bg-[#e9ebef] p-4 lg:min-h-[320px]">
            <div className="relative shadow-xl">
              <canvas ref={canvasEl} />
              <div className="pointer-events-none absolute inset-0">
                {margem && (
                  <div
                    className="absolute border border-dashed border-sky-500/70"
                    style={{
                      left: `${(MARGEM_MM / fmt.mmW) * 100}%`, right: `${(MARGEM_MM / fmt.mmW) * 100}%`,
                      top: `${(MARGEM_MM / fmt.mmH) * 100}%`, bottom: `${(MARGEM_MM / fmt.mmH) * 100}%`,
                    }}
                  />
                )}
                {guias.v && <div className="absolute inset-y-0 left-1/2 w-px bg-pink-500" />}
                {guias.h && <div className="absolute inset-x-0 top-1/2 h-px bg-pink-500" />}
              </div>
            </div>
          </div>

          {/* Rodapé: avisos e exportação */}
          <div className="space-y-3 border-t bg-white p-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={margem} onChange={(e) => setMargem(e.target.checked)} /> Mostrar margem de segurança
              </label>
              <span>Mantenha textos e logos dentro da linha tracejada para não serem cortados.</span>
            </div>
            {textoPequeno && (
              <p className="flex items-center gap-1.5 rounded-md bg-amber-50 px-3 py-2 text-xs text-amber-900">
                <AlertTriangle className="h-4 w-4 shrink-0" /> Há texto menor que 6 pt. Letras muito pequenas podem sair borradas na impressão.
              </p>
            )}
            <div className="flex flex-col gap-2 sm:flex-row">
              <button onClick={baixarPDF} disabled={ocupado} className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#1a2744] sm:flex-1 px-4 font-semibold text-white hover:bg-[#0f1829] disabled:opacity-60">
                <FileDown className="h-5 w-5" /> {ocupado ? "Gerando…" : `Baixar PDF${temVerso ? " (frente e verso)" : ""}`}
              </button>
              <button onClick={baixarPNG} disabled={ocupado} className="inline-flex h-11 items-center justify-center gap-2 rounded-md border px-4 font-semibold text-[#1a2744] hover:bg-slate-50 disabled:opacity-60">
                <Download className="h-5 w-5" /> PNG da {lado}
              </button>
              <a href={linkWhatsApp(msgWhats)} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-green-600 sm:flex-1 px-4 font-semibold text-white hover:bg-green-700">
                <MessageCircle className="h-5 w-5" /> Enviar para imprimir
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
