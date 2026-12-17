import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AvisoPrivacidade } from '@/components/aviso-privacidade'
import { ConsultaProvider } from '@/components/consultar'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Cartões Rio Claro | Gráfica e Impressão de Alta Qualidade',
  description: 'Cartões de visita, folhetos e banners em lona, gestão de redes sociais e tráfego pago, com atendimento 100% online, sem sair de casa. Consulte os valores, crie sua arte grátis no editor e fale pelo WhatsApp.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a2744',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        <ConsultaProvider>{children}</ConsultaProvider>
        <AvisoPrivacidade />
        <Analytics />
      </body>
    </html>
  )
}
