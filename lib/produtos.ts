// Contato pelo WhatsApp. Os preços não ficam no site: o cliente pede
// pela caixinha "Consultar valores" e o valor é passado pelo WhatsApp.

export const WHATSAPP = "5519996124615"

export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`
}
