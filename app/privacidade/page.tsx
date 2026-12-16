import type { Metadata } from "next"
import Link from "next/link"
import { PaginaLegal } from "@/components/pagina-legal"
import { linkWhatsApp } from "@/lib/produtos"

export const metadata: Metadata = {
  title: "Política de Privacidade | Cartões Rio Claro",
  description:
    "Como a Cartões Rio Claro trata dados pessoais neste site, conforme a Lei Geral de Proteção de Dados (LGPD - Lei 13.709/2018).",
}

const EMAIL = "cartoesrioclaro@gmail.com"

export default function PrivacidadePage() {
  const whats = linkWhatsApp("Olá! Tenho uma dúvida sobre meus dados pessoais (LGPD).")
  return (
    <PaginaLegal titulo="Política de Privacidade" atualizacao="dezembro de 2026">
      <section>
        <p>
          Esta política explica, de forma simples, quais dados pessoais são tratados quando você usa este site e
          fala com a gente, para que servem e quais são os seus direitos, conforme a Lei Geral de Proteção de Dados
          (LGPD - Lei nº 13.709/2018).
        </p>
      </section>

      <section>
        <h2>1. Quem é o responsável pelos dados</h2>
        <p>
          O controlador dos dados é a <strong>Cartões Rio Claro - Representação Gráfica</strong>. Para qualquer
          assunto sobre privacidade, fale com a gente pelo e-mail <a href={`mailto:${EMAIL}`}>{EMAIL}</a> ou pelo{" "}
          <a href={whats} target="_blank" rel="noopener noreferrer">
            WhatsApp (19) 99612-4615
          </a>
          . O e-mail é o nosso canal de comunicação com os titulares de dados.
        </p>
      </section>

      <section>
        <h2>2. Quais dados tratamos</h2>
        <p>Este site não tem cadastro, login nem formulários. Os dados tratados são:</p>
        <ul>
          <li>
            <strong>Contato que você inicia:</strong> quando você nos chama pelo WhatsApp ou envia um e-mail, recebemos
            o seu nome, número ou e-mail e o que você escrever ou enviar (por exemplo, arquivos da sua arte e dados para
            o pedido).
          </li>
          <li>
            <strong>Editor de arte (/criar-arte):</strong> o seu projeto, incluindo textos e imagens que você colocar
            nele, fica salvo apenas no seu próprio navegador (armazenamento local). Nada disso é enviado para os nossos
            servidores. Para mostrar as fontes de letra, o editor carrega arquivos do Google Fonts, e por isso o seu
            navegador se conecta aos servidores do Google, que recebem o seu endereço IP.
          </li>
          <li>
            <strong>Estatísticas de acesso:</strong> usamos a Vercel Web Analytics para saber, de forma agregada,
            quantas pessoas visitam as páginas e de onde vêm os acessos (país, tipo de aparelho, página de origem).
            Essa ferramenta não usa cookies e não identifica você individualmente.
          </li>
          <li>
            <strong>Registros técnicos:</strong> como qualquer site, a empresa de hospedagem (Vercel) recebe dados
            técnicos da conexão, como endereço IP e tipo de navegador, para entregar as páginas e manter a segurança.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Cookies e armazenamento local</h2>
        <p>
          Não usamos cookies de publicidade nem de rastreamento. O site usa apenas o armazenamento local do seu
          navegador para funções essenciais: guardar o seu projeto no editor de arte e lembrar que você já viu o aviso
          de privacidade. Você pode apagar esses dados a qualquer momento nas configurações do seu navegador.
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
            <strong>Emitir documentos e cumprir obrigações legais</strong>, como as fiscais: cumprimento de obrigação
            legal (art. 7º, II).
          </li>
          <li>
            <strong>Estatísticas anônimas, funcionamento e segurança do site:</strong> legítimo interesse (art. 7º,
            IX), sempre de forma limitada e sem identificar você.
          </li>
        </ul>
        <p>
          Hoje não usamos nenhum recurso que dependa do seu consentimento. Se isso mudar, vamos pedir a sua
          autorização antes.
        </p>
      </section>

      <section>
        <h2>5. Com quem os dados são compartilhados</h2>
        <p>Não vendemos dados pessoais. Eles podem passar por estes fornecedores, apenas para as finalidades acima:</p>
        <ul>
          <li>
            <strong>Vercel:</strong> hospedagem do site e estatísticas de acesso.
          </li>
          <li>
            <strong>Google (Google Fonts):</strong> fontes de letra usadas no editor de arte.
          </li>
          <li>
            <strong>Meta (WhatsApp):</strong> quando você escolhe falar com a gente pelo WhatsApp, a conversa segue as
            regras de privacidade do próprio WhatsApp.
          </li>
          <li>
            <strong>Gráficas parceiras e plataformas de anúncio ou redes sociais:</strong> somente o necessário para
            produzir o seu pedido ou executar o serviço que você contratou.
          </li>
        </ul>
        <p>Alguns desses fornecedores podem armazenar dados em servidores fora do Brasil.</p>
      </section>

      <section>
        <h2>6. Por quanto tempo guardamos</h2>
        <p>
          Guardamos as conversas e os arquivos do seu pedido pelo tempo necessário para atender você, concluir o
          serviço e cumprir obrigações legais. Depois disso, os dados são apagados. Os dados do editor de arte ficam
          no seu navegador até você apagá-los.
        </p>
      </section>

      <section>
        <h2>7. Seus direitos</h2>
        <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
        <ul>
          <li>a confirmação de que tratamos seus dados e o acesso a eles;</li>
          <li>a correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>a anonimização, o bloqueio ou a eliminação de dados desnecessários ou tratados em desacordo com a lei;</li>
          <li>a portabilidade dos dados a outro fornecedor;</li>
          <li>a eliminação dos dados tratados com base no seu consentimento e a revogação desse consentimento;</li>
          <li>a informação sobre com quem compartilhamos seus dados e sobre a possibilidade de não consentir.</li>
        </ul>
        <p>
          Para exercer seus direitos, escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Respondemos em até 15 dias.
          Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </section>

      <section>
        <h2>8. Segurança</h2>
        <p>
          O site é acessado por conexão segura (HTTPS) e não guarda dados pessoais em banco de dados próprio. Os
          contatos e arquivos recebidos são acessados apenas por quem precisa deles para atender você.
        </p>
      </section>

      <section>
        <h2>9. Crianças e adolescentes</h2>
        <p>
          Nossos serviços são voltados a empresas e adultos. Não coletamos, de propósito, dados de crianças e
          adolescentes.
        </p>
      </section>

      <section>
        <h2>10. Mudanças nesta política</h2>
        <p>
          Podemos atualizar esta política quando o site ou os serviços mudarem. A data da última atualização fica
          sempre no topo desta página. Veja também os nossos <Link href="/termos">Termos de Uso</Link>.
        </p>
      </section>
    </PaginaLegal>
  )
}
