/**
 * Validação de segurança para o que entra no editor vindo de fora:
 * arquivos de projeto (.json), trabalho salvo no navegador (localStorage)
 * e imagens enviadas/coladas.
 */

/** tamanho máximo de um arquivo de projeto .json */
export const MAX_PROJETO_BYTES = 30 * 1024 * 1024
/** tamanho máximo de uma página serializada (JSON) */
const MAX_PAGINA_CHARS = 20 * 1024 * 1024
/** limite de objetos por página (evita travar o navegador) */
const MAX_OBJETOS = 2000
const MAX_PROFUNDIDADE = 12

/** imagens aceitas no upload/colar (SVG fica de fora: pode conter scripts) */
export const TIPOS_IMAGEM = ["image/png", "image/jpeg", "image/webp", "image/gif"] as const
export const ACCEPT_IMAGEM = TIPOS_IMAGEM.join(",")
export const MAX_IMAGEM_BYTES = 20 * 1024 * 1024

export function imagemPermitida(arq: Blob): string | null {
  if (!(TIPOS_IMAGEM as readonly string[]).includes(arq.type)) return "Use imagens PNG, JPG, WEBP ou GIF."
  if (arq.size > MAX_IMAGEM_BYTES) return "Imagem muito grande (máximo 20 MB)."
  return null
}

/** tipos de objeto do fabric.js que o editor cria */
const TIPOS_OBJETO = new Set(
  [
    "rect", "circle", "ellipse", "triangle", "line", "polyline", "polygon", "path",
    "text", "i-text", "itext", "textbox", "fabrictext",
    "image", "fabricimage", "group",
  ].map((t) => t.toLowerCase()),
)

/** só imagens embutidas no próprio arquivo (nada de URL externa, javascript: etc.) */
const SRC_OK = /^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=\s]+$/i

class Invalido extends Error {}

function checarSrc(v: unknown) {
  if (v === undefined || v === null || v === "") return
  if (typeof v !== "string" || !SRC_OK.test(v)) throw new Invalido("imagem com origem não permitida")
}

/** preenchimento/contorno: cor (string), degradê ou padrão com imagem embutida */
function checarPintura(v: unknown) {
  if (v === undefined || v === null || typeof v === "string") return
  if (typeof v !== "object") throw new Invalido("pintura inválida")
  const p = v as Record<string, unknown>
  if (p.type === "pattern" || "source" in p) checarSrc(p.source)
}

function checarObjeto(o: unknown, prof: number, cont: { n: number }) {
  if (prof > MAX_PROFUNDIDADE) throw new Invalido("aninhamento excessivo")
  if (!o || typeof o !== "object" || Array.isArray(o)) throw new Invalido("objeto inválido")
  if (++cont.n > MAX_OBJETOS) throw new Invalido("objetos demais")
  const ob = o as Record<string, unknown>
  const tipo = String(ob.type ?? "").toLowerCase()
  if (!TIPOS_OBJETO.has(tipo)) throw new Invalido(`tipo não permitido: ${tipo}`)
  if (tipo === "image" || tipo === "fabricimage") checarSrc(ob.src)
  else if ("src" in ob) throw new Invalido("src inesperado")
  checarPintura(ob.fill)
  checarPintura(ob.stroke)
  if (ob.clipPath) checarObjeto(ob.clipPath, prof + 1, cont)
  if (ob.objects !== undefined) {
    if (!Array.isArray(ob.objects)) throw new Invalido("lista de objetos inválida")
    ob.objects.forEach((f) => checarObjeto(f, prof + 1, cont))
  }
}

/**
 * Confere uma página serializada. Devolve o JSON se estiver ok,
 * ou lança erro se tiver algo que o editor não cria (URLs externas, tipos estranhos...).
 */
export function validarPagina(json: unknown): string | null {
  if (json === null || json === undefined) return null
  if (typeof json !== "string" || json.length > MAX_PAGINA_CHARS) throw new Invalido("página inválida")
  const d = JSON.parse(json) as Record<string, unknown>
  if (!d || typeof d !== "object" || Array.isArray(d)) throw new Invalido("página inválida")
  const objs = d.objects ?? []
  if (!Array.isArray(objs)) throw new Invalido("página inválida")
  const cont = { n: 0 }
  objs.forEach((o) => checarObjeto(o, 0, cont))
  checarPintura(d.background)
  for (const k of ["backgroundImage", "overlayImage", "clipPath"]) if (d[k]) checarObjeto(d[k], 0, cont)
  return json
}

/** versão tolerante: devolve null se a página for inválida (usada no localStorage) */
export function paginaSegura(json: unknown): string | null {
  try {
    return validarPagina(json)
  } catch {
    return null
  }
}
