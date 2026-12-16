import { Play, Heart, MessageCircle, Send, Bookmark, CheckCircle2, CalendarDays, Layers, MapPin, MousePointerClick } from "lucide-react"

/* ------------------------------------------------------------------
   Mockups ilustrativos feitos só com CSS/SVG (sem imagens externas,
   sem logos de marcas). Todo o conteúdo é decorativo.
------------------------------------------------------------------- */

const posts: { bg: string; fg: string; label?: string; tipo?: "reel" | "carrossel"; forma: string }[] = [
  { bg: "bg-magenta-cmyk", fg: "text-white", label: "PROMO", forma: "circulo" },
  { bg: "bg-yellow-cmyk", fg: "text-ink", tipo: "reel", forma: "faixa" },
  { bg: "bg-ink", fg: "text-yellow-cmyk", label: "NOVO", forma: "pontos" },
  { bg: "bg-cyan-cmyk", fg: "text-ink", tipo: "carrossel", forma: "pontos" },
  { bg: "bg-magenta-soft", fg: "text-magenta-ink", label: "DICA", forma: "circulo" },
  { bg: "bg-ink", fg: "text-white", tipo: "reel", forma: "faixa" },
  { bg: "bg-yellow-soft", fg: "text-yellow-ink", label: "NATAL", forma: "circulo" },
  { bg: "bg-magenta-cmyk", fg: "text-white", tipo: "carrossel", forma: "faixa" },
  { bg: "bg-cyan-soft", fg: "text-cyan-ink", label: "AGENDA", forma: "pontos" },
]

function PostTile({ p }: { p: (typeof posts)[number] }) {
  return (
    <div className={`relative aspect-square overflow-hidden ${p.bg}`}>
      {p.forma === "circulo" && <span className="absolute -right-3 -top-3 h-10 w-10 rounded-full bg-white/25" />}
      {p.forma === "faixa" && <span className="absolute inset-x-0 bottom-3 h-2 bg-white/30" />}
      {p.forma === "pontos" && <span className="bg-halftone absolute inset-0 text-white/25" />}
      {p.label && (
        <span className={`absolute inset-0 flex items-center justify-center text-[10px] font-black tracking-wider ${p.fg}`}>
          {p.label}
        </span>
      )}
      {p.tipo === "reel" && <Play className={`absolute inset-0 m-auto h-5 w-5 ${p.fg}`} fill="currentColor" />}
      {p.tipo === "carrossel" && <Layers className={`absolute right-1 top-1 h-3 w-3 ${p.fg}`} />}
    </div>
  )
}

export function PhoneFeed() {
  return (
    <div className="relative mx-auto w-full max-w-[340px]" aria-hidden="true">
      {/* folhas de cor atrás, como no hero da home */}
      <div className="absolute inset-6 rotate-6 rounded-[3rem] bg-magenta-cmyk/90" />
      <div className="absolute inset-6 -rotate-3 rounded-[3rem] bg-cyan-cmyk/90" />

      <div className="relative mx-auto w-[260px] rounded-[2.6rem] bg-ink-deep p-2.5 shadow-2xl ring-1 ring-white/15 sm:w-[280px]">
        <div className="overflow-hidden rounded-[2.1rem] bg-white">
          {/* status bar */}
          <div className="flex items-center justify-between px-5 pb-1 pt-2.5">
            <span className="h-1.5 w-8 rounded-full bg-ink/70" />
            <span className="h-4 w-16 rounded-full bg-ink" />
            <span className="h-1.5 w-8 rounded-full bg-ink/70" />
          </div>
          {/* perfil */}
          <div className="flex items-center gap-3 px-4 pt-2">
            <span className="rounded-full bg-gradient-to-tr from-yellow-cmyk via-magenta-cmyk to-cyan-cmyk p-[3px]">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-ink text-sm font-black text-yellow-cmyk">
                SM
              </span>
            </span>
            <div className="flex-1 space-y-1.5">
              <p className="text-xs font-bold text-ink">@sua.marca</p>
              <div className="flex gap-2">
                <span className="h-2 w-10 rounded-full bg-ink/15" />
                <span className="h-2 w-10 rounded-full bg-ink/15" />
                <span className="h-2 w-10 rounded-full bg-ink/15" />
              </div>
            </div>
          </div>
          <div className="space-y-1 px-4 pt-2.5">
            <span className="block h-1.5 w-40 rounded-full bg-ink/20" />
            <span className="block h-1.5 w-28 rounded-full bg-ink/20" />
          </div>
          {/* destaques */}
          <div className="flex gap-2.5 px-4 py-3">
            {["bg-cyan-cmyk", "bg-magenta-cmyk", "bg-yellow-cmyk", "bg-ink", "bg-cyan-soft"].map((c) => (
              <span key={c} className="rounded-full p-[2px] ring-1 ring-ink/15">
                <span className={`block h-9 w-9 rounded-full ${c}`} />
              </span>
            ))}
          </div>
          {/* grade */}
          <div className="grid grid-cols-3 gap-[2px] border-t border-ink/10 pt-[2px]">
            {posts.map((p, i) => (
              <PostTile key={i} p={p} />
            ))}
          </div>
          <div className="flex justify-around border-t border-ink/10 py-2.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={`h-2 w-5 rounded-full ${i === 4 ? "bg-magenta-cmyk" : "bg-ink/20"}`} />
            ))}
          </div>
        </div>
      </div>

      {/* cartões flutuantes */}
      <div className="animate-float absolute -left-2 top-52 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-xl sm:-left-8">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-cmyk text-ink">
          <CalendarDays className="h-4 w-4" />
        </span>
        <span className="text-xs font-bold leading-tight text-ink">
          Plano
          <br />
          do mês
        </span>
      </div>
      <div className="animate-float-slow absolute -right-1 bottom-24 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-xl sm:-right-8">
        <CheckCircle2 className="h-5 w-5 text-magenta-cmyk" />
        <span className="text-xs font-bold text-ink">Arte aprovada</span>
      </div>
    </div>
  )
}

/* Sequência de stories (faixa horizontal) */
export function StoriesStrip() {
  const stories = [
    { bg: "bg-magenta-cmyk", fg: "text-white", t: "Bom dia!" },
    { bg: "bg-yellow-cmyk", fg: "text-ink", t: "Enquete" },
    { bg: "bg-cyan-cmyk", fg: "text-ink", t: "Bastidores" },
    { bg: "bg-ink", fg: "text-yellow-cmyk", t: "Chegou!" },
  ]
  return (
    <div className="flex justify-center gap-2 sm:gap-3" aria-hidden="true">
      {stories.map((s, i) => (
        <div
          key={s.t}
          className={`relative flex aspect-[9/16] w-[4.5rem] flex-col justify-end overflow-hidden rounded-2xl p-2 shadow-lg sm:w-24 ${s.bg} ${
            i % 2 ? "translate-y-3 rotate-2" : "-rotate-2"
          }`}
        >
          <div className="absolute inset-x-2 top-2 flex gap-1">
            {[0, 1, 2].map((k) => (
              <span key={k} className={`h-0.5 flex-1 rounded-full ${k <= i % 3 ? "bg-white" : "bg-white/40"}`} />
            ))}
          </div>
          <span className="bg-halftone absolute inset-0 text-white/15" />
          <span className={`relative text-[10px] font-black sm:text-xs ${s.fg}`}>{s.t}</span>
          <span className="relative mt-1 h-1.5 w-10 rounded-full bg-white/50" />
        </div>
      ))}
    </div>
  )
}

/* Anúncio no feed (Tráfego Pago) */
export function AdFeedMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[340px]" aria-hidden="true">
      <div className="absolute inset-6 -rotate-6 rounded-[3rem] bg-yellow-cmyk" />
      <div className="absolute inset-6 rotate-3 rounded-[3rem] bg-magenta-cmyk/90" />
      <div className="relative mx-auto w-[260px] rounded-[2.6rem] bg-ink-deep p-2.5 shadow-2xl ring-1 ring-white/15 sm:w-[280px]">
        <div className="overflow-hidden rounded-[2.1rem] bg-white">
          <div className="flex items-center justify-between px-5 pb-1 pt-2.5">
            <span className="h-1.5 w-8 rounded-full bg-ink/70" />
            <span className="h-4 w-16 rounded-full bg-ink" />
            <span className="h-1.5 w-8 rounded-full bg-ink/70" />
          </div>
          {/* cabeçalho do post */}
          <div className="flex items-center gap-2 px-3 py-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[10px] font-black text-yellow-cmyk">
              SM
            </span>
            <div className="leading-tight">
              <p className="text-xs font-bold text-ink">sua.marca</p>
              <p className="text-[10px] text-ink/70">Patrocinado</p>
            </div>
          </div>
          {/* criativo */}
          <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden bg-ink p-4">
            <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-magenta-cmyk" />
            <span className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-cyan-cmyk/80" />
            <span className="bg-halftone absolute inset-0 text-white/10" />
            <span className="relative w-fit rounded-full bg-yellow-cmyk px-2.5 py-1 text-[10px] font-black text-ink">
              PERTO DE VOCÊ
            </span>
            <div className="relative">
              <p className="text-2xl font-black leading-tight text-white">
                Promoção
                <br />
                da semana
              </p>
              <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-white/85">
                <MapPin className="h-3 w-3 text-yellow-cmyk" />
                Sua cidade
              </p>
            </div>
          </div>
          {/* barra de ação */}
          <div className="flex items-center justify-between bg-yellow-soft px-3 py-2.5">
            <span className="text-xs font-bold text-ink">Enviar mensagem</span>
            <MessageCircle className="h-4 w-4 text-ink" />
          </div>
          <div className="flex items-center justify-between px-3 py-2.5 text-ink">
            <div className="flex gap-3">
              <Heart className="h-4 w-4" />
              <MessageCircle className="h-4 w-4" />
              <Send className="h-4 w-4" />
            </div>
            <Bookmark className="h-4 w-4" />
          </div>
          <div className="space-y-1 px-3 pb-4">
            <span className="block h-1.5 w-40 rounded-full bg-ink/20" />
            <span className="block h-1.5 w-28 rounded-full bg-ink/20" />
          </div>
        </div>
      </div>
      <div className="animate-float absolute -left-2 top-64 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-xl sm:-left-8">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-yellow-cmyk text-ink">
          <MapPin className="h-4 w-4" />
        </span>
        <span className="text-xs font-bold leading-tight text-ink">
          Público
          <br />
          por localização
        </span>
      </div>
      <div className="animate-float-slow absolute -right-1 bottom-28 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-xl sm:-right-8">
        <MousePointerClick className="h-5 w-5 text-magenta-cmyk" />
        <span className="text-xs font-bold text-ink">Botão para o WhatsApp</span>
      </div>
    </div>
  )
}

/* Mapa estilizado de raio (não é um mapa real) */
export function RaioMapa() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <pattern id="quadras" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="#f4f6fa" />
            <rect x="4" y="4" width="32" height="32" rx="4" fill="#e8ecf3" />
          </pattern>
          <radialGradient id="raio" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffdd00" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffdd00" stopOpacity="0.15" />
          </radialGradient>
          <clipPath id="recorte">
            <rect width="400" height="400" rx="36" />
          </clipPath>
        </defs>
        <g clipPath="url(#recorte)">
          <rect width="400" height="400" fill="url(#quadras)" />
          {/* avenidas */}
          <path d="M-10 250 C 90 230, 170 270, 410 180" stroke="#ffffff" strokeWidth="16" fill="none" />
          <path d="M140 -10 C 160 120, 120 260, 180 410" stroke="#ffffff" strokeWidth="12" fill="none" />
          <path d="M-10 90 L 410 130" stroke="#ffffff" strokeWidth="9" fill="none" />
          <path d="M300 -10 L 260 410" stroke="#ffffff" strokeWidth="9" fill="none" />
          {/* área verde / lago */}
          <ellipse cx="330" cy="330" rx="60" ry="40" fill="#e3f6fd" />
          <rect x="30" y="300" width="70" height="60" rx="14" fill="#dff3e4" />
          {/* raio */}
          <circle cx="200" cy="200" r="150" fill="url(#raio)" stroke="#e6a800" strokeWidth="3" strokeDasharray="10 8" />
          <circle cx="200" cy="200" r="90" fill="none" stroke="#ffdd00" strokeWidth="2" strokeDasharray="4 6" />
          {/* pessoas próximas */}
          {[
            [120, 150],
            [260, 120],
            [290, 240],
            [150, 280],
            [230, 300],
            [95, 220],
            [250, 180],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="11" fill={i % 2 ? "#e6007e" : "#00aeef"} stroke="#fff" strokeWidth="3" />
            </g>
          ))}
          {/* loja */}
          <g transform="translate(200 200)">
            <circle r="30" fill="#1a2744" opacity="0.15" />
            <path d="M0 -38 C -16 -38 -24 -26 -24 -14 C -24 4 0 24 0 24 C 0 24 24 4 24 -14 C 24 -26 16 -38 0 -38 Z" fill="#1a2744" />
            <circle cy="-15" r="8" fill="#ffdd00" />
          </g>
        </g>
      </svg>
      <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-white shadow-lg">
        Sua loja no centro
      </span>
      <span className="absolute bottom-4 right-4 rounded-full bg-yellow-cmyk px-3 py-1.5 text-xs font-bold text-ink shadow-lg">
        Raio que você escolhe
      </span>
    </div>
  )
}
