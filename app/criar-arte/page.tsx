"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Download, MessageCircle, Wand2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { linkWhatsApp } from "@/lib/produtos"

type Formato = "cartao" | "panfleto"

const formatos: Record<Formato, { nome: string; w: number; h: number; escala: number }> = {
  cartao: { nome: "Cartão de visita (9x5 cm)", w: 900, h: 500, escala: 2 },
  panfleto: { nome: "Panfleto A5 (15x21 cm)", w: 740, h: 1050, escala: 2 },
}

const temas = [
  { nome: "Azul e amarelo", fundo: "#1a2744", destaque: "#F5D000", texto: "#ffffff" },
  { nome: "Clássico claro", fundo: "#ffffff", destaque: "#1a2744", texto: "#1a2744" },
  { nome: "Verde moderno", fundo: "#0f3d2e", destaque: "#7ee2a8", texto: "#ffffff" },
  { nome: "Vermelho forte", fundo: "#b3191f", destaque: "#ffffff", texto: "#ffffff" },
  { nome: "Preto e dourado", fundo: "#111111", destaque: "#d4a937", texto: "#f5f5f5" },
]

// Quebra um texto longo em linhas para caber no SVG
function quebrar(texto: string, max: number) {
  const palavras = texto.split(/\s+/).filter(Boolean)
  const linhas: string[] = []
  let atual = ""
  for (const p of palavras) {
    if ((atual + " " + p).trim().length > max) {
      if (atual) linhas.push(atual)
      atual = p
    } else atual = (atual + " " + p).trim()
  }
  if (atual) linhas.push(atual)
  return linhas
}

export default function CriarArtePage() {
  const [formato, setFormato] = useState<Formato>("cartao")
  const [tema, setTema] = useState(0)
  const [titulo, setTitulo] = useState("Seu Nome ou Empresa")
  const [subtitulo, setSubtitulo] = useState("Profissão ou slogan")
  const [detalhes, setDetalhes] = useState("Descreva aqui seus serviços, promoções ou informações importantes.")
  const [telefone, setTelefone] = useState("(19) 99999-9999")
  const [email, setEmail] = useState("contato@seuemail.com")
  const [local, setLocal] = useState("Rio Claro - SP")
  const [logo, setLogo] = useState<string | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const f = formatos[formato]
  const t = temas[tema]

  function aoEscolherLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0]
    if (!arquivo) return
    const leitor = new FileReader()
    leitor.onload = () => setLogo(String(leitor.result))
    leitor.readAsDataURL(arquivo)
  }

  function baixar() {
    const svg = svgRef.current
    if (!svg) return
    const xml = new XMLSerializer().serializeToString(svg)
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = f.w * f.escala
      canvas.height = f.h * f.escala
      const ctx = canvas.getContext("2d")!
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      canvas.toBlob((blob) => {
        if (!blob) return
        const a = document.createElement("a")
        a.href = URL.createObjectURL(blob)
        a.download = `arte-${formato}.png`
        a.click()
        URL.revokeObjectURL(a.href)
      }, "image/png")
    }
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml)
  }

  const mensagem = `Olá! Criei uma arte no site (${formatos[formato].nome}) e quero imprimir. Vou enviar o arquivo por aqui.`
  const fonte = "Arial, Helvetica, sans-serif"
  const linhasDetalhes = quebrar(detalhes, formato === "cartao" ? 38 : 34)

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-background py-10 md:py-14">
        <div className="container mx-auto px-4 md:px-6">
          <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Voltar ao início
          </Link>
          <h1 className="mb-2 flex items-center gap-3 text-3xl font-bold text-[#1a2744] md:text-4xl">
            <Wand2 className="h-8 w-8" /> Crie sua arte
          </h1>
          <p className="mb-8 text-foreground/70">
            Preencha os campos, escolha as cores e baixe a imagem pronta. Depois é só enviar para a gente imprimir.
          </p>

          <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
            {/* Controles */}
            <div className="space-y-5 rounded-2xl border bg-card p-5 shadow-sm">
              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Formato</p>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(formatos) as Formato[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setFormato(k)}
                      aria-pressed={k === formato}
                      className={`rounded-lg border p-2 text-xs font-medium ${
                        k === formato ? "border-[#1a2744] bg-[#1a2744] text-white" : "hover:border-[#1a2744]/50"
                      }`}
                    >
                      {formatos[k].nome}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a2744]">Cores</p>
                <div className="flex flex-wrap gap-2">
                  {temas.map((x, i) => (
                    <button
                      key={x.nome}
                      type="button"
                      onClick={() => setTema(i)}
                      aria-label={x.nome}
                      aria-pressed={i === tema}
                      title={x.nome}
                      className={`h-10 w-10 rounded-full border-2 ${i === tema ? "border-[#F5D000] ring-2 ring-[#1a2744]" : "border-border"}`}
                      style={{ background: `linear-gradient(135deg, ${x.fundo} 50%, ${x.destaque} 50%)` }}
                    />
                  ))}
                </div>
              </div>

              {[
                ["Título", titulo, setTitulo, 40],
                ["Subtítulo", subtitulo, setSubtitulo, 50],
                ["Telefone / WhatsApp", telefone, setTelefone, 20],
                ["E-mail", email, setEmail, 50],
                ["Local", local, setLocal, 40],
              ].map(([rotulo, valor, set, max]) => (
                <div key={rotulo as string}>
                  <label className="mb-1 block text-sm font-semibold text-[#1a2744]">{rotulo as string}</label>
                  <input
                    value={valor as string}
                    maxLength={max as number}
                    onChange={(e) => (set as (v: string) => void)(e.target.value)}
                    className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                  />
                </div>
              ))}

              <div>
                <label className="mb-1 block text-sm font-semibold text-[#1a2744]">Texto de apoio</label>
                <textarea
                  value={detalhes}
                  maxLength={160}
                  rows={3}
                  onChange={(e) => setDetalhes(e.target.value)}
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-[#1a2744]">Logo (opcional)</label>
                <input type="file" accept="image/*" onChange={aoEscolherLogo} className="w-full text-sm" />
                {logo && (
                  <button type="button" onClick={() => setLogo(null)} className="mt-1 text-xs text-foreground/60 underline">
                    Remover logo
                  </button>
                )}
              </div>
            </div>

            {/* Prévia */}
            <div className="space-y-4">
              <div className="flex justify-center rounded-2xl bg-muted p-4 md:p-8">
                <svg
                  ref={svgRef}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox={`0 0 ${f.w} ${f.h}`}
                  className="h-auto w-full shadow-xl"
                  style={{ maxWidth: formato === "cartao" ? 720 : 440 }}
                  role="img"
                  aria-label="Prévia da arte"
                >
                  <rect width={f.w} height={f.h} fill={t.fundo} />
                  {formato === "cartao" ? (
                    <>
                      <rect x="0" y="0" width="24" height={f.h} fill={t.destaque} />
                      {logo && <image href={logo} x="680" y="50" width="180" height="120" preserveAspectRatio="xMidYMid meet" />}
                      <text x="80" y="170" fontFamily={fonte} fontSize="54" fontWeight="700" fill={t.texto}>
                        {titulo}
                      </text>
                      <text x="80" y="225" fontFamily={fonte} fontSize="28" fill={t.destaque}>
                        {subtitulo}
                      </text>
                      {linhasDetalhes.slice(0, 3).map((l, i) => (
                        <text key={i} x="80" y={285 + i * 30} fontFamily={fonte} fontSize="21" fill={t.texto} opacity="0.85">
                          {l}
                        </text>
                      ))}
                      <rect x="80" y="380" width="60" height="4" fill={t.destaque} />
                      <text x="80" y="425" fontFamily={fonte} fontSize="22" fill={t.texto}>
                        {telefone}  ·  {email}
                      </text>
                      <text x="80" y="458" fontFamily={fonte} fontSize="20" fill={t.texto} opacity="0.7">
                        {local}
                      </text>
                    </>
                  ) : (
                    <>
                      <rect x="0" y="0" width={f.w} height="18" fill={t.destaque} />
                      {logo && <image href={logo} x="270" y="60" width="200" height="130" preserveAspectRatio="xMidYMid meet" />}
                      <text x={f.w / 2} y="300" textAnchor="middle" fontFamily={fonte} fontSize="58" fontWeight="700" fill={t.texto}>
                        {titulo}
                      </text>
                      <text x={f.w / 2} y="360" textAnchor="middle" fontFamily={fonte} fontSize="30" fill={t.destaque}>
                        {subtitulo}
                      </text>
                      <rect x={f.w / 2 - 40} y="395" width="80" height="5" fill={t.destaque} />
                      {linhasDetalhes.slice(0, 6).map((l, i) => (
                        <text key={i} x={f.w / 2} y={460 + i * 40} textAnchor="middle" fontFamily={fonte} fontSize="27" fill={t.texto} opacity="0.9">
                          {l}
                        </text>
                      ))}
                      <rect x="60" y="860" width={f.w - 120} height="150" rx="16" fill={t.destaque} />
                      <text x={f.w / 2} y="920" textAnchor="middle" fontFamily={fonte} fontSize="36" fontWeight="700" fill={t.fundo}>
                        {telefone}
                      </text>
                      <text x={f.w / 2} y="965" textAnchor="middle" fontFamily={fonte} fontSize="24" fill={t.fundo}>
                        {email}
                      </text>
                      <text x={f.w / 2} y="995" textAnchor="middle" fontFamily={fonte} fontSize="20" fill={t.fundo} opacity="0.8">
                        {local}
                      </text>
                    </>
                  )}
                </svg>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button onClick={baixar} size="lg" className="flex-1 bg-[#1a2744] font-semibold text-white hover:bg-[#0f1829]">
                  <Download className="mr-2 h-5 w-5" /> Baixar arte (PNG)
                </Button>
                <Button asChild size="lg" className="flex-1 bg-green-600 font-semibold text-white hover:bg-green-700">
                  <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" /> Enviar para imprimir
                  </a>
                </Button>
              </div>
              <p className="text-sm text-foreground/60">
                Quer saber o valor?{" "}
                <Link href="/orcamento" className="font-semibold text-[#1a2744] underline">
                  Use a calculadora de preços
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
