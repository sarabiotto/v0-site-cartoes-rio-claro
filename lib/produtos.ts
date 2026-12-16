// ============================================================
// TABELA DE PREÇOS — edite aqui para atualizar a calculadora.
// Cada opção tem um preço TOTAL por quantidade (em reais).
// PRECOS_CONFIRMADOS=false mostra um aviso de "valores de exemplo".
// ============================================================

export const PRECOS_CONFIRMADOS = true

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
  prazo: string
  nota?: string
  opcoes: Opcao[]
}

// Banners: a tabela traz o preço de 1 unidade; para várias, multiplica.
const banner = (id: string, label: string, unit: number): Opcao => ({
  id,
  label,
  precos: { 1: unit, 2: unit * 2, 3: unit * 3, 5: unit * 5, 10: unit * 10 },
})

export const produtos: Produto[] = [
  {
    id: "cartao",
    nome: "Cartões de Visita",
    descricao: "Prazo de até 7 dias úteis",
    prazo: "até 7 dias úteis",
    opcoes: [
      { id: "4x0", label: "Colorido frente (4x0)", precos: { 250: 65, 500: 75, 1000: 90 } },
      { id: "4x1", label: "Colorido frente / verso preto e branco (4x1)", precos: { 250: 70, 500: 80, 1000: 100 } },
      { id: "4x4", label: "Colorido frente e verso (4x4)", precos: { 250: 75, 500: 85, 1000: 110 } },
    ],
  },
  {
    id: "cartao-verniz",
    nome: "Cartões Fosco com Verniz Localizado",
    descricao: "Prazo de até 10 dias úteis",
    prazo: "até 10 dias úteis",
    opcoes: [{ id: "4x4", label: "Colorido frente e verso (4x4)", precos: { 500: 190, 1000: 230 } }],
  },
  {
    id: "folheto",
    nome: "Folhetos (90g)",
    descricao: "Prazo de até 7 dias úteis",
    prazo: "até 7 dias úteis",
    opcoes: [
      { id: "10x14-4x0", label: "10 x 14 cm · colorido frente (4x0)", precos: { 1000: 170, 2500: 240, 5000: 330, 10000: 510 } },
      { id: "10x14-4x4", label: "10 x 14 cm · colorido frente e verso (4x4)", precos: { 1000: 200, 2500: 260, 5000: 370, 10000: 550 } },
      { id: "14x20-4x0", label: "14 x 20 cm · colorido frente (4x0)", precos: { 1000: 250, 2500: 340, 5000: 520, 10000: 890 } },
      { id: "14x20-4x4", label: "14 x 20 cm · colorido frente e verso (4x4)", precos: { 1000: 280, 2500: 370, 5000: 550, 10000: 950 } },
    ],
  },
  {
    id: "banner",
    nome: "Banners em Lona",
    descricao: "Prazo de até 7 dias úteis",
    prazo: "até 7 dias úteis",
    nota: "Inclui bastão de madeira e cordão. Lona brilho de alta resistência, acabamento reforçado para uso interno ou externo.",
    opcoes: [
      banner("30x40", "30 x 40 cm", 50),
      banner("40x60", "40 x 60 cm", 60),
      banner("60x90", "60 x 90 cm", 75),
      banner("80x120", "80 x 120 cm", 120),
      banner("100x100", "100 x 100 cm", 120),
      banner("100x120", "100 x 120 cm", 135),
      banner("100x150", "100 x 150 cm", 150),
      banner("150x200", "150 x 200 cm", 260),
    ],
  },
]

export const condicoes = [
  "Valores para pagamento à vista (para crédito parcelado, consulte o valor).",
  "Arte não inclusa.",
  "Pagamento: 50% no pedido e 50% na entrega.",
  "Artes feitas em inteligência artificial precisam estar nos padrões gráficos.",
  "Não nos responsabilizamos por letras pequenas, borradas ou deformadas causadas por essas artes.",
  "Se houver necessidade de formatação do arquivo, haverá custo adicional, combinado com o cliente.",
]

export function formatarReais(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`
}
