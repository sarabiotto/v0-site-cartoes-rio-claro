const isDev = process.env.NODE_ENV !== 'production'

/*
 * Content-Security-Policy
 * - script-src 'unsafe-inline': o Next.js (App Router, páginas estáticas) injeta
 *   scripts inline (self.__next_f.push(...)) para hidratar a página. Sem nonce,
 *   e nonce exige renderização dinâmica (deixaria o site sem cache estático),
 *   então 'unsafe-inline' é necessário. O risco fica baixo porque o site não
 *   mostra conteúdo enviado por terceiros (sem banco, sem comentários).
 * - 'unsafe-eval' só em desenvolvimento (o React usa eval para depuração).
 * - Google Fonts: o editor carrega a folha de estilos de fonts.googleapis.com e
 *   os arquivos de fonte de fonts.gstatic.com.
 * - Vercel Analytics: script e eventos em /_vercel/insights (mesmo domínio);
 *   va.vercel-scripts.com é usado no modo de depuração/desenvolvimento.
 * - img-src data:/blob:: imagens enviadas no editor, QR code e exportação.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  `connect-src 'self' https://va.vercel-scripts.com https://fonts.googleapis.com https://fonts.gstatic.com${isDev ? ' ws: wss:' : ''}`,
  "media-src 'self' data: blob:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value:
      'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=()',
  },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
