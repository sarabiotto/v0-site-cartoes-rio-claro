// ============================================================
// TABELA DE PREÇOS — edite aqui para atualizar a calculadora.
// Cada opção tem um preço TOTAL por quantidade (em reais).
// Depois de conferir os valores, mude PRECOS_CONFIRMADOS para true
// para remover o aviso de "valores de exemplo" da página.
// ============================================================

export const PRECOS_CONFIRMADOS = false

export const WHATSAPP = "5519996124615"

export type Opcao = {
  id: string
  label: string
  precos: Record<number, number> // quantidade -> preço total (R$)
}

export type Produto = {
  id: string
  nome: string
  descricao: string
  opcoes: Opcao[]
}

export const produtos: Produto[] = [
  {
    id: "cartao",
    nome: "Cartões de Visita",
    descricao: "9x5 cm, frente e verso colorido",
    opcoes: [
      { id: "couche250", label: "Couchê 250g fosco", precos: { 100: 45, 250: 70, 500: 95, 1000: 150, 2000: 260 } },
      { id: "couche300-verniz", label: "Couchê 300g + verniz localizado", precos: { 100: 70, 250: 105, 500: 150, 1000: 240, 2000: 420 } },
      { id: "laminado", label: "Couchê 300g + laminação fosca", precos: { 100: 80, 250: 120, 500: 170, 1000: 270, 2000: 470 } },
    ],
  },
  {
    id: "panfleto",
    nome: "Panfletos e Folders",
    descricao: "Impressão colorida frente e verso",
    opcoes: [
      { id: "a6", label: "A6 (10x15 cm) couchê 115g", precos: { 1000: 140, 2500: 260, 5000: 420, 10000: 720 } },
      { id: "a5", label: "A5 (15x21 cm) couchê 115g", precos: { 1000: 190, 2500: 360, 5000: 590, 10000: 1010 } },
      { id: "a4", label: "A4 (21x30 cm) couchê 115g", precos: { 1000: 360, 2500: 700, 5000: 1180, 10000: 2050 } },
    ],
  },
  {
    id: "banner",
    nome: "Banners",
    descricao: "Lona 440g com acabamento em ilhós",
    opcoes: [
      { id: "60x90", label: "60 x 90 cm", precos: { 1: 70, 2: 130, 5: 300 } },
      { id: "80x120", label: "80 x 120 cm", precos: { 1: 110, 2: 200, 5: 470 } },
      { id: "100x150", label: "100 x 150 cm", precos: { 1: 160, 2: 300, 5: 700 } },
    ],
  },
  {
    id: "talao",
    nome: "Talões",
    descricao: "Via única ou duplicada, numerado",
    opcoes: [
      { id: "50x2", label: "50 folhas, 2 vias (A5)", precos: { 5: 180, 10: 320, 20: 580 } },
      { id: "50x3", label: "50 folhas, 3 vias (A5)", precos: { 5: 240, 10: 430, 20: 780 } },
    ],
  },
]

export function formatarReais(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`
}
