// Construção dos objetos fabric a partir dos modelos (El) e utilidades de fontes/ícones.

import * as fabric from "fabric"
import { PATHS, iconeSvg, type El, type Modelo } from "./modelos"
import { ajustarControles, degrade, paraHex } from "./ferramentas"

export async function carregarFontes(familias: string[]) {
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

export async function criarIcone(id: string, cor: string, tamanho: number) {
  const { objects, options } = await fabric.loadSVGFromString(iconeSvg(id, cor))
  const obj = fabric.util.groupSVGElements(objects.filter(Boolean) as fabric.FabricObject[], options)
  obj.scaleToHeight(tamanho)
  obj.set({ name: "icone" } as Partial<fabric.FabricObject>)
  ajustarControles(obj)
  return obj
}

export function corIcone(o: fabric.FabricObject) {
  const filhos = o instanceof fabric.Group ? o.getObjects() : [o]
  return paraHex(filhos[0]?.stroke, "#000000")
}

export function pintarIcone(o: fabric.FabricObject, cor: string) {
  const filhos = o instanceof fabric.Group ? o.getObjects() : [o]
  filhos.forEach((f) => f.set("stroke", cor))
  o.set("dirty", true)
}

export function pontosEstrela(r: number, n: number, interno: number) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const raio = i % 2 === 0 ? r : r * interno
    const a = (Math.PI / n) * i - Math.PI / 2
    return { x: raio * Math.cos(a), y: raio * Math.sin(a) }
  })
}

export function caminho(d: keyof typeof PATHS, w: number, h: number, props: Partial<fabric.FabricObject> = {}) {
  const p = new fabric.Path(PATHS[d], props as fabric.TOptions<fabric.PathProps>)
  p.set({ scaleX: w / p.width, scaleY: h / p.height })
  return p
}

export async function construir(el: El, W: number, H: number, tinta = "#111111"): Promise<fabric.FabricObject> {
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
    default:
      // tipo novo ainda não suportado: objeto vazio invisível
      return new fabric.Rect({ width: 1, height: 1, visible: false })
  }
}

export async function montarModelo(alvo: fabric.StaticCanvas, m: Modelo, W: number, H: number) {
  if (alvo.destroyed || alvo.disposed) return
  alvo.clear()
  alvo.backgroundColor = m.bg
  for (const el of m.els) {
    const o = await construir(el, W, H)
    // o canvas pode ter sido descartado enquanto esperávamos (troca rápida / StrictMode)
    if (alvo.destroyed || alvo.disposed) return
    alvo.add(o)
  }
}

export function vazia(json: string | null) {
  if (!json) return true
  try {
    return (JSON.parse(json).objects ?? []).length === 0
  } catch {
    return true
  }
}

// prévias das formas (viewBox 0 0 40 30)
/** prévia (viewBox 0 0 40 30) de uma forma de PATHS, ajustada para caber */
export function previaPath(id: string) {
  const d = (PATHS as Record<string, string>)[id]
  if (!d) return ""
  return `<g transform="translate(6 2) scale(0.28 0.26)"><path d="${d}"/></g>`
}

export const PREV_FORMAS: Record<string, string> = {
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
