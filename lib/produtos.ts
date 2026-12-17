// Contato pelo WhatsApp. Os preços não ficam no site: o cliente pede
// pela caixinha "Consultar valores" e o valor é passado pelo WhatsApp.

export const WHATSAPP = "5519996124615"

export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`
}

/* Redes sociais e tráfego pago: os valores ficam numa página escondida do site.
   O botão "Consultar valores" dessas páginas só abre o WhatsApp com esta mensagem,
   e você responde com o link da página de valores. */
export const MSG_VALORES: Record<"redes" | "trafego", string> = {
  redes: "Olá! Vim pelo site e quero consultar os valores de gestão de redes sociais.",
  trafego: "Olá! Vim pelo site e quero consultar os valores de tráfego pago (anúncios).",
}
