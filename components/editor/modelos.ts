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
  "Josefin Sans": IW, Rubik: IW, Kanit: IW, Inter: "wght@400;700",
  Oswald: "wght@400;700", "Bebas Neue": "", Anton: "", "Archivo Black": "", "Barlow Condensed": IW, Righteous: "", "Abril Fatface": "",
  "Playfair Display": IW, Lora: IW, Merriweather: IW, "Cormorant Garamond": IW, Cinzel: "wght@400;700", "Libre Baskerville": "ital,wght@0,400;0,700;1,400",
  Pacifico: "", "Dancing Script": "wght@400;700", "Great Vibes": "", Lobster: "", Satisfy: "", Caveat: "wght@400;700", "Permanent Marker": "", Allura: "",
}

export const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?" +
  Object.entries(FONTES_GOOGLE)
    .map(([f, v]) => "family=" + f.replace(/ /g, "+") + (v ? ":" + v : ""))
    .join("&") +
  "&display=swap"

export const GRUPOS_FONTES: { nome: string; fontes: string[] }[] = [
  { nome: "Sem serifa", fontes: ["Montserrat", "Poppins", "Roboto", "Open Sans", "Lato", "Raleway", "Nunito", "Quicksand", "Josefin Sans", "Rubik", "Kanit", "Inter", "Arial"] },
  { nome: "Impacto e títulos", fontes: ["Oswald", "Bebas Neue", "Anton", "Archivo Black", "Barlow Condensed", "Righteous", "Abril Fatface"] },
  { nome: "Com serifa (elegantes)", fontes: ["Playfair Display", "Lora", "Merriweather", "Cormorant Garamond", "Cinzel", "Libre Baskerville", "Georgia"] },
  { nome: "Manuscritas", fontes: ["Pacifico", "Dancing Script", "Great Vibes", "Lobster", "Satisfy", "Caveat", "Permanent Marker", "Allura"] },
]
export const FONTES = GRUPOS_FONTES.flatMap((g) => g.fontes)

export const CORES = [
  "#1a2744", "#F5D000", "#ffffff", "#111111", "#6b7280", "#d4a937",
  "#b3191f", "#ff5a5f", "#f97316", "#0f3d2e", "#16a34a", "#7ee2a8",
  "#1d4ed8", "#38bdf8", "#7c3aed", "#ec4899", "#fde68a", "#f5f5f4",
  "#fbe9ef", "#8a2b52", "#fff7ed", "#9a3412", "#0f172a", "#22d3ee",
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
    ["pin", "Rua Exemplo, 123 · Rio Claro - SP"],
  ]
  return itens.slice(0, ys.length).flatMap(([icon, txt], i) => [
    { t: "icon", icon, x, y: ys[i], size, color: cor } as El,
    T(txt, x + 5, ys[i] - 0.3, w, size, font, texto),
  ])
}
const contatosF = (x: number, ys: number[], cor: string, texto: string, size = 2.4, font = "Montserrat"): El[] =>
  [["whatsapp", "(19) 99999-9999"], ["instagram", "@seuinstagram"], ["pin", "Rua Exemplo, 123 · Rio Claro - SP"]]
    .slice(0, ys.length)
    .flatMap(([icon, txt], i) => [
      { t: "icon", icon, x, y: ys[i], size, color: cor } as El,
      T(txt, x + 6, ys[i] - 0.2, 80, size, font, texto),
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
      T("DESIGN DE SOBRANCELHAS · ESTÉTICA", 8, 44, 62, 4.2, "Montserrat", "#8a2b52", { cs: 120 }),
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
      ...contatos(7, [58, 70, 82], "#f97316", "#ffffff", 4.6, "Barlow Condensed", 42),
    ],
  },
  {
    id: "c-advocacia", nome: "Advocacia e consultoria", tipo: "cartao", lado: "frente", bg: "#0e1f3a",
    els: [
      { t: "line", x1: 8, y1: 12, x2: 92, y2: 12, stroke: "#c9a75a", sw: 0.35 },
      { t: "line", x1: 8, y1: 88, x2: 92, y2: 88, stroke: "#c9a75a", sw: 0.35 },
      { t: "icon", icon: "shield", x: 46.5, y: 19, size: 9, color: "#c9a75a" },
      T("Dr. Seu Nome", 8, 33, 84, 10, "Cormorant Garamond", "#f5f0e6", { bold: true, align: "center" }),
      T("ADVOGADO · OAB/SP 000.000", 8, 52, 84, 4.4, "Montserrat", "#c9a75a", { align: "center", cs: 150 }),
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
      T("Rua Exemplo, 123 · Rio Claro - SP", 7, 84, 86, 4.6, "Nunito", "#ffffff", { bold: true }),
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
      { t: "icon", icon: "whatsapp", x: 7, y: 50, size: 4.6, color: "#111111" },
      T("(19) 99999-9999", 12, 49.7, 50, 4.6, "Roboto", "#111111"),
    ],
  },
  {
    id: "c-restaurante", nome: "Restaurante e comida", tipo: "cartao", lado: "frente", bg: "#7f1d1d",
    els: [
      { t: "circle", x: 80, y: 50, r: 36, fill: "#fef3c7" },
      { t: "icon", icon: "utensils", x: 72.5, y: 36, size: 28, color: "#7f1d1d" },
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
      { t: "icon", icon: "paw", x: 4, y: 84, size: 7, color: "#fdba74" },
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
      T("Cartão fidelidade", 6, 9, 88, 7, "Pacifico", "#8a2b52", { align: "center" }),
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
      T("Rua Exemplo, 123 · Rio Claro - SP", 8, 80, 84, 4.6, "Montserrat", "#1a2744", { bold: true }),
    ],
  },
  {
    id: "cv-agenda", nome: "Agendamento", tipo: "cartao", lado: "verso", bg: "#fbe9ef",
    els: [
      T("Seu próximo horário", 6, 10, 88, 6.4, "Great Vibes", "#8a2b52", { align: "center" }),
      ...[0, 1, 2].flatMap((i) => [
        T("Data ____/____    Hora ____:____", 10, 34 + i * 17, 80, 5, "Montserrat", "#5b1d37", { align: "center" }),
      ]),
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
      T("Rua Exemplo, 123 · Rio Claro - SP", 5, 91, 90, 2.2, "Montserrat", "#1a2744", { align: "center" }),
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
      T("@seuinstagram · Rio Claro - SP", 8, 84.5, 84, 2.2, "Poppins", "#0f3d2e", { align: "center" }),
    ],
  },
  {
    id: "f-evento", nome: "Evento", tipo: "folheto", lado: "frente", bg: "#111111",
    els: [
      { t: "circle", x: 100, y: 0, r: 30, fill: "#d4a937", opacity: 0.18 },
      { t: "circle", x: 0, y: 100, r: 24, fill: "#d4a937", opacity: 0.18 },
      T("Nome do Evento", 8, 20, 84, 6, "Playfair Display", "#d4a937", { align: "center" }),
      T("SÁBADO · 20 DE DEZEMBRO · 19H", 8, 34, 84, 2.4, "Montserrat", "#ffffff", { align: "center", cs: 150 }),
      { t: "line", x1: 42, y1: 42, x2: 58, y2: 42, stroke: "#d4a937", sw: 0.25 },
      T("Conte aqui o que vai acontecer, as atrações e o que está incluso no ingresso.", 12, 48, 76, 2.5, "Montserrat", "#f5f5f4", { align: "center", lh: 1.35 }),
      T("Local do evento · Rio Claro - SP", 8, 82, 84, 2.4, "Montserrat", "#d4a937", { align: "center" }),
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
      T("Rua Exemplo, 123 · Rio Claro - SP", 8, 86, 84, 2.3, "Montserrat", "#d4a937", { align: "center" }),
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
      ...[["house", "120 m² construídos · terreno de 250 m²"], ["key", "2 vagas de garagem · quintal amplo"], ["pin", "Bairro Exemplo · Rio Claro - SP"]].flatMap(([ic, tx], i) => [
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
      { t: "path", d: "onda", x: 0, y: 66, w: 100, h: 36, fill: "#ffffff" },
      { t: "icon", icon: "grad", x: 42, y: 8, size: 10, color: "#F5D000" },
      T("MATRÍCULAS ABERTAS", 5, 24, 90, 5, "Kanit", "#ffffff", { align: "center", bold: true }),
      T("Nome do curso", 5, 33, 90, 3.6, "Kanit", "#F5D000", { align: "center" }),
      ...["Aulas presenciais e online", "Certificado de conclusão", "Turmas pela manhã e à noite"].flatMap((s, i) => [
        { t: "icon", icon: "checkc", x: 22, y: 43 + i * 6, size: 2.8, color: "#F5D000" } as El,
        T(s, 28, 42.9 + i * 6, 60, 2.5, "Kanit", "#ffffff"),
      ]),
      T("Vagas limitadas!", 5, 78, 90, 3.6, "Kanit", "#1d4ed8", { align: "center", bold: true }),
      T("(19) 99999-9999 · @seuinstagram", 5, 86, 90, 2.4, "Kanit", "#1e3a8a", { align: "center" }),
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
      T("PROMOÇÃO", 0, 2, 100, 46, "Anton", "@ink", { align: "center" }),
      T("só esta semana", 0, 56, 100, 26, "Dancing Script", "#e11d48", { align: "center", bold: true }),
    ],
  },
  {
    id: "preco", nome: "Etiqueta de preço", prev: "",
    els: [
      { t: "path", d: "etiqueta", x: 15, y: 15, w: 70, h: 70, fill: "#dc2626" },
      T("R$ 29,90", 17, 33, 56, 26, "Montserrat", "#ffffff", { bold: true, align: "center" }),
    ],
  },
  {
    id: "contatos", nome: "Contatos com ícones", prev: "",
    els: [
      ...[["whatsapp", "(19) 99999-9999"], ["mail", "contato@seuemail.com"], ["instagram", "@seuinstagram"]].flatMap(([ic, tx], i) => [
        { t: "icon", icon: ic, x: 10, y: 8 + i * 30, size: 18, color: "@ink" } as El,
        T(tx, 22, 8.5 + i * 30, 75, 17, "Montserrat", "@ink"),
      ]),
    ],
  },
  {
    id: "siga", nome: "Siga no Instagram", prev: "",
    els: [
      { t: "rect", x: 10, y: 20, w: 80, h: 60, fill: "#e11d48", rx: 30, grad: ["#f59e0b", "#db2777"], gdir: "h" },
      { t: "icon", icon: "instagram", x: 18, y: 36, size: 28, color: "#ffffff" },
      T("@seuinstagram", 30, 38, 58, 20, "Poppins", "#ffffff", { bold: true }),
    ],
  },
  {
    id: "whats", nome: "Botão WhatsApp", prev: "",
    els: [
      { t: "rect", x: 8, y: 22, w: 84, h: 56, fill: "#16a34a", rx: 28 },
      { t: "icon", icon: "whatsapp", x: 15, y: 36, size: 28, color: "#ffffff" },
      T("(19) 99999-9999", 27, 38, 62, 21, "Montserrat", "#ffffff", { bold: true }),
    ],
  },
  {
    id: "assinatura", nome: "Título elegante", prev: "",
    els: [
      T("Seu Nome", 0, 4, 100, 50, "Great Vibes", "@ink", { align: "center" }),
      T("ATELIÊ · ESTÚDIO · ESPAÇO", 0, 66, 100, 11, "Montserrat", "@ink", { align: "center", cs: 250 }),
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
]
