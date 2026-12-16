import type { Metadata } from "next"
import Link from "next/link"
import { PaginaLegal } from "@/components/pagina-legal"
import { linkWhatsApp } from "@/lib/produtos"

export const metadata: Metadata = {
  title: "Termos de Uso | Cartões Rio Claro",
  description: "Regras simples para usar o site da Cartões Rio Claro, o editor de arte e a calculadora de preços.",
}

const EMAIL = "cartoesrioclaro@gmail.com"

export default function TermosPage() {
  const whats = linkWhatsApp("Olá! Tenho uma dúvida sobre os Termos de Uso do site.")
  return (
    <PaginaLegal titulo="Termos de Uso" atualizacao="dezembro de 2026">
      <section>
        <p>
          Ao usar este site da <strong>Cartões Rio Claro - Representação Gráfica</strong>, você concorda com estes
          termos. Eles são curtos e diretos.
        </p>
      </section>

      <section>
        <h2>1. Calculadora de preços e valores</h2>
        <p>
          Os valores mostrados na calculadora e nas páginas de serviços são estimativas para ajudar você a planejar.
          O preço final, o prazo e os detalhes do pedido são sempre confirmados com a gente pelo WhatsApp antes de
          fechar. Valores podem mudar sem aviso até a confirmação do pedido.
        </p>
      </section>

      <section>
        <h2>2. Editor de arte</h2>
        <p>
          O editor de arte é gratuito e funciona no seu navegador. O projeto fica salvo apenas no seu aparelho; se
          você limpar os dados do navegador ou trocar de aparelho, ele pode ser perdido. Antes de imprimir, confira
          textos, telefones, cores e medidas da sua arte.
        </p>
      </section>

      <section>
        <h2>3. Conteúdo que você coloca na arte</h2>
        <p>
          Você é responsável pelos textos, imagens, logotipos e demais conteúdos que coloca no editor ou nos envia, e
          declara ter o direito de usá-los. Não use conteúdo de terceiros sem autorização nem conteúdo ilegal,
          ofensivo ou enganoso. Podemos recusar pedidos que desrespeitem a lei ou direitos de outras pessoas.
        </p>
      </section>

      <section>
        <h2>4. Propriedade intelectual do site</h2>
        <p>
          A marca, o logotipo, os textos, o layout e os modelos do site pertencem à Cartões Rio Claro ou são usados
          com autorização. Você pode usar os modelos do editor para criar a sua própria arte, mas não pode copiar ou
          revender o site ou os modelos em si.
        </p>
      </section>

      <section>
        <h2>5. Serviços de redes sociais e tráfego pago</h2>
        <p>
          As condições de cada serviço (o que está incluído, valores e prazos) são combinadas diretamente com você
          antes da contratação. Resultados de anúncios e de redes sociais não são garantidos.
        </p>
      </section>

      <section>
        <h2>6. Privacidade</h2>
        <p>
          O tratamento de dados pessoais está explicado na nossa{" "}
          <Link href="/privacidade">Política de Privacidade</Link>.
        </p>
      </section>

      <section>
        <h2>7. Lei aplicável</h2>
        <p>
          Estes termos seguem as leis do Brasil. Qualquer questão será resolvida no foro do domicílio do consumidor,
          conforme o Código de Defesa do Consumidor, quando aplicável.
        </p>
      </section>

      <section>
        <h2>8. Contato</h2>
        <p>
          Dúvidas? Fale com a gente pelo e-mail <a href={`mailto:${EMAIL}`}>{EMAIL}</a> ou pelo{" "}
          <a href={whats} target="_blank" rel="noopener noreferrer">
            WhatsApp (19) 99612-4615
          </a>
          .
        </p>
      </section>
    </PaginaLegal>
  )
}
