import type { Metadata } from "next"
import Link from "next/link"
import { PaginaLegal } from "@/components/pagina-legal"
import { linkWhatsApp } from "@/lib/produtos"
import { EMPRESA, identificacaoLegal } from "@/lib/empresa"

export const metadata: Metadata = {
  title: "Termos de Uso | Cartões Rio Claro",
  description:
    "Regras simples para usar o site da Cartões Rio Claro, a calculadora de preços, o editor de arte e para contratar nossos serviços.",
}

const EMAIL = EMPRESA.email

export default function TermosPage() {
  const whats = linkWhatsApp("Olá! Tenho uma dúvida sobre os Termos de Uso do site.")
  const identificacao = identificacaoLegal()
  return (
    <PaginaLegal titulo="Termos de Uso" atualizacao="16 de dezembro de 2026">
      <section>
        <p>
          Estes termos explicam como funciona o site da <strong>{EMPRESA.nomeFantasia}</strong>
          {identificacao && <> ({identificacao})</>} e como são feitos os pedidos. Eles são curtos e diretos, e não
          tiram nenhum direito que a lei garante a você, em especial o Código de Defesa do Consumidor.
        </p>
      </section>

      <section>
        <h2>1. Como funciona um pedido</h2>
        <p>
          O site não vende nada automaticamente. Você simula o valor e envia o pedido pelo WhatsApp ou e-mail. Antes de
          fechar, enviamos um resumo com produto, quantidade, valor total, forma de pagamento, prazo e, se houver,
          frete ou outros custos. O pedido só fica fechado quando você confirma esse resumo.
        </p>
      </section>

      <section>
        <h2>2. Preços da calculadora e das páginas de serviços</h2>
        <ul>
          <li>
            Os preços de impressos valem para o produto, a quantidade e as condições mostradas: pagamento à vista, arte
            não inclusa e sem frete. Pagamento parcelado, entrega, formatação do arquivo ou qualquer item diferente do
            simulado podem mudar o valor, e a diferença é sempre informada antes de você fechar.
          </li>
          <li>
            Nas redes sociais, os valores por item são de referência; o desconto de um pacote mensal é combinado com
            você. A gestão de tráfego pago é sob consulta, e a verba dos anúncios é paga por você direto à plataforma
            (Meta ou Google), separada do nosso serviço.
          </li>
          <li>
            Os preços do site podem ser atualizados. Vale o preço mostrado no momento em que você fez a solicitação,
            para o mesmo produto e condições.
          </li>
          <li>Pagamento dos impressos: 50% ao fechar o pedido e 50% na entrega, salvo outra forma combinada.</li>
        </ul>
      </section>

      <section>
        <h2>3. Prazos, retirada e entrega</h2>
        <p>
          Os prazos informados são em dias úteis e confirmados no resumo do pedido. A retirada é gratuita, com endereço
          e horário combinados pelo WhatsApp. A entrega em outro endereço tem frete informado antes de você fechar.
        </p>
      </section>

      <section>
        <h2>4. Aprovação da arte e problemas no material</h2>
        <p>
          Os impressos são feitos sob medida a partir da arte que você aprova. Por isso, confira com atenção textos,
          telefones, cores e medidas antes de aprovar. Se o material chegar com defeito de impressão ou diferente da
          arte aprovada, fale com a gente: refazemos o material ou devolvemos o valor, conforme o Código de Defesa do
          Consumidor. Não respondemos por erros que já estavam na arte aprovada por você, nem por baixa qualidade
          causada por arquivos enviados fora dos padrões gráficos (por exemplo, imagens de baixa resolução ou artes
          geradas por inteligência artificial com letras borradas).
        </p>
      </section>

      <section>
        <h2>5. Direito de arrependimento</h2>
        <p>
          Se você é consumidor e fechou o pedido a distância (pelo WhatsApp, e-mail ou outro canal fora de um
          estabelecimento), pode desistir em até 7 dias, contados da contratação ou do recebimento do produto, conforme
          o art. 49 do Código de Defesa do Consumidor. Basta avisar pelo mesmo canal usado no pedido ou pelo e-mail{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>; os valores pagos são devolvidos. Como os impressos são
          personalizados e a produção começa logo depois da aprovação da arte, recomendamos tirar todas as dúvidas
          antes de aprovar.
        </p>
      </section>

      <section>
        <h2>6. Serviços de redes sociais e tráfego pago</h2>
        <p>
          O que está incluído, os valores e os prazos de cada serviço são combinados com você antes da contratação.
          Trabalhamos para alcançar bons resultados, mas não é possível garantir número de vendas, seguidores ou
          contatos, porque eles dependem também do mercado e das plataformas. As regras e a aprovação dos anúncios são
          definidas pelas próprias plataformas (Meta e Google).
        </p>
      </section>

      <section>
        <h2>7. Editor de arte</h2>
        <p>
          O editor de arte é gratuito e funciona no seu navegador. O projeto fica salvo apenas no seu aparelho: se você
          limpar os dados do navegador ou trocar de aparelho, ele pode ser perdido. Para guardar uma cópia, use o botão
          “Salvar projeto” do editor, que baixa o arquivo para o seu aparelho.
        </p>
      </section>

      <section>
        <h2>8. Conteúdo que você coloca na arte</h2>
        <p>
          Você é responsável pelos textos, imagens, logotipos e demais conteúdos que coloca no editor ou nos envia, e
          declara ter o direito de usá-los. Não use conteúdo de terceiros sem autorização nem conteúdo ilegal,
          ofensivo ou enganoso. Podemos recusar pedidos que desrespeitem a lei ou direitos de outras pessoas.
        </p>
      </section>

      <section>
        <h2>9. Propriedade intelectual do site</h2>
        <p>
          A marca, o logotipo, os textos, o layout e os modelos do site pertencem à Cartões Rio Claro ou são usados
          com autorização. Você pode usar os modelos do editor para criar a sua própria arte, mas não pode copiar ou
          revender o site ou os modelos em si.
        </p>
      </section>

      <section>
        <h2>10. Privacidade</h2>
        <p>
          O tratamento de dados pessoais está explicado na nossa{" "}
          <Link href="/privacidade">Política de Privacidade</Link>.
        </p>
      </section>

      <section>
        <h2>11. Lei aplicável e foro</h2>
        <p>
          Estes termos seguem as leis do Brasil. Se você é consumidor, pode resolver qualquer questão no foro do seu
          domicílio, conforme o Código de Defesa do Consumidor.
        </p>
      </section>

      <section>
        <h2>12. Atendimento</h2>
        <p>
          Dúvidas, reclamações ou pedidos de cancelamento? Fale com a gente pelo e-mail{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a> ou pelo{" "}
          <a href={whats} target="_blank" rel="noopener noreferrer">
            WhatsApp {EMPRESA.whatsappExibicao}
          </a>
          , de segunda a sexta, das 8h às 18h. Respondemos em até 5 dias.
          {EMPRESA.endereco && <> Endereço: {EMPRESA.endereco}.</>}
        </p>
      </section>
    </PaginaLegal>
  )
}
