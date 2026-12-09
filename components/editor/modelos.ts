// Formatos, fontes, ícones e modelos prontos do editor.
// Coordenadas dos modelos em porcentagem: x e w do LARGURA, y e h da ALTURA;
// size, r, sw e rx em porcentagem da ALTURA.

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

export const FONTES = [
  "Montserrat",
  "Poppins",
  "Roboto",
  "Oswald",
  "Bebas Neue",
  "Playfair Display",
  "Lora",
  "Pacifico",
  "Dancing Script",
  "Arial",
  "Georgia",
]

export const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,700;1,400;1,700&family=Poppins:ital,wght@0,400;0,700;1,400;1,700&family=Roboto:ital,wght@0,400;0,700;1,400;1,700&family=Oswald:wght@400;700&family=Bebas+Neue&family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Lora:ital,wght@0,400;0,700;1,400;1,700&family=Pacifico&family=Dancing+Script:wght@400;700&display=swap"

export const CORES = [
  "#1a2744", "#F5D000", "#ffffff", "#111111", "#6b7280", "#d4a937",
  "#b3191f", "#ff5a5f", "#f97316", "#0f3d2e", "#16a34a", "#7ee2a8",
  "#1d4ed8", "#38bdf8", "#7c3aed", "#ec4899", "#fde68a", "#f5f5f4",
]

// Desenhos dos ícones (traço, 24x24), a partir do conjunto lucide (licença ISC)
export const ICONES: Record<string, { nome: string; svg: string }> = {
  phone: { nome: "Telefone", svg: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>' },
  whatsapp: { nome: "WhatsApp", svg: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>' },
  mail: { nome: "E-mail", svg: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>' },
  pin: { nome: "Endereço", svg: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>' },
  instagram: { nome: "Instagram", svg: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>' },
  facebook: { nome: "Facebook", svg: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>' },
  globe: { nome: "Site", svg: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>' },
  clock: { nome: "Horário", svg: '<path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/>' },
  star: { nome: "Estrela", svg: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>' },
  heart: { nome: "Coração", svg: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>' },
  check: { nome: "Check", svg: '<path d="M20 6 9 17l-5-5"/>' },
  scissors: { nome: "Tesoura", svg: '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>' },
  camera: { nome: "Câmera", svg: '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>' },
}

export function iconeSvg(id: string, cor: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONES[id].svg}</svg>`
}

export type El =
  | { t: "text"; text: string; x: number; y: number; w: number; size: number; font: string; color: string; bold?: boolean; italic?: boolean; align?: "left" | "center" | "right"; lh?: number; cs?: number }
  | { t: "rect"; x: number; y: number; w: number; h: number; fill: string; rx?: number; stroke?: string; sw?: number; opacity?: number }
  | { t: "circle"; x: number; y: number; r: number; fill: string; stroke?: string; sw?: number; opacity?: number }
  | { t: "line"; x1: number; y1: number; x2: number; y2: number; stroke: string; sw: number }
  | { t: "icon"; icon: string; x: number; y: number; size: number; color: string }

export type Modelo = { id: string; nome: string; tipo: "cartao" | "folheto"; lado: Lado; bg: string; els: El[] }

const contatos = (x: number, ys: number[], cor: string, texto: string, size = 4.6): El[] => {
  const itens: [string, string][] = [
    ["whatsapp", "(19) 99999-9999"],
    ["mail", "contato@seuemail.com"],
    ["pin", "Rua Exemplo, 123 · Rio Claro - SP"],
  ]
  return itens.flatMap(([icon, txt], i) => [
    { t: "icon", icon, x, y: ys[i], size, color: cor } as El,
    { t: "text", text: txt, x: x + 5, y: ys[i] - 0.3, w: 55, size, font: "Montserrat", color: texto } as El,
  ])
}

export const MODELOS: Modelo[] = [
  // ---------- Cartão: frente ----------
  {
    id: "c-classico", nome: "Clássico", tipo: "cartao", lado: "frente", bg: "#1a2744",
    els: [
      { t: "rect", x: 0, y: 0, w: 2.5, h: 100, fill: "#F5D000" },
      { t: "text", text: "Seu Nome", x: 8, y: 18, w: 70, size: 11, font: "Montserrat", color: "#ffffff", bold: true },
      { t: "text", text: "Cargo ou profissão", x: 8, y: 37, w: 70, size: 5.8, font: "Montserrat", color: "#F5D000" },
      { t: "line", x1: 8, y1: 52, x2: 18, y2: 52, stroke: "#F5D000", sw: 0.7 },
      ...contatos(8, [62, 74, 86], "#F5D000", "#ffffff"),
    ],
  },
  {
    id: "c-minimal", nome: "Minimalista", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      { t: "text", text: "Seu Nome", x: 10, y: 24, w: 80, size: 11, font: "Playfair Display", color: "#111111", align: "center" },
      { t: "text", text: "CARGO OU PROFISSÃO", x: 10, y: 44, w: 80, size: 4.4, font: "Montserrat", color: "#6b7280", align: "center", cs: 200 },
      { t: "line", x1: 45, y1: 57, x2: 55, y2: 57, stroke: "#111111", sw: 0.4 },
      { t: "text", text: "(19) 99999-9999  ·  contato@seuemail.com", x: 5, y: 67, w: 90, size: 4.8, font: "Montserrat", color: "#111111", align: "center" },
      { t: "text", text: "@seuinstagram", x: 10, y: 78, w: 80, size: 4.8, font: "Montserrat", color: "#6b7280", align: "center" },
    ],
  },
  {
    id: "c-moderno", nome: "Moderno", tipo: "cartao", lado: "frente", bg: "#ffffff",
    els: [
      { t: "rect", x: 64, y: 0, w: 36, h: 100, fill: "#0f3d2e" },
      { t: "circle", x: 82, y: 50, r: 20, fill: "#7ee2a8" },
      { t: "text", text: "LOGO", x: 72, y: 44, w: 20, size: 7, font: "Poppins", color: "#0f3d2e", bold: true, align: "center" },
      { t: "text", text: "Seu Nome", x: 7, y: 17, w: 54, size: 9.5, font: "Poppins", color: "#0f3d2e", bold: true },
      { t: "text", text: "Cargo ou profissão", x: 7, y: 34, w: 54, size: 5, font: "Poppins", color: "#16a34a" },
      ...contatos(7, [58, 70, 82], "#0f3d2e", "#222222", 4.6),
    ],
  },
  {
    id: "c-elegante", nome: "Elegante", tipo: "cartao", lado: "frente", bg: "#111111",
    els: [
      { t: "rect", x: 4, y: 7, w: 92, h: 86, fill: "transparent", stroke: "#d4a937", sw: 0.5 },
      { t: "text", text: "Seu Nome", x: 10, y: 24, w: 80, size: 11, font: "Playfair Display", color: "#d4a937", align: "center" },
      { t: "text", text: "Cargo ou profissão", x: 10, y: 45, w: 80, size: 5, font: "Playfair Display", color: "#f5f5f4", italic: true, align: "center" },
      { t: "line", x1: 44, y1: 58, x2: 56, y2: 58, stroke: "#d4a937", sw: 0.4 },
      { t: "text", text: "(19) 99999-9999", x: 10, y: 65, w: 80, size: 4.8, font: "Montserrat", color: "#f5f5f4", align: "center" },
      { t: "text", text: "contato@seuemail.com", x: 10, y: 75, w: 80, size: 4.8, font: "Montserrat", color: "#f5f5f4", align: "center" },
    ],
  },
  {
    id: "c-vibrante", nome: "Vibrante", tipo: "cartao", lado: "frente", bg: "#ff5a5f",
    els: [
      { t: "circle", x: 95, y: 5, r: 38, fill: "#ffffff", opacity: 0.15 },
      { t: "circle", x: 3, y: 100, r: 26, fill: "#ffffff", opacity: 0.15 },
      { t: "text", text: "SEU NOME", x: 8, y: 18, w: 80, size: 14, font: "Bebas Neue", color: "#ffffff" },
      { t: "text", text: "Cargo ou profissão", x: 8, y: 42, w: 80, size: 5.5, font: "Poppins", color: "#ffffff" },
      ...contatos(8, [60, 72, 84], "#ffffff", "#ffffff", 4.6),
    ],
  },
  {
    id: "c-amarelo", nome: "Destaque amarelo", tipo: "cartao", lado: "frente", bg: "#F5D000",
    els: [
      { t: "rect", x: 0, y: 76, w: 100, h: 24, fill: "#1a2744" },
      { t: "text", text: "Seu Nome", x: 7, y: 15, w: 86, size: 11, font: "Oswald", color: "#1a2744", bold: true },
      { t: "text", text: "Cargo ou profissão", x: 7, y: 37, w: 86, size: 5.5, font: "Oswald", color: "#1a2744" },
      { t: "text", text: "@seuinstagram", x: 7, y: 55, w: 86, size: 4.6, font: "Montserrat", color: "#1a2744" },
      { t: "icon", icon: "whatsapp", x: 7, y: 84, size: 4.6, color: "#F5D000" },
      { t: "text", text: "(19) 99999-9999", x: 12, y: 83.7, w: 35, size: 4.6, font: "Montserrat", color: "#ffffff" },
      { t: "icon", icon: "mail", x: 47, y: 84, size: 4.6, color: "#F5D000" },
      { t: "text", text: "contato@seuemail.com", x: 52, y: 83.7, w: 45, size: 4.6, font: "Montserrat", color: "#ffffff" },
    ],
  },
  // ---------- Cartão: verso ----------
  {
    id: "cv-logo", nome: "Logo central", tipo: "cartao", lado: "verso", bg: "#1a2744",
    els: [
      { t: "circle", x: 50, y: 42, r: 24, fill: "#F5D000" },
      { t: "text", text: "LOGO", x: 30, y: 35, w: 40, size: 10, font: "Montserrat", color: "#1a2744", bold: true, align: "center" },
      { t: "text", text: "Seu slogan aqui", x: 10, y: 76, w: 80, size: 5.5, font: "Montserrat", color: "#ffffff", align: "center" },
    ],
  },
  {
    id: "cv-slogan", nome: "Slogan", tipo: "cartao", lado: "verso", bg: "#f5f5f4",
    els: [
      { t: "text", text: "Qualidade que você vê e sente.", x: 10, y: 34, w: 80, size: 8, font: "Playfair Display", color: "#111111", italic: true, align: "center" },
      { t: "line", x1: 44, y1: 66, x2: 56, y2: 66, stroke: "#111111", sw: 0.4 },
      { t: "text", text: "www.seusite.com.br", x: 10, y: 72, w: 80, size: 4.8, font: "Montserrat", color: "#6b7280", align: "center" },
    ],
  },
  {
    id: "cv-servicos", nome: "Lista de serviços", tipo: "cartao", lado: "verso", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 6, fill: "#1a2744" },
      { t: "text", text: "Nossos serviços", x: 8, y: 16, w: 84, size: 7, font: "Montserrat", color: "#1a2744", bold: true },
      ...["Serviço número um", "Serviço número dois", "Serviço número três"].flatMap((s, i) => [
        { t: "icon", icon: "check", x: 8, y: 40 + i * 15, size: 5, color: "#16a34a" } as El,
        { t: "text", text: s, x: 14, y: 39.5 + i * 15, w: 78, size: 5, font: "Montserrat", color: "#222222" } as El,
      ]),
    ],
  },
  // ---------- Folheto: frente ----------
  {
    id: "f-promo", nome: "Promoção", tipo: "folheto", lado: "frente", bg: "#1a2744",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 3, fill: "#F5D000" },
      { t: "text", text: "SUPER PROMOÇÃO", x: 5, y: 8, w: 90, size: 8, font: "Bebas Neue", color: "#F5D000", align: "center" },
      { t: "text", text: "Nome da sua empresa", x: 5, y: 18.5, w: 90, size: 2.8, font: "Montserrat", color: "#ffffff", align: "center" },
      { t: "circle", x: 50, y: 40, r: 13, fill: "#F5D000" },
      { t: "text", text: "50%\nOFF", x: 25, y: 32, w: 50, size: 6.5, font: "Bebas Neue", color: "#1a2744", align: "center", lh: 0.95 },
      { t: "text", text: "Descreva aqui a sua oferta, os produtos em destaque e a validade da promoção.", x: 10, y: 58, w: 80, size: 2.5, font: "Montserrat", color: "#ffffff", align: "center", lh: 1.3 },
      { t: "rect", x: 0, y: 80, w: 100, h: 20, fill: "#F5D000" },
      { t: "text", text: "(19) 99999-9999", x: 5, y: 84, w: 90, size: 4, font: "Montserrat", color: "#1a2744", bold: true, align: "center" },
      { t: "text", text: "Rua Exemplo, 123 · Rio Claro - SP", x: 5, y: 91, w: 90, size: 2.2, font: "Montserrat", color: "#1a2744", align: "center" },
    ],
  },
  {
    id: "f-servicos", nome: "Serviços", tipo: "folheto", lado: "frente", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 28, fill: "#0f3d2e" },
      { t: "text", text: "SEUS SERVIÇOS", x: 6, y: 8, w: 88, size: 5, font: "Poppins", color: "#ffffff", bold: true, align: "center" },
      { t: "text", text: "Qualidade e atendimento que fazem a diferença", x: 6, y: 17, w: 88, size: 2.3, font: "Poppins", color: "#7ee2a8", align: "center" },
      ...["Primeiro serviço oferecido", "Segundo serviço oferecido", "Terceiro serviço oferecido", "Quarto serviço oferecido"].flatMap((s, i) => [
        { t: "icon", icon: "check", x: 10, y: 37 + i * 8, size: 2.8, color: "#16a34a" } as El,
        { t: "text", text: s, x: 17, y: 36.8 + i * 8, w: 75, size: 2.6, font: "Poppins", color: "#222222" } as El,
      ]),
      { t: "rect", x: 8, y: 75, w: 84, h: 16, fill: "#7ee2a8", rx: 1.5 },
      { t: "text", text: "(19) 99999-9999", x: 8, y: 78, w: 84, size: 3.4, font: "Poppins", color: "#0f3d2e", bold: true, align: "center" },
      { t: "text", text: "@seuinstagram · Rio Claro - SP", x: 8, y: 84.5, w: 84, size: 2.2, font: "Poppins", color: "#0f3d2e", align: "center" },
    ],
  },
  {
    id: "f-evento", nome: "Evento", tipo: "folheto", lado: "frente", bg: "#111111",
    els: [
      { t: "circle", x: 100, y: 0, r: 30, fill: "#d4a937", opacity: 0.18 },
      { t: "circle", x: 0, y: 100, r: 24, fill: "#d4a937", opacity: 0.18 },
      { t: "text", text: "Nome do Evento", x: 8, y: 20, w: 84, size: 6, font: "Playfair Display", color: "#d4a937", align: "center" },
      { t: "text", text: "SÁBADO · 20 DE DEZEMBRO · 19H", x: 8, y: 34, w: 84, size: 2.4, font: "Montserrat", color: "#ffffff", align: "center", cs: 150 },
      { t: "line", x1: 42, y1: 42, x2: 58, y2: 42, stroke: "#d4a937", sw: 0.25 },
      { t: "text", text: "Conte aqui o que vai acontecer, as atrações e o que está incluso no ingresso.", x: 12, y: 48, w: 76, size: 2.5, font: "Montserrat", color: "#f5f5f4", align: "center", lh: 1.35 },
      { t: "text", text: "Local do evento · Rio Claro - SP", x: 8, y: 82, w: 84, size: 2.4, font: "Montserrat", color: "#d4a937", align: "center" },
      { t: "text", text: "Informações: (19) 99999-9999", x: 8, y: 87, w: 84, size: 2.2, font: "Montserrat", color: "#ffffff", align: "center" },
    ],
  },
  // ---------- Folheto: verso ----------
  {
    id: "fv-info", nome: "Informações", tipo: "folheto", lado: "verso", bg: "#ffffff",
    els: [
      { t: "rect", x: 0, y: 0, w: 100, h: 2, fill: "#1a2744" },
      { t: "text", text: "Sobre nós", x: 8, y: 8, w: 84, size: 4, font: "Montserrat", color: "#1a2744", bold: true },
      { t: "text", text: "Escreva aqui um pouco sobre a sua empresa, há quanto tempo atua, o que oferece e por que o cliente deve escolher você. Use frases curtas e diretas.", x: 8, y: 16, w: 84, size: 2.3, font: "Montserrat", color: "#333333", lh: 1.4 },
      { t: "text", text: "Horário de atendimento", x: 8, y: 44, w: 84, size: 3, font: "Montserrat", color: "#1a2744", bold: true },
      { t: "icon", icon: "clock", x: 8, y: 51, size: 2.4, color: "#1a2744" },
      { t: "text", text: "Segunda a sexta, das 8h às 18h", x: 13, y: 50.8, w: 80, size: 2.3, font: "Montserrat", color: "#333333" },
      { t: "rect", x: 0, y: 84, w: 100, h: 16, fill: "#1a2744" },
      { t: "text", text: "(19) 99999-9999 · @seuinstagram", x: 5, y: 89.5, w: 90, size: 2.6, font: "Montserrat", color: "#ffffff", align: "center" },
    ],
  },
]
