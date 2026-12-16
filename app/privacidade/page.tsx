import type { Metadata } from "next"
import Link from "next/link"
import { PaginaLegal } from "@/components/pagina-legal"
import { linkWhatsApp } from "@/lib/produtos"
import { EMPRESA, identificacaoLegal } from "@/lib/empresa"

export const metadata: Metadata = {
  title: "Política de Privacidade | Cartões Rio Claro",
  description:
    "Como a Cartões Rio Claro trata dados pessoais neste site, conforme a Lei Geral de Proteção de Dados (LGPD - Lei 13.709/2018).",
}

const EMAIL = EMPRESA.email

export default function PrivacidadePage() {
  const whats = linkWhatsApp("Olá! Tenho uma dúvida sobre meus dados pessoais (LGPD).")
  const identificacao = identificacaoLegal()
  return (
    <PaginaLegal titulo="Política de Privacidade" atualizacao="16 de dezembro de 2026">
      <section>
        <p>
          Esta política explica, de forma simples, quais dados pessoais são tratados quando você usa este site e
          fala com a gente, para que servem, com quem são compartilhados e quais são os seus direitos, conforme a Lei
          Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
        </p>
      </section>

      <section>
        <h2>1. Quem é o responsável pelos dados</h2>
        <p>
          O controlador dos dados é a <strong>{EMPRESA.nomeFantasia}</strong>
          {identificacao && <> ({identificacao})</>}.
        </p>
        <p>
          <strong>Canal de atendimento ao titular:</strong> para qualquer assunto sobre os seus dados pessoais,
          escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a> ou fale pelo{" "}
          <a href={whats} target="_blank" rel="noopener noreferrer">
            WhatsApp {EMPRESA.whatsappExibicao}
          </a>
          . Como agente de tratamento de pequeno porte, não somos obrigados a indicar um encarregado (Resolução
          CD/ANPD nº 2/2022, art. 11), e este canal cumpre essa função.
        </p>
      </section>

      <section>
        <h2>2. Quais dados tratamos</h2>
        <p>Este site não tem cadastro, login nem formulários. Os dados tratados são:</p>
        <ul>
          <li>
            <strong>Contato que você inicia:</strong> quando você nos chama pelo WhatsApp ou envia um e-mail, recebemos
            o seu nome, número de telefone ou e-mail e o que você escrever ou enviar (por exemplo, os arquivos da sua
            arte). Para fechar um pedido ou serviço, também podemos pedir dados para entrega, pagamento e emissão de
            documento fiscal (como CPF ou CNPJ e endereço).
          </li>
          <li>
            <strong>Editor de arte (/criar-arte):</strong> o seu projeto, incluindo textos e imagens que você colocar
            nele, fica salvo apenas no seu próprio navegador (armazenamento local). Nada disso é enviado para nós. Só
            recebemos a sua arte se você mesmo mandar o arquivo pelo WhatsApp ou e-mail. Para mostrar as fontes de
            letra, o editor carrega arquivos do Google Fonts; por isso, o seu navegador se conecta aos servidores do
            Google, que recebem o seu endereço IP.
          </li>
          <li>
            <strong>Estatísticas de acesso:</strong> usamos a Vercel Web Analytics para saber, de forma agregada,
            quantas pessoas visitam as páginas e de onde vêm os acessos (país, tipo de aparelho e navegador, página de
            origem). A ferramenta não usa cookies, não grava nada no seu aparelho e não nos mostra quem você é.
          </li>
          <li>
            <strong>Registros técnicos:</strong> como em qualquer site, a empresa de hospedagem (Vercel) recebe dados
            técnicos da conexão, como endereço IP, data e hora do acesso e tipo de navegador, para entregar as páginas e
            manter a segurança.
          </li>
          <li>
            <strong>Serviços de redes sociais e tráfego pago:</strong> quando cuidamos das redes ou dos anúncios da sua
            empresa, podemos ter acesso, nas próprias plataformas, a dados de seguidores e de pessoas que interagem com
            os anúncios. Nesses casos, a sua empresa é a controladora desses dados e nós atuamos como operador,
            seguindo as suas instruções e apenas para executar o serviço.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Cookies e armazenamento local</h2>
        <p>
          Hoje este site <strong>não usa cookies</strong>. Ele usa apenas o armazenamento local do seu navegador, para
          duas funções necessárias:
        </p>
        <ul>
          <li>
            <strong>editor-arte:cartao, editor-arte:folheto10x14 e editor-arte:folheto14x20:</strong> guardam o projeto que você está montando no editor de arte, para você não
            perder o trabalho (uma chave por formato, criada só quando você usa aquele formato);
          </li>
          <li>
            <strong>cartoes-aviso-privacidade:</strong> lembra que você já viu o aviso de privacidade.
          </li>
        </ul>
        <p>
          Esses dados ficam só no seu aparelho e você pode apagá-los quando quiser, limpando os dados do site nas
          configurações do navegador. Ao clicar nos links do WhatsApp, Instagram ou Facebook, você sai deste site e
          passa a seguir as regras de privacidade dessas plataformas. Se um dia passarmos a usar cookies que não sejam
          necessários (por exemplo, de publicidade), vamos pedir o seu consentimento antes.
        </p>
      </section>

      <section>
        <h2>4. Para que usamos e com qual base legal</h2>
        <ul>
          <li>
            <strong>Responder você, fazer orçamentos e executar pedidos e serviços</strong> (gráficos, redes sociais
            e tráfego pago): execução de contrato ou de procedimentos preliminares a pedido do titular (art. 7º, V, da
            LGPD).
          </li>
          <li>
            <strong>Emitir documentos fiscais e cumprir outras obrigações legais:</strong> cumprimento de obrigação
            legal (art. 7º, II).
          </li>
          <li>
            <strong>Guardar registros para nos defender ou exercer direitos</strong> (por exemplo, em uma reclamação
            sobre um pedido): exercício regular de direitos (art. 7º, VI).
          </li>
          <li>
            <strong>Estatísticas de acesso, carregamento das fontes do editor, funcionamento e segurança do site:</strong>{" "}
            legítimo interesse (art. 7º, IX), de forma limitada ao necessário e sem identificar você. Você pode se opor
            a esse tratamento pelo nosso canal de atendimento.
          </li>
        </ul>
        <p>
          Hoje não usamos nenhum recurso que dependa do seu consentimento. Se isso mudar, vamos pedir a sua
          autorização antes.
        </p>
      </section>

      <section>
        <h2>5. Com quem os dados são compartilhados</h2>
        <p>Não vendemos dados pessoais. Eles podem passar pelos fornecedores abaixo, apenas para as finalidades desta política:</p>
        <ul>
          <li>
            <strong>Vercel Inc. (Estados Unidos):</strong> hospedagem do site e estatísticas de acesso.
          </li>
          <li>
            <strong>Google LLC (Estados Unidos):</strong> Google Fonts, usado para as fontes de letra do editor de
            arte; e o Gmail, quando você nos escreve por e-mail.
          </li>
          <li>
            <strong>Meta Platforms (WhatsApp, Instagram e Facebook):</strong> quando você escolhe falar com a gente
            pelo WhatsApp e, nos serviços de redes sociais e anúncios, as próprias plataformas da Meta.
          </li>
          <li>
            <strong>Gráficas parceiras, transportadoras e plataformas de anúncio:</strong> somente o necessário para
            produzir e entregar o seu pedido ou executar o serviço que você contratou.
          </li>
          <li>
            <strong>Autoridades públicas:</strong> quando houver obrigação legal ou ordem judicial.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Transferência para outros países</h2>
        <p>
          Alguns desses fornecedores (como Vercel, Google e Meta) guardam dados em servidores fora do Brasil,
          principalmente nos Estados Unidos. Essas transferências seguem o art. 33 da LGPD: acontecem quando são
          necessárias para atender o seu pedido ou cumprir obrigação legal (art. 33, IX) e, nos demais casos, com base
          nas garantias contratuais de proteção de dados oferecidas por esses fornecedores (art. 33, II).
        </p>
      </section>

      <section>
        <h2>7. Por quanto tempo guardamos</h2>
        <ul>
          <li>
            <strong>Conversas e arquivos de quem não fechou pedido:</strong> apagados quando não forem mais
            necessários para o atendimento.
          </li>
          <li>
            <strong>Conversas, arquivos e dados de pedidos e serviços contratados:</strong> pelo tempo do atendimento
            e por até 5 anos depois do último pedido, para resolver eventuais reclamações e garantias.
          </li>
          <li>
            <strong>Documentos fiscais:</strong> pelo prazo exigido pela legislação.
          </li>
          <li>
            <strong>Editor de arte e aviso de privacidade:</strong> ficam no seu navegador até você apagá-los.
          </li>
          <li>
            <strong>Registros técnicos e estatísticas:</strong> pelo prazo definido pela Vercel para esses serviços.
          </li>
        </ul>
        <p>Terminado o prazo, os dados são apagados ou anonimizados.</p>
      </section>

      <section>
        <h2>8. Seus direitos</h2>
        <p>Pela LGPD (art. 18), você pode pedir a qualquer momento, sem custo:</p>
        <ul>
          <li>a confirmação de que tratamos seus dados e o acesso a eles;</li>
          <li>a correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei;</li>
          <li>a portabilidade dos dados a outro fornecedor;</li>
          <li>a eliminação dos dados tratados com o seu consentimento e a revogação desse consentimento;</li>
          <li>a informação sobre com quem compartilhamos seus dados e sobre a possibilidade de não consentir;</li>
          <li>a oposição a um tratamento feito com base no legítimo interesse, se ele não respeitar a lei.</li>
        </ul>
        <p>
          Para exercer seus direitos, escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Podemos pedir alguma
          informação para confirmar que é você. Respondemos em até 15 dias. Alguns dados podem ser mantidos quando a
          lei exigir (por exemplo, documentos fiscais). Você também pode apresentar reclamação à Autoridade Nacional
          de Proteção de Dados (ANPD), pelo site gov.br/anpd.
        </p>
      </section>

      <section>
        <h2>9. Segurança</h2>
        <p>
          O site é acessado por conexão segura (HTTPS) e não guarda dados pessoais em banco de dados próprio. Os
          contatos e arquivos recebidos são acessados apenas por quem precisa deles para atender você. Se acontecer um
          incidente de segurança que possa trazer risco ou dano relevante a você, vamos avisar você e a ANPD, como manda
          a lei.
        </p>
      </section>

      <section>
        <h2>10. Crianças e adolescentes</h2>
        <p>
          Nossos serviços são voltados a empresas e adultos. Não coletamos, de propósito, dados de crianças e
          adolescentes.
        </p>
      </section>

      <section>
        <h2>11. Mudanças nesta política</h2>
        <p>
          Podemos atualizar esta política quando o site ou os serviços mudarem. A data da última atualização fica
          sempre no topo desta página. Veja também os nossos <Link href="/termos">Termos de Uso</Link>.
        </p>
      </section>
    </PaginaLegal>
  )
}
