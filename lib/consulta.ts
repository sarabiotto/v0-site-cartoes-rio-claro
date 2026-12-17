// ============================================================
// O QUE O CLIENTE PODE ESCOLHER NA CAIXINHA "CONSULTAR VALORES".
// Sem preços: só as opções. Para mudar uma opção, edite a lista.
// ============================================================

export type Grupo = {
  id: string
  titulo: string
  opcoes: string[]
  /** permite marcar mais de uma opção */
  multi?: boolean
  /** mostra a opção "Outro" com um campo para digitar */
  outro?: boolean
}

export type ItemConsulta = {
  id: string
  nome: string
  grupos: Grupo[]
}

const arte: Grupo = {
  id: "arte",
  titulo: "Arte",
  opcoes: ["Já tenho a arte", "Vou criar no editor do site", "Preciso que criem"],
}

export const itensConsulta: ItemConsulta[] = [
  {
    id: "cartao",
    nome: "Cartões de visita",
    grupos: [
      {
        id: "impressao",
        titulo: "Impressão",
        opcoes: [
          "Colorido só na frente",
          "Frente colorida e verso preto",
          "Colorido frente e verso",
          "Fosco com verniz localizado",
        ],
      },
      { id: "quantidade", titulo: "Quantidade", opcoes: ["250", "500", "1.000"], outro: true },
      arte,
    ],
  },
  {
    id: "folheto",
    nome: "Folhetos",
    grupos: [
      { id: "tamanho", titulo: "Tamanho", opcoes: ["10 x 14 cm", "14 x 20 cm"], outro: true },
      { id: "impressao", titulo: "Impressão", opcoes: ["Só na frente", "Frente e verso"] },
      { id: "quantidade", titulo: "Quantidade", opcoes: ["1.000", "2.500", "5.000", "10.000"], outro: true },
      arte,
    ],
  },
  {
    id: "banner",
    nome: "Banners em lona",
    grupos: [
      {
        id: "tamanho",
        titulo: "Tamanho",
        opcoes: [
          "30 x 40 cm",
          "40 x 60 cm",
          "60 x 90 cm",
          "80 x 120 cm",
          "100 x 100 cm",
          "100 x 120 cm",
          "100 x 150 cm",
          "150 x 200 cm",
        ],
        outro: true,
      },
      { id: "quantidade", titulo: "Quantidade", opcoes: ["1", "2", "3", "5"], outro: true },
      arte,
    ],
  },
  {
    id: "redes",
    nome: "Redes sociais",
    grupos: [
      {
        id: "precisa",
        titulo: "O que você precisa",
        opcoes: ["Posts", "Carrosséis", "Reels", "Stories", "Gestão completa do Instagram"],
        multi: true,
      },
    ],
  },
  {
    id: "trafego",
    nome: "Tráfego pago (anúncios)",
    grupos: [
      {
        id: "objetivo",
        titulo: "Objetivo",
        opcoes: ["Mais mensagens no WhatsApp", "Clientes da minha região", "Mais seguidores", "Divulgar promoção ou evento"],
        multi: true,
      },
      { id: "onde", titulo: "Onde anunciar", opcoes: ["Instagram e Facebook", "Google", "Ainda não sei"] },
    ],
  },
  {
    id: "outro",
    nome: "Outro",
    grupos: [],
  },
]

export type Escolhas = Record<string, { marcadas: string[]; outro: string }>

/** Monta a mensagem que vai pronta para o WhatsApp. */
export function mensagemConsulta(
  selecionados: string[],
  escolhas: Record<string, Escolhas>,
  detalhes: string,
  nome: string,
) {
  const linhas = ["Olá! Vim pelo site e quero consultar valores."]
  for (const item of itensConsulta.filter((i) => selecionados.includes(i.id) && i.grupos.length > 0)) {
    linhas.push("", `*${item.nome}*`)
    for (const g of item.grupos) {
      const e = escolhas[item.id]?.[g.id]
      if (!e) continue
      const valores = [...e.marcadas.filter((m) => m !== "Outro"), ...(e.marcadas.includes("Outro") && e.outro.trim() ? [e.outro.trim()] : [])]
      if (valores.length) linhas.push(`• ${g.titulo}: ${valores.join(", ")}`)
    }
  }
  if (detalhes.trim()) linhas.push("", `Detalhes: ${detalhes.trim()}`)
  if (nome.trim()) linhas.push("", `Meu nome: ${nome.trim()}`)
  return linhas.join("\n")
}
