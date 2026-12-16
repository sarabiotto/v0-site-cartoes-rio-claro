// Funções de apoio do editor (fabric v6): camadas, alinhamento, filtros,
// máscaras, efeitos de texto, guias inteligentes e exportação com sangria.

import * as fabric from "fabric"

// propriedades extras que salvamos junto com cada objeto
export const EXTRA = ["name", "nome", "bloqueado", "efeito", "textoOrig"]

export type Extra = { name?: string; nome?: string; bloqueado?: boolean; efeito?: string; textoOrig?: string }
export const ex = (o: fabric.FabricObject) => o as unknown as fabric.FabricObject & Extra

// ---------- tipos de objeto ----------
export const ehTexto = (o?: fabric.FabricObject | null): o is fabric.Textbox => !!o && o instanceof fabric.Textbox
export const ehIcone = (o?: fabric.FabricObject | null) => !!o && ex(o).name === "icone"
export const ehLinha = (o?: fabric.FabricObject | null): o is fabric.Line => !!o && o instanceof fabric.Line
export const ehImagem = (o?: fabric.FabricObject | null): o is fabric.FabricImage => !!o && o instanceof fabric.FabricImage
export const ehGrupo = (o?: fabric.FabricObject | null): o is fabric.Group =>
  !!o && o instanceof fabric.Group && !(o instanceof fabric.ActiveSelection) && !ehIcone(o)
export const ehFundoGrad = (o?: fabric.FabricObject | null) => !!o && ex(o).name === "fundo-grad"

// ---------- cores ----------
export function luminancia(hex: string) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex || "")
  if (!m) return 1
  const [r, g, b] = [m[1], m[2], m[3]].map((h) => parseInt(h, 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function paraHex(cor: unknown, padrao = "#000000") {
  if (typeof cor !== "string") return padrao
  if (/^#[\da-f]{6}$/i.test(cor)) return cor.toLowerCase()
  if (/^#[\da-f]{3}$/i.test(cor)) return ("#" + cor.slice(1).split("").map((c) => c + c).join("")).toLowerCase()
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(cor)
  if (m) return "#" + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("")
  if (cor === "white") return "#ffffff"
  if (cor === "black") return "#000000"
  return padrao
}

export function comAlfa(hex: string, a: number) {
  const h = paraHex(hex)
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  return `rgba(${r},${g},${b},${a})`
}

/** cores usadas na arte (preenchimentos, contornos e fundo) */
export function coresDoDocumento(c: fabric.Canvas) {
  const cores = new Set<string>()
  const add = (v: unknown) => {
    if (typeof v === "string" && v && v !== "transparent" && !v.startsWith("rgba(0,0,0,0")) cores.add(paraHex(v, ""))
    else if (v instanceof fabric.Gradient) v.colorStops.forEach((s) => cores.add(paraHex(s.color, "")))
  }
  add(c.backgroundColor)
  const andar = (objs: fabric.FabricObject[]) =>
    objs.forEach((o) => {
      if (o instanceof fabric.Group) andar(o.getObjects())
      else {
        add(o.fill)
        if (o.strokeWidth) add(o.stroke)
      }
    })
  andar(c.getObjects())
  cores.delete("")
  return [...cores].slice(0, 18)
}

export function degrade(cores: [string, string], dir: "v" | "h" | "d" | "r" = "v") {
  if (dir === "r")
    return new fabric.Gradient({
      type: "radial", gradientUnits: "percentage",
      coords: { x1: 0.5, y1: 0.5, r1: 0, x2: 0.5, y2: 0.5, r2: 0.75 },
      colorStops: [{ offset: 0, color: cores[0] }, { offset: 1, color: cores[1] }],
    })
  const coords = dir === "h" ? { x1: 0, y1: 0, x2: 1, y2: 0 } : dir === "d" ? { x1: 0, y1: 0, x2: 1, y2: 1 } : { x1: 0, y1: 0, x2: 0, y2: 1 }
  return new fabric.Gradient({
    type: "linear", gradientUnits: "percentage", coords,
    colorStops: [{ offset: 0, color: cores[0] }, { offset: 1, color: cores[1] }],
  })
}

// ---------- camadas ----------
export function nomeCamada(o: fabric.FabricObject) {
  const e = ex(o)
  if (e.nome) return e.nome
  if (e.name === "fundo") return "Imagem de fundo"
  if (e.name === "fundo-grad") return "Fundo degradê"
  if (e.name === "icone") return "Ícone"
  if (e.name === "qr") return "QR code"
  if (ehTexto(o)) return o.text.replace(/\s+/g, " ").trim().slice(0, 30) || "Texto"
  if (ehImagem(o)) return "Imagem"
  if (o instanceof fabric.Circle) return "Círculo"
  if (o instanceof fabric.Line) return "Linha"
  if (o instanceof fabric.Triangle) return "Triângulo"
  if (o instanceof fabric.Rect) return "Retângulo"
  if (o instanceof fabric.Polygon) return "Polígono"
  if (o instanceof fabric.Path) return "Forma"
  if (o instanceof fabric.Group) return "Grupo"
  return "Elemento"
}

export function tipoCamada(o: fabric.FabricObject): "texto" | "imagem" | "icone" | "linha" | "grupo" | "forma" {
  if (ehTexto(o)) return "texto"
  if (ehImagem(o) || ex(o).name === "fundo-grad") return "imagem"
  if (ehIcone(o)) return "icone"
  if (ehLinha(o)) return "linha"
  if (o instanceof fabric.Group) return "grupo"
  return "forma"
}

export function definirBloqueio(o: fabric.FabricObject, b: boolean) {
  o.set({
    bloqueado: b, lockMovementX: b, lockMovementY: b, lockScalingX: b, lockScalingY: b, lockRotation: b, hasControls: !b,
  } as Partial<fabric.FabricObject>)
  if (ehTexto(o)) o.editable = !b
}

export function ajustarControles(o: fabric.FabricObject) {
  if (ehImagem(o) || ehIcone(o) || o instanceof fabric.Circle) {
    o.setControlsVisibility({ mt: false, mb: false, ml: false, mr: false })
  }
}

/** aplica o que não é salvo no JSON (controles, bloqueio, fundo degradê) */
export function prepararObjeto(o: fabric.FabricObject) {
  ajustarControles(o)
  if (ex(o).bloqueado) definirBloqueio(o, true)
  if (ehFundoGrad(o)) o.set({ selectable: false, evented: false })
}

// ---------- alinhamento ----------
export type Alinhamento = "esq" | "centroH" | "dir" | "topo" | "meio" | "base"
type Caixa = { left: number; top: number; width: number; height: number }

function moverPara(o: fabric.FabricObject, r: Caixa, box: Caixa, tipo: Alinhamento) {
  let dx = 0
  let dy = 0
  if (tipo === "esq") dx = box.left - r.left
  if (tipo === "centroH") dx = box.left + box.width / 2 - (r.left + r.width / 2)
  if (tipo === "dir") dx = box.left + box.width - (r.left + r.width)
  if (tipo === "topo") dy = box.top - r.top
  if (tipo === "meio") dy = box.top + box.height / 2 - (r.top + r.height / 2)
  if (tipo === "base") dy = box.top + box.height - (r.top + r.height)
  o.set({ left: o.left + dx, top: o.top + dy })
  o.setCoords()
}

function uniao(rs: Caixa[]): Caixa {
  const l = Math.min(...rs.map((r) => r.left))
  const t = Math.min(...rs.map((r) => r.top))
  const rr = Math.max(...rs.map((r) => r.left + r.width))
  const b = Math.max(...rs.map((r) => r.top + r.height))
  return { left: l, top: t, width: rr - l, height: b - t }
}

/** executa fn com os objetos da seleção em coordenadas absolutas e refaz a seleção */
export function comSelecaoSolta(c: fabric.Canvas, fn: (objs: fabric.FabricObject[]) => void) {
  const ativo = c.getActiveObject()
  if (!ativo) return
  const objs = ativo instanceof fabric.ActiveSelection ? ativo.getObjects() : [ativo]
  if (ativo instanceof fabric.ActiveSelection) c.discardActiveObject()
  fn(objs)
  if (ativo instanceof fabric.ActiveSelection) c.setActiveObject(new fabric.ActiveSelection(objs, { canvas: c }))
  c.requestRenderAll()
}

export function alinhar(c: fabric.Canvas, W: number, H: number, tipo: Alinhamento) {
  const ativo = c.getActiveObject()
  if (!ativo) return
  if (ativo instanceof fabric.ActiveSelection && ativo.size() > 1) {
    comSelecaoSolta(c, (objs) => {
      const rs = objs.map((o) => o.getBoundingRect())
      const box = uniao(rs)
      objs.forEach((o, i) => !ex(o).bloqueado && moverPara(o, rs[i], box, tipo))
    })
  } else {
    if (ex(ativo).bloqueado) return
    moverPara(ativo, ativo.getBoundingRect(), { left: 0, top: 0, width: W, height: H }, tipo)
    c.requestRenderAll()
  }
}

export function distribuir(c: fabric.Canvas, eixo: "h" | "v") {
  comSelecaoSolta(c, (objs) => {
    if (objs.length < 3) return
    const itens = objs.map((o) => ({ o, r: o.getBoundingRect() }))
    const ini = eixo === "h" ? (r: Caixa) => r.left : (r: Caixa) => r.top
    const tam = eixo === "h" ? (r: Caixa) => r.width : (r: Caixa) => r.height
    itens.sort((a, b) => ini(a.r) - ini(b.r))
    const primeiro = ini(itens[0].r)
    const fim = Math.max(...itens.map((i) => ini(i.r) + tam(i.r)))
    const soma = itens.reduce((s, i) => s + tam(i.r), 0)
    const vao = (fim - primeiro - soma) / (itens.length - 1)
    let pos = primeiro
    for (const { o, r } of itens) {
      const d = pos - ini(r)
      if (eixo === "h") o.set({ left: o.left + d })
      else o.set({ top: o.top + d })
      o.setCoords()
      pos += tam(r) + vao
    }
  })
}

// ---------- guias inteligentes ----------
export function calcularGuias(alvo: fabric.FabricObject, outros: fabric.FabricObject[], W: number, H: number, margem: number, lim: number) {
  const r = alvo.getBoundingRect()
  const xs = [r.left, r.left + r.width / 2, r.left + r.width]
  const ys = [r.top, r.top + r.height / 2, r.top + r.height]
  const alvosX = [0, W / 2, W, margem, W - margem]
  const alvosY = [0, H / 2, H, margem, H - margem]
  for (const o of outros) {
    const b = o.getBoundingRect()
    alvosX.push(b.left, b.left + b.width / 2, b.left + b.width)
    alvosY.push(b.top, b.top + b.height / 2, b.top + b.height)
  }
  const melhor = (cands: number[], alvos: number[]) => {
    let d = Infinity
    for (const c of cands) for (const a of alvos) if (Math.abs(a - c) < Math.abs(d)) d = a - c
    return Math.abs(d) <= lim ? d : 0
  }
  const dx = melhor(xs, alvosX)
  const dy = melhor(ys, alvosY)
  const v = new Set<number>()
  const h = new Set<number>()
  const perto = (a: number, b: number) => Math.abs(a - b) < 0.5
  if (dx !== 0 || xs.some((x) => alvosX.some((a) => perto(a, x))))
    xs.map((x) => x + dx).forEach((x) => alvosX.some((a) => perto(a, x)) && v.add(Math.round(x)))
  if (dy !== 0 || ys.some((y) => alvosY.some((a) => perto(a, y))))
    ys.map((y) => y + dy).forEach((y) => alvosY.some((a) => perto(a, y)) && h.add(Math.round(y)))
  return { dx, dy, v: [...v], h: [...h] }
}

// ---------- filtros de imagem ----------
export type Filtros = { brilho: number; contraste: number; saturacao: number; desfoque: number; pb: boolean; sepia: boolean }
export const FILTROS_ZERO: Filtros = { brilho: 0, contraste: 0, saturacao: 0, desfoque: 0, pb: false, sepia: false }

type FiltroQualquer = { type: string } & Record<string, unknown>

export function lerFiltros(img: fabric.FabricImage): Filtros {
  const fs = (img.filters ?? []) as unknown as FiltroQualquer[]
  const v = (t: string, k: string) => Number(fs.find((f) => f?.type === t)?.[k] ?? 0)
  return {
    brilho: v("Brightness", "brightness"), contraste: v("Contrast", "contrast"), saturacao: v("Saturation", "saturation"),
    desfoque: v("Blur", "blur"), pb: fs.some((f) => f?.type === "Grayscale"), sepia: fs.some((f) => f?.type === "Sepia"),
  }
}

export function aplicarFiltros(img: fabric.FabricImage, f: Filtros) {
  const F = fabric.filters
  const lista: fabric.filters.BaseFilter<string, Record<string, unknown>>[] = []
  if (f.brilho) lista.push(new F.Brightness({ brightness: f.brilho }))
  if (f.contraste) lista.push(new F.Contrast({ contrast: f.contraste }))
  if (f.saturacao) lista.push(new F.Saturation({ saturation: f.saturacao }))
  if (f.pb) lista.push(new F.Grayscale())
  if (f.sepia) lista.push(new F.Sepia())
  if (f.desfoque) lista.push(new F.Blur({ blur: f.desfoque }))
  img.filters = lista as typeof img.filters
  img.applyFilters()
  img.set("dirty", true)
}

export const PRESETS_FILTRO: { nome: string; f: Filtros }[] = [
  { nome: "Original", f: FILTROS_ZERO },
  { nome: "P&B", f: { ...FILTROS_ZERO, pb: true, contraste: 0.1 } },
  { nome: "Sépia", f: { ...FILTROS_ZERO, sepia: true } },
  { nome: "Vívido", f: { ...FILTROS_ZERO, saturacao: 0.45, contraste: 0.12 } },
  { nome: "Suave", f: { ...FILTROS_ZERO, brilho: 0.06, contraste: -0.12, saturacao: -0.25 } },
  { nome: "Dramático", f: { ...FILTROS_ZERO, contraste: 0.35, brilho: -0.05, saturacao: -0.2 } },
]

// ---------- máscara (recorte) de imagem ----------
export type Mascara = "nenhuma" | "arred" | "circulo"

export function lerMascara(img: fabric.FabricObject): { tipo: Mascara; raio: number } {
  const cp = img.clipPath
  if (cp instanceof fabric.Circle) return { tipo: "circulo", raio: 50 }
  if (cp instanceof fabric.Rect) {
    const menor = Math.min(img.width, img.height) || 1
    return { tipo: "arred", raio: Math.round(((cp.rx ?? 0) / menor) * 200) }
  }
  return { tipo: "nenhuma", raio: 0 }
}

/** raio em % da metade do menor lado (0–100) */
export function aplicarMascara(img: fabric.FabricObject, tipo: Mascara, raio = 20) {
  const w = img.width
  const h = img.height
  if (tipo === "nenhuma") img.clipPath = undefined
  else if (tipo === "circulo") img.clipPath = new fabric.Circle({ radius: Math.min(w, h) / 2, originX: "center", originY: "center" })
  else {
    const r = (Math.min(w, h) / 2) * (raio / 100)
    img.clipPath = new fabric.Rect({ width: w, height: h, rx: r, ry: r, originX: "center", originY: "center" })
  }
  img.set("dirty", true)
}

// a borda da imagem acompanha a máscara (círculo / cantos arredondados), por dentro
let remendado = false
export function remendarBordaImagem() {
  if (remendado) return
  remendado = true
  const proto = fabric.FabricImage.prototype as unknown as { _stroke: (ctx: CanvasRenderingContext2D) => void }
  const original = proto._stroke
  proto._stroke = function (this: fabric.FabricImage, ctx: CanvasRenderingContext2D) {
    const cp = this.clipPath
    if (!this.stroke || !this.strokeWidth || !cp) return original.call(this, ctx)
    const esc = this.strokeUniform ? Math.max(Math.abs(this.scaleX), 0.0001) : 1
    const ins = this.strokeWidth / 2 / esc
    ctx.beginPath()
    if (cp instanceof fabric.Circle) {
      ctx.arc(0, 0, Math.max(cp.radius - ins, 0), 0, Math.PI * 2)
    } else if (cp instanceof fabric.Rect) {
      const w = cp.width / 2 - ins
      const h = cp.height / 2 - ins
      const r = Math.max(Math.min((cp.rx ?? 0) - ins, w, h), 0)
      ctx.roundRect(-w, -h, w * 2, h * 2, r)
    } else return original.call(this, ctx)
    ctx.closePath()
  }
}

// ---------- efeitos de texto ----------
export type Efeito = "nenhum" | "sombra" | "elevar" | "contorno" | "vazado" | "neon" | "eco" | "realce"
export const EFEITOS: { id: Efeito; nome: string }[] = [
  { id: "nenhum", nome: "Nenhum" },
  { id: "sombra", nome: "Sombra" },
  { id: "elevar", nome: "Elevar" },
  { id: "contorno", nome: "Contorno" },
  { id: "vazado", nome: "Vazado" },
  { id: "neon", nome: "Neon" },
  { id: "eco", nome: "Eco" },
  { id: "realce", nome: "Realce" },
]

/** intensidade de 0 a 100 */
export function aplicarEfeito(t: fabric.Textbox, efeito: Efeito, cor: string, intensidade = 50) {
  const fs = t.fontSize
  const k = intensidade / 50
  // volta ao estado limpo
  const props: Record<string, unknown> = {
    shadow: null, stroke: null, strokeWidth: 0, paintFirst: "fill", textBackgroundColor: "", efeito: efeito,
  }
  if (ex(t).efeito === "vazado" && (t.fill === "transparent" || !t.fill)) props.fill = paraHex(t.stroke, "#111111")
  switch (efeito) {
    case "sombra":
      props.shadow = new fabric.Shadow({ color: comAlfa(cor, 0.55), blur: fs * 0.12 * k, offsetX: fs * 0.06 * k, offsetY: fs * 0.06 * k })
      break
    case "elevar":
      props.shadow = new fabric.Shadow({ color: "rgba(0,0,0,0.35)", blur: fs * 0.35 * k, offsetX: 0, offsetY: fs * 0.08 * k })
      break
    case "contorno":
      props.stroke = cor
      props.strokeWidth = Math.max(fs * 0.05 * k, 1)
      props.paintFirst = "stroke"
      break
    case "vazado":
      props.stroke = cor
      props.strokeWidth = Math.max(fs * 0.03 * k, 1)
      props.fill = "transparent"
      break
    case "neon":
      props.shadow = new fabric.Shadow({ color: cor, blur: fs * 0.45 * k, offsetX: 0, offsetY: 0 })
      break
    case "eco":
      props.shadow = new fabric.Shadow({ color: comAlfa(cor, 0.5), blur: 0, offsetX: fs * 0.07 * k, offsetY: fs * 0.07 * k })
      break
    case "realce":
      props.textBackgroundColor = cor
      break
  }
  t.set(props as Partial<fabric.Textbox>)
  t.set("dirty", true)
}

export function corPadraoEfeito(t: fabric.Textbox, efeito: Efeito) {
  const corTexto = paraHex(t.fill, "#111111")
  if (efeito === "neon") return corTexto === "#ffffff" ? "#22d3ee" : corTexto
  if (efeito === "realce") return "#F5D000"
  if (efeito === "contorno") return luminancia(corTexto) > 0.5 ? "#111111" : "#ffffff"
  if (efeito === "eco" || efeito === "vazado") return corTexto
  return "#000000"
}

/** cor atual usada pelo efeito do texto */
export function corDoEfeito(t: fabric.Textbox) {
  const e = (ex(t).efeito ?? "nenhum") as Efeito
  if (e === "contorno" || e === "vazado") return paraHex(t.stroke, "#111111")
  if (e === "realce") return paraHex(t.textBackgroundColor, "#F5D000")
  if (t.shadow) return paraHex(t.shadow.color, "#000000")
  return corPadraoEfeito(t, e)
}

// ---------- exportação ----------
async function carregarFontesTextos(sc: fabric.StaticCanvas) {
  const fams = [...new Set(sc.getObjects().filter(ehTexto).map((t) => t.fontFamily))]
  if (typeof document !== "undefined" && document.fonts)
    await Promise.all(fams.flatMap((f) => [document.fonts.load(`400 40px "${f}"`), document.fonts.load(`700 40px "${f}"`)])).catch(() => {})
  fabric.cache.clearFontCache()
  sc.getObjects().forEach((o) => {
    if (ehTexto(o)) o.initDimensions()
  })
}

/** desenha a página em um canvas do tamanho exato (px a 300 dpi). b = sangria em px */
export async function renderizarPagina(json: string, W: number, H: number, b = 0): Promise<HTMLCanvasElement> {
  const el = document.createElement("canvas")
  const sc = new fabric.StaticCanvas(el, { width: W, height: H, enableRetinaScaling: false })
  await sc.loadFromJSON(json)
  await carregarFontesTextos(sc)
  sc.renderAll()
  const corte = document.createElement("canvas")
  corte.width = W
  corte.height = H
  corte.getContext("2d")!.drawImage(sc.getElement(), 0, 0)
  if (!b) {
    sc.dispose()
    return corte
  }
  // conteúdo que realmente passa da borda (fotos de fundo, formas)
  const bg = sc.backgroundColor
  sc.backgroundColor = ""
  sc.setDimensions({ width: W + 2 * b, height: H + 2 * b })
  sc.setViewportTransform([1, 0, 0, 1, b, b])
  sc.renderAll()
  const final = document.createElement("canvas")
  final.width = W + 2 * b
  final.height = H + 2 * b
  const ctx = final.getContext("2d")!
  if (typeof bg === "string" && bg) {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, final.width, final.height)
  }
  // estende os pixels da borda para dentro da sangria
  ctx.drawImage(corte, 0, 0, W, 1, b, 0, W, b)
  ctx.drawImage(corte, 0, H - 1, W, 1, b, H + b, W, b)
  ctx.drawImage(corte, 0, 0, 1, H, 0, b, b, H)
  ctx.drawImage(corte, W - 1, 0, 1, H, W + b, b, b, H)
  ctx.drawImage(corte, 0, 0, 1, 1, 0, 0, b, b)
  ctx.drawImage(corte, W - 1, 0, 1, 1, W + b, 0, b, b)
  ctx.drawImage(corte, 0, H - 1, 1, 1, 0, H + b, b, b)
  ctx.drawImage(corte, W - 1, H - 1, 1, 1, W + b, H + b, b, b)
  ctx.drawImage(sc.getElement(), 0, 0)
  ctx.drawImage(corte, b, b)
  sc.dispose()
  return final
}

export function paraArquivo(cv: HTMLCanvasElement, tipo: "png" | "jpeg") {
  if (tipo === "png") return cv.toDataURL("image/png")
  const fundo = document.createElement("canvas")
  fundo.width = cv.width
  fundo.height = cv.height
  const ctx = fundo.getContext("2d")!
  ctx.fillStyle = "#ffffff"
  ctx.fillRect(0, 0, fundo.width, fundo.height)
  ctx.drawImage(cv, 0, 0)
  return fundo.toDataURL("image/jpeg", 0.95)
}

/** marcas de corte nos cantos (em mm), fora da área da arte */
export function marcasDeCorte(
  pdf: { setDrawColor: (c: number) => void; setLineWidth: (w: number) => void; line: (a: number, b: number, c: number, d: number) => void },
  x: number, y: number, w: number, h: number, afast: number, comp: number,
) {
  pdf.setDrawColor(0)
  pdf.setLineWidth(0.1)
  for (const cx of [x, x + w]) {
    // verticais (acima e abaixo)
    pdf.line(cx, y - afast, cx, y - afast - comp)
    pdf.line(cx, y + h + afast, cx, y + h + afast + comp)
  }
  for (const cy of [y, y + h]) {
    pdf.line(x - afast, cy, x - afast - comp, cy)
    pdf.line(x + w + afast, cy, x + w + afast + comp, cy)
  }
}

export function baixar(url: string, nome: string) {
  const a = document.createElement("a")
  a.href = url
  a.download = nome
  document.body.appendChild(a)
  a.click()
  a.remove()
}
