"use client"

import { useCallback, useEffect, useReducer, useRef, useState } from "react"
import * as fabric from "fabric"
import { jsPDF } from "jspdf"
import QRCode from "qrcode"
import {
  AlignCenter, AlignJustify, AlignLeft, AlignRight, AlertTriangle, Bold, CaseSensitive, ClipboardCopy, ClipboardPaste, Copy, Crop,
  Download, FileDown, FolderOpen, Grid3x3, Group, Image as ImageIcon, Italic, Keyboard, Layers, LayoutTemplate, Lightbulb, Lock,
  MessageCircle, Move, PaintBucket, Pencil, Plus, QrCode, Redo2, Save, Scissors, Search, Shapes, SlidersHorizontal, Sparkles,
  Trash2, Type, Underline, Undo2, Ungroup, Unlock, Upload, ZoomIn, ZoomOut, Blend, BringToFront, SendToBack, ArrowUp, ArrowDown,
  Baseline, Square,
} from "lucide-react"
import {
  COMBOS, CORES, FORMAS, FORMATOS, GOOGLE_FONTS_URL, GRUPOS_ICONES, ICONES, MARGEM_MM, MODELOS, PATHS, iconeSvg, mmParaPx,
  type El, type FormatoId, type Lado, type Modelo,
} from "./modelos"
import { PROMPT_FUNDO } from "./prompt-fundo"
import { linkWhatsApp } from "@/lib/produtos"
import {
  EXTRA, alinhar, baixar, calcularGuias, coresDoDocumento, definirBloqueio, degrade, distribuir, ehFundoGrad, ehGrupo, ehIcone,
  ehImagem, ehLinha, ehTexto, ex, luminancia, marcasDeCorte, paraArquivo, paraHex, prepararObjeto, remendarBordaImagem,
  renderizarPagina, type Alinhamento,
} from "./ferramentas"
import { ACCEPT_IMAGEM, MAX_PROJETO_BYTES, imagemPermitida, paginaSegura, validarPagina } from "./seguranca"
import { PREV_FORMAS, previaPath, caminho, carregarFontes, construir, corIcone, criarIcone, montarModelo, pintarIcone, pontosEstrela, vazia } from "./construir"
import { Btn, Popover, PainelCor, SeletorCor, SeletorFonte, classeBtn } from "./ui"
import { BordaForma, EfeitosTexto, EspacamentoTexto, FiltrosImagem, LinhaPainel, PosicaoPainel, RecorteImagem, TransparenciaPainel } from "./paineis"
import { PainelCamadas } from "./camadas"
import { PainelPrompts } from "./painel-prompts"

type Aba = "modelos" | "texto" | "elementos" | "imagens" | "fundo" | "camadas"
type Paginas = Record<Lado, string | null>
type Ordem = "frente" | "avancar" | "recuar" | "tras"

const chave = (f: FormatoId) => `editor-arte:${f}`
const pxParaPt = (px: number) => (px / 300) * 72
const ptParaPx = (pt: number) => (pt / 72) * 300
const ZOOM_MIN = 0.25
const ZOOM_MAX = 4

const ATALHOS: [string, string][] = [
  ["Ctrl + Z / Ctrl + Y", "Desfazer / refazer"],
  ["Ctrl + C / Ctrl + V", "Copiar / colar"],
  ["Ctrl + X", "Recortar"],
  ["Ctrl + D", "Duplicar"],
  ["Delete", "Excluir"],
  ["Ctrl + A", "Selecionar tudo"],
  ["Ctrl + G", "Agrupar / desagrupar"],
  ["Ctrl + ] / Ctrl + [", "Avançar / recuar camada"],
  ["Ctrl + Shift + L", "Bloquear / desbloquear"],
  ["Setas (Shift = 10x)", "Mover o item"],
  ["Ctrl + roda do mouse", "Zoom"],
  ["Botão direito", "Menu de ações"],
  ["Esc", "Tirar a seleção"],
]

const DEGRADES: [string, string][] = [
  ["#1a2744", "#3b5bdb"], ["#F5D000", "#f97316"], ["#0f3d2e", "#16a34a"], ["#7c3aed", "#ec4899"],
  ["#0f172a", "#334155"], ["#fde68a", "#fff7ed"], ["#38bdf8", "#1d4ed8"], ["#b3191f", "#ff5a5f"],
]

remendarBordaImagem()

// ---------- componente ----------
export default function Editor() {
  const canvasEl = useRef<HTMLCanvasElement>(null)
  const areaRef = useRef<HTMLDivElement>(null)
  const fc = useRef<fabric.Canvas | null>(null)
  const dims = useRef({ W: mmParaPx(90), H: mmParaPx(50) })
  const zoomRef = useRef(1)
  const zoomU = useRef(1)
  const ladoRef = useRef<Lado>("frente")
  const formatoRef = useRef<FormatoId>("cartao")
  const paginas = useRef<Paginas>({ frente: null, verso: null })
  const hist = useRef<{ pilha: string[]; i: number }>({ pilha: [], i: -1 })
  const carregando = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const prancheta = useRef<fabric.FabricObject[]>([])
  const colagens = useRef(0)
  const colouSistema = useRef(false)
  const abrirProjetoRef = useRef<HTMLInputElement>(null)
  const imagemRef = useRef<HTMLInputElement>(null)

  const [formato, setFormato] = useState<FormatoId>("cartao")
  const [lado, setLado] = useState<Lado>("frente")
  const [aba, setAba] = useState<Aba>("modelos")
  const [, setSel] = useState<fabric.FabricObject | null>(null)
  const [guias, setGuias] = useState<{ v: number[]; h: number[] }>({ v: [], h: [] })
  const [margem, setMargem] = useState(true)
  const [grade, setGrade] = useState(false)
  const [zoomTela, setZoomTela] = useState(1)
  const [fundo, setFundo] = useState("#ffffff")
  const [grad, setGrad] = useState<{ a: string; b: string; dir: "v" | "h" | "d" | "r" }>({ a: "#1a2744", b: "#3b5bdb", dir: "d" })
  const [miniaturas, setMiniaturas] = useState<Record<string, string>>({})
  const [qrTexto, setQrTexto] = useState("https://wa.me/5519999999999")
  const [qrCor, setQrCor] = useState("#111111")
  const [ocupado, setOcupado] = useState(false)
  const [sangria, setSangria] = useState(false)
  const [marcas, setMarcas] = useState(false)
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)
  const [aviso, setAviso] = useState("")
  const [, atualizar] = useReducer((x: number) => x + 1, 0)

  const fmt = FORMATOS[formato]

  const avisar = (t: string) => {
    setAviso(t)
    setTimeout(() => setAviso((a) => (a === t ? "" : a)), 2600)
  }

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
    if (h.pilha[h.i] === json) {
      atualizar()
      return
    }
    h.pilha = h.pilha.slice(0, h.i + 1)
    h.pilha.push(json)
    if (h.pilha.length > 60) h.pilha.shift()
    h.i = h.pilha.length - 1
    paginas.current[ladoRef.current] = json
    persistir()
    atualizar()
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  /** depois de mudar algo direto no objeto */
  const mudou = () => {
    const c = fc.current
    if (!c) return
    c.getActiveObject()?.setCoords()
    c.requestRenderAll()
    registrarDepois()
    atualizar()
  }

  // ---------- zoom ----------
  const ajustarZoom = useCallback(() => {
    const c = fc.current
    const el = areaRef.current
    if (!c || !el) return
    const { W, H } = dims.current
    const larg = Math.max(el.clientWidth - 32, 200)
    const alt = Math.max(window.innerHeight * (window.innerWidth < 1024 ? 0.5 : 0.62), 260)
    const z = Math.min(larg / W, alt / H) * zoomU.current
    zoomRef.current = z
    c.setDimensions({ width: Math.round(W * z), height: Math.round(H * z) })
    c.setZoom(z)
    c.requestRenderAll()
  }, [])

  const mudarZoom = useCallback(
    (v: number) => {
      zoomU.current = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(v * 100) / 100))
      setZoomTela(zoomU.current)
      ajustarZoom()
    },
    [ajustarZoom],
  )

  // ---------- carregar página ----------
  const carregarJSON = async (json: string) => {
    const c = fc.current!
    carregando.current = true
    try {
      await c.loadFromJSON(json)
    } catch (e) {
      // o canvas foi descartado no meio do carregamento (troca rápida / StrictMode)
      if (fc.current !== c) return
      throw e
    }
    const fontes = c.getObjects().filter(ehTexto).map((t) => t.fontFamily)
    await carregarFontes(fontes)
    if (fc.current !== c) return
    c.getObjects().forEach((o) => {
      if (ehTexto(o)) o.initDimensions()
      prepararObjeto(o)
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
    if (fc.current !== c) return
    await montarModelo(c, m, W, H)
    if (fc.current !== c) return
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
    if (fc.current !== c) return
    reiniciarHistorico()
  }

  // ---------- inicialização ----------
  useEffect(() => {
    Object.assign(fabric.FabricObject.ownDefaults, {
      transparentCorners: false, cornerColor: "#ffffff", cornerStrokeColor: "#1a2744", borderColor: "#1a2744",
      cornerSize: 12, touchCornerSize: 28, cornerStyle: "circle", padding: 4, borderScaleFactor: 1.5,
    })
    const c = new fabric.Canvas(canvasEl.current!, { preserveObjectStacking: true, backgroundColor: "#ffffff" })
    fc.current = c
    // acesso para testes automatizados (somente em desenvolvimento)
    if (process.env.NODE_ENV !== "production") (window as unknown as { __editorCanvas?: fabric.Canvas }).__editorCanvas = c

    const aoSelecionar = () => {
      // itens bloqueados não entram em seleção múltipla
      const a = c.getActiveObject()
      if (a instanceof fabric.ActiveSelection && a.size() > 1) {
        const bloq = a.getObjects().filter((o) => ex(o).bloqueado)
        if (bloq.length && bloq.length < a.size()) bloq.forEach((o) => a.remove(o))
      }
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
    // guias inteligentes: bordas e centros da arte, da margem e dos outros itens
    c.on("object:moving", (e) => {
      const o = e.target
      const { W, H } = dims.current
      o.setCoords()
      const filhos = o instanceof fabric.ActiveSelection ? o.getObjects() : []
      const outros = c.getObjects().filter((x) => x !== o && x.visible && !filhos.includes(x) && !ehFundoGrad(x))
      const g = calcularGuias(o, outros, W, H, mmParaPx(MARGEM_MM), 7 / zoomRef.current)
      if (g.dx || g.dy) {
        o.set({ left: o.left + g.dx, top: o.top + g.dy })
        o.setCoords()
      }
      setGuias((a) => (a.v.join() === g.v.join() && a.h.join() === g.h.join() ? a : { v: g.v, h: g.h }))
    })
    c.on("mouse:up", () => setGuias((a) => (a.v.length || a.h.length ? { v: [], h: [] } : a)))
    c.on("mouse:wheel", (opt) => {
      const ev = opt.e as WheelEvent
      if (!ev.ctrlKey && !ev.metaKey) return
      ev.preventDefault()
      ev.stopPropagation()
      zoomU.current = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoomU.current * (ev.deltaY > 0 ? 0.9 : 1.1)))
      setZoomTela(zoomU.current)
      ajustarZoom()
    })

    // carrega o trabalho salvo do formato inicial
    try {
      const salvo = localStorage.getItem(chave("cartao"))
      if (salvo) {
        const p = JSON.parse(salvo)
        paginas.current = { frente: paginaSegura(p?.frente), verso: paginaSegura(p?.verso) }
      }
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
      if (!c || ["INPUT", "TEXTAREA", "SELECT"].includes(alvo.tagName) || alvo.isContentEditable) return
      const o = c.getActiveObject()
      const ctrl = e.ctrlKey || e.metaKey
      const k = e.key.toLowerCase()
      if (e.key === "Escape") {
        setMenu(null)
        c.discardActiveObject()
        c.requestRenderAll()
      } else if (ctrl && k === "z") {
        e.preventDefault()
        if (e.shiftKey) refazer()
        else desfazer()
      } else if (ctrl && k === "y") {
        e.preventDefault()
        refazer()
      } else if (ctrl && k === "c" && o) {
        copiar()
      } else if (ctrl && k === "x" && o) {
        e.preventDefault()
        copiar().then(excluir)
      } else if (ctrl && k === "v") {
        // o evento "paste" decide entre imagem do sistema ou itens copiados
        colouSistema.current = false
        setTimeout(() => {
          if (!colouSistema.current) colar()
        }, 60)
      } else if (ctrl && k === "d" && o) {
        e.preventDefault()
        duplicar()
      } else if (ctrl && k === "b" && ehTexto(o)) {
        e.preventDefault()
        definir({ fontWeight: o.fontWeight === "bold" ? "normal" : "bold" })
      } else if (ctrl && k === "a") {
        e.preventDefault()
        selecionarTudo()
      } else if (ctrl && k === "g") {
        e.preventDefault()
        if (o instanceof fabric.ActiveSelection) agrupar()
        else if (ehGrupo(o)) desagrupar()
      } else if (ctrl && k === "l" && e.shiftKey && o) {
        e.preventDefault()
        alternarBloqueio()
      } else if (ctrl && (e.key === "]" || e.key === "}") && o) {
        e.preventDefault()
        ordem(e.shiftKey ? "frente" : "avancar")
      } else if (ctrl && (e.key === "[" || e.key === "{") && o) {
        e.preventDefault()
        ordem(e.shiftKey ? "tras" : "recuar")
      } else if (ctrl && (e.key === "=" || e.key === "+")) {
        e.preventDefault()
        mudarZoom(zoomU.current * 1.25)
      } else if (ctrl && e.key === "-") {
        e.preventDefault()
        mudarZoom(zoomU.current / 1.25)
      } else if (ctrl && e.key === "0") {
        e.preventDefault()
        mudarZoom(1)
      } else if ((e.key === "Delete" || e.key === "Backspace") && o) {
        e.preventDefault()
        excluir()
      } else if (o && e.key.startsWith("Arrow") && !ex(o).bloqueado) {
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
    // colar imagem copiada de outro programa (print, foto, logo)
    const aoColar = (e: ClipboardEvent) => {
      const alvo = e.target as HTMLElement
      if (["INPUT", "TEXTAREA"].includes(alvo?.tagName)) return
      const arq = [...(e.clipboardData?.items ?? [])].find((i) => i.type.startsWith("image/"))?.getAsFile()
      if (arq) {
        colouSistema.current = true
        const erro = imagemPermitida(arq)
        if (erro) {
          e.preventDefault()
          avisar(erro)
          return
        }
        e.preventDefault()
        inserirImagemArquivo(arq)
      }
    }
    window.addEventListener("keydown", aoTeclar)
    window.addEventListener("paste", aoColar)
    return () => {
      window.removeEventListener("keydown", aoTeclar)
      window.removeEventListener("paste", aoColar)
    }
  })

  // fecha o menu de contexto
  useEffect(() => {
    if (!menu) return
    const fechar = (e: Event) => {
      if ((e.target as HTMLElement)?.closest?.("[data-menu-contexto]")) return
      setMenu(null)
    }
    const fecharSempre = () => setMenu(null)
    document.addEventListener("pointerdown", fechar)
    window.addEventListener("scroll", fecharSempre, true)
    window.addEventListener("resize", fecharSempre)
    return () => {
      document.removeEventListener("pointerdown", fechar)
      window.removeEventListener("scroll", fecharSempre, true)
      window.removeEventListener("resize", fecharSempre)
    }
  }, [menu])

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
    prepararObjeto(o)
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
      case "linha": o = new fabric.Line([0, 0, s * 1.4, 0], { stroke: ink, strokeWidth: Math.max(4, s * 0.025) }); break
      default:
        // qualquer forma desenhada nova em PATHS
        if (tipo in PATHS) o = caminho(tipo as keyof typeof PATHS, s * 1.3, s, { fill: cor })
        else o = new fabric.Line([0, 0, s * 1.4, 0], { stroke: ink, strokeWidth: Math.max(4, s * 0.025) })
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
      prepararObjeto(o)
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

  const lerImagem = (arquivo: Blob, max: number) =>
    new Promise<string>((ok, falha) => {
      const leitor = new FileReader()
      leitor.onerror = falha
      leitor.onload = () => {
        const img = new Image()
        img.onerror = falha
        img.onload = () => {
          // reduz imagens muito grandes para o editor continuar leve
          const esc = Math.min(1, max / Math.max(img.width, img.height))
          const cv = document.createElement("canvas")
          cv.width = Math.round(img.width * esc)
          cv.height = Math.round(img.height * esc)
          cv.getContext("2d")!.drawImage(img, 0, 0, cv.width, cv.height)
          ok(cv.toDataURL(arquivo.type === "image/jpeg" ? "image/jpeg" : "image/png", 0.92))
        }
        img.src = String(leitor.result)
      }
      leitor.readAsDataURL(arquivo)
    })

  const inserirImagemArquivo = async (arquivo: Blob) => {
    const erro = imagemPermitida(arquivo)
    if (erro) return avisar(erro)
    try {
      const fimg = await fabric.FabricImage.fromURL(await lerImagem(arquivo, 1600))
      const { W, H } = dims.current
      fimg.scale(Math.min((W * 0.5) / fimg.width, (H * 0.5) / fimg.height))
      adicionar(fimg)
    } catch {
      avisar("Não foi possível abrir essa imagem.")
    }
  }

  const enviarImagem = (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0]
    e.target.value = ""
    if (arquivo) inserirImagemArquivo(arquivo)
  }

  const enviarFundo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0]
    e.target.value = ""
    if (!arquivo) return
    const erro = imagemPermitida(arquivo)
    if (erro) return avisar(erro)
    const c = fc.current!
    const { W, H } = dims.current
    let img: fabric.FabricImage
    try {
      img = await fabric.FabricImage.fromURL(await lerImagem(arquivo, 2400))
    } catch {
      return avisar("Não foi possível abrir essa imagem.")
    }
    const esc = Math.max(W / img.width, H / img.height)
    img.set({ scaleX: esc, scaleY: esc, name: "fundo" } as Partial<fabric.FabricObject>)
    img.setPositionByOrigin(new fabric.Point(W / 2, H / 2), "center", "center")
    prepararObjeto(img)
    c.add(img)
    // fica logo acima do fundo degradê, se existir
    c.moveObjectTo(img, c.getObjects().some(ehFundoGrad) ? 1 : 0)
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
    img.set({ name: "qr" } as Partial<fabric.FabricObject>)
    adicionar(img)
  }

  // ---------- fundo ----------
  const tirarDegrade = () => {
    const c = fc.current!
    c.getObjects().filter(ehFundoGrad).forEach((o) => c.remove(o))
  }

  const mudarFundo = (cor: string) => {
    const c = fc.current!
    tirarDegrade()
    c.backgroundColor = cor
    setFundo(cor)
    c.requestRenderAll()
    registrarDepois()
  }

  const aplicarDegradeFundo = (a: string, b: string, dir: "v" | "h" | "d" | "r") => {
    const c = fc.current!
    const { W, H } = dims.current
    setGrad({ a, b, dir })
    tirarDegrade()
    const r = new fabric.Rect({ left: 0, top: 0, width: W, height: H, strokeWidth: 0, fill: degrade([a, b], dir), name: "fundo-grad" } as Partial<fabric.RectProps>)
    prepararObjeto(r)
    c.insertAt(0, r)
    c.backgroundColor = a
    setFundo(a)
    c.requestRenderAll()
    registrar()
  }

  // ---------- edição do item ----------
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
    mudou()
  }

  const excluir = () => {
    const c = fc.current!
    const objs = c.getActiveObjects()
    if (objs.some((o) => (o as fabric.Textbox).isEditing)) return
    const livres = objs.filter((o) => !ex(o).bloqueado)
    if (!livres.length) {
      if (objs.length) avisar("Item bloqueado: desbloqueie para excluir.")
      return
    }
    c.discardActiveObject()
    livres.forEach((o) => c.remove(o))
    c.requestRenderAll()
    registrar()
  }

  /** pega os objetos selecionados em coordenadas absolutas */
  const soltarSelecao = () => {
    const c = fc.current!
    const ativo = c.getActiveObject()
    const objs = c.getActiveObjects()
    if (ativo instanceof fabric.ActiveSelection) c.discardActiveObject()
    return { objs, multi: ativo instanceof fabric.ActiveSelection }
  }

  const selecionar = (objs: fabric.FabricObject[]) => {
    const c = fc.current!
    if (!objs.length) return
    c.setActiveObject(objs.length === 1 ? objs[0] : new fabric.ActiveSelection(objs, { canvas: c }))
    c.requestRenderAll()
  }

  const inserirCopias = async (fontes: fabric.FabricObject[], desloc: number) => {
    const c = fc.current!
    c.discardActiveObject()
    const copias: fabric.FabricObject[] = []
    for (const o of fontes) {
      const cp = await o.clone(EXTRA)
      cp.set({ left: o.left + desloc, top: o.top + desloc })
      prepararObjeto(cp)
      c.add(cp)
      copias.push(cp)
    }
    selecionar(copias)
    registrar()
  }

  const duplicar = async () => {
    const { objs } = soltarSelecao()
    if (!objs.length) return
    await inserirCopias(objs, 30)
  }

  const copiar = async () => {
    const { objs, multi } = soltarSelecao()
    if (!objs.length) return
    prancheta.current = await Promise.all(objs.map((o) => o.clone(EXTRA)))
    colagens.current = 0
    if (multi) selecionar(objs)
    avisar(objs.length > 1 ? `${objs.length} itens copiados` : "Item copiado")
  }

  const colar = async () => {
    if (!prancheta.current.length) return
    colagens.current++
    await inserirCopias(prancheta.current, 30 * colagens.current)
  }

  const selecionarTudo = () => {
    const c = fc.current!
    const objs = c.getObjects().filter((o) => o.visible && o.selectable && !ex(o).bloqueado)
    c.discardActiveObject()
    selecionar(objs)
    atualizar()
  }

  const ordem = (d: Ordem) => {
    const c = fc.current!
    const o = c.getActiveObject()
    if (!o) return
    if (d === "frente") c.bringObjectToFront(o)
    if (d === "tras") {
      c.sendObjectToBack(o)
      // o degradê de fundo continua sempre atrás de tudo
      const g = c.getObjects().find(ehFundoGrad)
      if (g && g !== o) c.sendObjectToBack(g)
    }
    if (d === "avancar") c.bringObjectForward(o)
    if (d === "recuar") c.sendObjectBackwards(o)
    c.requestRenderAll()
    registrar()
  }

  const alinharSel = (a: Alinhamento) => {
    const c = fc.current!
    const { W, H } = dims.current
    alinhar(c, W, H, a)
    registrar()
  }

  const distribuirSel = (e: "h" | "v") => {
    distribuir(fc.current!, e)
    registrar()
  }

  const inverter = (eixo: "x" | "y") => {
    const c = fc.current!
    const o = c.getActiveObject()
    if (!o) return
    if (eixo === "x") o.set("flipX", !o.flipX)
    else o.set("flipY", !o.flipY)
    c.requestRenderAll()
    registrar()
  }

  const alternarBloqueio = () => {
    const c = fc.current!
    const objs = c.getActiveObjects()
    if (!objs.length) return
    const travar = !objs.every((o) => ex(o).bloqueado)
    objs.forEach((o) => definirBloqueio(o, travar))
    c.requestRenderAll()
    registrar()
  }

  const agrupar = () => {
    const c = fc.current!
    const ativo = c.getActiveObject()
    if (!(ativo instanceof fabric.ActiveSelection) || ativo.size() < 2) return
    const todos = c.getObjects()
    const objs = ativo.getObjects().slice().sort((a, b) => todos.indexOf(a) - todos.indexOf(b))
    const topo = todos.indexOf(objs[objs.length - 1])
    c.discardActiveObject()
    objs.forEach((o) => c.remove(o))
    const g = new fabric.Group(objs)
    c.insertAt(Math.max(0, topo - objs.length + 1), g)
    c.setActiveObject(g)
    c.requestRenderAll()
    registrar()
  }

  const desagrupar = () => {
    const c = fc.current!
    const g = c.getActiveObject()
    if (!ehGrupo(g)) return
    const idx = c.getObjects().indexOf(g)
    c.discardActiveObject()
    const objs = g.removeAll()
    c.remove(g)
    objs.forEach((o, i) => {
      prepararObjeto(o)
      c.insertAt(idx + i, o)
      o.setCoords()
    })
    selecionar(objs)
    registrar()
  }

  const editarTexto = () => {
    const o = fc.current!.getActiveObject()
    if (ehTexto(o) && o.editable) {
      o.enterEditing()
      o.selectAll()
      fc.current!.requestRenderAll()
    }
  }

  const alternarMaiusculas = () => {
    const o = fc.current!.getActiveObject()
    if (!ehTexto(o)) return
    const t = o.text
    if (t === t.toUpperCase() && t !== t.toLowerCase()) {
      const orig = ex(o).textoOrig
      o.set({ text: orig && orig.toUpperCase() === t ? orig : t.toLowerCase(), textoOrig: undefined } as Partial<fabric.Textbox>)
    } else {
      o.set({ text: t.toUpperCase(), textoOrig: t } as Partial<fabric.Textbox>)
    }
    o.initDimensions()
    mudou()
  }

  const trocarFormato = async (f: FormatoId) => {
    if (f === formato) return
    registrar()
    try {
      const salvo = localStorage.getItem(chave(f))
      const p = salvo ? JSON.parse(salvo) : null
      paginas.current = { frente: paginaSegura(p?.frente), verso: paginaSegura(p?.verso) }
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

  // ---------- menu de contexto ----------
  const abrirMenu = (e: React.MouseEvent) => {
    e.preventDefault()
    const c = fc.current
    if (!c) return
    const alvo = c.findTarget(e.nativeEvent as unknown as fabric.TPointerEvent)
    if (alvo && !c.getActiveObjects().includes(alvo) && alvo !== c.getActiveObject()) {
      c.setActiveObject(alvo)
      c.requestRenderAll()
    } else if (!alvo) {
      c.discardActiveObject()
      c.requestRenderAll()
    }
    atualizar()
    const w = 230
    const h = 380
    setMenu({ x: Math.min(e.clientX, window.innerWidth - w - 8), y: Math.max(8, Math.min(e.clientY, window.innerHeight - h - 8)) })
  }

  // ---------- exportação ----------
  const nomeArquivo = (ext: string, l?: Lado) => `arte-${formato}${l ? "-" + l : ""}.${ext}`

  const baixarImagem = async (tipo: "png" | "jpeg") => {
    setOcupado(true)
    try {
      fc.current!.discardActiveObject()
      registrar()
      const { W, H } = dims.current
      const cv = await renderizarPagina(serializar(), W, H)
      baixar(paraArquivo(cv, tipo), nomeArquivo(tipo === "png" ? "png" : "jpg", lado))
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
      const { W, H } = dims.current
      const bpx = sangria ? mmParaPx(3) : 0
      const bmm = (bpx / 300) * 25.4
      const off = marcas ? 3 + 6 : sangria ? 3 : 0 // distância da borda da página até o corte (mm)
      const pw = mmW + 2 * off
      const ph = mmH + 2 * off
      const orient = pw > ph ? "landscape" : "portrait"
      const pdf = new jsPDF({ orientation: orient, unit: "mm", format: [pw, ph] })
      const pagina = async (json: string) => {
        const cv = await renderizarPagina(json, W, H, bpx)
        pdf.addImage(cv.toDataURL("image/png"), "PNG", off - bmm, off - bmm, mmW + 2 * bmm, mmH + 2 * bmm)
        if (marcas) marcasDeCorte(pdf, off, off, mmW, mmH, 3.5, 4.5)
      }
      await pagina(paginas.current.frente ?? serializar())
      const verso = paginas.current.verso
      if (verso && !vazia(verso)) {
        pdf.addPage([pw, ph], orient)
        await pagina(verso)
      }
      pdf.save(nomeArquivo("pdf"))
    } finally {
      setOcupado(false)
    }
  }

  const salvarProjeto = () => {
    registrar()
    const dados = { app: "editor-arte-rio-claro", versao: 2, formato, paginas: paginas.current, salvoEm: new Date().toISOString() }
    const url = URL.createObjectURL(new Blob([JSON.stringify(dados)], { type: "application/json" }))
    baixar(url, `projeto-${formato}.json`)
    setTimeout(() => URL.revokeObjectURL(url), 2000)
    avisar("Projeto salvo no seu computador")
  }

  const abrirProjeto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const arq = e.target.files?.[0]
    e.target.value = ""
    if (!arq) return
    if (arq.size > MAX_PROJETO_BYTES) return avisar("Arquivo de projeto muito grande")
    try {
      const dados = JSON.parse(await arq.text())
      const f = dados?.formato as FormatoId
      if (typeof f !== "string" || !Object.prototype.hasOwnProperty.call(FORMATOS, f) || !dados.paginas || typeof dados.paginas !== "object") throw new Error("inválido")
      paginas.current = { frente: validarPagina(dados.paginas.frente), verso: validarPagina(dados.paginas.verso) }
      formatoRef.current = f
      persistir()
      setFormato(f)
      setLado("frente")
      await abrir(f, "frente")
      avisar("Projeto aberto")
    } catch {
      avisar("Arquivo de projeto inválido")
    }
  }

  // ---------- interface ----------
  const c = fc.current
  const ativo = c?.getActiveObject() ?? null
  const ativos = c?.getActiveObjects() ?? []
  const multiplo = ativo instanceof fabric.ActiveSelection
  const bloqueado = !!ativo && ativos.length > 0 && ativos.every((x) => ex(x).bloqueado)
  const tamanhoPt = ehTexto(ativo) ? Math.round(pxParaPt(ativo.fontSize * ativo.scaleY) * 2) / 2 : 0
  const textoPequeno = !!c?.getObjects().some((x) => ehTexto(x) && x.visible && pxParaPt(x.fontSize * x.scaleY) < 6)
  const temVerso = !vazia(paginas.current.verso)
  const vazio = !!c && c.getObjects().length === 0
  const msgWhats = `Olá! Criei uma arte no editor do site (${fmt.nome} ${fmt.medida}${temVerso ? ", frente e verso" : ", só frente"}) e quero imprimir. Vou enviar o PDF por aqui.`
  const docCores = () => (c ? coresDoDocumento(c) : [])
  const { W, H } = dims.current
  const artigo = lado === "frente" ? "a" : "o"

  const abas: { id: Aba; nome: string; icone: React.ReactNode }[] = [
    { id: "modelos", nome: "Modelos", icone: <LayoutTemplate className="h-5 w-5" /> },
    { id: "texto", nome: "Texto", icone: <Type className="h-5 w-5" /> },
    { id: "elementos", nome: "Elementos", icone: <Shapes className="h-5 w-5" /> },
    { id: "imagens", nome: "Imagens", icone: <ImageIcon className="h-5 w-5" /> },
    { id: "fundo", nome: "Fundo", icone: <PaintBucket className="h-5 w-5" /> },
    { id: "camadas", nome: "Camadas", icone: <Layers className="h-5 w-5" /> },
  ]

  const btn = classeBtn()
  const sep = <span className="mx-0.5 hidden h-7 w-px bg-slate-200 sm:block" />
  const IconeAlinhamento = ehTexto(ativo)
    ? { left: AlignLeft, center: AlignCenter, right: AlignRight, justify: AlignJustify }[ativo.textAlign as "left"] ?? AlignLeft
    : AlignLeft
  const proximoAlinhamento = (a: string) => ({ left: "center", center: "right", right: "justify", justify: "left" })[a] ?? "left"

  const itemMenu = "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm text-[#1a2744] hover:bg-slate-100 disabled:opacity-40"
  const acaoMenu = (fn: () => unknown) => () => {
    setMenu(null)
    fn()
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href={GOOGLE_FONTS_URL} precedence="default" />
      {/* sempre montado: o botão "Imagem" da barra funciona em qualquer aba */}
      <input ref={imagemRef} type="file" accept={ACCEPT_IMAGEM} onChange={enviarImagem} className="sr-only" tabIndex={-1} aria-hidden="true" />

      {/* Barra superior: formato, lado, desfazer */}
      <div className="flex flex-wrap items-center gap-2 border-b bg-[#1a2744] px-3 py-2 text-white">
        <select
          value={formato}
          onChange={(e) => trocarFormato(e.target.value as FormatoId)}
          className="h-10 rounded-md border-0 bg-white/10 px-2 text-sm text-white [&>option]:text-black"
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
              className={`h-9 rounded px-3 text-sm capitalize ${lado === l ? "bg-[#F5D000] font-semibold text-[#1a2744]" : "text-white/80 hover:text-white"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Popover
            dica="Atalhos de teclado"
            largura={300}
            className="!h-10 !border-0 !bg-transparent !text-white hover:!bg-white/10"
            rotulo={<Keyboard className="h-5 w-5" />}
          >
            <p className="mb-2 text-sm font-semibold">Atalhos de teclado</p>
            <dl className="space-y-1.5 text-xs">
              {ATALHOS.map(([k, d]) => (
                <div key={k} className="flex justify-between gap-3">
                  <dt><kbd className="rounded border bg-slate-50 px-1.5 py-0.5 font-sans">{k}</kbd></dt>
                  <dd className="text-right text-slate-600">{d}</dd>
                </div>
              ))}
            </dl>
          </Popover>
          <button onClick={desfazer} disabled={hist.current.i <= 0} className="rounded p-2.5 hover:bg-white/10 disabled:opacity-30" aria-label="Desfazer" title="Desfazer (Ctrl+Z)">
            <Undo2 className="h-5 w-5" />
          </button>
          <button onClick={refazer} disabled={hist.current.i >= hist.current.pilha.length - 1} className="rounded p-2.5 hover:bg-white/10 disabled:opacity-30" aria-label="Refazer" title="Refazer (Ctrl+Y)">
            <Redo2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-[5rem_18rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
        {/* Abas laterais */}
        <nav className="order-2 flex border-t bg-slate-50 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:flex-col lg:border-r lg:border-t-0" aria-label="Painéis do editor">
          {abas.map((a) => (
            <button
              key={a.id}
              onClick={() => setAba(a.id)}
              aria-current={aba === a.id}
              className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-1 px-0.5 py-2 text-[10px] font-medium sm:text-[11px] lg:flex-none lg:py-3 ${aba === a.id ? "bg-white text-[#1a2744]" : "text-slate-500 hover:text-[#1a2744]"}`}
            >
              {a.icone}
              {a.nome}
            </button>
          ))}
        </nav>

        {/* Painel da aba */}
        <aside className="order-3 max-h-[460px] overflow-y-auto border-t p-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-h-[calc(62vh+170px)] lg:border-r lg:border-t-0">
          {aba === "modelos" && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#1a2744]">Modelos para {artigo} {lado}</p>
              <p className="text-xs text-slate-500">Trocar o modelo substitui {artigo} {lado}. Dá para voltar com Desfazer.</p>
              <button onClick={comecarDoZero} className={`${btn} !h-9 w-full text-xs`}>
                Começar do zero (em branco)
              </button>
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
              <p className="pt-2 text-xs text-slate-500">
                Clique duas vezes num texto para editar. Na barra acima da arte você troca fonte, tamanho, cor, espaçamento e aplica
                efeitos (sombra, contorno, neon, eco, realce).
              </p>
            </div>
          )}

          {aba === "elementos" && (
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Formas</p>
                <div className="grid grid-cols-4 gap-2">
                  {FORMAS.map((f) => (
                    <button key={f.id} onClick={() => adicionarForma(f.id)} title={f.nome} aria-label={f.nome} className="flex h-12 items-center justify-center rounded-md border hover:bg-slate-50">
                      <svg viewBox="0 0 40 30" className="h-7 w-9" fill="#1a2744" stroke="#1a2744" dangerouslySetInnerHTML={{ __html: PREV_FORMAS[f.id] ?? previaPath(f.id) }} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Ícones</p>
                <label className="relative mb-2 block">
                  <Search className="pointer-events-none absolute left-2 top-3 h-4 w-4 text-slate-400" />
                  <input value={buscaIcone} onChange={(e) => setBuscaIcone(e.target.value)} placeholder="Buscar: carro, pet, café…" className="h-10 w-full rounded-md border pl-8 pr-2 text-sm" />
                </label>
                {GRUPOS_ICONES.map((g) => {
                  const termo = buscaIcone.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
                  const lista = Object.entries(ICONES).filter(
                    ([, ic]) => ic.grupo === g && (!termo || ic.nome.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").includes(termo)),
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
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Logo ou foto</p>
                <button type="button" onClick={() => imagemRef.current?.click()} className={`${btn} w-full py-4`}>
                  <Upload className="h-4 w-4" /> Enviar imagem
                </button>
                <p className="mt-2 text-xs text-slate-500">
                  Use imagens nítidas. Logo com fundo transparente (PNG) fica melhor. Você também pode colar uma imagem com Ctrl+V. Depois de
                  inserir, use a barra acima da arte para filtros, recorte em círculo, cantos arredondados e borda.
                </p>
              </div>
              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Imagem de fundo</p>
                <label className={`${btn} w-full cursor-pointer py-6`}>
                  <Upload className="h-4 w-4" /> Enviar imagem de fundo
                  <input type="file" accept={ACCEPT_IMAGEM} onChange={enviarFundo} className="sr-only" />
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
                <button onClick={copiarPrompt} className={`${classeBtn(copiado)} mt-2 w-full`}>
                  <ClipboardCopy className="h-4 w-4" /> {copiado ? "Prompt copiado!" : "Copiar prompt"}
                </button>
                <p className="mt-2 text-xs text-slate-500">Cole na IA de imagens (ChatGPT, Gemini, etc.) e preencha os campos entre colchetes.</p>
              </div>

              <PainelPrompts formato={formato} />

              <div>
                <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#1a2744]"><QrCode className="h-4 w-4" /> QR code</p>
                <input value={qrTexto} onChange={(e) => setQrTexto(e.target.value)} placeholder="Link, WhatsApp, Instagram…" className="mb-2 h-10 w-full rounded-md border px-2 text-sm" />
                <div className="flex gap-2">
                  <input type="color" value={qrCor} onChange={(e) => setQrCor(e.target.value)} className="h-10 w-12 cursor-pointer rounded border" aria-label="Cor do QR code" />
                  <button onClick={adicionarQR} className={`${btn} flex-1`}>Adicionar QR code</button>
                </div>
                <p className="mt-2 text-xs text-slate-500">Para o WhatsApp, use https://wa.me/55 + DDD + número.</p>
              </div>
            </div>
          )}

          {aba === "fundo" && (
            <div className="space-y-5" data-testid="aba-fundo">
              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Cor de fundo</p>
                <PainelCor valor={fundo} aoMudar={mudarFundo} coresDoc={docCores()} />
              </div>
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#1a2744]"><Blend className="h-4 w-4" /> Degradê</p>
                <div className="mb-3 grid grid-cols-4 gap-2">
                  {DEGRADES.map(([a, b]) => (
                    <button
                      key={a + b}
                      onClick={() => aplicarDegradeFundo(a, b, grad.dir)}
                      aria-label={`Degradê ${a} para ${b}`}
                      className="h-10 rounded-md border"
                      style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <input type="color" value={grad.a} onChange={(e) => setGrad({ ...grad, a: e.target.value })} className="h-10 w-12 cursor-pointer rounded border" aria-label="Primeira cor do degradê" />
                  <input type="color" value={grad.b} onChange={(e) => setGrad({ ...grad, b: e.target.value })} className="h-10 w-12 cursor-pointer rounded border" aria-label="Segunda cor do degradê" />
                  <div className="h-10 flex-1 rounded-md border" style={{ background: grad.dir === "r" ? `radial-gradient(circle, ${grad.a}, ${grad.b})` : `linear-gradient(${grad.dir === "v" ? "180deg" : grad.dir === "h" ? "90deg" : "135deg"}, ${grad.a}, ${grad.b})` }} />
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {([["v", "↓ Vertical"], ["h", "→ Horizontal"], ["d", "↘ Diagonal"], ["r", "◎ Radial"]] as const).map(([d, nome]) => (
                    <button key={d} onClick={() => setGrad({ ...grad, dir: d })} className={`${classeBtn(grad.dir === d)} px-1 text-[11px]`}>{nome}</button>
                  ))}
                </div>
                <button onClick={() => aplicarDegradeFundo(grad.a, grad.b, grad.dir)} className={`${btn} mt-2 w-full`}>Aplicar degradê no fundo</button>
                {c?.getObjects().some(ehFundoGrad) && (
                  <button onClick={() => { tirarDegrade(); c.requestRenderAll(); registrar() }} className="mt-2 w-full text-xs text-slate-500 underline">Remover degradê</button>
                )}
              </div>
            </div>
          )}

          {aba === "camadas" && <PainelCamadas c={c} ativos={ativos} aoMudar={() => { setSel(c?.getActiveObject() ?? null); registrar() }} />}
        </aside>

        {/* Área de trabalho */}
        <div className="order-1 min-w-0 lg:col-start-3 lg:row-start-1">
          {/* Barra contextual do item selecionado */}
          <div className="flex min-h-[58px] flex-wrap items-center gap-1.5 border-b bg-white px-3 py-2" data-testid="barra-contextual">
            {!ativo && (
              <>
                <span className="mr-1 text-sm text-slate-500">Toque num item para editar.</span>
                <Btn dica="Adicionar título" onClick={() => adicionarTexto("titulo")}><Plus className="h-4 w-4" /> Texto</Btn>
                <Btn dica="Enviar logo ou foto" onClick={() => imagemRef.current?.click()}><ImageIcon className="h-4 w-4" /> Imagem</Btn>
                <Btn dica="Colar" atalho="Ctrl+V" onClick={colar} disabled={!prancheta.current.length}><ClipboardPaste className="h-4 w-4" /></Btn>
                <Btn dica="Ver camadas" onClick={() => setAba("camadas")}><Layers className="h-4 w-4" /></Btn>
              </>
            )}

            {ativo && bloqueado && (
              <span className="flex items-center gap-1.5 text-sm text-amber-700"><Lock className="h-4 w-4" /> Bloqueado</span>
            )}

            {/* ----- texto ----- */}
            {ativo && !multiplo && !bloqueado && ehTexto(ativo) && (
              <>
                <Btn dica="Editar texto" atalho="duplo clique" onClick={editarTexto}><Pencil className="h-4 w-4" /></Btn>
                <SeletorFonte valor={ativo.fontFamily} aoEscolher={(f) => definir({ fontFamily: f })} />
                <input
                  type="number" min={4} max={200} step={0.5} value={tamanhoPt}
                  onChange={(e) => { const pt = Number(e.target.value); if (pt > 0) definir({ fontSize: ptParaPx(pt) / ativo.scaleY }) }}
                  className="h-10 w-16 rounded-md border px-2 text-sm" aria-label="Tamanho em pontos" title="Tamanho (pt)"
                />
                <SeletorCor dica="Cor do texto" valor={paraHex(ativo.fill === "transparent" ? ativo.stroke : ativo.fill)} coresDoc={docCores} aoMudar={(cor) => definir(ex(ativo).efeito === "vazado" ? { stroke: cor } : { fill: cor })} />
                <Btn dica="Negrito" atalho="Ctrl+B" ligado={ativo.fontWeight === "bold"} onClick={() => definir({ fontWeight: ativo.fontWeight === "bold" ? "normal" : "bold" })}><Bold className="h-4 w-4" /></Btn>
                <Btn dica="Itálico" ligado={ativo.fontStyle === "italic"} onClick={() => definir({ fontStyle: ativo.fontStyle === "italic" ? "normal" : "italic" })}><Italic className="h-4 w-4" /></Btn>
                <Btn dica="Sublinhado" ligado={ativo.underline} onClick={() => definir({ underline: !ativo.underline })}><Underline className="h-4 w-4" /></Btn>
                <Btn dica="Maiúsculas" ligado={ativo.text === ativo.text.toUpperCase() && ativo.text !== ativo.text.toLowerCase()} onClick={alternarMaiusculas}><CaseSensitive className="h-4 w-4" /></Btn>
                <Btn dica={`Alinhamento: ${({ left: "esquerda", center: "centro", right: "direita", justify: "justificado" } as Record<string, string>)[ativo.textAlign] ?? "esquerda"}`} onClick={() => definir({ textAlign: proximoAlinhamento(ativo.textAlign) })}>
                  <IconeAlinhamento className="h-4 w-4" />
                </Btn>
                <Popover dica="Espaçamento entre letras e linhas" rotulo={<Baseline className="h-4 w-4" />} largura={280}>
                  <EspacamentoTexto t={ativo} aoMudar={mudou} />
                </Popover>
                <Popover dica="Efeitos" testid="btn-efeitos" ligado={!!ex(ativo).efeito && ex(ativo).efeito !== "nenhum"} rotulo={<><Sparkles className="h-4 w-4" /><span className="hidden sm:inline">Efeitos</span></>} largura={320}>
                  <EfeitosTexto t={ativo} coresDoc={docCores()} aoMudar={mudou} />
                </Popover>
                {sep}
              </>
            )}

            {/* ----- imagem ----- */}
            {ativo && !multiplo && !bloqueado && ehImagem(ativo) && (
              <>
                <Popover dica="Filtros e ajustes" testid="btn-filtros" rotulo={<><SlidersHorizontal className="h-4 w-4" /><span className="hidden sm:inline">Filtros</span></>} largura={300}>
                  <FiltrosImagem img={ativo} aoMudar={mudou} />
                </Popover>
                <Popover dica="Recortar em forma e borda" testid="btn-recorte" rotulo={<><Crop className="h-4 w-4" /><span className="hidden sm:inline">Recorte</span></>} largura={300}>
                  <RecorteImagem img={ativo} coresDoc={docCores()} aoMudar={mudou} />
                </Popover>
                {sep}
              </>
            )}

            {/* ----- ícone ----- */}
            {ativo && !multiplo && !bloqueado && ehIcone(ativo) && (
              <SeletorCor dica="Cor do ícone" rotulo="Cor" valor={corIcone(ativo)} coresDoc={docCores} aoMudar={definirCorIcone} />
            )}

            {/* ----- linha ----- */}
            {ativo && !multiplo && !bloqueado && ehLinha(ativo) && (
              <>
                <SeletorCor dica="Cor da linha" rotulo="Cor" valor={paraHex(ativo.stroke)} coresDoc={docCores} aoMudar={(cor) => definir({ stroke: cor })} />
                <Popover dica="Espessura e estilo" rotulo={<><Minus2 /><span className="hidden sm:inline">Espessura</span></>}>
                  <LinhaPainel l={ativo} aoMudar={mudou} />
                </Popover>
              </>
            )}

            {/* ----- formas ----- */}
            {ativo && !multiplo && !bloqueado && !ehTexto(ativo) && !ehIcone(ativo) && !ehLinha(ativo) && !ehImagem(ativo) && !ehGrupo(ativo) && (
              <>
                <SeletorCor dica="Cor de preenchimento" valor={typeof ativo.fill === "string" ? (ativo.fill === "transparent" ? "transparent" : paraHex(ativo.fill, "#ffffff")) : "#ffffff"} transparente coresDoc={docCores} aoMudar={(cor) => definir({ fill: cor })} />
                <Popover dica="Borda e cantos" testid="btn-borda" rotulo={<><Square className="h-4 w-4" /><span className="hidden sm:inline">Borda</span></>}>
                  <BordaForma o={ativo} coresDoc={docCores()} aoMudar={mudou} />
                </Popover>
              </>
            )}

            {/* ----- grupos ----- */}
            {ativo && multiplo && (
              <Btn dica="Agrupar" atalho="Ctrl+G" onClick={agrupar}><Group className="h-4 w-4" /><span className="hidden sm:inline">Agrupar</span></Btn>
            )}
            {ativo && ehGrupo(ativo) && !bloqueado && (
              <Btn dica="Desagrupar" atalho="Ctrl+G" onClick={desagrupar}><Ungroup className="h-4 w-4" /><span className="hidden sm:inline">Desagrupar</span></Btn>
            )}

            {/* ----- comuns ----- */}
            {ativo && (
              <>
                {!bloqueado && (
                  <Popover dica="Posição, alinhamento e camadas" testid="btn-posicao" rotulo={<><Move className="h-4 w-4" /><span className="hidden sm:inline">Posição</span></>} largura={320}>
                    <PosicaoPainel multiplo={multiplo} qtd={ativos.length} aoAlinhar={alinharSel} aoDistribuir={distribuirSel} aoOrdem={ordem} aoInverter={inverter} />
                  </Popover>
                )}
                {!multiplo && !bloqueado && (
                  <Popover dica="Transparência e sombra" rotulo={<span className="h-4 w-4 rounded-sm border border-slate-400" style={{ background: "repeating-conic-gradient(#cbd5e1 0 25%, #fff 0 50%) 0 0/8px 8px" }} />}>
                    <TransparenciaPainel o={ativo} texto={ehTexto(ativo)} aoMudar={mudou} />
                  </Popover>
                )}
                <Btn dica={bloqueado ? "Desbloquear" : "Bloquear"} atalho="Ctrl+Shift+L" ligado={bloqueado} onClick={alternarBloqueio} data-testid="btn-bloquear">
                  {bloqueado ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                </Btn>
                <Btn dica="Duplicar" atalho="Ctrl+D" onClick={duplicar}><Copy className="h-4 w-4" /></Btn>
                <Btn dica="Excluir" atalho="Delete" onClick={excluir} disabled={bloqueado} className="text-red-600"><Trash2 className="h-4 w-4" /></Btn>
              </>
            )}
          </div>

          {/* Tela */}
          <div
            ref={areaRef}
            className="relative flex overflow-auto bg-[#e9ebef] p-4 lg:min-h-[320px]"
            style={{ maxHeight: zoomTela > 1 ? "75vh" : undefined }}
          >
            <div className="relative m-auto shadow-xl" onContextMenu={abrirMenu} data-testid="area-arte">
              <canvas ref={canvasEl} />
              <div className="pointer-events-none absolute inset-0">
                {grade && (
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: "linear-gradient(to right, rgba(14,165,233,.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,165,233,.25) 1px, transparent 1px)",
                      backgroundSize: `${(5 / fmt.mmW) * 100}% ${(5 / fmt.mmH) * 100}%`,
                    }}
                  />
                )}
                {margem && (
                  <div
                    className="absolute border border-dashed border-sky-500/70"
                    style={{
                      left: `${(MARGEM_MM / fmt.mmW) * 100}%`, right: `${(MARGEM_MM / fmt.mmW) * 100}%`,
                      top: `${(MARGEM_MM / fmt.mmH) * 100}%`, bottom: `${(MARGEM_MM / fmt.mmH) * 100}%`,
                    }}
                  />
                )}
                {guias.v.map((x) => (
                  <div key={"v" + x} data-guia="v" className="absolute inset-y-0 w-px bg-pink-500" style={{ left: `${(x / W) * 100}%` }} />
                ))}
                {guias.h.map((y) => (
                  <div key={"h" + y} data-guia="h" className="absolute inset-x-0 h-px bg-pink-500" style={{ top: `${(y / H) * 100}%` }} />
                ))}
              </div>
              {vazio && (
                <div className="absolute inset-0 flex items-center justify-center p-3">
                  <div className="max-w-xs rounded-xl border border-dashed border-slate-300 bg-white/90 p-4 text-center shadow-sm backdrop-blur" data-testid="estado-vazio">
                    <p className="text-sm font-semibold text-[#1a2744]">Sua arte está em branco</p>
                    <p className="mt-1 text-xs text-slate-500">Comece por um modelo pronto ou adicione seus próprios itens.</p>
                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                      <button onClick={() => setAba("modelos")} className={btn}><LayoutTemplate className="h-4 w-4" /> Modelos</button>
                      <button onClick={() => adicionarTexto("titulo")} className={btn}><Type className="h-4 w-4" /> Texto</button>
                      <button onClick={() => setAba("imagens")} className={btn}><ImageIcon className="h-4 w-4" /> Imagem</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Barra de visualização: zoom, grade, margem */}
          <div className="flex flex-wrap items-center gap-1.5 border-t bg-slate-50 px-3 py-1.5 text-xs text-slate-600">
            <Btn dica="Diminuir zoom" atalho="Ctrl+−" onClick={() => mudarZoom(zoomTela / 1.25)} disabled={zoomTela <= ZOOM_MIN}><ZoomOut className="h-4 w-4" /></Btn>
            <span className="w-12 text-center font-mono text-sm" data-testid="zoom">{Math.round(zoomTela * 100)}%</span>
            <Btn dica="Aumentar zoom" atalho="Ctrl+=" onClick={() => mudarZoom(zoomTela * 1.25)} disabled={zoomTela >= ZOOM_MAX}><ZoomIn className="h-4 w-4" /></Btn>
            <Btn dica="Ajustar à tela" atalho="Ctrl+0" onClick={() => mudarZoom(1)}>Ajustar</Btn>
            <span className="mx-1 h-6 w-px bg-slate-200" />
            <Btn dica="Grade de 5 mm" ligado={grade} onClick={() => setGrade(!grade)}><Grid3x3 className="h-4 w-4" /><span className="hidden sm:inline">Grade</span></Btn>
            <label className="ml-1 flex min-h-10 items-center gap-1.5">
              <input type="checkbox" checked={margem} onChange={(e) => setMargem(e.target.checked)} className="h-4 w-4" /> Margem de segurança
            </label>
          </div>

        </div>

        {/* Rodapé: avisos e exportação (no celular fica depois das ferramentas) */}
        <div className="order-4 min-w-0 lg:col-start-3 lg:row-start-2">
          <div className="space-y-3 border-t bg-white p-3">
            <p className="text-xs text-slate-500">Mantenha textos e logos dentro da linha tracejada azul para não serem cortados.</p>
            {textoPequeno && (
              <p className="flex items-center gap-1.5 rounded-md bg-amber-50 px-3 py-2 text-xs text-amber-900">
                <AlertTriangle className="h-4 w-4 shrink-0" /> Há texto menor que 6 pt. Letras muito pequenas podem sair borradas na impressão.
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-700">
              <label className="flex min-h-9 items-center gap-1.5" title="Estende a arte 3 mm além do corte, para não sobrar filete branco">
                <input type="checkbox" checked={sangria} onChange={(e) => setSangria(e.target.checked)} className="h-4 w-4" data-testid="chk-sangria" /> PDF com sangria de 3 mm
              </label>
              <label className="flex min-h-9 items-center gap-1.5" title="Linhas finas nos cantos indicando onde cortar">
                <input type="checkbox" checked={marcas} onChange={(e) => setMarcas(e.target.checked)} className="h-4 w-4" data-testid="chk-marcas" /> Marcas de corte
              </label>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button onClick={baixarPDF} disabled={ocupado} className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#1a2744] px-4 font-semibold text-white hover:bg-[#0f1829] disabled:opacity-60 sm:flex-1">
                <FileDown className="h-5 w-5" /> {ocupado ? "Gerando…" : `Baixar PDF${temVerso ? " (frente e verso)" : ""}`}
              </button>
              <Popover
                dica={`Baixar imagem d${artigo} ${lado}`}
                testid="btn-imagem"
                className="!h-11 px-4 font-semibold"
                rotulo={<><Download className="h-5 w-5" /> Imagem</>}
                largura={240}
              >
                {(fechar) => (
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500">Imagem d{artigo} {lado} em 300 dpi ({W} × {H} px)</p>
                    <button onClick={() => { fechar(); baixarImagem("png") }} className={`${btn} w-full`}>PNG (melhor qualidade)</button>
                    <button onClick={() => { fechar(); baixarImagem("jpeg") }} className={`${btn} w-full`}>JPG (arquivo menor)</button>
                  </div>
                )}
              </Popover>
              <a href={linkWhatsApp(msgWhats)} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-green-600 px-4 font-semibold text-white hover:bg-green-700 sm:flex-1">
                <MessageCircle className="h-5 w-5" /> Enviar para imprimir
              </a>
            </div>
            <div className="flex flex-wrap gap-2 border-t pt-3">
              <button onClick={salvarProjeto} className={`${btn} flex-1 sm:flex-none`} title="Baixa um arquivo .json para continuar a edição depois, em qualquer computador">
                <Save className="h-4 w-4" /> Salvar projeto
              </button>
              <label className={`${btn} flex-1 cursor-pointer sm:flex-none`} title="Abre um arquivo .json salvo antes">
                <FolderOpen className="h-4 w-4" /> Abrir projeto
                <input ref={abrirProjetoRef} type="file" accept="application/json,.json" onChange={abrirProjeto} className="sr-only" data-testid="abrir-projeto" />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Menu de contexto (botão direito) */}
      {menu && (
        <div
          data-menu-contexto
          role="menu"
          className="fixed z-[70] w-[230px] rounded-xl border bg-white p-1.5 shadow-2xl"
          style={{ left: menu.x, top: menu.y }}
          onContextMenu={(e) => e.preventDefault()}
        >
          {ativo ? (
            <>
              <button role="menuitem" className={itemMenu} onClick={acaoMenu(copiar)}><Copy className="h-4 w-4" /> Copiar <kbd className="ml-auto text-[10px] text-slate-400">Ctrl+C</kbd></button>
              <button role="menuitem" className={itemMenu} onClick={acaoMenu(colar)} disabled={!prancheta.current.length}><ClipboardPaste className="h-4 w-4" /> Colar <kbd className="ml-auto text-[10px] text-slate-400">Ctrl+V</kbd></button>
              <button role="menuitem" className={itemMenu} onClick={acaoMenu(duplicar)}><Copy className="h-4 w-4" /> Duplicar <kbd className="ml-auto text-[10px] text-slate-400">Ctrl+D</kbd></button>
              <button role="menuitem" className={itemMenu} onClick={acaoMenu(() => copiar().then(excluir))} disabled={bloqueado}><Scissors className="h-4 w-4" /> Recortar <kbd className="ml-auto text-[10px] text-slate-400">Ctrl+X</kbd></button>
              <div className="my-1 h-px bg-slate-100" />
              {!multiplo && (
                <>
                  <button role="menuitem" className={itemMenu} onClick={acaoMenu(() => ordem("frente"))}><BringToFront className="h-4 w-4" /> Trazer para a frente</button>
                  <button role="menuitem" className={itemMenu} onClick={acaoMenu(() => ordem("avancar"))}><ArrowUp className="h-4 w-4" /> Avançar <kbd className="ml-auto text-[10px] text-slate-400">Ctrl+]</kbd></button>
                  <button role="menuitem" className={itemMenu} onClick={acaoMenu(() => ordem("recuar"))}><ArrowDown className="h-4 w-4" /> Recuar <kbd className="ml-auto text-[10px] text-slate-400">Ctrl+[</kbd></button>
                  <button role="menuitem" className={itemMenu} onClick={acaoMenu(() => ordem("tras"))}><SendToBack className="h-4 w-4" /> Enviar para trás</button>
                  <div className="my-1 h-px bg-slate-100" />
                </>
              )}
              {multiplo && <button role="menuitem" className={itemMenu} onClick={acaoMenu(agrupar)}><Group className="h-4 w-4" /> Agrupar <kbd className="ml-auto text-[10px] text-slate-400">Ctrl+G</kbd></button>}
              {ehGrupo(ativo) && <button role="menuitem" className={itemMenu} onClick={acaoMenu(desagrupar)}><Ungroup className="h-4 w-4" /> Desagrupar</button>}
              <button role="menuitem" className={itemMenu} onClick={acaoMenu(alternarBloqueio)}>
                {bloqueado ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />} {bloqueado ? "Desbloquear" : "Bloquear"}
              </button>
              <button role="menuitem" className={`${itemMenu} text-red-600`} onClick={acaoMenu(excluir)} disabled={bloqueado}><Trash2 className="h-4 w-4" /> Excluir <kbd className="ml-auto text-[10px] text-slate-400">Del</kbd></button>
            </>
          ) : (
            <>
              <button role="menuitem" className={itemMenu} onClick={acaoMenu(colar)} disabled={!prancheta.current.length}><ClipboardPaste className="h-4 w-4" /> Colar</button>
              <button role="menuitem" className={itemMenu} onClick={acaoMenu(selecionarTudo)}><Layers className="h-4 w-4" /> Selecionar tudo <kbd className="ml-auto text-[10px] text-slate-400">Ctrl+A</kbd></button>
              <button role="menuitem" className={itemMenu} onClick={acaoMenu(() => adicionarTexto("titulo"))}><Type className="h-4 w-4" /> Adicionar texto</button>
              <button role="menuitem" className={itemMenu} onClick={acaoMenu(() => setAba("fundo"))}><PaintBucket className="h-4 w-4" /> Mudar fundo</button>
            </>
          )}
        </div>
      )}

      {/* aviso rápido */}
      {aviso && (
        <div role="status" className="fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-[#1a2744] px-4 py-2 text-sm text-white shadow-xl">
          {aviso}
        </div>
      )}
    </div>
  )
}

function Minus2() {
  return <span className="block h-[3px] w-4 rounded bg-current" />
}
