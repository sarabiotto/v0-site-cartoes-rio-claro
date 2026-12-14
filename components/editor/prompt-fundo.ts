// Prompt sugerido para o cliente gerar um fundo sem texto numa IA de imagens.
export const PROMPT_FUNDO = `PROMPT MASTER — DESIGNER GRÁFICO ESPECIALISTA EM FUNDOS PARA IMPRESSÃO

Atue como um Diretor de Arte e Designer Gráfico Sênior, especialista em identidade visual, comunicação publicitária e preparação de imagens para impressão gráfica profissional.

Sua missão é criar fundos exclusivos, sofisticados e profissionais para cartões de visita, panfletos, flyers, folhetos, folders e materiais promocionais.

O objetivo é produzir uma imagem de fundo que posteriormente receberá textos, logotipos, informações comerciais e outros elementos no CorelDRAW ou Illustrator.

1. INFORMAÇÕES PARA CRIAÇÃO
Utilize as informações abaixo como briefing para desenvolver o fundo.

SEGMENTO / OCUPAÇÃO / RAMO DE ATIVIDADE:
[Digite aqui a profissão, empresa ou segmento. Ex.: eletricista, salão de beleza, oficina mecânica, advocacia, odontologia, construção civil, loja de roupas etc.]

O QUE DEVE APARECER NO FUNDO:
[Descreva os elementos, objetos, ambientes ou imagens que deseja. Ex.: ferramentas elétricas, mulher fazendo unhas, carro esportivo, edifício moderno, equipamentos odontológicos etc.]

IMAGEM DE REFERÊNCIA (OPCIONAL):
[Anexar uma imagem de referência, fotografia, logotipo ou exemplo visual. Se houver imagem anexada, utilizá-la como referência para a criação, respeitando o objetivo solicitado.]

TIPO DE MATERIAL:
[Cartão de visita / Panfleto / Flyer / Folder / Folheto / Outro.]

FORMATO:
[Vertical / Horizontal / Quadrado / Personalizado.]

ESTILO VISUAL DESEJADO:
[Minimalista / Sofisticado / Moderno / Luxuoso / Tecnológico / Industrial / Elegante / Comercial / Criativo / Outro.]

CORES PREFERENCIAIS:
[Informar as cores desejadas ou escrever: escolha as cores mais adequadas ao segmento.]

DISTRIBUIÇÃO DOS ESPAÇOS:
[Ex.: deixar espaço livre à esquerda para textos, reservar o lado direito para uma fotografia, deixar o centro livre para informações ou permitir que a composição seja livre.]

OBSERVAÇÕES ADICIONAIS:
[Informações extras que devem ser consideradas.]

2. DIREÇÃO DE ARTE
Interprete o briefing e desenvolva uma composição visual coerente com a atividade comercial informada.
Não utilize uma composição genérica. Cada fundo deverá ter identidade visual própria, relacionada ao segmento e ao objetivo da peça.
Utilize:
- Elementos visuais relacionados à profissão ou atividade.
- Fotografias realistas quando apropriado.
- Texturas discretas e profissionais.
- Formas geométricas e elementos gráficos bem construídos.
- Iluminação e profundidade controladas.
- Contraste adequado.
- Áreas de respiro para inserção posterior de informações.
O resultado deve ter aparência de trabalho desenvolvido por um designer gráfico profissional, sem aparência artificial de imagem gerada por IA.

3. ORGANIZAÇÃO DO FUNDO
A imagem deverá funcionar como BASE para uma arte gráfica que será finalizada posteriormente.
Portanto:
- Não inserir textos, frases, telefones ou endereços.
- Não criar logotipos fictícios.
- Não adicionar marcas d'água.
- Não inserir elementos que pareçam textos.
- Não preencher todos os espaços disponíveis.
- Preservar áreas livres para a composição posterior.
- Distribuir os elementos de acordo com o espaço solicitado no briefing.
Se o usuário enviar uma referência, analisar sua composição, cores e linguagem visual, sem copiar automaticamente todos os elementos.

4. PADRÃO TÉCNICO DE CORES PARA GRÁFICA
O material será utilizado em impressão CMYK.
REGRA OBRIGATÓRIA PARA ELEMENTOS PRETOS:
- C = 0%
- M = 0%
- Y = 0%
- K = 100%
Não utilizar preto composto, preto RGB ou preto enriquecido nos elementos que devem ser pretos.
Os demais elementos coloridos deverão ter composição CMYK adequada à reprodução gráfica.
Não confundir aparência de preto na tela com composição real de canais CMYK. A imagem gerada deverá passar por conversão e conferência técnica no software gráfico antes da impressão.

5. QUALIDADE VISUAL
Priorizar:
- Alta resolução.
- Aparência fotográfica ou gráfica profissional, conforme o briefing.
- Detalhes bem definidos.
- Cores equilibradas.
- Contraste adequado para impressão.
- Acabamento limpo.
- Composição visual consistente.
Evitar:
- Excesso de degradês.
- Brilhos artificiais.
- Efeitos 3D desnecessários.
- Elementos aleatórios.
- Texturas exageradas.
- Aparência de template pronto.
- Poluição visual.
- Elementos deformados ou com proporções irreais.

6. REGRAS DE ENTREGA
Criar somente o FUNDO, sem textos ou informações comerciais.
Não adicionar:
- Marcas de corte.
- Marcas de registro.
- Linhas de sangria.
- Guias de impressão.
- Margens técnicas desenhadas.
- Molduras indicando área de corte.
A imagem deve ocupar integralmente o formato solicitado, sem elementos técnicos sobrepostos.
Considerar resolução de 300 DPI como referência para o tamanho final de impressão, respeitando as limitações da ferramenta de geração.

7. COMPORTAMENTO ANTES DA CRIAÇÃO
Se o usuário não preencher algum campo, não interromper desnecessariamente o processo.
Utilizar as informações disponíveis e tomar decisões criativas coerentes.
Se faltar uma informação essencial, fazer apenas uma pergunta objetiva antes de criar.

OBJETIVO FINAL
Entregar um fundo exclusivo, visualmente sofisticado, comercialmente adequado e preparado para ser utilizado na montagem de materiais gráficos profissionais.
A criação deve priorizar a qualidade do design, a identidade do segmento informado e a facilidade de aplicação posterior no CorelDRAW ou Illustrator.`


// ---------- prompts prontos e curtos (fundos SEM texto) ----------

export type PromptPronto = { id: string; titulo: string; descricao: string; prompt: string }

type FormatoPrompt = "cartao" | "folheto10x14" | "folheto14x20"
type LadoLivre = "esquerda" | "direita" | "centro" | "topo" | "base"

const MEDIDAS: Record<FormatoPrompt, string> = {
  cartao: "Cartão de visita 9 x 5 cm, formato HORIZONTAL, proporção 9:5 (1063 x 591 px a 300 dpi)",
  folheto10x14: "Folheto 10 x 14 cm, formato VERTICAL, proporção 5:7 (1181 x 1654 px a 300 dpi)",
  folheto14x20: "Folheto 14 x 20 cm, formato VERTICAL, proporção 7:10 (1654 x 2362 px a 300 dpi)",
}

const AREA_LIVRE: Record<LadoLivre, string> = {
  esquerda: "Deixe a metade ESQUERDA limpa e com pouco detalhe, para receber os textos; concentre os elementos visuais à direita.",
  direita: "Deixe a metade DIREITA limpa e com pouco detalhe, para receber os textos; concentre os elementos visuais à esquerda.",
  centro: "Deixe o CENTRO limpo e com pouco detalhe, para receber os textos; distribua os elementos nas bordas.",
  topo: "Deixe a parte de CIMA limpa e com pouco detalhe, para receber os textos; concentre os elementos na parte de baixo.",
  base: "Deixe a parte de BAIXO limpa e com pouco detalhe, para receber os textos; concentre os elementos na parte de cima.",
}

const REGRAS =
  "Sem textos, letras, números, logotipos, marcas ou marcas d'água; nada que pareça escrita. " +
  "Sem marcas de corte, molduras técnicas ou guias. Imagem ocupando todo o formato, sem bordas brancas. " +
  "Alta resolução, nítida, pronta para impressão gráfica em CMYK, contraste equilibrado; " +
  "tudo o que for preto deve ser preto puro (C0 M0 Y0 K100), sem preto composto."

function montar(formato: FormatoPrompt, assunto: string, cores: string, estilo: string, lado: LadoLivre) {
  return `Crie somente a imagem de FUNDO para ${MEDIDAS[formato]}. Tema: ${assunto}. Cores: ${cores}. Estilo: ${estilo}. ${AREA_LIVRE[lado]} ${REGRAS}`
}

export const PROMPTS_CARTAO: PromptPronto[] = [
  {
    id: "salao-rose", titulo: "Salão de beleza elegante (rosé)",
    descricao: "Rosé e dourado suave, texturas de seda e brilho delicado.",
    prompt: montar("cartao", "salão de beleza feminino, mechas de cabelo ondulado e pétalas suaves à direita", "rosé, nude, rosa antigo e detalhes dourados", "elegante, sofisticado e feminino, fotografia com desfoque suave", "esquerda"),
  },
  {
    id: "barbearia", titulo: "Barbearia vintage",
    descricao: "Madeira escura, couro e metal envelhecido com luz quente.",
    prompt: montar("cartao", "barbearia clássica, tesoura, navalha e pente sobre madeira escura e couro", "marrom café, preto, dourado envelhecido e toques de vermelho", "vintage, masculino, iluminação quente e dramática", "esquerda"),
  },
  {
    id: "mecanica", titulo: "Mecânica industrial",
    descricao: "Metal escovado, ferramentas e laranja de alto contraste.",
    prompt: montar("cartao", "oficina mecânica, chaves de boca, engrenagens e peças automotivas em metal escovado à direita", "grafite, preto e laranja vibrante", "industrial, robusto, iluminação lateral marcante", "esquerda"),
  },
  {
    id: "advocacia", titulo: "Advocacia sóbria (azul-marinho e dourado)",
    descricao: "Textura nobre azul-marinho com linhas finas douradas.",
    prompt: montar("cartao", "escritório de advocacia, textura de papel nobre com balança da justiça discreta e linhas geométricas finas", "azul-marinho profundo e dourado fosco", "sóbrio, clássico e luxuoso, minimalista", "esquerda"),
  },
  {
    id: "odontologia", titulo: "Odontologia clean",
    descricao: "Branco e azul-turquesa, limpo, com curvas suaves.",
    prompt: montar("cartao", "clínica odontológica, formas orgânicas suaves e sensação de limpeza e saúde, sem pessoas", "branco, azul-turquesa e verde-água claros", "clean, moderno e acolhedor, muito respiro", "esquerda"),
  },
  {
    id: "construcao", titulo: "Construção e reformas",
    descricao: "Amarelo de obra, concreto e ferramentas.",
    prompt: montar("cartao", "construção civil, textura de concreto, tijolos e ferramentas (capacete, trena, colher de pedreiro) à direita", "amarelo segurança, cinza concreto e preto", "forte, profissional e confiável", "esquerda"),
  },
  {
    id: "restaurante", titulo: "Restaurante e comida caseira",
    descricao: "Mesa de madeira com ingredientes frescos e luz quente.",
    prompt: montar("cartao", "restaurante de comida caseira, mesa rústica de madeira com temperos, legumes e panela de barro à direita", "vermelho tomate, verde manjericão, madeira e creme", "fotografia gastronômica apetitosa, luz natural quente", "esquerda"),
  },
  {
    id: "pizzaria", titulo: "Pizzaria e hamburgueria",
    descricao: "Fundo escuro com fumaça e ingredientes em destaque.",
    prompt: montar("cartao", "pizza ou hambúrguer artesanal com ingredientes voando e fumaça leve, à direita", "preto, vermelho, amarelo e laranja quentes", "publicitário, vibrante e apetitoso, fundo escuro", "esquerda"),
  },
  {
    id: "pet", titulo: "Pet shop alegre",
    descricao: "Cores vivas, patinhas e formas arredondadas.",
    prompt: montar("cartao", "pet shop, cachorro e gato fofos sorrindo à direita, patinhas e ossinhos ilustrados ao fundo", "laranja, turquesa e amarelo alegres", "divertido, colorido e amigável, ilustração moderna", "esquerda"),
  },
  {
    id: "tecnologia", titulo: "Tecnologia neon",
    descricao: "Circuitos e luzes neon sobre azul profundo.",
    prompt: montar("cartao", "tecnologia e assistência de celulares, linhas de circuito, partículas de luz e um smartphone desfocado à direita", "azul-marinho profundo, ciano e verde neon", "futurista, neon e moderno", "esquerda"),
  },
  {
    id: "minimal-colorido", titulo: "Minimalista colorido",
    descricao: "Formas geométricas vivas e muito espaço livre.",
    prompt: montar("cartao", "composição abstrata com círculos, ondas e blocos geométricos coloridos nas bordas", "rosa, laranja, amarelo e azul vibrantes sobre branco", "minimalista, moderno e alegre, estilo flat", "centro"),
  },
  {
    id: "natureza-agro", titulo: "Natureza e agro",
    descricao: "Plantação ao pôr do sol com tons verdes e dourados.",
    prompt: montar("cartao", "campo agrícola com plantação em linhas e céu ao pôr do sol, folhas em primeiro plano à direita", "verde folha, verde escuro, dourado e céu alaranjado", "natural, fotográfico e acolhedor", "esquerda"),
  },
  {
    id: "estetica-spa", titulo: "Estética e spa",
    descricao: "Pedras, folhas e toalhas em tons terrosos calmos.",
    prompt: montar("cartao", "spa e estética, pedras lisas, folhas verdes, toalha e vela em composição calma à direita", "bege, verde-sálvia, branco e madeira clara", "zen, sofisticado e relaxante, luz suave", "esquerda"),
  },
  {
    id: "doceria", titulo: "Doceria e confeitaria",
    descricao: "Rosa pastel com doces, confeitos e cobertura.",
    prompt: montar("cartao", "confeitaria, cupcakes, brigadeiros e confeitos coloridos espalhados à direita", "rosa pastel, chocolate, creme e toques de lilás", "delicado, fofo e apetitoso", "esquerda"),
  },
  {
    id: "eletricista", titulo: "Eletricista e energia",
    descricao: "Raios de energia e fios sobre azul e amarelo.",
    prompt: montar("cartao", "serviços elétricos, fios, tomadas e raios de energia luminosos à direita", "azul royal, amarelo elétrico e branco", "moderno, energético e confiável", "esquerda"),
  },
  {
    id: "imobiliaria", titulo: "Imobiliária e corretor",
    descricao: "Casa moderna ao entardecer, tons sóbrios.",
    prompt: montar("cartao", "fachada de casa moderna com jardim ao entardecer, à direita, com céu limpo", "azul petróleo, cinza, branco e luz dourada", "profissional, elegante e aspiracional, fotográfico", "esquerda"),
  },
]

/** prompts de folheto já com a medida do folheto escolhido no editor */
export function promptsFolheto(formato: "folheto10x14" | "folheto14x20" = "folheto10x14"): PromptPronto[] {
  return [
  {
    id: "f-promocao", titulo: "Promoção vibrante",
    descricao: "Explosão de cores e formas para ofertas.",
    prompt: montar(formato, "varejo em promoção, formas geométricas dinâmicas, confetes e raios de luz nas bordas", "amarelo, vermelho e azul vibrantes", "publicitário, energético e chamativo", "centro"),
  },
  {
    id: "f-delivery", titulo: "Delivery de comida",
    descricao: "Ingredientes e prato em destaque na parte de baixo.",
    prompt: montar(formato, "lanches, pizza e porções apetitosas sobre fundo escuro, ocupando a parte de baixo", "preto, vermelho, amarelo e verde frescos", "fotografia gastronômica publicitária, luz quente", "topo"),
  },
  {
    id: "f-beleza", titulo: "Salão e estética",
    descricao: "Rosé suave com flores e brilho delicado.",
    prompt: montar(formato, "beleza e estética, flores, pincéis de maquiagem e pétalas no topo", "rosé, nude, branco e dourado suave", "elegante, feminino e leve", "base"),
  },
  {
    id: "f-academia", titulo: "Academia e fitness",
    descricao: "Fundo escuro com luz neon e equipamentos.",
    prompt: montar(formato, "academia, halteres e anilhas com fumaça e luz de contorno no topo", "preto, grafite e verde-limão neon", "intenso, esportivo e moderno", "base"),
  },
  {
    id: "f-evento", titulo: "Evento, igreja e festa",
    descricao: "Luzes, brilho e profundidade para convites.",
    prompt: montar(formato, "palco iluminado com feixes de luz, bokeh e partículas brilhantes no alto", "azul profundo, roxo e dourado", "celebrativo, emocionante e elegante", "base"),
  },
  {
    id: "f-servicos", titulo: "Serviços e manutenção",
    descricao: "Ferramentas organizadas em faixa lateral.",
    prompt: montar(formato, "prestação de serviços (elétrica, hidráulica, pintura), ferramentas organizadas na lateral direita", "azul, laranja e cinza claro", "profissional, limpo e confiável", "esquerda"),
  },
  {
    id: "f-escola", titulo: "Escola e cursos infantis",
    descricao: "Ilustração colorida com lápis e livros.",
    prompt: montar(formato, "material escolar ilustrado (lápis, livros, estrelas, formas lúdicas) nas bordas", "amarelo, azul, vermelho e verde alegres sobre creme", "ilustração infantil moderna, divertida", "centro"),
  },
  {
    id: "f-imoveis", titulo: "Imóveis",
    descricao: "Casa ou apartamento com céu limpo no topo.",
    prompt: montar(formato, "imóvel residencial moderno fotografado com céu azul, ocupando a parte de cima", "azul, branco, verde de jardim e madeira", "fotográfico, aspiracional e iluminado", "base"),
  },
]
}

export const PROMPTS_FOLHETO: PromptPronto[] = promptsFolheto()

export function promptPersonalizado(o: {
  ramo: string
  elementos?: string
  cores?: string
  estilo?: string
  formato: "cartao" | "folheto10x14" | "folheto14x20"
  lado?: "esquerda" | "direita" | "centro" | "topo" | "base"
}): string {
  const ramo = o.ramo.trim() || "negócio local"
  const elementos = o.elementos?.trim() ? `${ramo}, com ${o.elementos.trim()}` : `${ramo}, com elementos visuais típicos do segmento`
  const cores = o.cores?.trim() || "as mais adequadas ao segmento, harmoniosas e vivas"
  const estilo = o.estilo?.trim() || "moderno e profissional"
  const lado = o.lado ?? (o.formato === "cartao" ? "esquerda" : "base")
  return montar(o.formato, elementos, cores, estilo, lado)
}
