// Formatos, fontes, formas e modelos prontos do editor.
// Coordenadas dos modelos em porcentagem: x e w da LARGURA, y e h da ALTURA;
// size, r, sw e rx em porcentagem da ALTURA.

import { ICONES } from "./icones"

export { ICONES, GRUPOS_ICONES } from "./icones"

export type FormatoId = "cartao" | "folheto10x14" | "folheto14x20"
export type Lado = "frente" | "verso"

export const DPI = 300
export const mmParaPx = (mm: number) => Math.round((mm / 25.4) * DPI)
export const MARGEM_MM = 3

export const FORMATOS: Record<FormatoId, { nome: string; medida: string; mmW: number; mmH: number; tipo: "cartao" | "folheto" }> = {
  cartao: { nome: "Cartão de visita", medida: "9 x 5 cm", mmW: 90, mmH: 50, tipo: "cartao" },
  folheto10x14: { nome: "Folheto", medida: "10 x 14 cm", mmW: 100, mmH: 140, tipo: "folheto" },
  folheto14x20: { nome: "Folheto", medida: "14 x 20 cm", mmW: 140, mmH: 200, tipo: "folheto" },
}

// ---------- fontes ----------
const IW = "ital,wght@0,400;0,700;1,400;1,700"
const FONTES_GOOGLE: Record<string, string> = {
  Montserrat: IW, Poppins: IW, Roboto: IW, "Open Sans": IW, Lato: IW, Raleway: IW, Nunito: IW, Quicksand: "wght@400;700",
  "Josefin Sans": IW, Rubik: IW, Kanit: IW, Inter: "wght@400;700", Fredoka: "wght@400;700", Comfortaa: "wght@400;700",
  Oswald: "wght@400;700", "Bebas Neue": "", Anton: "", "Archivo Black": "", "Barlow Condensed": IW, Righteous: "", "Abril Fatface": "",
  Bungee: "", "Alfa Slab One": "", "Baloo 2": "wght@400;700",
  "Playfair Display": IW, Lora: IW, Merriweather: IW, "Cormorant Garamond": IW, Cinzel: "wght@400;700", "Libre Baskerville": "ital,wght@0,400;0,700;1,400",
  Pacifico: "", "Dancing Script": "wght@400;700", "Great Vibes": "", Lobster: "", Satisfy: "", Caveat: "wght@400;700", "Permanent Marker": "", Allura: "",
  Sacramento: "",
}

export const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?" +
  Object.entries(FONTES_GOOGLE)
    .map(([f, v]) => "family=" + f.replace(/ /g, "+") + (v ? ":" + v : ""))
    .join("&") +
  "&display=swap"

export const GRUPOS_FONTES: { nome: string; fontes: string[] }[] = [
  { nome: "Sem serifa", fontes: ["Montserrat", "Poppins", "Roboto", "Open Sans", "Lato", "Raleway", "Nunito", "Quicksand", "Josefin Sans", "Rubik", "Kanit", "Inter", "Fredoka", "Comfortaa", "Arial"] },
  { nome: "Impacto e títulos", fontes: ["Oswald", "Bebas Neue", "Anton", "Archivo Black", "Barlow Condensed", "Righteous", "Abril Fatface", "Bungee", "Alfa Slab One", "Baloo 2"] },
  { nome: "Com serifa (elegantes)", fontes: ["Playfair Display", "Lora", "Merriweather", "Cormorant Garamond", "Cinzel", "Libre Baskerville", "Georgia"] },
  { nome: "Manuscritas", fontes: ["Pacifico", "Dancing Script", "Great Vibes", "Lobster", "Satisfy", "Caveat", "Permanent Marker", "Allura", "Sacramento"] },
]
export const FONTES = GRUPOS_FONTES.flatMap((g) => g.fontes)

export const CORES = [
  "#1a2744", "#F5D000", "#ffffff", "#111111", "#6b7280", "#d4a937",
  "#b3191f", "#ff5a5f", "#f97316", "#0f3d2e", "#16a34a", "#7ee2a8",
  "#1d4ed8", "#38bdf8", "#7c3aed", "#ec4899", "#fde68a", "#f5f5f4",
  "#fbe9ef", "#8a2b52", "#fff7ed", "#9a3412", "#0f172a", "#22d3ee",
  "#e11d48", "#db2777", "#a855f7", "#4c1d95", "#0d9488", "#14b8a6",
  "#84cc16", "#facc15", "#f59e0b", "#0ea5e9", "#c9a75a", "#78350f",
]

export function iconeSvg(id: string, cor: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONES[id]?.svg ?? ""}</svg>`
}

// ---------- formas desenhadas (caixa 0–100) ----------
export const PATHS = {
  onda: "M0,45 C15,20 35,20 50,42 C65,64 85,66 100,38 L100,100 L0,100 Z",
  onda2: "M0,60 C20,35 40,80 60,55 C75,38 90,45 100,50 L100,100 L0,100 Z",
  mancha: "M55,4 C80,8 98,30 94,56 C90,82 66,98 42,94 C18,90 2,70 6,44 C10,18 30,0 55,4 Z",
  balao: "M8,8 H92 A6,6 0 0 1 98,14 V62 A6,6 0 0 1 92,68 H40 L22,90 L26,68 H8 A6,6 0 0 1 2,62 V14 A6,6 0 0 1 8,8 Z",
  etiqueta: "M2,20 H70 L98,50 L70,80 H2 Z",
  seta: "M2,38 H62 V18 L98,50 L62,82 V62 H2 Z",
  faixa: "M0,0 H100 L90,50 L100,100 H0 L10,50 Z",
  coracao: "M50,92 C20,70 2,52 2,30 C2,14 14,4 28,4 C38,4 46,10 50,18 C54,10 62,4 72,4 C86,4 98,14 98,30 C98,52 80,70 50,92 Z",
  // canto arredondado (quarto de círculo) — use flipX/flipY para os outros cantos
  canto: "M0,0 L100,0 C100,55 55,100 0,100 Z",
  // pincelada irregular para destacar títulos
  pincel: "M3,34 C22,18 62,14 97,24 C100,42 98,62 95,74 C62,86 28,88 5,78 C0,64 0,48 3,34 Z",
  folha: "M0,100 C0,42 42,0 100,0 C100,58 58,100 0,100 Z",
  gota: "M50,0 C64,24 92,46 92,68 C92,88 74,100 50,100 C26,100 8,88 8,68 C8,46 36,24 50,0 Z",
  serrilha: "M0,30 L5,0 L10,30 L15,0 L20,30 L25,0 L30,30 L35,0 L40,30 L45,0 L50,30 L55,0 L60,30 L65,0 L70,30 L75,0 L80,30 L85,0 L90,30 L95,0 L100,30 L100,100 L0,100 Z",
  blob: "M48,2 C70,0 92,14 97,38 C102,62 88,90 62,97 C38,104 10,92 4,66 C-2,40 22,4 48,2 Z",
}

export type El =
  | { t: "text"; text: string; x: number; y: number; w: number; size: number; font: string; color: string; bold?: boolean; italic?: boolean; align?: "left" | "center" | "right"; lh?: number; cs?: number }
  | { t: "rect"; x: number; y: number; w: number; h: number; fill: string; grad?: [string, string]; gdir?: "v" | "h" | "d"; rx?: number; stroke?: string; sw?: number; opacity?: number; dash?: boolean }
  | { t: "circle"; x: number; y: number; r: number; fill: string; grad?: [string, string]; stroke?: string; sw?: number; opacity?: number; dash?: boolean }
  | { t: "line"; x1: number; y1: number; x2: number; y2: number; stroke: string; sw: number; dash?: boolean }
  | { t: "icon"; icon: string; x: number; y: number; size: number; color: string; opacity?: number }
  | { t: "poly"; pts: [number, number][]; fill: string; opacity?: number }
  | { t: "path"; d: keyof typeof PATHS; x: number; y: number; w: number; h: number; fill: string; grad?: [string, string]; opacity?: number; flipX?: boolean; flipY?: boolean }
  | { t: "burst"; x: number; y: number; r: number; n?: number; inner?: number; fill: string; opacity?: number }

export type Modelo = { id: string; nome: string; tipo: "cartao" | "folheto"; lado: Lado; bg: string; els: El[] }

// ---------- atalhos para montar modelos ----------
const T = (text: string, x: number, y: number, w: number, size: number, font: string, color: string, o: Partial<Extract<El, { t: "text" }>> = {}): El => ({ t: "text", text, x, y, w, size, font, color, ...o })
const contatos = (x: number, ys: number[], cor: string, texto: string, size = 4.6, font = "Montserrat", w = 55): El[] => {
  const itens: [string, string][] = [
    ["whatsapp", "(19) 99999-9999"],
    ["mail", "contato@seuemail.com"],
    ["pin", "Rua Exemplo, 123 · Sua cidade - UF"],
  ]
  return itens.slice(0, ys.length).flatMap(([icon, txt], i) => [
    { t: "icon", icon, x, y: ys[i], size, color: cor } as El,
    T(txt, x + 5, ys[i] - 0.3, w, size, font, texto),
  ])
}
const contatosF = (x: number, ys: number[], cor: string, texto: string, size = 2.4, font = "Montserrat"): El[] =>
  [["whatsapp", "(19) 99999-9999"], ["instagram", "@seuinstagram"], ["pin", "Rua Exemplo, 123 · Sua cidade - UF"]]
    .slice(0, ys.length)
    .flatMap(([icon, txt], i) => [
      { t: "icon", icon, x, y: ys[i], size, color: cor } as El,
      T(txt, x + 6, ys[i] - 0.2, 80, size, font, texto),
    ])

// textos de exemplo (placeholders) usados nos modelos
const TEL = "(19) 99999-9999"
const EMAIL = "contato@seuemail.com"
const INSTA = "@seuinstagram"
const END = "Rua Exemplo, 123 · Sua cidade - UF"
// uma linha de contato no CARTÃO: ícone + texto
const L = (icon: string, txt: string, x: number, y: number, corIc: string, corTx: string, size = 4.6, font = "Montserrat", w = 55, o: Partial<Extract<El, { t: "text" }>> = {}): El[] => [
  { t: "icon", icon, x, y, size, color: corIc },
  T(txt, x + size * 1.1, y - 0.3, w, size, font, corTx, o),
]
// lista com marcador (ícone) — usada em folhetos
const lista = (itens: string[], x: number, y0: number, passo: number, icon: string, corIc: string, corTx: string, size: number, font: string, w = 70, bold = false): El[] =>
  itens.flatMap((s, i) => [
    { t: "icon", icon, x, y: y0 + i * passo, size: size * 1.05, color: corIc } as El,
    T(s, x + size * 2.9, y0 + i * passo - 0.1, w, size, font, corTx, { bold }),
  ])
// linha de cardápio / tabela: nome à esquerda, preço à direita, pontilhado embaixo
const precos = (itens: [string, string][], x: number, y0: number, passo: number, w: number, size: number, font: string, corN: string, corP: string, corL: string): El[] =>
  itens.flatMap(([n, p], i) => [
    T(n, x, y0 + i * passo, w * 0.7, size, font, corN),
    T(p, x + w * 0.62, y0 + i * passo, w * 0.38, size, font, corP, { bold: true, align: "right" }),
    { t: "line", x1: x, y1: y0 + i * passo + size * 1.55, x2: x + w, y2: y0 + i * passo + size * 1.55, stroke: corL, sw: 0.1, dash: true } as El,
  ])

export const MODELOS: Modelo[] = [
  // ======================= CARTÃO · FRENTE =======================
  {
    id: "c-classico", nome: "Clássico", tipo: "cartao", lado: "frente", bg: "#1a2744",
    els: [
      { t: "rect", x: 0, y: 0, w: 2.5, h: 100, fill: "#F5D000" },
      T("Seu Nome", 8, 18, 70, 11, "Montserrat", "#ffffff", { bold: true }),
      T("Cargo ou profissão", 8, 37, 70, 5.8, "Montserrat", "#F5D000"),
      { t: "line", x1: 8, y1: 52, x2: 18, y2: 52, stroke: "#F5D000", sw: 0.7 },
      ...contatos(8, [62, 74, 86], "#F5D000", "#ffffff"),
    ],
  },
  {
    id: "c-minimal", nome: "Minimalista", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      T("Seu Nome", 10, 24, 80, 11, "Playfair Display", "#111111", { align: "center" }),
      T("CARGO OU PROFISSÃO", 10, 44, 80, 4.8, "Montserrat", "#6b7280", { align: "center", cs: 200 }),
      { t: "line", x1: 45, y1: 57, x2: 55, y2: 57, stroke: "#111111", sw: 0.4 },
      T("(19) 99999-9999  ·  contato@seuemail.com", 5, 67, 90, 4.8, "Montserrat", "#111111", { align: "center" }),
      T("@seuinstagram", 10, 78, 80, 4.8, "Montserrat", "#6b7280", { align: "center" }),
    ],
  },
  {
    id: "c-moderno", nome: "Moderno", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      { t: "rect", x: 64, y: 0, w: 36, h: 100, fill: "#0f3d2e" },
      { t: "circle", x: 82, y: 50, r: 20, fill: "#7ee2a8" },
      T("LOGO", 72, 44, 20, 7, "Poppins", "#0f3d2e", { bold: true, align: "center" }),
      T("Seu Nome", 7, 17, 54, 9.5, "Poppins", "#0f3d2e", { bold: true }),
      T("Cargo ou profissão", 7, 34, 54, 5, "Poppins", "#16a34a"),
      ...contatos(7, [58, 70, 82], "#0f3d2e", "#222222", 4.6, "Poppins"),
    ],
  },
  {
    id: "c-elegante", nome: "Elegante", tipo: "cartao", lado: "frente", bg: "#111111",
    els: [
      { t: "rect", x: 4, y: 7, w: 92, h: 86, fill: "transparent", stroke: "#d4a937", sw: 0.5 },
      T("Seu Nome", 10, 24, 80, 11, "Playfair Display", "#d4a937", { align: "center" }),
      T("Cargo ou profissão", 10, 45, 80, 5, "Playfair Display", "#f5f5f4", { italic: true, align: "center" }),
      { t: "line", x1: 44, y1: 58, x2: 56, y2: 58, stroke: "#d4a937", sw: 0.4 },
      T("(19) 99999-9999", 10, 65, 80, 4.8, "Montserrat", "#f5f5f4", { align: "center" }),
      T("contato@seuemail.com", 10, 75, 80, 4.8, "Montserrat", "#f5f5f4", { align: "center" }),
    ],
  },
  {
    id: "c-vibrante", nome: "Vibrante", tipo: "cartao", lado: "frente", bg: "#ff5a5f",
    els: [
      { t: "circle", x: 95, y: 5, r: 38, fill: "#ffffff", opacity: 0.15 },
      { t: "circle", x: 3, y: 100, r: 26, fill: "#ffffff", opacity: 0.15 },
      T("SEU NOME", 8, 18, 80, 14, "Bebas Neue", "#ffffff"),
      T("Cargo ou profissão", 8, 42, 80, 5.5, "Poppins", "#ffffff"),
      ...contatos(8, [60, 72, 84], "#ffffff", "#ffffff", 4.6, "Poppins"),
    ],
  },
  {
    id: "c-amarelo", nome: "Destaque amarelo", tipo: "cartao", lado: "frente", bg: "#F5D000",
    els: [
      { t: "rect", x: 0, y: 76, w: 100, h: 24, fill: "#1a2744" },
      T("Seu Nome", 7, 15, 86, 11, "Oswald", "#1a2744", { bold: true }),
      T("Cargo ou profissão", 7, 37, 86, 5.5, "Oswald", "#1a2744"),
      T("@seuinstagram", 7, 55, 86, 4.6, "Montserrat", "#1a2744"),
      { t: "icon", icon: "whatsapp", x: 7, y: 84, size: 4.6, color: "#F5D000" },
      T("(19) 99999-9999", 12, 83.7, 35, 4.6, "Montserrat", "#ffffff"),
      { t: "icon", icon: "mail", x: 47, y: 84, size: 4.6, color: "#F5D000" },
      T("contato@seuemail.com", 52, 83.7, 45, 4.6, "Montserrat", "#ffffff"),
    ],
  },
  {
    id: "c-beleza", nome: "Beleza e estética", tipo: "cartao", lado: "frente", bg: "#fbe9ef",
    els: [
      { t: "path", d: "mancha", x: 60, y: -30, w: 52, h: 110, fill: "#f4a6c0", opacity: 0.55 },
      { t: "path", d: "mancha", x: -12, y: 70, w: 30, h: 60, fill: "#f4a6c0", opacity: 0.35 },
      { t: "icon", icon: "flower", x: 78, y: 18, size: 14, color: "#8a2b52" },
      T("Seu Nome", 8, 16, 62, 15, "Great Vibes", "#8a2b52"),
      T("DESIGN DE SOBRANCELHAS · ESTÉTICA", 8, 44, 62, 4.4, "Montserrat", "#8a2b52", { cs: 120 }),
      ...contatos(8, [62, 73, 84], "#8a2b52", "#5b1d37", 4.6),
    ],
  },
  {
    id: "c-mecanica", nome: "Mecânica e auto", tipo: "cartao", lado: "frente", bg: "#151515",
    els: [
      { t: "poly", pts: [[62, 0], [100, 0], [100, 100], [48, 100]], fill: "#f97316" },
      { t: "icon", icon: "wrench", x: 73, y: 30, size: 36, color: "#151515" },
      T("SEU NOME", 7, 15, 50, 12, "Anton", "#ffffff"),
      T("Mecânica em geral", 7, 37, 50, 5.4, "Barlow Condensed", "#f97316", { bold: true }),
      ...contatos(7, [58, 70, 82], "#f97316", "#ffffff", 5.2, "Barlow Condensed", 42),
    ],
  },
  {
    id: "c-advocacia", nome: "Advocacia e consultoria", tipo: "cartao", lado: "frente", bg: "#0e1f3a",
    els: [
      { t: "line", x1: 8, y1: 12, x2: 92, y2: 12, stroke: "#c9a75a", sw: 0.35 },
      { t: "line", x1: 8, y1: 88, x2: 92, y2: 88, stroke: "#c9a75a", sw: 0.35 },
      { t: "icon", icon: "shield", x: 46.5, y: 19, size: 9, color: "#c9a75a" },
      T("Dr. Seu Nome", 8, 33, 84, 10, "Cormorant Garamond", "#f5f0e6", { bold: true, align: "center" }),
      T("ADVOGADO · OAB/UF 000.000", 8, 52, 84, 4.4, "Montserrat", "#c9a75a", { align: "center", cs: 150 }),
      T("(19) 99999-9999  ·  contato@seuemail.com", 5, 70, 90, 4.6, "Montserrat", "#f5f0e6", { align: "center" }),
    ],
  },
  {
    id: "c-saude", nome: "Saúde e clínicas", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      { t: "path", d: "onda", x: 0, y: 62, w: 100, h: 40, fill: "#38bdf8", grad: ["#38bdf8", "#1d4ed8"] },
      { t: "icon", icon: "pulse", x: 80, y: 12, size: 12, color: "#1d4ed8" },
      T("Dra. Seu Nome", 7, 14, 70, 10, "Nunito", "#0f3a68", { bold: true }),
      T("Especialidade · CRM 000000", 7, 33, 70, 5, "Nunito", "#1d4ed8"),
      { t: "icon", icon: "whatsapp", x: 7, y: 50, size: 4.6, color: "#1d4ed8" },
      T("(19) 99999-9999", 12, 49.7, 50, 4.6, "Nunito", "#0f3a68"),
      T("Rua Exemplo, 123 · Sua cidade - UF", 7, 84, 86, 4.6, "Nunito", "#ffffff", { bold: true }),
    ],
  },
  {
    id: "c-construcao", nome: "Construção e reformas", tipo: "cartao", lado: "frente", bg: "#F5D000",
    els: [
      { t: "poly", pts: [[0, 80], [100, 62], [100, 100], [0, 100]], fill: "#111111" },
      { t: "line", x1: 0, y1: 76, x2: 100, y2: 58, stroke: "#ffffff", sw: 0.6 },
      { t: "icon", icon: "hammer", x: 80, y: 10, size: 14, color: "#111111" },
      T("SEU NOME", 7, 12, 70, 12, "Archivo Black", "#111111"),
      T("Construção · Reformas · Acabamentos", 7, 33, 75, 5, "Roboto", "#111111", { bold: true }),
      ...L("whatsapp", TEL, 7, 48, "#111111", "#111111", 4.8, "Roboto", 50, { bold: true }),
      ...L("mail", EMAIL, 7, 59, "#111111", "#111111", 4.6, "Roboto", 50),
      T("Orçamento sem compromisso", 7, 85, 60, 4.6, "Roboto", "#F5D000", { bold: true }),
    ],
  },
  {
    id: "c-restaurante", nome: "Restaurante e comida", tipo: "cartao", lado: "frente", bg: "#7f1d1d",
    els: [
      { t: "circle", x: 84, y: 50, r: 36, fill: "#fef3c7" },
      { t: "icon", icon: "utensils", x: 76.5, y: 36, size: 28, color: "#7f1d1d" },
      T("Nome do Restaurante", 7, 16, 56, 11, "Lobster", "#fef3c7"),
      T("Comida caseira · Marmitex · Delivery", 7, 42, 56, 4.6, "Raleway", "#fde68a", { bold: true }),
      ...contatos(7, [62, 74], "#fde68a", "#fef3c7", 4.6, "Raleway", 50),
    ],
  },
  {
    id: "c-tecnologia", nome: "Tecnologia", tipo: "cartao", lado: "frente", bg: "#0f172a",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#0f172a", grad: ["#0f172a", "#1e3a5f"], gdir: "d" },
      { t: "circle", x: 92, y: 14, r: 30, fill: "transparent", stroke: "#22d3ee", sw: 0.4, opacity: 0.6 },
      { t: "circle", x: 92, y: 14, r: 20, fill: "transparent", stroke: "#22d3ee", sw: 0.4, opacity: 0.4 },
      { t: "icon", icon: "laptop", x: 8, y: 12, size: 9, color: "#22d3ee" },
      T("Seu Nome", 8, 32, 70, 10, "Rubik", "#ffffff", { bold: true }),
      T("Desenvolvedor · Suporte de TI", 8, 50, 70, 5, "Rubik", "#22d3ee"),
      ...contatos(8, [68, 80], "#22d3ee", "#e2e8f0", 4.6, "Rubik"),
    ],
  },
  {
    id: "c-eletrica", nome: "Elétrica", tipo: "cartao", lado: "frente", bg: "#1d4ed8",
    els: [
      { t: "icon", icon: "zap", x: 62, y: 2, size: 96, color: "#F5D000", opacity: 0.25 },
      T("SEU NOME", 7, 14, 70, 12, "Kanit", "#ffffff", { bold: true }),
      T("Eletricista residencial e predial", 7, 36, 70, 5.2, "Kanit", "#F5D000"),
      ...contatos(7, [58, 70, 82], "#F5D000", "#ffffff", 4.6, "Kanit"),
    ],
  },
  {
    id: "c-pet", nome: "Pet shop", tipo: "cartao", lado: "frente", bg: "#fff7ed",
    els: [
      { t: "path", d: "mancha", x: 58, y: 8, w: 40, h: 84, fill: "#fdba74" },
      { t: "icon", icon: "paw", x: 69, y: 32, size: 34, color: "#9a3412" },
      T("Nome do Pet Shop", 7, 15, 52, 9.5, "Quicksand", "#9a3412", { bold: true }),
      T("Banho · Tosa · Rações", 7, 34, 52, 5, "Quicksand", "#c2410c", { bold: true }),
      ...contatos(7, [56, 68], "#9a3412", "#431407", 4.6, "Quicksand", 48),
    ],
  },
  {
    id: "c-corporativo", nome: "Corporativo", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 34, h: 100, fill: "#1a2744" },
      { t: "circle", x: 17, y: 42, r: 18, fill: "#ffffff" },
      T("LOGO", 7, 37, 20, 6, "Lato", "#1a2744", { bold: true, align: "center" }),
      T("EMPRESA", 4, 72, 26, 4.4, "Lato", "#ffffff", { align: "center", cs: 200 }),
      T("Seu Nome", 40, 16, 56, 9.5, "Lato", "#1a2744", { bold: true }),
      T("Gerente comercial", 40, 34, 56, 5, "Lato", "#6b7280"),
      ...contatos(40, [56, 68, 80], "#1a2744", "#333333", 4.4, "Lato", 55),
    ],
  },
  {
    id: "c-foto", nome: "Fotografia", tipo: "cartao", lado: "frente", bg: "#111111",
    els: [
      { t: "icon", icon: "camera", x: 45, y: 13, size: 12, color: "#ffffff" },
      T("SEU NOME", 5, 38, 90, 9, "Josefin Sans", "#ffffff", { align: "center", cs: 400 }),
      T("FOTOGRAFIA", 5, 56, 90, 4.4, "Josefin Sans", "#a3a3a3", { align: "center", cs: 600 }),
      T("@seuinstagram  ·  (19) 99999-9999", 5, 78, 90, 4.4, "Josefin Sans", "#d4d4d4", { align: "center" }),
    ],
  },
  {
    id: "c-degrade", nome: "Degradê", tipo: "cartao", lado: "frente", bg: "#0ea5e9",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#0ea5e9", grad: ["#06b6d4", "#1e40af"], gdir: "d" },
      { t: "path", d: "onda2", x: 0, y: 55, w: 100, h: 46, fill: "#ffffff", opacity: 0.12 },
      T("Seu Nome", 8, 18, 84, 11, "Raleway", "#ffffff", { bold: true }),
      T("Cargo ou profissão", 8, 38, 84, 5.4, "Raleway", "#e0f2fe"),
      ...contatos(8, [60, 72, 84], "#ffffff", "#ffffff", 4.6, "Raleway"),
    ],
  },
  // ---------- cartão · frente · modelos por ramo (coloridos) ----------
  {
    id: "c-barbearia", nome: "Barbearia", tipo: "cartao", lado: "frente", bg: "#141414",
    els: [
      { t: "rect", x: 0, y: 0, w: 13, h: 100, fill: "#f5f5f4" },
      ...[-30, -6, 18, 42, 66, 90, 114].flatMap((y, i) => [
        { t: "poly", pts: [[0, y + 10], [13, y - 8], [13, y + 2], [0, y + 20]], fill: i % 2 ? "#1d4ed8" : "#dc2626" } as El,
      ]),
      { t: "rect", x: 13, y: 0, w: 0.8, h: 100, fill: "#c9a75a" },
      { t: "icon", icon: "scissors", x: 84, y: 12, size: 11, color: "#c9a75a" },
      T("BARBEARIA", 21, 13, 50, 4.4, "Montserrat", "#c9a75a", { bold: true, cs: 300 }),
      T("SEU NOME", 21, 21, 60, 16, "Bebas Neue", "#ffffff"),
      T("Corte · Barba · Sobrancelha", 21, 43, 70, 5, "Montserrat", "#d4d4d4"),
      ...contatos(21, [61, 72, 83], "#c9a75a", "#ffffff", 4.6),
    ],
  },
  {
    id: "c-salao", nome: "Salão de beleza", tipo: "cartao", lado: "frente", bg: "#4a1942",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#4a1942", grad: ["#3b0f35", "#9d3a6b"], gdir: "d" },
      { t: "circle", x: 86, y: 50, r: 40, fill: "#f4a6c0", opacity: 0.16 },
      { t: "circle", x: 86, y: 50, r: 27, fill: "transparent", stroke: "#f3c1a9", sw: 0.5 },
      { t: "icon", icon: "scissors", x: 79, y: 37, size: 26, color: "#f3c1a9" },
      T("Nome do Salão", 7, 14, 62, 11, "Playfair Display", "#f7d6c4", { italic: true }),
      T("CABELO · UNHAS · MAQUIAGEM", 7, 37, 62, 4.4, "Montserrat", "#f3c1a9", { cs: 150 }),
      { t: "line", x1: 7, y1: 50, x2: 17, y2: 50, stroke: "#f3c1a9", sw: 0.5 },
      ...contatos(7, [60, 71, 82], "#f3c1a9", "#ffffff", 4.6, "Montserrat", 52),
    ],
  },
  {
    id: "c-manicure", nome: "Manicure e nail designer", tipo: "cartao", lado: "frente", bg: "#fdf2f8",
    els: [
      { t: "path", d: "pincel", x: 4, y: 10, w: 58, h: 34, fill: "#f9a8d4", opacity: 0.7 },
      ...[["#ec4899", 22], ["#a855f7", 50], ["#fb7185", 78]].flatMap(([c, y]) => [
        { t: "circle", x: 85, y: y as number, r: 11, fill: c as string } as El,
        { t: "circle", x: 82.5, y: (y as number) - 3.5, r: 3, fill: "#ffffff", opacity: 0.55 } as El,
      ]),
      T("Seu Nome", 8, 14, 58, 14, "Dancing Script", "#831843", { bold: true }),
      T("Manicure · Pedicure · Nail designer", 8, 45, 64, 4.6, "Montserrat", "#9d174d", { bold: true }),
      ...L("whatsapp", TEL, 8, 62, "#db2777", "#500724"),
      ...L("instagram", INSTA, 8, 73, "#db2777", "#500724"),
      ...L("calendar", "Atendimento com hora marcada", 8, 84, "#db2777", "#500724"),
    ],
  },
  {
    id: "c-lavarapido", nome: "Lava-rápido", tipo: "cartao", lado: "frente", bg: "#0ea5e9",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#0ea5e9", grad: ["#22d3ee", "#1e3a8a"], gdir: "d" },
      ...[[78, 18, 9], [92, 40, 6], [70, 76, 12], [90, 86, 5], [56, 12, 4]].map(([x, y, r]) => ({ t: "circle", x, y, r, fill: "#ffffff", opacity: 0.18, stroke: "#ffffff", sw: 0.4 }) as El),
      { t: "icon", icon: "car", x: 66, y: 32, size: 34, color: "#ffffff" },
      { t: "icon", icon: "droplet", x: 7, y: 12, size: 8, color: "#ffffff" },
      T("Nome do Lava-Rápido", 7, 26, 60, 9, "Righteous", "#ffffff"),
      T("Lavagem completa · Polimento · Higienização", 7, 44, 56, 3.8, "Montserrat", "#e0f2fe", { bold: true }),
      ...contatos(7, [63, 74, 85], "#ffffff", "#ffffff", 4.5, "Montserrat", 52),
    ],
  },
  {
    id: "c-autoeletrica", nome: "Auto elétrica", tipo: "cartao", lado: "frente", bg: "#facc15",
    els: [
      { t: "poly", pts: [[70, 0], [100, 0], [100, 100], [56, 100]], fill: "#111111" },
      { t: "poly", pts: [[66, 0], [69, 0], [55, 100], [52, 100]], fill: "#111111" },
      { t: "icon", icon: "zap", x: 74, y: 24, size: 30, color: "#facc15" },
      { t: "icon", icon: "car", x: 76.5, y: 60, size: 16, color: "#ffffff" },
      T("AUTO ELÉTRICA", 7, 12, 60, 10, "Archivo Black", "#111111"),
      T("Nome da Oficina", 7, 31, 50, 5.6, "Montserrat", "#111111", { bold: true }),
      T("Bateria · Alternador · Injeção · Som", 7, 43, 52, 4.4, "Montserrat", "#3f3f46"),
      ...contatos(7, [63, 74, 85], "#111111", "#111111", 4.5, "Montserrat", 48),
    ],
  },
  {
    id: "c-encanador", nome: "Encanador e hidráulica", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      { t: "path", d: "onda", x: 0, y: 70, w: 100, h: 32, fill: "#0284c7", grad: ["#38bdf8", "#075985"], opacity: 0.25 },
      { t: "path", d: "gota", x: 71, y: 10, w: 23, h: 78, fill: "#0284c7", grad: ["#38bdf8", "#075985"] },
      { t: "icon", icon: "wrench", x: 76.5, y: 46, size: 22, color: "#ffffff" },
      T("Seu Nome", 7, 12, 60, 10, "Poppins", "#0c4a6e", { bold: true }),
      T("Encanador · Hidráulica", 7, 31, 60, 5.4, "Poppins", "#0284c7", { bold: true }),
      T("Vazamentos · Desentupimento · Instalações", 7, 44, 60, 4.3, "Poppins", "#334155"),
      ...contatos(7, [62, 73, 84], "#0284c7", "#0f172a", 4.5, "Poppins", 55),
    ],
  },
  {
    id: "c-marido", nome: "Marido de aluguel", tipo: "cartao", lado: "frente", bg: "#0f766e",
    els: [
      { t: "rect", x: 0, y: 74, w: 100, h: 26, fill: "#f97316" },
      ...[["hammer", 74, 12], ["wrench", 88, 12], ["zap", 74, 40], ["brush", 88, 40]].flatMap(([ic, x, y]) => [
        { t: "circle", x: x as number, y: (y as number) + 10, r: 10.5, fill: "#ffffff" } as El,
        { t: "icon", icon: ic as string, x: (x as number) - 3.3, y: (y as number) + 4, size: 12, color: "#0f766e" } as El,
      ]),
      T("MARIDO DE ALUGUEL", 7, 11, 62, 11, "Bebas Neue", "#ffffff"),
      T("Seu Nome", 7, 29, 60, 6.4, "Montserrat", "#fde68a", { bold: true }),
      T("Reparos · Elétrica · Hidráulica · Montagem de móveis", 7, 45, 56, 4.3, "Montserrat", "#ccfbf1", { lh: 1.3 }),
      ...L("whatsapp", TEL, 7, 83, "#ffffff", "#ffffff", 5, "Montserrat", 40, { bold: true }),
      ...L("instagram", INSTA, 52, 83, "#ffffff", "#ffffff", 5, "Montserrat", 42),
    ],
  },
  {
    id: "c-contador", nome: "Contabilidade", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      { t: "rect", x: 72, y: 0, w: 28, h: 100, fill: "#059669", grad: ["#10b981", "#064e3b"], gdir: "v" },
      { t: "circle", x: 72, y: 50, r: 13, fill: "#ffffff" },
      { t: "icon", icon: "briefcase", x: 68, y: 42.5, size: 15, color: "#059669" },
      { t: "icon", icon: "percent", x: 86, y: 12, size: 9, color: "#a7f3d0" },
      T("Seu Nome", 7, 13, 58, 9.5, "Montserrat", "#064e3b", { bold: true }),
      T("Contador · CRC-UF 000000/O-0", 7, 31, 58, 4.6, "Montserrat", "#059669", { bold: true }),
      T("Abertura de empresas · MEI · IR", 7, 42, 56, 4.4, "Montserrat", "#475569"),
      ...contatos(7, [62, 73, 84], "#059669", "#1e293b", 4.5, "Montserrat", 50),
    ],
  },
  {
    id: "c-corretor", nome: "Corretor de imóveis", tipo: "cartao", lado: "frente", bg: "#1e293b",
    els: [
      { t: "poly", pts: [[74, 46], [86, 30], [98, 46]], fill: "#f59e0b" },
      { t: "rect", x: 77, y: 46, w: 18, h: 34, fill: "#f59e0b" },
      { t: "rect", x: 83.5, y: 60, w: 5, h: 20, fill: "#1e293b" },
      { t: "rect", x: 0, y: 94, w: 100, h: 6, fill: "#f59e0b", grad: ["#f59e0b", "#ef4444"], gdir: "h" },
      T("Seu Nome", 7, 12, 64, 10, "Montserrat", "#ffffff", { bold: true }),
      T("Corretor de imóveis · CRECI 000000-F", 7, 31, 64, 4.6, "Montserrat", "#fbbf24", { bold: true }),
      T("Compra · Venda · Locação", 7, 42, 64, 4.5, "Montserrat", "#cbd5e1"),
      ...contatos(7, [60, 71, 82], "#fbbf24", "#f1f5f9", 4.5, "Montserrat", 55),
    ],
  },
  {
    id: "c-dentista", nome: "Odontologia", tipo: "cartao", lado: "frente", bg: "#f0fdfa",
    els: [
      { t: "path", d: "blob", x: 62, y: -14, w: 46, h: 96, fill: "#99f6e4", opacity: 0.8 },
      { t: "path", d: "blob", x: 80, y: 62, w: 28, h: 50, fill: "#2dd4bf", opacity: 0.5 },
      { t: "circle", x: 82, y: 38, r: 16, fill: "#ffffff" },
      { t: "icon", icon: "smile", x: 77.3, y: 29.5, size: 17, color: "#0d9488" },
      T("Dra. Seu Nome", 7, 13, 62, 10, "Nunito", "#134e4a", { bold: true }),
      T("Cirurgiã-dentista · CRO-UF 00000", 7, 32, 62, 4.6, "Nunito", "#0d9488", { bold: true }),
      T("Clínica geral · Estética · Ortodontia", 7, 43, 62, 4.4, "Nunito", "#334155"),
      ...contatos(7, [62, 73, 84], "#0d9488", "#134e4a", 4.5, "Nunito", 55),
    ],
  },
  {
    id: "c-psicologo", nome: "Psicologia", tipo: "cartao", lado: "frente", bg: "#f5f3ff",
    els: [
      { t: "path", d: "blob", x: 66, y: 6, w: 40, h: 80, fill: "#c4b5fd", opacity: 0.7 },
      { t: "path", d: "blob", x: 78, y: 52, w: 26, h: 56, fill: "#a7f3d0", opacity: 0.8 },
      { t: "icon", icon: "heart", x: 78, y: 32, size: 16, color: "#6d28d9" },
      T("Seu Nome", 7, 12, 60, 11, "Lora", "#4c1d95", { bold: true }),
      T("Psicóloga · CRP 06/000000", 7, 33, 60, 4.6, "Montserrat", "#6d28d9", { bold: true }),
      T("Atendimento presencial e online", 7, 44, 60, 4.5, "Lora", "#5b21b6", { italic: true }),
      ...contatos(7, [62, 73, 84], "#7c3aed", "#2e1065", 4.5, "Montserrat", 55),
    ],
  },
  {
    id: "c-nutri", nome: "Nutrição", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      { t: "path", d: "folha", x: 68, y: 0, w: 32, h: 100, fill: "#84cc16", grad: ["#a3e635", "#15803d"] },
      { t: "circle", x: 70, y: 86, r: 9, fill: "#fb923c" },
      { t: "icon", icon: "leaf", x: 82, y: 14, size: 14, color: "#ffffff" },
      T("Seu Nome", 7, 12, 60, 10, "Poppins", "#14532d", { bold: true }),
      T("Nutricionista · CRN-3 00000", 7, 31, 58, 4.6, "Poppins", "#65a30d", { bold: true }),
      T("Reeducação alimentar · Esportiva", 7, 42, 58, 4.4, "Poppins", "#475569"),
      ...contatos(7, [62, 73, 84], "#65a30d", "#1f2937", 4.5, "Poppins", 50),
    ],
  },
  {
    id: "c-personal", nome: "Personal trainer e academia", tipo: "cartao", lado: "frente", bg: "#0a0a0a",
    els: [
      { t: "icon", icon: "dumbbell", x: 62, y: 8, size: 84, color: "#a3e635", opacity: 0.16 },
      { t: "poly", pts: [[0, 38], [62, 38], [57, 52], [0, 52]], fill: "#a3e635" },
      T("SEU NOME", 7, 11, 80, 15, "Anton", "#ffffff"),
      T("PERSONAL TRAINER", 7, 39.5, 50, 6.4, "Bebas Neue", "#0a0a0a", { cs: 100 }),
      T("CREF 000000-G/UF", 7, 56, 60, 4.4, "Montserrat", "#a3e635", { bold: true }),
      ...L("whatsapp", TEL, 7, 71, "#a3e635", "#ffffff", 4.6),
      ...L("instagram", INSTA, 7, 82, "#a3e635", "#ffffff", 4.6),
    ],
  },
  {
    id: "c-vet", nome: "Veterinário", tipo: "cartao", lado: "frente", bg: "#ecfeff",
    els: [
      { t: "circle", x: 86, y: 50, r: 46, fill: "#0891b2", grad: ["#22d3ee", "#0e7490"] },
      { t: "icon", icon: "paw", x: 76, y: 30, size: 30, color: "#ffffff" },
      { t: "icon", icon: "paw", x: 60, y: 10, size: 7, color: "#67e8f9" },
      { t: "icon", icon: "paw", x: 64, y: 82, size: 6, color: "#67e8f9" },
      T("Clínica Veterinária", 7, 12, 58, 8.5, "Fredoka", "#155e75", { bold: true }),
      T("Dr. Seu Nome · CRMV-UF 00000", 7, 30, 56, 4.6, "Fredoka", "#0e7490", { bold: true }),
      T("Consultas · Vacinas · Cirurgias", 7, 41, 56, 4.5, "Fredoka", "#334155"),
      ...contatos(7, [62, 73, 84], "#0891b2", "#164e63", 4.5, "Fredoka", 50),
    ],
  },
  {
    id: "c-pizzaria", nome: "Pizzaria", tipo: "cartao", lado: "frente", bg: "#fffbeb",
    els: [
      { t: "rect", x: 0, y: 76, w: 100, h: 24, fill: "#b91c1c" },
      { t: "rect", x: 0, y: 72, w: 33.4, h: 4, fill: "#15803d" },
      { t: "rect", x: 33.3, y: 72, w: 33.4, h: 4, fill: "#ffffff" },
      { t: "rect", x: 66.6, y: 72, w: 33.4, h: 4, fill: "#dc2626" },
      { t: "circle", x: 83, y: 34, r: 22, fill: "#b91c1c" },
      { t: "icon", icon: "pizza", x: 76.5, y: 22, size: 24, color: "#fde68a" },
      T("Nome da Pizzaria", 7, 12, 62, 11, "Lobster", "#b91c1c"),
      T("Pizzas · Calzones · Esfihas", 7, 36, 60, 5, "Montserrat", "#15803d", { bold: true }),
      T("Delivery todos os dias", 7, 48, 60, 4.6, "Montserrat", "#44403c"),
      ...L("whatsapp", TEL, 7, 83.5, "#fde68a", "#ffffff", 5, "Montserrat", 40, { bold: true }),
      ...L("instagram", INSTA, 52, 83.5, "#fde68a", "#ffffff", 5, "Montserrat", 42),
    ],
  },
  {
    id: "c-hamburgueria", nome: "Hamburgueria e lanchonete", tipo: "cartao", lado: "frente", bg: "#111111",
    els: [
      { t: "burst", x: 84, y: 40, r: 30, n: 14, inner: 0.78, fill: "#facc15" },
      { t: "icon", icon: "flame", x: 77.8, y: 26, size: 28, color: "#dc2626" },
      { t: "rect", x: 0, y: 92, w: 100, h: 8, fill: "#dc2626" },
      T("NOME DO BURGER", 7, 12, 66, 12, "Anton", "#facc15"),
      T("Hambúrguer artesanal", 7, 35, 60, 6.4, "Permanent Marker", "#ffffff"),
      ...contatos(7, [56, 67, 78], "#facc15", "#ffffff", 4.6, "Montserrat", 55),
    ],
  },
  {
    id: "c-doceria", nome: "Doceria e confeitaria", tipo: "cartao", lado: "frente", bg: "#fce7f3",
    els: [
      ...Array.from({ length: 11 }, (_, i) => ({ t: "circle", x: i * 10, y: 0, r: 7, fill: "#f472b6" }) as El),
      { t: "rect", x: 0, y: 0, w: 100, h: 3, fill: "#f472b6" },
      { t: "circle", x: 84, y: 54, r: 21, fill: "#ffffff" },
      { t: "icon", icon: "cake", x: 77.5, y: 42, size: 23, color: "#be185d" },
      T("Nome da Doceria", 7, 16, 66, 10, "Pacifico", "#7c2d12"),
      T("Bolos · Doces finos · Encomendas", 7, 42, 60, 4.6, "Montserrat", "#be185d", { bold: true }),
      ...contatos(7, [59, 70, 81], "#be185d", "#7c2d12", 4.5, "Montserrat", 55),
    ],
  },
  {
    id: "c-acai", nome: "Açaí e sorveteria", tipo: "cartao", lado: "frente", bg: "#4c1d95",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#4c1d95", grad: ["#3b0764", "#9333ea"], gdir: "d" },
      ...[[80, 30, 10], [92, 52, 8], [76, 58, 9], [88, 76, 7], [70, 80, 5]].map(([x, y, r]) => ({ t: "circle", x, y, r, fill: "#2e1065", stroke: "#c084fc", sw: 0.5 }) as El),
      { t: "icon", icon: "leaf", x: 84, y: 8, size: 14, color: "#84cc16" },
      { t: "icon", icon: "leaf", x: 63, y: 66, size: 8, color: "#a3e635" },
      T("Nome do Açaí", 7, 12, 60, 11, "Righteous", "#ffffff"),
      T("Açaí · Cremes · Sorvetes · Delivery", 7, 35, 60, 4.6, "Montserrat", "#d9f99d", { bold: true }),
      ...contatos(7, [56, 67, 78], "#a3e635", "#ffffff", 4.5, "Montserrat", 55),
    ],
  },
  {
    id: "c-padaria", nome: "Padaria e café", tipo: "cartao", lado: "frente", bg: "#fef3c7",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 7, fill: "#78350f" },
      { t: "rect", x: 0, y: 93, w: 100, h: 7, fill: "#78350f" },
      { t: "circle", x: 83, y: 50, r: 24, fill: "#78350f" },
      { t: "circle", x: 83, y: 50, r: 20, fill: "transparent", stroke: "#fde68a", sw: 0.4, dash: true },
      { t: "icon", icon: "coffee", x: 76.5, y: 37, size: 24, color: "#fde68a" },
      T("Padaria Nome", 7, 15, 62, 11, "Lobster", "#78350f"),
      T("Pães · Bolos · Café da manhã", 7, 39, 60, 4.8, "Montserrat", "#b45309", { bold: true }),
      ...contatos(7, [56, 67, 78], "#b45309", "#451a03", 4.5, "Montserrat", 55),
    ],
  },
  {
    id: "c-moda", nome: "Loja de roupas", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 36, h: 100, fill: "#ec4899", grad: ["#ec4899", "#f97316"], gdir: "d" },
      { t: "icon", icon: "bag", x: 10.5, y: 26, size: 26, color: "#ffffff" },
      T("NOVA COLEÇÃO", 4, 68, 28, 4.4, "Montserrat", "#ffffff", { bold: true, align: "center", cs: 100 }),
      T("Nome da Loja", 42, 12, 54, 10, "Playfair Display", "#111111", { bold: true }),
      T("MODA FEMININA E MASCULINA", 42, 32, 54, 4.3, "Montserrat", "#db2777", { bold: true, cs: 100 }),
      { t: "line", x1: 42, y1: 45, x2: 52, y2: 45, stroke: "#111111", sw: 0.5 },
      ...L("instagram", INSTA, 42, 55, "#db2777", "#111111", 4.5, "Montserrat", 48),
      ...L("whatsapp", TEL, 42, 66, "#db2777", "#111111", 4.5, "Montserrat", 48),
      ...L("pin", "Rua Exemplo, 123 · Centro", 42, 77, "#db2777", "#111111", 4.5, "Montserrat", 48),
    ],
  },
  {
    id: "c-infantil", nome: "Moda infantil", tipo: "cartao", lado: "frente", bg: "#fffbeb",
    els: [
      { t: "circle", x: 96, y: 4, r: 24, fill: "#facc15" },
      { t: "circle", x: 80, y: 92, r: 18, fill: "#38bdf8" },
      { t: "circle", x: 100, y: 70, r: 14, fill: "#f472b6" },
      { t: "circle", x: 2, y: 98, r: 10, fill: "#4ade80" },
      { t: "icon", icon: "star", x: 68, y: 36, size: 12, color: "#f97316" },
      { t: "icon", icon: "heart", x: 82, y: 42, size: 8, color: "#ec4899" },
      T("Nome da Loja", 7, 12, 60, 11, "Fredoka", "#1e40af", { bold: true }),
      T("Moda infantil · 0 a 12 anos", 7, 35, 58, 5, "Fredoka", "#db2777", { bold: true }),
      ...contatos(7, [55, 66, 77], "#f97316", "#334155", 4.5, "Fredoka", 55),
    ],
  },
  {
    id: "c-igreja", nome: "Igreja e ministério", tipo: "cartao", lado: "frente", bg: "#1e3a8a",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#1e3a8a", grad: ["#1e40af", "#0f172a"], gdir: "v" },
      ...[[60, 100], [70, 100], [100, 100], [100, 70], [100, 20], [100, 0], [80, 0]].map(([x, y], i) => ({ t: "poly", pts: [[82, 42], [x, y], [i % 2 ? x - 8 : x + 8, i % 2 ? y : y - 10]], fill: "#fde68a", opacity: 0.08 }) as El),
      { t: "rect", x: 80.5, y: 18, w: 3.2, h: 54, fill: "#fbbf24" },
      { t: "rect", x: 74.2, y: 32, w: 15.8, h: 5.6, fill: "#fbbf24" },
      T("NOME DA IGREJA", 7, 14, 62, 7.4, "Cinzel", "#fde68a", { bold: true }),
      T("Ministério · Comunidade · Família", 7, 31, 60, 4.6, "Montserrat", "#dbeafe"),
      T("Cultos: domingo 19h · quarta 20h", 7, 44, 60, 4.5, "Montserrat", "#fbbf24", { bold: true }),
      ...L("pin", END, 7, 68, "#fbbf24", "#ffffff", 4.4),
      ...L("whatsapp", TEL, 7, 79, "#fbbf24", "#ffffff", 4.4),
    ],
  },
  {
    id: "c-eventos", nome: "Festas e eventos", tipo: "cartao", lado: "frente", bg: "#db2777",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#db2777", grad: ["#f43f5e", "#7c3aed"], gdir: "d" },
      ...[[70, 14, "#facc15"], [86, 26, "#22d3ee"], [94, 10, "#ffffff"], [76, 44, "#a3e635"], [92, 58, "#facc15"], [66, 78, "#22d3ee"], [84, 86, "#ffffff"], [58, 10, "#a3e635"]].map(([x, y, c]) => ({ t: "circle", x, y, r: 2.6, fill: c }) as El),
      { t: "icon", icon: "sparkles", x: 78, y: 62, size: 16, color: "#fde68a" },
      { t: "icon", icon: "gift", x: 76, y: 22, size: 16, color: "#ffffff" },
      T("Nome Eventos", 7, 13, 64, 10, "Pacifico", "#ffffff"),
      T("Decoração · Buffet · Festas", 7, 38, 60, 5, "Montserrat", "#fde68a", { bold: true }),
      ...contatos(7, [58, 69, 80], "#fde68a", "#ffffff", 4.5, "Montserrat", 55),
    ],
  },
  {
    id: "c-celular", nome: "Assistência de celular", tipo: "cartao", lado: "frente", bg: "#0b1120",
    els: [
      { t: "circle", x: 84, y: 50, r: 34, fill: "transparent", stroke: "#22d3ee", sw: 0.4, opacity: 0.5 },
      { t: "circle", x: 84, y: 50, r: 26, fill: "#22d3ee", opacity: 0.12 },
      { t: "icon", icon: "smartphone", x: 76.5, y: 30, size: 40, color: "#22d3ee" },
      { t: "rect", x: 7, y: 51, w: 40, h: 1.2, fill: "#22d3ee", grad: ["#a3e635", "#22d3ee"], gdir: "h" },
      T("ASSISTÊNCIA TÉCNICA", 7, 12, 60, 4.5, "Kanit", "#22d3ee", { cs: 200 }),
      T("Nome da Loja", 7, 20, 62, 11, "Kanit", "#ffffff", { bold: true }),
      T("Troca de tela · Bateria · Software", 7, 40, 60, 4.5, "Kanit", "#a3e635"),
      ...contatos(7, [60, 71, 82], "#22d3ee", "#e2e8f0", 4.5, "Kanit", 55),
    ],
  },
  {
    id: "c-escola", nome: "Escola e cursos", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      ...["#facc15", "#ef4444", "#3b82f6", "#22c55e"].map((c, i) => ({ t: "rect", x: i * 25, y: 92, w: 25, h: 8, fill: c }) as El),
      { t: "circle", x: 84, y: 40, r: 22, fill: "#facc15" },
      { t: "icon", icon: "grad", x: 77.3, y: 28, size: 24, color: "#1e3a8a" },
      T("Nome da Escola", 7, 12, 62, 10.5, "Baloo 2", "#1e3a8a", { bold: true }),
      T("Reforço escolar · Idiomas · Informática", 7, 34, 58, 4.5, "Montserrat", "#ef4444", { bold: true }),
      ...contatos(7, [52, 63, 74], "#3b82f6", "#1e293b", 4.5, "Montserrat", 55),
    ],
  },
  {
    id: "c-motorista", nome: "Motorista, fretes e mudanças", tipo: "cartao", lado: "frente", bg: "#1d4ed8",
    els: [
      { t: "rect", x: 0, y: 78, w: 100, h: 22, fill: "#1e293b" },
      { t: "line", x1: 0, y1: 89, x2: 100, y2: 89, stroke: "#facc15", sw: 1.2, dash: true },
      { t: "icon", icon: "truck", x: 70, y: 26, size: 40, color: "#ffffff" },
      T("SEU NOME", 7, 11, 60, 12, "Oswald", "#ffffff", { bold: true }),
      T("Fretes · Mudanças · Carretos", 7, 32, 60, 5.2, "Oswald", "#fde047"),
      ...L("whatsapp", TEL, 7, 50, "#fde047", "#ffffff", 4.8, "Montserrat", 50, { bold: true }),
      ...L("pin", "Atendemos toda a região", 7, 62, "#fde047", "#ffffff", 4.5),
    ],
  },
  {
    id: "c-jardinagem", nome: "Jardinagem e paisagismo", tipo: "cartao", lado: "frente", bg: "#f0fdf4",
    els: [
      { t: "path", d: "onda2", x: 0, y: 58, w: 100, h: 44, fill: "#86efac" },
      { t: "path", d: "onda", x: 0, y: 70, w: 100, h: 32, fill: "#15803d", grad: ["#22c55e", "#14532d"] },
      { t: "icon", icon: "leaf", x: 80, y: 10, size: 18, color: "#16a34a" },
      { t: "icon", icon: "flower", x: 70, y: 26, size: 11, color: "#ec4899" },
      T("Seu Nome", 7, 11, 60, 10, "Quicksand", "#14532d", { bold: true }),
      T("Jardinagem · Poda · Paisagismo", 7, 30, 60, 5, "Quicksand", "#15803d", { bold: true }),
      ...L("whatsapp", TEL, 7, 46, "#15803d", "#14532d", 4.6, "Quicksand", 50, { bold: true }),
      T("Orçamento sem compromisso", 7, 85, 60, 4.5, "Quicksand", "#ffffff", { bold: true }),
    ],
  },
  {
    id: "c-limpeza", nome: "Limpeza e diarista", tipo: "cartao", lado: "frente", bg: "#ecfeff",
    els: [
      ...[[84, 30, 16, "#a5f3fc"], [70, 70, 11, "#ddd6fe"], [92, 76, 8, "#a5f3fc"], [66, 18, 6, "#ddd6fe"]].map(([x, y, r, c]) => ({ t: "circle", x, y, r, fill: c, opacity: 0.8, stroke: "#ffffff", sw: 0.6 }) as El),
      { t: "icon", icon: "sparkles", x: 78, y: 19, size: 21, color: "#7c3aed" },
      T("Seu Nome", 7, 12, 60, 10, "Nunito", "#155e75", { bold: true }),
      T("Diarista · Limpeza residencial e pós-obra", 7, 31, 58, 4.5, "Nunito", "#7c3aed", { bold: true }),
      ...contatos(7, [54, 65, 76], "#0891b2", "#164e63", 4.5, "Nunito", 55),
    ],
  },
  {
    id: "c-costura", nome: "Costura e ajustes", tipo: "cartao", lado: "frente", bg: "#fff1f2",
    els: [
      { t: "rect", x: 4.5, y: 8, w: 91, h: 84, fill: "transparent", stroke: "#fb7185", sw: 0.5, dash: true, rx: 3 },
      { t: "circle", x: 82, y: 40, r: 18, fill: "#fb7185" },
      { t: "icon", icon: "scissors", x: 76.5, y: 30, size: 20, color: "#ffffff" },
      T("Seu Nome", 9, 15, 60, 13, "Satisfy", "#9f1239"),
      T("Costura · Ajustes · Consertos", 9, 40, 60, 4.8, "Montserrat", "#be123c", { bold: true }),
      ...contatos(9, [56, 67, 78], "#e11d48", "#4c0519", 4.5, "Montserrat", 55),
    ],
  },
  {
    id: "c-imobiliaria", nome: "Imobiliária", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 88, w: 100, h: 12, fill: "#0f172a", grad: ["#0f172a", "#0d9488"], gdir: "h" },
      { t: "path", d: "canto", x: 74, y: 0, w: 26, h: 46, fill: "#0d9488", flipX: true },
      { t: "icon", icon: "building", x: 86, y: 6, size: 15, color: "#ffffff" },
      T("Nome Imóveis", 7, 12, 62, 10, "Montserrat", "#0f172a", { bold: true }),
      T("Venda · Locação · Administração", 7, 31, 62, 4.8, "Montserrat", "#0d9488", { bold: true }),
      T("CRECI 00000-J", 7, 42, 62, 4.4, "Montserrat", "#64748b"),
      ...contatos(7, [56, 67, 78], "#0d9488", "#0f172a", 4.5, "Montserrat", 55),
    ],
  },
  {
    id: "c-agro", nome: "Agropecuária", tipo: "cartao", lado: "frente", bg: "#14532d",
    els: [
      { t: "circle", x: 86, y: 20, r: 16, fill: "#facc15" },
      { t: "poly", pts: [[52, 100], [100, 52], [100, 66], [70, 100]], fill: "#65a30d" },
      { t: "poly", pts: [[70, 100], [100, 66], [100, 80], [86, 100]], fill: "#a3e635" },
      { t: "poly", pts: [[86, 100], [100, 80], [100, 100]], fill: "#ca8a04" },
      { t: "icon", icon: "leaf", x: 7, y: 11, size: 9, color: "#a3e635" },
      T("Nome Agro", 7, 26, 60, 11, "Oswald", "#ffffff", { bold: true }),
      T("Rações · Sementes · Ferramentas", 7, 47, 58, 4.6, "Montserrat", "#bef264", { bold: true }),
      ...L("whatsapp", TEL, 7, 64, "#facc15", "#ffffff", 4.5),
      ...L("pin", END, 7, 75, "#facc15", "#ffffff", 4.5, "Montserrat", 48),
    ],
  },
  {
    id: "c-pedreiro", nome: "Pedreiro e acabamentos", tipo: "cartao", lado: "frente", bg: "#f5f5f4",
    els: [
      ...Array.from({ length: 7 }, (_, r) => Array.from({ length: 3 }, (_, c) => ({ t: "rect", x: 68 + c * 12 - (r % 2) * 6, y: r * 14.5 - 2, w: 11, h: 13.5, fill: r % 3 === 1 ? "#c2410c" : "#ea580c", rx: 0.6 }) as El)).flat(),
      { t: "rect", x: 62, y: 0, w: 6, h: 100, fill: "#f5f5f4" },
      { t: "icon", icon: "hammer", x: 7, y: 11, size: 9, color: "#ea580c" },
      T("SEU NOME", 7, 25, 54, 10, "Archivo Black", "#1c1917"),
      T("Pedreiro · Reformas · Acabamentos", 7, 44, 54, 4.5, "Montserrat", "#ea580c", { bold: true }),
      ...L("whatsapp", TEL, 7, 60, "#ea580c", "#1c1917", 4.5, "Montserrat", 50, { bold: true }),
      T("Orçamento sem compromisso", 7, 74, 54, 4.4, "Montserrat", "#57534e", { italic: true }),
    ],
  },
  // ======================= CARTÃO · VERSO =======================
  {
    id: "cv-logo", nome: "Logo central", tipo: "cartao", lado: "verso", bg: "#1a2744",
    els: [
      { t: "circle", x: 50, y: 42, r: 24, fill: "#F5D000" },
      T("LOGO", 30, 35, 40, 10, "Montserrat", "#1a2744", { bold: true, align: "center" }),
      T("Seu slogan aqui", 10, 76, 80, 5.5, "Montserrat", "#ffffff", { align: "center" }),
    ],
  },
  {
    id: "cv-slogan", nome: "Slogan", tipo: "cartao", lado: "verso", bg: "#f5f5f4",
    els: [
      T("Qualidade que você vê e sente.", 10, 34, 80, 8, "Playfair Display", "#111111", { italic: true, align: "center" }),
      { t: "line", x1: 44, y1: 66, x2: 56, y2: 66, stroke: "#111111", sw: 0.4 },
      T("www.seusite.com.br", 10, 72, 80, 4.6, "Montserrat", "#6b7280", { align: "center" }),
    ],
  },
  {
    id: "cv-servicos", nome: "Lista de serviços", tipo: "cartao", lado: "verso", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 6, fill: "#1a2744" },
      T("Nossos serviços", 8, 16, 84, 7, "Montserrat", "#1a2744", { bold: true }),
      ...["Serviço número um", "Serviço número dois", "Serviço número três"].flatMap((s, i) => [
        { t: "icon", icon: "check", x: 8, y: 40 + i * 15, size: 5, color: "#16a34a" } as El,
        T(s, 14, 39.5 + i * 15, 78, 5, "Montserrat", "#222222"),
      ]),
    ],
  },
  {
    id: "cv-fidelidade", nome: "Cartão fidelidade", tipo: "cartao", lado: "verso", bg: "#ffffff",
    els: [
      T("Cartão fidelidade", 6, 8, 88, 8, "Pacifico", "#8a2b52", { align: "center" }),
      ...Array.from({ length: 10 }, (_, i) => ({ t: "circle", x: 14 + (i % 5) * 18, y: 42 + Math.floor(i / 5) * 24, r: 8.5, fill: "transparent", stroke: "#8a2b52", sw: 0.45, dash: true }) as El),
      { t: "icon", icon: "gift", x: 84.3, y: 61, size: 7.5, color: "#8a2b52" },
      T("Complete 10 carimbos e ganhe um brinde!", 6, 84, 88, 4.6, "Montserrat", "#5b1d37", { align: "center" }),
    ],
  },
  {
    id: "cv-redes", nome: "Redes sociais", tipo: "cartao", lado: "verso", bg: "#111111",
    els: [
      T("Siga a gente", 8, 12, 84, 7, "Montserrat", "#ffffff", { bold: true, align: "center" }),
      ...[["instagram", "@seuinstagram"], ["facebook", "/suapagina"], ["whatsapp", "(19) 99999-9999"]].flatMap(([ic, tx], i) => [
        { t: "icon", icon: ic, x: 28, y: 38 + i * 16, size: 7, color: "#F5D000" } as El,
        T(tx, 37, 38.6 + i * 16, 55, 5.4, "Montserrat", "#ffffff"),
      ]),
    ],
  },
  {
    id: "cv-horario", nome: "Horário de atendimento", tipo: "cartao", lado: "verso", bg: "#F5D000",
    els: [
      { t: "icon", icon: "clock", x: 8, y: 14, size: 9, color: "#1a2744" },
      T("Horário de atendimento", 19, 15, 75, 6.4, "Montserrat", "#1a2744", { bold: true }),
      T("Segunda a sexta: 8h às 18h", 8, 42, 84, 5.4, "Montserrat", "#1a2744"),
      T("Sábado: 8h às 12h", 8, 56, 84, 5.4, "Montserrat", "#1a2744"),
      T("Rua Exemplo, 123 · Sua cidade - UF", 8, 80, 84, 4.6, "Montserrat", "#1a2744", { bold: true }),
    ],
  },
  {
    id: "cv-agenda", nome: "Agendamento", tipo: "cartao", lado: "verso", bg: "#fbe9ef",
    els: [
      T("Seu próximo horário", 6, 8, 88, 11, "Great Vibes", "#8a2b52", { align: "center" }),
      ...[0, 1, 2].flatMap((i) => [
        T("Data ____/____    Hora ____:____", 10, 34 + i * 17, 80, 5, "Montserrat", "#5b1d37", { align: "center" }),
      ]),
    ],
  },
  {
    id: "cv-qrcode", nome: "QR code e redes", tipo: "cartao", lado: "verso", bg: "#7c3aed",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#7c3aed", grad: ["#7c3aed", "#db2777"], gdir: "d" },
      { t: "rect", x: 8, y: 14, w: 36, h: 72, fill: "#ffffff", rx: 3 },
      { t: "rect", x: 13, y: 23, w: 26, h: 47, fill: "transparent", stroke: "#a78bfa", sw: 0.5, dash: true },
      T("QR CODE", 13, 41, 26, 4.4, "Montserrat", "#7c3aed", { bold: true, align: "center" }),
      T("aponte a câmera", 9, 75, 34, 4.3, "Montserrat", "#6b21a8", { align: "center" }),
      T("Siga e fale com a gente", 52, 16, 44, 5.4, "Montserrat", "#ffffff", { bold: true, lh: 1.1 }),
      ...L("instagram", INSTA, 52, 44, "#fde68a", "#ffffff", 4.5, "Montserrat", 42),
      ...L("whatsapp", TEL, 52, 56, "#fde68a", "#ffffff", 4.5, "Montserrat", 42),
      ...L("globe", "www.seusite.com.br", 52, 68, "#fde68a", "#ffffff", 4.5, "Montserrat", 42),
    ],
  },
  {
    id: "cv-pix", nome: "Formas de pagamento", tipo: "cartao", lado: "verso", bg: "#ecfdf5",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 30, fill: "#059669", grad: ["#10b981", "#0f766e"], gdir: "h" },
      T("Formas de pagamento", 7, 9, 86, 7, "Poppins", "#ffffff", { bold: true, align: "center" }),
      ...[["card", "Cartão de crédito e débito", 7, 42], ["percent", "Pix com desconto", 7, 58], ["tag", "Dinheiro", 7, 74]].flatMap(([ic, tx, x, y]) => [
        { t: "circle", x: (x as number) + 4.5, y: (y as number) + 4, r: 6.5, fill: "#10b981" } as El,
        { t: "icon", icon: ic as string, x: (x as number) + 2.2, y: (y as number), size: 8, color: "#ffffff" } as El,
        T(tx as string, (x as number) + 12, (y as number) + 1, 70, 5.4, "Poppins", "#064e3b", { bold: true }),
      ]),
    ],
  },
  {
    id: "cv-mapa", nome: "Como chegar", tipo: "cartao", lado: "verso", bg: "#fff7ed",
    els: [
      { t: "rect", x: 56, y: 0, w: 44, h: 100, fill: "#fed7aa" },
      ...[[56, 30, 100, 30], [56, 70, 100, 70], [72, 0, 72, 100], [88, 0, 88, 100]].map(([x1, y1, x2, y2]) => ({ t: "line", x1, y1, x2, y2, stroke: "#ffffff", sw: 2.4 }) as El),
      { t: "line", x1: 56, y1: 100, x2: 100, y2: 8, stroke: "#fdba74", sw: 3 },
      { t: "icon", icon: "pin", x: 72.5, y: 28, size: 26, color: "#ea580c" },
      T("Como chegar", 7, 12, 46, 7.4, "Montserrat", "#9a3412", { bold: true }),
      T("Rua Exemplo, 123\nCentro · Sua cidade - UF", 7, 33, 48, 5, "Montserrat", "#431407", { lh: 1.3 }),
      T("Ponto de referência: ao lado da praça", 7, 58, 46, 4.3, "Montserrat", "#9a3412", { italic: true, lh: 1.25 }),
      ...L("whatsapp", TEL, 7, 82, "#ea580c", "#431407", 4.6, "Montserrat", 44, { bold: true }),
    ],
  },
  {
    id: "cv-fidelidade-cafe", nome: "Fidelidade café/lanche", tipo: "cartao", lado: "verso", bg: "#78350f",
    els: [
      T("Junte 8 selos e ganhe 1 grátis!", 6, 10, 88, 6, "Lobster", "#fde68a", { align: "center" }),
      ...Array.from({ length: 8 }, (_, i) => [
        { t: "circle", x: 17 + (i % 4) * 22, y: 44 + Math.floor(i / 4) * 27, r: 10, fill: "#fef3c7" } as El,
        { t: "icon", icon: i === 7 ? "gift" : "coffee", x: 17 + (i % 4) * 22 - 3.3, y: 44 + Math.floor(i / 4) * 27 - 6, size: 12, color: i === 7 ? "#dc2626" : "#d6b98c" } as El,
      ]).flat(),
      T("Nome: ______________________", 6, 86, 88, 4.4, "Montserrat", "#fef3c7", { align: "center" }),
    ],
  },
  {
    id: "cv-agende", nome: "Agende pelo WhatsApp", tipo: "cartao", lado: "verso", bg: "#ffffff",
    els: [
      { t: "path", d: "onda", x: 0, y: 72, w: 100, h: 30, fill: "#16a34a", grad: ["#4ade80", "#15803d"] },
      T("Agende seu horário", 6, 14, 88, 8, "Montserrat", "#14532d", { bold: true, align: "center" }),
      T("Atendimento rápido e sem fila", 6, 33, 88, 4.6, "Montserrat", "#475569", { align: "center" }),
      { t: "rect", x: 18, y: 46, w: 64, h: 20, fill: "#16a34a", rx: 10 },
      { t: "icon", icon: "whatsapp", x: 24, y: 50, size: 12, color: "#ffffff" },
      T(TEL, 33, 50.5, 46, 7, "Montserrat", "#ffffff", { bold: true }),
    ],
  },
  {
    id: "cv-orcamento", nome: "Orçamento grátis", tipo: "cartao", lado: "verso", bg: "#111111",
    els: [
      { t: "poly", pts: [[0, 0], [100, 0], [100, 26], [0, 38]], fill: "#f97316" },
      T("ORÇAMENTO GRÁTIS", 7, 9, 86, 10, "Bebas Neue", "#111111"),
      ...["Atendimento rápido", "Serviço com garantia", "Preço justo"].flatMap((tx, i) => L("checkc", tx, 7, 47 + i * 14, "#f97316", "#ffffff", 5.4, "Montserrat", 60, { bold: true })),
      { t: "icon", icon: "shield", x: 77, y: 48, size: 30, color: "#f97316" },
    ],
  },
  {
    id: "cv-cupom", nome: "Cupom de desconto", tipo: "cartao", lado: "verso", bg: "#facc15",
    els: [
      { t: "rect", x: 5, y: 9, w: 90, h: 82, fill: "#ffffff", rx: 4, stroke: "#111111", sw: 0.5, dash: true },
      { t: "burst", x: 25, y: 50, r: 28, n: 16, fill: "#e11d48" },
      T("10%\nOFF", 10, 34, 30, 13, "Anton", "#ffffff", { align: "center", lh: 0.95 }),
      T("Apresente este cartão e ganhe", 46, 20, 46, 4.6, "Montserrat", "#111111", { lh: 1.2 }),
      T("10% de desconto", 46, 38, 46, 7, "Montserrat", "#e11d48", { bold: true, lh: 1 }),
      T("na sua primeira compra.", 46, 56, 46, 4.6, "Montserrat", "#111111"),
      T("Válido até __/__/____", 46, 74, 46, 4.4, "Montserrat", "#6b7280", { italic: true }),
    ],
  },
  {
    id: "cv-consulta", nome: "Próxima consulta", tipo: "cartao", lado: "verso", bg: "#f0fdfa",
    els: [
      { t: "rect", x: 0, y: 0, w: 4, h: 100, fill: "#0d9488" },
      { t: "icon", icon: "calendar", x: 9, y: 12, size: 9, color: "#0d9488" },
      T("Próxima consulta", 17, 13, 70, 7, "Nunito", "#134e4a", { bold: true }),
      ...[0, 1, 2].map((i) => T("Data ___/___/_____   Hora ___:___", 9, 38 + i * 15, 84, 5, "Nunito", "#115e59")),
      T("Em caso de imprevisto, avise com 24h de antecedência.", 9, 84, 84, 4.3, "Nunito", "#0f766e", { italic: true }),
    ],
  },
  {
    id: "cv-colorido", nome: "Logo com confete colorido", tipo: "cartao", lado: "verso", bg: "#ffffff",
    els: [
      ...[[8, 14, 6, "#facc15"], [22, 80, 4, "#22d3ee"], [92, 18, 5, "#ec4899"], [80, 84, 7, "#84cc16"], [4, 60, 3, "#a855f7"], [96, 56, 3, "#f97316"], [34, 10, 2.5, "#ec4899"], [64, 92, 3, "#facc15"]].map(([x, y, r, c]) => ({ t: "circle", x, y, r, fill: c }) as El),
      { t: "circle", x: 50, y: 42, r: 22, fill: "#1a2744", grad: ["#7c3aed", "#db2777"] },
      T("LOGO", 30, 35.5, 40, 10, "Montserrat", "#ffffff", { bold: true, align: "center" }),
      T("www.seusite.com.br", 10, 75, 80, 5, "Montserrat", "#1a2744", { bold: true, align: "center" }),
    ],
  },
  {
    id: "cv-servicos-icones", nome: "Serviços com ícones", tipo: "cartao", lado: "verso", bg: "#0f172a",
    els: [
      T("O que fazemos", 6, 9, 88, 6.4, "Montserrat", "#ffffff", { bold: true, align: "center" }),
      ...[["zap", "Elétrica", "#facc15"], ["droplet", "Hidráulica", "#38bdf8"], ["brush", "Pintura", "#f472b6"], ["hammer", "Reformas", "#fb923c"]].flatMap(([ic, tx, c], i) => [
        { t: "circle", x: 17 + i * 22, y: 50, r: 13, fill: c } as El,
        { t: "icon", icon: ic, x: 17 + i * 22 - 4.2, y: 42.5, size: 15, color: "#0f172a" } as El,
        T(tx, 5 + i * 22, 70, 24, 4.6, "Montserrat", "#ffffff", { bold: true, align: "center" }),
      ]),
      T(TEL + "  ·  " + INSTA, 6, 84, 88, 4.4, "Montserrat", "#94a3b8", { align: "center" }),
    ],
  },
  // ======================= FOLHETO · FRENTE =======================
  {
    id: "f-promo", nome: "Promoção", tipo: "folheto", lado: "frente", bg: "#1a2744",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 3, fill: "#F5D000" },
      T("SUPER PROMOÇÃO", 5, 8, 90, 8, "Bebas Neue", "#F5D000", { align: "center" }),
      T("Nome da sua empresa", 5, 18.5, 90, 2.8, "Montserrat", "#ffffff", { align: "center" }),
      { t: "burst", x: 50, y: 40, r: 14, n: 18, fill: "#F5D000" },
      T("50%\nOFF", 25, 32, 50, 6.5, "Bebas Neue", "#1a2744", { align: "center", lh: 0.95 }),
      T("Descreva aqui a sua oferta, os produtos em destaque e a validade da promoção.", 10, 58, 80, 2.5, "Montserrat", "#ffffff", { align: "center", lh: 1.3 }),
      { t: "rect", x: 0, y: 80, w: 100, h: 20, fill: "#F5D000" },
      T("(19) 99999-9999", 5, 84, 90, 4, "Montserrat", "#1a2744", { bold: true, align: "center" }),
      T("Rua Exemplo, 123 · Sua cidade - UF", 5, 91, 90, 2.2, "Montserrat", "#1a2744", { align: "center" }),
    ],
  },
  {
    id: "f-servicos", nome: "Serviços", tipo: "folheto", lado: "frente", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 28, fill: "#0f3d2e" },
      T("SEUS SERVIÇOS", 6, 8, 88, 5, "Poppins", "#ffffff", { bold: true, align: "center" }),
      T("Qualidade e atendimento que fazem a diferença", 6, 17, 88, 2.3, "Poppins", "#7ee2a8", { align: "center" }),
      ...["Primeiro serviço oferecido", "Segundo serviço oferecido", "Terceiro serviço oferecido", "Quarto serviço oferecido"].flatMap((s, i) => [
        { t: "icon", icon: "check", x: 10, y: 37 + i * 8, size: 2.8, color: "#16a34a" } as El,
        T(s, 17, 36.8 + i * 8, 75, 2.6, "Poppins", "#222222"),
      ]),
      { t: "rect", x: 8, y: 75, w: 84, h: 16, fill: "#7ee2a8", rx: 1.5 },
      T("(19) 99999-9999", 8, 78, 84, 3.4, "Poppins", "#0f3d2e", { bold: true, align: "center" }),
      T("@seuinstagram · Sua cidade - UF", 8, 84.5, 84, 2.2, "Poppins", "#0f3d2e", { align: "center" }),
    ],
  },
  {
    id: "f-evento", nome: "Evento", tipo: "folheto", lado: "frente", bg: "#111111",
    els: [
      { t: "circle", x: 100, y: 0, r: 30, fill: "#d4a937", opacity: 0.18 },
      { t: "circle", x: 0, y: 100, r: 17, fill: "#d4a937", opacity: 0.18 },
      T("Nome do Evento", 8, 20, 84, 6, "Playfair Display", "#d4a937", { align: "center" }),
      T("SÁBADO · 20 DE DEZEMBRO · 19H", 8, 34, 84, 2.4, "Montserrat", "#ffffff", { align: "center", cs: 150 }),
      { t: "line", x1: 42, y1: 42, x2: 58, y2: 42, stroke: "#d4a937", sw: 0.25 },
      T("Conte aqui o que vai acontecer, as atrações e o que está incluso no ingresso.", 12, 48, 76, 2.5, "Montserrat", "#f5f5f4", { align: "center", lh: 1.35 }),
      T("Local do evento · Sua cidade - UF", 8, 82, 84, 2.4, "Montserrat", "#d4a937", { align: "center" }),
      T("Informações: (19) 99999-9999", 8, 87, 84, 2.2, "Montserrat", "#ffffff", { align: "center" }),
    ],
  },
  {
    id: "f-delivery", nome: "Delivery e cardápio", tipo: "folheto", lado: "frente", bg: "#7f1d1d",
    els: [
      { t: "circle", x: 50, y: 22, r: 13, fill: "#fef3c7" },
      { t: "icon", icon: "pizza", x: 40, y: 15, size: 14, color: "#7f1d1d" },
      T("Delivery", 5, 37, 90, 7, "Lobster", "#fef3c7", { align: "center" }),
      T("PEÇA PELO WHATSAPP", 5, 47, 90, 2.4, "Raleway", "#fde68a", { align: "center", bold: true, cs: 200 }),
      ...[["Pizza grande", "R$ 49,90"], ["Pizza média", "R$ 39,90"], ["Esfiha (unid.)", "R$ 5,90"], ["Refrigerante 2 L", "R$ 12,00"]].flatMap(([n, p], i) => [
        T(n, 12, 55 + i * 6, 50, 2.6, "Raleway", "#fef3c7", { bold: true }),
        T(p, 60, 55 + i * 6, 28, 2.6, "Raleway", "#fde68a", { bold: true, align: "right" }),
        { t: "line", x1: 12, y1: 59.6 + i * 6, x2: 88, y2: 59.6 + i * 6, stroke: "#fef3c7", sw: 0.08, dash: true } as El,
      ]),
      { t: "rect", x: 0, y: 84, w: 100, h: 16, fill: "#fde68a" },
      { t: "icon", icon: "whatsapp", x: 22, y: 88.6, size: 4, color: "#7f1d1d" },
      T("(19) 99999-9999", 30, 88.4, 60, 4, "Raleway", "#7f1d1d", { bold: true }),
    ],
  },
  {
    id: "f-inauguracao", nome: "Inauguração", tipo: "folheto", lado: "frente", bg: "#0b0b0b",
    els: [
      { t: "rect", x: 5, y: 3.5, w: 90, h: 93, fill: "transparent", stroke: "#d4a937", sw: 0.2 },
      { t: "icon", icon: "sparkles", x: 44, y: 12, size: 6, color: "#d4a937" },
      T("INAUGURAÇÃO", 8, 24, 84, 5.2, "Cinzel", "#d4a937", { align: "center", bold: true }),
      T("Nome da Loja", 8, 33, 84, 6, "Great Vibes", "#ffffff", { align: "center" }),
      { t: "line", x1: 40, y1: 46, x2: 60, y2: 46, stroke: "#d4a937", sw: 0.2 },
      T("SÁBADO, 20 DE DEZEMBRO\nA PARTIR DAS 9H", 8, 50, 84, 2.6, "Montserrat", "#f5f5f4", { align: "center", cs: 100, lh: 1.4 }),
      T("Brindes, descontos especiais e muitas novidades esperando por você.", 14, 63, 72, 2.4, "Montserrat", "#d4d4d4", { align: "center", lh: 1.35 }),
      T("Rua Exemplo, 123 · Sua cidade - UF", 8, 86, 84, 2.3, "Montserrat", "#d4a937", { align: "center" }),
    ],
  },
  {
    id: "f-imovel", nome: "Imóveis", tipo: "folheto", lado: "frente", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 44, fill: "#e5e7eb" },
      { t: "icon", icon: "camera", x: 45, y: 16, size: 6, color: "#9ca3af" },
      T("Coloque aqui a foto do imóvel (aba Imagens)", 10, 25, 80, 2, "Montserrat", "#6b7280", { align: "center" }),
      { t: "path", d: "faixa", x: 6, y: 40, w: 52, h: 8, fill: "#dc2626" },
      T("VENDE-SE", 8, 41.6, 48, 4, "Anton", "#ffffff", { align: "center" }),
      T("Casa com 3 dormitórios", 6, 53, 88, 3.6, "Montserrat", "#111111", { bold: true }),
      ...[["house", "120 m² construídos · terreno de 250 m²"], ["key", "2 vagas de garagem · quintal amplo"], ["pin", "Bairro Exemplo · Sua cidade - UF"]].flatMap(([ic, tx], i) => [
        { t: "icon", icon: ic, x: 6, y: 61 + i * 5.5, size: 2.6, color: "#dc2626" } as El,
        T(tx, 12, 60.8 + i * 5.5, 82, 2.3, "Montserrat", "#333333"),
      ]),
      { t: "rect", x: 0, y: 84, w: 100, h: 16, fill: "#111111" },
      T("R$ 450.000", 6, 87.6, 44, 4.4, "Montserrat", "#ffffff", { bold: true }),
      T("(19) 99999-9999\nCorretor · CRECI 00000", 50, 87.4, 44, 2.2, "Montserrat", "#ffffff", { align: "right", lh: 1.35 }),
    ],
  },
  {
    id: "f-black", nome: "Black Friday", tipo: "folheto", lado: "frente", bg: "#000000",
    els: [
      T("BLACK", 5, 10, 90, 13, "Anton", "#ffffff", { align: "center" }),
      T("FRIDAY", 5, 25, 90, 13, "Anton", "#F5D000", { align: "center" }),
      { t: "burst", x: 50, y: 58, r: 15, n: 20, fill: "#F5D000" },
      T("ATÉ\n70%\nOFF", 25, 49, 50, 4.6, "Anton", "#000000", { align: "center", lh: 0.95 }),
      T("Só nesta sexta · enquanto durarem os estoques", 6, 79, 88, 2.4, "Montserrat", "#ffffff", { align: "center" }),
      T("@seuinstagram · (19) 99999-9999", 6, 88, 88, 2.4, "Montserrat", "#F5D000", { align: "center", bold: true }),
    ],
  },
  {
    id: "f-curso", nome: "Cursos e aulas", tipo: "folheto", lado: "frente", bg: "#1d4ed8",
    els: [
      { t: "path", d: "onda", x: -1, y: 62, w: 102, h: 24, fill: "#ffffff" },
      { t: "rect", x: 0, y: 85, w: 100, h: 15, fill: "#ffffff" },
      { t: "icon", icon: "grad", x: 42, y: 8, size: 10, color: "#F5D000" },
      T("MATRÍCULAS ABERTAS", 5, 24, 90, 5, "Kanit", "#ffffff", { align: "center", bold: true }),
      T("Nome do curso", 5, 33, 90, 3.6, "Kanit", "#F5D000", { align: "center" }),
      ...["Aulas presenciais e online", "Certificado de conclusão", "Turmas pela manhã e à noite"].flatMap((s, i) => [
        { t: "icon", icon: "checkc", x: 22, y: 43 + i * 6, size: 2.8, color: "#F5D000" } as El,
        T(s, 28, 42.9 + i * 6, 60, 2.5, "Kanit", "#ffffff"),
      ]),
      T("Vagas limitadas!", 5, 82.5, 90, 3.6, "Kanit", "#1d4ed8", { align: "center", bold: true }),
      T("(19) 99999-9999 · @seuinstagram", 5, 89.5, 90, 2.4, "Kanit", "#1e3a8a", { align: "center" }),
    ],
  },
  {
    id: "f-beleza", nome: "Salão de beleza", tipo: "folheto", lado: "frente", bg: "#fbe9ef",
    els: [
      { t: "path", d: "mancha", x: 55, y: -8, w: 60, h: 40, fill: "#f4a6c0", opacity: 0.6 },
      { t: "path", d: "mancha", x: -15, y: 75, w: 45, h: 30, fill: "#f4a6c0", opacity: 0.45 },
      T("Studio Nome", 8, 10, 84, 6.5, "Great Vibes", "#8a2b52"),
      T("BELEZA · ESTÉTICA · BEM-ESTAR", 8, 21, 84, 2.1, "Montserrat", "#8a2b52", { cs: 180 }),
      ...[["Corte feminino", "R$ 60"], ["Escova", "R$ 40"], ["Manicure e pedicure", "R$ 50"], ["Design de sobrancelhas", "R$ 35"], ["Coloração", "R$ 120"]].flatMap(([n, p], i) => [
        T(n, 10, 33 + i * 7, 55, 2.6, "Montserrat", "#5b1d37"),
        T(p, 62, 33 + i * 7, 28, 2.6, "Montserrat", "#8a2b52", { bold: true, align: "right" }),
        { t: "line", x1: 10, y1: 37.6 + i * 7, x2: 90, y2: 37.6 + i * 7, stroke: "#f4a6c0", sw: 0.1 } as El,
      ]),
      T("Agende seu horário", 8, 75, 84, 4, "Great Vibes", "#8a2b52", { align: "center" }),
      T("(19) 99999-9999 · @seuinstagram", 8, 83, 84, 2.4, "Montserrat", "#5b1d37", { align: "center", bold: true }),
    ],
  },
  // ---------- folheto · frente · modelos por ramo (coloridos) ----------
  {
    id: "f-acai", nome: "Açaí e sorveteria", tipo: "folheto", lado: "frente", bg: "#4c1d95",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#4c1d95", grad: ["#3b0764", "#9333ea"], gdir: "v" },
      ...[[88, 6, 6], [8, 30, 4], [94, 34, 3]].map(([x, y, r]) => ({ t: "circle", x, y, r, fill: "#2e1065", stroke: "#c084fc", sw: 0.2 }) as El),
      { t: "icon", icon: "leaf", x: 84.5, y: 3.5, size: 5, color: "#84cc16" },
      T("Nome do Açaí", 6, 7, 88, 6.4, "Righteous", "#ffffff", { align: "center" }),
      T("O AÇAÍ MAIS CREMOSO DA REGIÃO", 6, 17, 88, 2.1, "Montserrat", "#d9f99d", { align: "center", bold: true, cs: 150 }),
      { t: "rect", x: 10, y: 24, w: 80, h: 40, fill: "#ffffff", rx: 2 },
      T("Escolha o tamanho", 14, 27, 72, 3, "Righteous", "#6b21a8", { align: "center" }),
      ...precos([["Copo 300 ml", "R$ 12,00"], ["Copo 500 ml", "R$ 18,00"], ["Copo 700 ml", "R$ 24,00"], ["Barca 1 litro", "R$ 32,00"]], 16, 34, 6.6, 68, 2.6, "Montserrat", "#3b0764", "#9333ea", "#c4b5fd"),
      T("Acompanhamentos: granola, banana, morango, leite em pó, paçoca, leite condensado e muito mais!", 10, 67, 80, 2.2, "Montserrat", "#f5f3ff", { align: "center", lh: 1.35 }),
      { t: "rect", x: 0, y: 82, w: 100, h: 18, fill: "#84cc16" },
      T("DELIVERY", 6, 84.5, 88, 2.4, "Montserrat", "#1a2e05", { align: "center", bold: true, cs: 300 }),
      { t: "icon", icon: "whatsapp", x: 25, y: 89.3, size: 4, color: "#1a2e05" },
      T(TEL, 33, 89, 60, 4, "Righteous", "#1a2e05"),
    ],
  },
  {
    id: "f-hamburguer", nome: "Hamburgueria e combos", tipo: "folheto", lado: "frente", bg: "#111111",
    els: [
      { t: "path", d: "serrilha", x: 0, y: 0, w: 100, h: 5, fill: "#facc15", flipY: true },
      T("NOME DO BURGER", 6, 8, 88, 6.6, "Anton", "#facc15", { align: "center" }),
      T("Hambúrguer artesanal", 6, 18, 88, 3.2, "Permanent Marker", "#ffffff", { align: "center" }),
      { t: "burst", x: 50, y: 36, r: 11, n: 16, fill: "#dc2626" },
      T("COMBO\nR$ 29,90", 30, 31, 40, 3.6, "Anton", "#ffffff", { align: "center", lh: 1 }),
      T("Burger + batata + refri", 6, 49, 88, 2.4, "Montserrat", "#fde68a", { align: "center", bold: true }),
      ...precos([["Cheese burger", "R$ 22,00"], ["Bacon burger", "R$ 26,00"], ["Duplo smash", "R$ 30,00"], ["Batata frita", "R$ 15,00"]], 10, 56, 6, 80, 2.6, "Montserrat", "#ffffff", "#facc15", "#525252"),
      { t: "rect", x: 0, y: 84, w: 100, h: 16, fill: "#dc2626" },
      { t: "icon", icon: "whatsapp", x: 18, y: 87.6, size: 4, color: "#ffffff" },
      T(TEL, 26, 87.4, 64, 4, "Anton", "#ffffff"),
      T("Peça pelo WhatsApp · " + INSTA, 6, 93, 88, 2, "Montserrat", "#fee2e2", { align: "center" }),
    ],
  },
  {
    id: "f-academia", nome: "Academia e matrículas", tipo: "folheto", lado: "frente", bg: "#0a0a0a",
    els: [
      { t: "icon", icon: "dumbbell", x: 40, y: 2, size: 40, color: "#a3e635", opacity: 0.14 },
      T("VENHA", 6, 7, 88, 8, "Anton", "#ffffff"),
      T("TREINAR", 6, 17, 88, 10, "Anton", "#a3e635"),
      { t: "poly", pts: [[0, 33], [78, 33], [72, 40], [0, 40]], fill: "#a3e635" },
      T("NOME DA ACADEMIA", 6, 34.4, 66, 3.6, "Bebas Neue", "#0a0a0a", { cs: 100 }),
      ...lista(["Musculação", "Treino funcional", "Spinning", "Lutas e dança"], 6, 46, 6, "checkc", "#a3e635", "#ffffff", 2.8, "Montserrat", 50, true),
      { t: "burst", x: 76, y: 56, r: 12, n: 18, fill: "#a3e635" },
      T("MATRÍCULA\nGRÁTIS", 61, 52.3, 30, 2.9, "Anton", "#0a0a0a", { align: "center", lh: 1.05 }),
      { t: "line", x1: 6, y1: 76, x2: 94, y2: 76, stroke: "#262626", sw: 0.15 },
      ...contatosF(6, [80, 85.5, 91], "#a3e635", "#ffffff", 2.4),
    ],
  },
  {
    id: "f-pet", nome: "Pet shop: banho e tosa", tipo: "folheto", lado: "frente", bg: "#fff7ed",
    els: [
      { t: "path", d: "blob", x: 50, y: -10, w: 62, h: 42, fill: "#fdba74" },
      { t: "icon", icon: "paw", x: 70, y: 6, size: 13, color: "#9a3412" },
      { t: "icon", icon: "paw", x: 6, y: 92, size: 3, color: "#fdba74" },
      T("Banho\n& Tosa", 6, 6, 60, 7, "Fredoka", "#9a3412", { bold: true, lh: 1 }),
      T("NOME DO PET SHOP", 6, 23, 60, 2.4, "Fredoka", "#c2410c", { bold: true, cs: 150 }),
      { t: "rect", x: 6, y: 33, w: 88, h: 34, fill: "#ffffff", rx: 2 },
      ...precos([["Porte pequeno", "R$ 45,00"], ["Porte médio", "R$ 60,00"], ["Porte grande", "R$ 80,00"], ["Tosa higiênica", "R$ 30,00"]], 11, 37, 7.2, 78, 2.6, "Fredoka", "#431407", "#ea580c", "#fed7aa"),
      { t: "icon", icon: "truck", x: 6, y: 72, size: 4, color: "#0d9488" },
      T("Leva e traz grátis no bairro", 15, 72.6, 80, 2.8, "Fredoka", "#0f766e", { bold: true }),
      { t: "rect", x: 0, y: 82, w: 100, h: 18, fill: "#0d9488" },
      ...contatosF(8, [85.5, 91], "#ffffff", "#ffffff", 2.6, "Fredoka"),
    ],
  },
  {
    id: "f-mecanica", nome: "Oficina mecânica", tipo: "folheto", lado: "frente", bg: "#151515",
    els: [
      { t: "poly", pts: [[0, 0], [100, 0], [100, 22], [0, 30]], fill: "#f97316" },
      { t: "icon", icon: "wrench", x: 78, y: 4, size: 11, color: "#151515" },
      T("REVISÃO", 6, 4, 70, 8, "Anton", "#151515"),
      T("COMPLETA", 6, 14, 70, 6, "Anton", "#ffffff"),
      T("Nome da Oficina", 6, 34, 88, 3.4, "Barlow Condensed", "#f97316", { bold: true }),
      ...lista(["Troca de óleo e filtros", "Freios e suspensão", "Alinhamento e balanceamento", "Injeção eletrônica", "Ar-condicionado"], 6, 42, 6, "check", "#f97316", "#ffffff", 2.8, "Barlow Condensed", 80),
      { t: "rect", x: 6, y: 74, w: 88, h: 9, fill: "#f97316", rx: 1 },
      T("AGENDE JÁ: " + TEL, 6, 76.3, 88, 3.6, "Anton", "#151515", { align: "center" }),
      T(END, 6, 88, 88, 2.3, "Barlow Condensed", "#d4d4d4", { align: "center" }),
    ],
  },
  {
    id: "f-odonto", nome: "Clínica odontológica", tipo: "folheto", lado: "frente", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 40, fill: "#14b8a6", grad: ["#5eead4", "#0f766e"], gdir: "d" },
      { t: "path", d: "onda", x: -1, y: 30, w: 102, h: 12, fill: "#ffffff", flipX: true },
      { t: "circle", x: 50, y: 15, r: 7, fill: "#ffffff" },
      { t: "icon", icon: "smile", x: 43, y: 10, size: 10, color: "#0d9488" },
      T("Seu sorriso merece cuidado", 6, 25, 88, 3.6, "Nunito", "#ffffff", { bold: true, align: "center" }),
      T("Nome da Clínica", 6, 43, 88, 4.2, "Nunito", "#134e4a", { bold: true, align: "center" }),
      T("Dra. Seu Nome · CRO-UF 00000", 6, 49.5, 88, 2.2, "Nunito", "#0d9488", { align: "center" }),
      ...lista(["Clareamento dental", "Implantes e próteses", "Aparelho ortodôntico", "Limpeza e prevenção"], 18, 56, 5.4, "checkc", "#14b8a6", "#334155", 2.6, "Nunito", 70),
      { t: "rect", x: 18, y: 79, w: 64, h: 7, fill: "#f59e0b", rx: 3.5 },
      T("AVALIAÇÃO GRATUITA", 18, 80.6, 64, 2.8, "Nunito", "#422006", { bold: true, align: "center" }),
      T(TEL + " · " + INSTA, 6, 90, 88, 2.3, "Nunito", "#134e4a", { align: "center", bold: true }),
    ],
  },
  {
    id: "f-limpeza", nome: "Limpeza e diarista", tipo: "folheto", lado: "frente", bg: "#ecfeff",
    els: [
      ...[[86, 10, 9, "#a5f3fc"], [62, 27, 3, "#ddd6fe"], [92, 48, 4, "#ddd6fe"], [8, 62, 6, "#a5f3fc"], [70, 22, 3, "#ddd6fe"]].map(([x, y, r, c]) => ({ t: "circle", x, y, r, fill: c, stroke: "#ffffff", sw: 0.3 }) as El),
      { t: "icon", icon: "sparkles", x: 79, y: 4, size: 10, color: "#7c3aed" },
      T("Casa limpa,", 6, 8, 80, 5.4, "Nunito", "#155e75", { bold: true }),
      T("vida leve!", 6, 15, 80, 5.4, "Nunito", "#7c3aed", { bold: true }),
      T("Seu Nome · Diarista", 6, 25, 88, 2.8, "Nunito", "#0e7490", { bold: true }),
      { t: "rect", x: 6, y: 33, w: 88, h: 34, fill: "#ffffff", rx: 2 },
      ...lista(["Limpeza residencial", "Limpeza pós-obra", "Passar roupas", "Limpeza de escritórios", "Organização de armários"], 11, 36.5, 6, "check", "#0891b2", "#164e63", 2.6, "Nunito", 74),
      { t: "rect", x: 0, y: 74, w: 100, h: 26, fill: "#7c3aed", grad: ["#7c3aed", "#0891b2"], gdir: "h" },
      T("ORÇAMENTO GRÁTIS", 6, 77.5, 88, 3.6, "Nunito", "#ffffff", { bold: true, align: "center" }),
      ...contatosF(16, [85, 90.5], "#ffffff", "#ffffff", 2.6, "Nunito"),
    ],
  },
  {
    id: "f-igreja", nome: "Culto e conferência", tipo: "folheto", lado: "frente", bg: "#0f172a",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#0f172a", grad: ["#1e3a8a", "#0f172a"], gdir: "v" },
      ...[[0, 60], [20, 70], [40, 74], [60, 74], [80, 70], [100, 60], [100, 30], [0, 30]].map(([x, y], i) => ({ t: "poly", pts: [[50, 22], [x, y], [i < 6 ? x + 8 : x, i < 6 ? y : y + 10]], fill: "#fde68a", opacity: 0.07 }) as El),
      { t: "circle", x: 50, y: 22, r: 10, fill: "#fde68a", opacity: 0.15 },
      { t: "rect", x: 48.4, y: 12, w: 3.2, h: 20, fill: "#fbbf24" },
      { t: "rect", x: 42.5, y: 17, w: 15, h: 2.6, fill: "#fbbf24" },
      T("CONFERÊNCIA", 6, 38, 88, 5.6, "Cinzel", "#fde68a", { bold: true, align: "center" }),
      T("Tema da conferência", 6, 46, 88, 3.4, "Playfair Display", "#ffffff", { italic: true, align: "center" }),
      { t: "line", x1: 40, y1: 53, x2: 60, y2: 53, stroke: "#fbbf24", sw: 0.2 },
      T("SEXTA E SÁBADO · 19H30", 6, 57, 88, 2.6, "Montserrat", "#ffffff", { align: "center", bold: true, cs: 150 }),
      T("Louvor, palavra e comunhão para toda a família.", 12, 63, 76, 2.3, "Montserrat", "#cbd5e1", { align: "center", lh: 1.35 }),
      { t: "rect", x: 28, y: 73, w: 44, h: 6, fill: "#fbbf24", rx: 3 },
      T("ENTRADA FRANCA", 28, 74.4, 44, 2.4, "Montserrat", "#0f172a", { bold: true, align: "center" }),
      T("Nome da Igreja", 6, 84, 88, 2.8, "Cinzel", "#fde68a", { align: "center", bold: true }),
      T(END, 6, 89.5, 88, 2.2, "Montserrat", "#ffffff", { align: "center" }),
    ],
  },
  {
    id: "f-colonia", nome: "Escola e colônia de férias", tipo: "folheto", lado: "frente", bg: "#fffbeb",
    els: [
      { t: "circle", x: 100, y: 0, r: 16, fill: "#facc15" },
      { t: "circle", x: 0, y: 70, r: 6, fill: "#38bdf8" },
      { t: "circle", x: 100, y: 60, r: 7, fill: "#f472b6" },
      { t: "circle", x: 4, y: 92, r: 9, fill: "#4ade80" },
      T("INSCRIÇÕES ABERTAS", 6, 6, 88, 2.4, "Baloo 2", "#ef4444", { bold: true, cs: 200 }),
      T("Colônia de", 6, 10, 88, 5.6, "Baloo 2", "#1e40af", { bold: true }),
      T("Férias", 6, 17, 88, 8.5, "Baloo 2", "#f97316", { bold: true }),
      T("Para crianças de 4 a 12 anos", 6, 29, 88, 2.6, "Baloo 2", "#334155", { bold: true }),
      ...[["sun", "Recreação ao ar livre", "#facc15"], ["music", "Música e dança", "#f472b6"], ["brush", "Arte e pintura", "#38bdf8"], ["book", "Contação de histórias", "#4ade80"]].flatMap(([ic, tx, c], i) => [
        { t: "circle", x: 14, y: 40 + i * 8.5, r: 3.4, fill: c } as El,
        { t: "icon", icon: ic, x: 11.5, y: 38.2 + i * 8.5, size: 3.6, color: "#1e293b" } as El,
        T(tx, 22, 38.6 + i * 8.5, 70, 2.8, "Baloo 2", "#1e293b", { bold: true }),
      ]),
      { t: "rect", x: 6, y: 76, w: 88, h: 9, fill: "#1e40af", rx: 2 },
      T("Vagas limitadas · garanta já!", 6, 78.3, 88, 3, "Baloo 2", "#ffffff", { bold: true, align: "center" }),
      T("Nome da Escola · " + TEL, 6, 89, 88, 2.4, "Baloo 2", "#1e3a8a", { align: "center", bold: true }),
    ],
  },
  {
    id: "f-moda", nome: "Nova coleção (moda)", tipo: "folheto", lado: "frente", bg: "#ec4899",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 100, fill: "#ec4899", grad: ["#ec4899", "#f97316"], gdir: "d" },
      { t: "rect", x: 6, y: 4, w: 88, h: 46, fill: "#ffffff", opacity: 0.18, rx: 2 },
      { t: "icon", icon: "camera", x: 45, y: 18, size: 7, color: "#ffffff" },
      T("Coloque aqui a foto da coleção (aba Imagens)", 10, 30, 80, 2, "Montserrat", "#ffffff", { align: "center" }),
      T("Nova", 6, 53, 88, 6, "Playfair Display", "#ffffff", { italic: true }),
      T("Coleção", 6, 60, 60, 8, "Playfair Display", "#ffffff", { bold: true }),
      { t: "burst", x: 80, y: 66, r: 10, n: 18, fill: "#ffffff" },
      T("ATÉ\n40%\nOFF", 68, 59.8, 24, 3, "Anton", "#db2777", { align: "center", lh: 0.95 }),
      T("NOME DA LOJA", 6, 75, 88, 2.8, "Montserrat", "#ffffff", { bold: true, cs: 250 }),
      ...contatosF(6, [82, 87.5, 93], "#ffffff", "#ffffff", 2.4),
    ],
  },
  {
    id: "f-agro", nome: "Agropecuária e ofertas", tipo: "folheto", lado: "frente", bg: "#14532d",
    els: [
      { t: "circle", x: 84, y: 10, r: 9, fill: "#facc15" },
      { t: "poly", pts: [[0, 32], [100, 22], [100, 30], [0, 38]], fill: "#65a30d" },
      { t: "icon", icon: "leaf", x: 6, y: 6, size: 5, color: "#a3e635" },
      T("Nome Agro", 6, 12, 70, 6.5, "Oswald", "#ffffff", { bold: true }),
      T("OFERTAS DA SEMANA", 6, 41, 88, 3.6, "Oswald", "#facc15", { bold: true }),
      { t: "rect", x: 6, y: 48, w: 88, h: 30, fill: "#ffffff", rx: 1.5 },
      ...precos([["Ração para cães 15 kg", "R$ 00,00"], ["Sal mineral 25 kg", "R$ 00,00"], ["Sementes de hortaliças", "R$ 00,00"], ["Ferramentas em geral", "consulte"]], 10, 51.5, 6.6, 80, 2.5, "Montserrat", "#14532d", "#65a30d", "#bbf7d0"),
      ...contatosF(6, [83, 88.5, 94], "#facc15", "#ffffff", 2.4),
    ],
  },
  {
    id: "f-padaria", nome: "Padaria e café da manhã", tipo: "folheto", lado: "frente", bg: "#fef3c7",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 34, fill: "#78350f" },
      { t: "path", d: "serrilha", x: 0, y: 34, w: 100, h: 2.5, fill: "#78350f", flipY: true },
      { t: "icon", icon: "coffee", x: 43, y: 4, size: 10, color: "#fde68a" },
      T("Café da manhã", 6, 16, 88, 5.4, "Lobster", "#fde68a", { align: "center" }),
      T("PADARIA NOME", 6, 26, 88, 2.4, "Montserrat", "#fef3c7", { bold: true, align: "center", cs: 250 }),
      ...precos([["Pão francês (kg)", "R$ 00,00"], ["Café com leite", "R$ 00,00"], ["Pão na chapa", "R$ 00,00"], ["Misto quente", "R$ 00,00"], ["Bolo caseiro (fatia)", "R$ 00,00"]], 10, 42, 6.6, 80, 2.6, "Montserrat", "#451a03", "#b45309", "#d6b98c"),
      { t: "rect", x: 14, y: 78, w: 72, h: 7, fill: "#b45309", rx: 3.5 },
      T("Todos os dias a partir das 6h", 14, 79.6, 72, 2.6, "Montserrat", "#ffffff", { bold: true, align: "center" }),
      T(TEL + " · " + END, 6, 90, 88, 2, "Montserrat", "#78350f", { align: "center" }),
    ],
  },
  // ======================= FOLHETO · VERSO =======================
  {
    id: "fv-info", nome: "Informações", tipo: "folheto", lado: "verso", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 2, fill: "#1a2744" },
      T("Sobre nós", 8, 8, 84, 4, "Montserrat", "#1a2744", { bold: true }),
      T("Escreva aqui um pouco sobre a sua empresa, há quanto tempo atua, o que oferece e por que o cliente deve escolher você. Use frases curtas e diretas.", 8, 16, 84, 2.3, "Montserrat", "#333333", { lh: 1.4 }),
      T("Horário de atendimento", 8, 44, 84, 3, "Montserrat", "#1a2744", { bold: true }),
      { t: "icon", icon: "clock", x: 8, y: 51, size: 2.4, color: "#1a2744" },
      T("Segunda a sexta, das 8h às 18h", 13, 50.8, 80, 2.3, "Montserrat", "#333333"),
      { t: "rect", x: 0, y: 84, w: 100, h: 16, fill: "#1a2744" },
      T("(19) 99999-9999 · @seuinstagram", 5, 89.5, 90, 2.6, "Montserrat", "#ffffff", { align: "center" }),
    ],
  },
  {
    id: "fv-precos", nome: "Tabela de preços", tipo: "folheto", lado: "verso", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 14, fill: "#1a2744" },
      T("Tabela de preços", 6, 4, 88, 4.4, "Montserrat", "#ffffff", { bold: true, align: "center" }),
      ...Array.from({ length: 8 }, (_, i) => [
        T(`Produto ou serviço ${i + 1}`, 8, 20 + i * 7.5, 60, 2.6, "Montserrat", "#222222"),
        T("R$ 00,00", 64, 20 + i * 7.5, 28, 2.6, "Montserrat", "#1a2744", { bold: true, align: "right" }),
        { t: "line", x1: 8, y1: 24.8 + i * 7.5, x2: 92, y2: 24.8 + i * 7.5, stroke: "#d1d5db", sw: 0.1 } as El,
      ]).flat(),
      T("Valores sujeitos a alteração sem aviso prévio.", 6, 84, 88, 2, "Montserrat", "#6b7280", { align: "center", italic: true }),
      T("(19) 99999-9999", 6, 89, 88, 3, "Montserrat", "#1a2744", { align: "center", bold: true }),
    ],
  },
  {
    id: "fv-contato", nome: "Contato e redes", tipo: "folheto", lado: "verso", bg: "#F5D000",
    els: [
      T("Fale com a gente", 6, 10, 88, 5, "Oswald", "#1a2744", { bold: true, align: "center" }),
      { t: "rect", x: 10, y: 22, w: 80, h: 34, fill: "#ffffff", rx: 1.5 },
      T("Espaço para mapa, foto da fachada ou QR code (aba Imagens)", 16, 36, 68, 2.2, "Montserrat", "#6b7280", { align: "center" }),
      ...contatosF(16, [64, 71, 78], "#1a2744", "#1a2744", 2.6),
    ],
  },
  {
    id: "fv-servicos-icones", nome: "Serviços com ícones", tipo: "folheto", lado: "verso", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 16, fill: "#7c3aed", grad: ["#7c3aed", "#db2777"], gdir: "h" },
      T("Nossos serviços", 6, 5, 88, 4.4, "Poppins", "#ffffff", { bold: true, align: "center" }),
      ...[["zap", "Serviço um", "#facc15"], ["droplet", "Serviço dois", "#38bdf8"], ["brush", "Serviço três", "#f472b6"], ["hammer", "Serviço quatro", "#fb923c"], ["shield", "Serviço cinco", "#4ade80"], ["clock", "Serviço seis", "#a78bfa"]].flatMap(([ic, tx, c], i) => {
        const cx = 28 + (i % 2) * 44, cy = 26 + Math.floor(i / 2) * 22
        return [
          { t: "circle", x: cx, y: cy, r: 5.5, fill: c } as El,
          { t: "icon", icon: ic, x: cx - 4.3, y: cy - 3.1, size: 6.2, color: "#1e1b4b" } as El,
          T(tx, cx - 20, cy + 7, 40, 2.6, "Poppins", "#1e1b4b", { bold: true, align: "center" }),
          T("Descrição curta do serviço", cx - 21, cy + 10.6, 42, 1.9, "Poppins", "#64748b", { align: "center" }),
        ]
      }),
      { t: "rect", x: 0, y: 86, w: 100, h: 14, fill: "#1e1b4b" },
      T(TEL + " · " + INSTA, 6, 90.6, 88, 2.6, "Poppins", "#ffffff", { align: "center", bold: true }),
    ],
  },
  {
    id: "fv-cupom", nome: "Cupom recortável", tipo: "folheto", lado: "verso", bg: "#facc15",
    els: [
      T("Por que escolher a gente?", 6, 6, 88, 3.8, "Montserrat", "#111111", { bold: true, align: "center" }),
      ...lista(["Atendimento rápido e atencioso", "Preço justo e formas de pagamento", "Garantia em todos os serviços", "Profissionais qualificados"], 10, 16, 6, "checkc", "#111111", "#111111", 2.6, "Montserrat", 72),
      { t: "line", x1: 0, y1: 47, x2: 100, y2: 47, stroke: "#111111", sw: 0.25, dash: true },
      { t: "icon", icon: "scissors", x: 4, y: 45.4, size: 3.2, color: "#111111" },
      { t: "rect", x: 6, y: 52, w: 88, h: 38, fill: "#ffffff", rx: 2, stroke: "#e11d48", sw: 0.3, dash: true },
      T("CUPOM", 6, 55, 88, 3, "Montserrat", "#e11d48", { bold: true, align: "center", cs: 400 }),
      T("15% OFF", 6, 60, 88, 10, "Anton", "#e11d48", { align: "center" }),
      T("Recorte e apresente na loja.\nVálido até __/__/____ · 1 por cliente.", 10, 76, 80, 2.2, "Montserrat", "#374151", { align: "center", lh: 1.35 }),
      T(TEL, 6, 92.5, 88, 2.6, "Montserrat", "#111111", { bold: true, align: "center" }),
    ],
  },
  {
    id: "fv-horarios", nome: "Horários e localização", tipo: "folheto", lado: "verso", bg: "#0f766e",
    els: [
      { t: "icon", icon: "clock", x: 6, y: 6, size: 4.4, color: "#fde68a" },
      T("Horário de atendimento", 15, 6.3, 80, 3.6, "Montserrat", "#ffffff", { bold: true }),
      ...[["Segunda a sexta", "8h às 18h"], ["Sábado", "8h às 13h"], ["Domingo e feriados", "Fechado"]].flatMap(([d, h], i) => [
        { t: "rect", x: 6, y: 15 + i * 7.5, w: 88, h: 6, fill: i % 2 ? "#134e4a" : "#0d9488", rx: 1 } as El,
        T(d, 10, 16.6 + i * 7.5, 50, 2.6, "Montserrat", "#ffffff", { bold: true }),
        T(h, 54, 16.6 + i * 7.5, 36, 2.6, "Montserrat", "#fde68a", { bold: true, align: "right" }),
      ]),
      { t: "icon", icon: "pin", x: 6, y: 44, size: 4.4, color: "#fde68a" },
      T("Onde estamos", 15, 44.3, 80, 3.6, "Montserrat", "#ffffff", { bold: true }),
      { t: "rect", x: 6, y: 52, w: 88, h: 26, fill: "#ccfbf1", rx: 1.5 },
      T("Espaço para mapa ou foto da fachada (aba Imagens)", 14, 63, 72, 2.2, "Montserrat", "#0f766e", { align: "center" }),
      T(END, 6, 81, 88, 2.6, "Montserrat", "#ffffff", { align: "center", bold: true }),
      T(TEL + " · " + INSTA, 6, 88, 88, 2.4, "Montserrat", "#fde68a", { align: "center" }),
    ],
  },
  {
    id: "fv-depoimentos", nome: "Depoimentos de clientes", tipo: "folheto", lado: "verso", bg: "#fdf2f8",
    els: [
      T("O que dizem nossos clientes", 6, 6, 88, 3.8, "Playfair Display", "#831843", { bold: true, align: "center" }),
      ...[0, 1, 2].flatMap((i) => [
        { t: "rect", x: 6, y: 15 + i * 23, w: 88, h: 20, fill: "#ffffff", rx: 2 } as El,
        ...[0, 1, 2, 3, 4].map((k) => ({ t: "burst", x: 11.3 + k * 4.4, y: 18.5 + i * 23, r: 1.05, n: 5, inner: 0.45, fill: "#f59e0b" }) as El),
        T("“Escreva aqui o depoimento real de um cliente, com a autorização dele.”", 10, 22 + i * 23, 80, 2.3, "Lora", "#4a044e", { italic: true, lh: 1.3 }),
        T("— Nome do cliente", 10, 30 + i * 23, 80, 2, "Montserrat", "#be185d", { bold: true }),
      ]),
      { t: "rect", x: 0, y: 86, w: 100, h: 14, fill: "#db2777" },
      T(TEL + " · " + INSTA, 6, 90.6, 88, 2.6, "Montserrat", "#ffffff", { align: "center", bold: true }),
    ],
  },
  {
    id: "fv-cardapio", nome: "Cardápio completo", tipo: "folheto", lado: "verso", bg: "#fffbeb",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 12, fill: "#b91c1c" },
      T("Cardápio", 6, 2.5, 88, 6, "Lobster", "#fef3c7", { align: "center" }),
      { t: "rect", x: 6, y: 16, w: 38, h: 4.4, fill: "#15803d", rx: 1 },
      T("LANCHES", 6, 16.8, 38, 2.6, "Montserrat", "#ffffff", { bold: true, align: "center", cs: 150 }),
      ...precos([["X-burger", "R$ 00,00"], ["X-salada", "R$ 00,00"], ["X-bacon", "R$ 00,00"], ["X-tudo", "R$ 00,00"]], 8, 23.5, 5.6, 84, 2.4, "Montserrat", "#292524", "#b91c1c", "#e7e5e4"),
      { t: "rect", x: 6, y: 47, w: 38, h: 4.4, fill: "#15803d", rx: 1 },
      T("PORÇÕES", 6, 47.8, 38, 2.6, "Montserrat", "#ffffff", { bold: true, align: "center", cs: 150 }),
      ...precos([["Batata frita", "R$ 00,00"], ["Calabresa acebolada", "R$ 00,00"], ["Frango a passarinho", "R$ 00,00"]], 8, 54.5, 5.6, 84, 2.4, "Montserrat", "#292524", "#b91c1c", "#e7e5e4"),
      { t: "rect", x: 6, y: 72.5, w: 38, h: 4.4, fill: "#15803d", rx: 1 },
      T("BEBIDAS", 6, 73.3, 38, 2.6, "Montserrat", "#ffffff", { bold: true, align: "center", cs: 150 }),
      ...precos([["Refrigerante lata", "R$ 00,00"], ["Suco natural", "R$ 00,00"]], 8, 80, 5.6, 84, 2.4, "Montserrat", "#292524", "#b91c1c", "#e7e5e4"),
      T("Delivery: " + TEL, 6, 93, 88, 2.4, "Montserrat", "#b91c1c", { align: "center", bold: true }),
    ],
  },
]

// ---------- combinações prontas (aba Texto) ----------
// Coordenadas numa caixa 2:1 colocada no centro da arte.
export const COMBOS: { id: string; nome: string; prev: string; els: El[] }[] = [
  {
    id: "nome-cargo", nome: "Nome e cargo", prev: "font-bold",
    els: [
      T("Seu Nome", 0, 10, 100, 32, "Montserrat", "@ink", { bold: true, align: "center" }),
      T("Cargo ou profissão", 0, 52, 100, 15, "Montserrat", "@ink", { align: "center" }),
      { t: "line", x1: 42, y1: 80, x2: 58, y2: 80, stroke: "@ink", sw: 1.2 },
    ],
  },
  {
    id: "oferta", nome: "Selo de oferta", prev: "",
    els: [
      { t: "burst", x: 50, y: 50, r: 48, n: 18, fill: "#F5D000" },
      T("50%\nOFF", 30, 22, 40, 26, "Bebas Neue", "#1a2744", { align: "center", lh: 0.95 }),
    ],
  },
  {
    id: "promocao", nome: "Chamada de promoção", prev: "",
    els: [
      T("PROMOÇÃO", 0, 6, 100, 42, "Anton", "@ink", { align: "center" }),
      T("só esta semana", 0, 56, 100, 26, "Dancing Script", "#e11d48", { align: "center", bold: true }),
    ],
  },
  {
    id: "preco", nome: "Etiqueta de preço", prev: "",
    els: [
      { t: "path", d: "etiqueta", x: 15, y: 15, w: 70, h: 70, fill: "#dc2626" },
      T("R$ 29,90", 17, 38, 58, 20, "Montserrat", "#ffffff", { bold: true, align: "center" }),
    ],
  },
  {
    id: "contatos", nome: "Contatos com ícones", prev: "",
    els: [
      ...[["whatsapp", "(19) 99999-9999"], ["mail", "contato@seuemail.com"], ["instagram", "@seuinstagram"]].flatMap(([ic, tx], i) => [
        { t: "icon", icon: ic, x: 8, y: 11 + i * 29, size: 14, color: "@ink" } as El,
        T(tx, 19.5, 11.5 + i * 29, 80, 12, "Montserrat", "@ink"),
      ]),
    ],
  },
  {
    id: "siga", nome: "Siga no Instagram", prev: "",
    els: [
      { t: "rect", x: 10, y: 20, w: 80, h: 60, fill: "#e11d48", rx: 30, grad: ["#f59e0b", "#db2777"], gdir: "h" },
      { t: "icon", icon: "instagram", x: 16, y: 37, size: 26, color: "#ffffff" },
      T("@seuinstagram", 32, 42, 56, 12, "Poppins", "#ffffff", { bold: true }),
    ],
  },
  {
    id: "whats", nome: "Botão WhatsApp", prev: "",
    els: [
      { t: "rect", x: 8, y: 22, w: 84, h: 56, fill: "#16a34a", rx: 28 },
      { t: "icon", icon: "whatsapp", x: 14, y: 37, size: 26, color: "#ffffff" },
      T("(19) 99999-9999", 31, 43, 60, 12, "Montserrat", "#ffffff", { bold: true }),
    ],
  },
  {
    id: "horario", nome: "Horário de atendimento", prev: "",
    els: [
      { t: "rect", x: 4, y: 6, w: 92, h: 88, fill: "#1a2744", rx: 10, grad: ["#1e3a8a", "#0f172a"], gdir: "d" },
      { t: "icon", icon: "clock", x: 10, y: 16, size: 20, color: "#F5D000" },
      T("Horário de atendimento", 23, 20, 72, 10, "Montserrat", "#ffffff", { bold: true }),
      T("Seg. a sex.: 8h às 18h", 10, 48, 80, 12, "Montserrat", "#F5D000"),
      T("Sábado: 8h às 12h", 10, 68, 80, 12, "Montserrat", "#ffffff"),
    ],
  },
  {
    id: "inauguracao", nome: "Promoção de inauguração", prev: "",
    els: [
      { t: "rect", x: 2, y: 4, w: 96, h: 92, fill: "#7c3aed", rx: 6, grad: ["#7c3aed", "#db2777"], gdir: "h" },
      { t: "icon", icon: "sparkles", x: 8, y: 10, size: 16, color: "#fde68a" },
      { t: "icon", icon: "sparkles", x: 84, y: 10, size: 16, color: "#fde68a" },
      T("GRANDE", 0, 12, 100, 18, "Bebas Neue", "#fde68a", { align: "center", cs: 200 }),
      T("INAUGURAÇÃO", 0, 30, 100, 32, "Bebas Neue", "#ffffff", { align: "center" }),
      T("descontos de até 30% · dia 00/00", 0, 72, 100, 9, "Montserrat", "#ffffff", { align: "center", bold: true }),
    ],
  },
  {
    id: "desconto", nome: "Desconto %", prev: "",
    els: [
      { t: "burst", x: 26, y: 50, r: 46, n: 20, fill: "#e11d48" },
      T("-20%", 6, 34, 40, 30, "Anton", "#ffffff", { align: "center" }),
      T("DESCONTO", 54, 22, 46, 18, "Anton", "@ink"),
      T("em toda a loja", 54, 46, 46, 10, "Montserrat", "#e11d48", { bold: true }),
      T("só esta semana", 54, 62, 46, 9, "Montserrat", "@ink"),
    ],
  },
  {
    id: "agende", nome: "Agende já", prev: "",
    els: [
      { t: "rect", x: 6, y: 18, w: 88, h: 64, fill: "#db2777", rx: 32, grad: ["#f97316", "#db2777"], gdir: "h" },
      { t: "icon", icon: "calendar", x: 16, y: 34, size: 32, color: "#ffffff" },
      T("AGENDE JÁ!", 34, 30, 58, 24, "Anton", "#ffffff"),
      T("(19) 99999-9999", 34, 56, 58, 11, "Montserrat", "#ffffff", { bold: true }),
    ],
  },
  {
    id: "delivery", nome: "Delivery", prev: "",
    els: [
      { t: "rect", x: 2, y: 10, w: 96, h: 80, fill: "#dc2626", rx: 8 },
      { t: "circle", x: 22, y: 50, r: 30, fill: "#facc15" },
      { t: "icon", icon: "truck", x: 11, y: 32, size: 36, color: "#dc2626" },
      T("DELIVERY", 41, 22, 55, 28, "Anton", "#ffffff"),
      T("peça pelo WhatsApp", 41, 54, 55, 9, "Montserrat", "#fde68a", { bold: true }),
      T("(19) 99999-9999", 41, 68, 55, 9, "Montserrat", "#ffffff"),
    ],
  },
  {
    id: "orcamento", nome: "Orçamento grátis", prev: "",
    els: [
      { t: "rect", x: 4, y: 14, w: 92, h: 72, fill: "#f97316", rx: 4 },
      { t: "icon", icon: "checkc", x: 10, y: 30, size: 40, color: "#ffffff" },
      T("ORÇAMENTO", 32, 24, 62, 26, "Anton", "#ffffff"),
      T("GRÁTIS · SEM COMPROMISSO", 32, 58, 62, 7.2, "Montserrat", "#111111", { bold: true }),
    ],
  },
  {
    id: "cupom", nome: "Cupom", prev: "",
    els: [
      { t: "rect", x: 3, y: 8, w: 94, h: 84, fill: "#fef9c3", stroke: "#e11d48", sw: 2, dash: true, rx: 6 },
      { t: "icon", icon: "scissors", x: 0, y: 0, size: 14, color: "#e11d48" },
      T("CUPOM", 0, 14, 100, 12, "Montserrat", "#e11d48", { bold: true, align: "center", cs: 400 }),
      T("10% OFF", 0, 28, 100, 34, "Anton", "#111111", { align: "center" }),
      T("use o código SEUCODIGO", 0, 72, 100, 10, "Montserrat", "#374151", { align: "center" }),
    ],
  },
  {
    id: "frete", nome: "Frete grátis", prev: "",
    els: [
      { t: "path", d: "faixa", x: 0, y: 22, w: 100, h: 56, fill: "#0d9488" },
      { t: "icon", icon: "truck", x: 13, y: 35, size: 28, color: "#ffffff" },
      T("FRETE GRÁTIS", 34, 32, 58, 22, "Anton", "#ffffff"),
      T("para todo o bairro", 34, 56, 58, 10, "Montserrat", "#ccfbf1", { bold: true }),
    ],
  },
  {
    id: "novidade", nome: "Novidade (balão)", prev: "",
    els: [
      { t: "path", d: "balao", x: 14, y: 0, w: 72, h: 100, fill: "#facc15" },
      T("NOVIDADE!", 16, 18, 68, 26, "Bungee", "#111111", { align: "center" }),
      T("chegou na loja", 16, 48, 68, 11, "Montserrat", "#111111", { align: "center", bold: true }),
    ],
  },
  {
    id: "pagamento", nome: "Aceitamos Pix e cartões", prev: "",
    els: [
      { t: "rect", x: 4, y: 20, w: 92, h: 60, fill: "#ecfdf5", stroke: "#10b981", sw: 2, rx: 8 },
      { t: "icon", icon: "card", x: 8, y: 35, size: 28, color: "#059669" },
      T("Aceitamos", 33, 30, 62, 11, "Montserrat", "#064e3b"),
      T("Pix e cartões", 33, 45, 62, 13, "Montserrat", "#059669", { bold: true }),
    ],
  },
  {
    id: "24h", nome: "Atendimento 24 horas", prev: "",
    els: [
      { t: "circle", x: 20, y: 50, r: 40, fill: "#dc2626" },
      T("24h", 2, 34, 36, 28, "Anton", "#ffffff", { align: "center" }),
      T("ATENDIMENTO", 44, 26, 56, 18, "Anton", "@ink"),
      T("24 horas · inclusive feriados", 44, 52, 56, 10, "Montserrat", "#dc2626", { bold: true, lh: 1.2 }),
    ],
  },
  {
    id: "leve3", nome: "Leve 3 pague 2", prev: "",
    els: [
      { t: "rect", x: 2, y: 8, w: 48, h: 84, fill: "#2563eb", rx: 6 },
      { t: "rect", x: 50, y: 8, w: 48, h: 84, fill: "#facc15", rx: 6 },
      T("LEVE", 2, 16, 48, 16, "Anton", "#ffffff", { align: "center" }),
      T("3", 2, 32, 48, 50, "Anton", "#ffffff", { align: "center" }),
      T("PAGUE", 50, 16, 48, 16, "Anton", "#111111", { align: "center" }),
      T("2", 50, 32, 48, 50, "Anton", "#111111", { align: "center" }),
    ],
  },
  {
    id: "de-por", nome: "Preço de/por", prev: "",
    els: [
      T("de R$ 59,90", 0, 6, 100, 15, "Montserrat", "#6b7280", { align: "center" }),
      { t: "line", x1: 30, y1: 15, x2: 70, y2: 15, stroke: "#dc2626", sw: 2 },
      T("por", 0, 30, 100, 13, "Montserrat", "@ink", { align: "center" }),
      { t: "rect", x: 18, y: 48, w: 64, h: 46, fill: "#16a34a", rx: 8 },
      T("R$ 39,90", 18, 56, 64, 28, "Anton", "#ffffff", { align: "center" }),
    ],
  },
  {
    id: "garantia", nome: "Serviço com garantia", prev: "",
    els: [
      { t: "icon", icon: "shield", x: 4, y: 10, size: 80, color: "#2563eb" },
      T("SERVIÇO COM", 44, 20, 56, 14, "Montserrat", "@ink", { bold: true }),
      T("GARANTIA", 44, 36, 56, 26, "Anton", "#2563eb"),
      T("qualidade comprovada", 44, 68, 56, 8, "Montserrat", "@ink"),
    ],
  },
  {
    id: "assinatura", nome: "Título elegante", prev: "",
    els: [
      T("Seu Nome", 0, 4, 100, 50, "Great Vibes", "@ink", { align: "center" }),
      T("ATELIÊ · ESTÚDIO · ESPAÇO", 0, 66, 100, 10, "Montserrat", "@ink", { align: "center", cs: 120 }),
    ],
  },
]

// ---------- formas (aba Elementos) ----------
export const FORMAS: { id: string; nome: string }[] = [
  { id: "ret", nome: "Retângulo" },
  { id: "arred", nome: "Retângulo arredondado" },
  { id: "circ", nome: "Círculo" },
  { id: "anel", nome: "Anel" },
  { id: "tri", nome: "Triângulo" },
  { id: "losango", nome: "Losango" },
  { id: "hexagono", nome: "Hexágono" },
  { id: "estrela", nome: "Estrela cheia" },
  { id: "selo", nome: "Selo estourado" },
  { id: "coracao", nome: "Coração cheio" },
  { id: "seta", nome: "Seta grande" },
  { id: "etiqueta", nome: "Etiqueta de preço" },
  { id: "faixa", nome: "Faixa" },
  { id: "balao", nome: "Balão de fala" },
  { id: "onda", nome: "Onda" },
  { id: "mancha", nome: "Mancha orgânica" },
  { id: "borda", nome: "Moldura" },
  { id: "linha", nome: "Linha" },
  { id: "tracejada", nome: "Linha tracejada" },
  { id: "degrade", nome: "Retângulo degradê" },
  { id: "canto", nome: "Canto arredondado" },
  { id: "pincel", nome: "Pincelada" },
  { id: "folha", nome: "Folha" },
  { id: "gota", nome: "Gota" },
  { id: "serrilha", nome: "Serrilha" },
  { id: "blob", nome: "Forma orgânica" },
]
