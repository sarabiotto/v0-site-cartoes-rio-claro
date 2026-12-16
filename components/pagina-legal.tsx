import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

// Estrutura comum das páginas legais (Política de Privacidade e Termos de Uso).
export function PaginaLegal({
  titulo,
  atualizacao,
  children,
}: {
  titulo: string
  atualizacao: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="bg-cmyk-stripe h-1.5 w-full" aria-hidden="true" />
        <article className="container mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
          <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-ink/70 hover:text-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar ao início
          </Link>
          <h1 className="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">{titulo}</h1>
          <p className="mt-2 text-sm text-ink/60">Última atualização: {atualizacao}</p>
          <div className="mt-8 space-y-8 text-pretty leading-relaxed text-ink/80 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-3 [&_ul]:mt-3 [&_ul]:space-y-2">
            {children}
          </div>
        </article>
      </main>
      <Footer chamada={false} />
    </div>
  )
}
