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

