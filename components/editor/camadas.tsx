"use client"

// Painel de camadas: lista dos objetos da arte (o de cima primeiro).

import { useState } from "react"
import * as fabric from "fabric"
import { ChevronDown, ChevronUp, Eye, EyeOff, GripVertical, Image as ImageIcon, Layers, Lock, Minus, Shapes, Sparkles, Type, Unlock, Group } from "lucide-react"
import { definirBloqueio, ex, nomeCamada, tipoCamada } from "./ferramentas"

const ids = new WeakMap<object, number>()
let proximo = 1
const idDe = (o: object) => {
  if (!ids.has(o)) ids.set(o, proximo++)
  return ids.get(o)!
}

const ICONE_TIPO = {
  texto: Type, imagem: ImageIcon, icone: Sparkles, linha: Minus, grupo: Group, forma: Shapes,
}

export function PainelCamadas({
  c, ativos, aoMudar,
}: { c: fabric.Canvas | null; ativos: fabric.FabricObject[]; aoMudar: () => void }) {
  const [editando, setEditando] = useState<fabric.FabricObject | null>(null)
  const [arrastando, setArrastando] = useState<number | null>(null)
  if (!c) return null
  const todos = c.getObjects()
  const lista = todos.slice().reverse()
  const n = todos.length

  const selecionar = (o: fabric.FabricObject, somar: boolean) => {
    if (!o.visible) return
    if (somar && ativos.length && !ativos.includes(o)) {
      const novos = [...ativos, o]
      c.discardActiveObject()
      c.setActiveObject(new fabric.ActiveSelection(novos, { canvas: c }))
    } else {
      c.setActiveObject(o)
    }
    c.requestRenderAll()
    aoMudar()
  }

  const alternarVisivel = (o: fabric.FabricObject) => {
    o.set("visible", !o.visible)
    if (!o.visible && ativos.includes(o)) c.discardActiveObject()
    c.requestRenderAll()
    aoMudar()
  }

  const alternarBloqueio = (o: fabric.FabricObject) => {
    definirBloqueio(o, !ex(o).bloqueado)
    c.requestRenderAll()
    aoMudar()
  }

  const mover = (o: fabric.FabricObject, dir: 1 | -1) => {
    if (dir === 1) c.bringObjectForward(o)
    else c.sendObjectBackwards(o)
    c.requestRenderAll()
    aoMudar()
  }

  const renomear = (o: fabric.FabricObject, v: string) => {
    o.set({ nome: v.trim() || undefined } as Partial<fabric.FabricObject>)
    setEditando(null)
    aoMudar()
  }

  return (
    <div className="space-y-2" data-testid="painel-camadas">
      <p className="flex items-center gap-1.5 text-sm font-semibold text-[#1a2744]">
        <Layers className="h-4 w-4" /> Camadas <span className="font-normal text-slate-400">({n})</span>
      </p>
      {n === 0 && (
        <p className="rounded-lg border border-dashed p-4 text-center text-sm text-slate-500">
          A arte está vazia. Adicione um texto, forma ou imagem e ele aparece aqui.
        </p>
      )}
      <ul className="space-y-1">
        {lista.map((o, i) => {
          const idx = n - 1 - i
          const Ic = ICONE_TIPO[tipoCamada(o)]
          const sel = ativos.includes(o)
          const bloq = !!ex(o).bloqueado
          return (
            <li
              key={idDe(o)}
              draggable={editando !== o}
              onDragStart={() => setArrastando(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (arrastando !== null && arrastando !== idx) {
                  c.moveObjectTo(todos[arrastando], idx)
                  c.requestRenderAll()
                  aoMudar()
                }
                setArrastando(null)
              }}
              data-camada={nomeCamada(o)}
              className={`flex items-center gap-1 rounded-lg border px-1.5 py-1 ${sel ? "border-[#1a2744] bg-[#F5D000]/20" : "bg-white hover:bg-slate-50"} ${o.visible ? "" : "opacity-50"}`}
            >
              <GripVertical className="hidden h-4 w-4 shrink-0 cursor-grab text-slate-300 lg:block" />
              <button
                type="button"
                onClick={(e) => selecionar(o, e.shiftKey || e.ctrlKey || e.metaKey)}
                onDoubleClick={() => setEditando(o)}
                className="flex min-h-10 min-w-0 flex-1 items-center gap-2 text-left text-sm text-[#1a2744]"
                title="Clique para selecionar · duplo clique para renomear"
              >
                <Ic className="h-4 w-4 shrink-0 text-slate-500" />
                {editando === o ? (
                  <input
                    autoFocus
                    defaultValue={nomeCamada(o)}
                    onClick={(e) => e.stopPropagation()}
                    onBlur={(e) => renomear(o, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") renomear(o, (e.target as HTMLInputElement).value)
                      if (e.key === "Escape") setEditando(null)
                    }}
                    className="h-8 w-full rounded border px-1 text-sm"
                    aria-label="Nome da camada"
                  />
                ) : (
                  <span className="truncate">{nomeCamada(o)}</span>
                )}
              </button>
              <button type="button" onClick={() => alternarVisivel(o)} className="rounded p-2 text-slate-500 hover:bg-slate-100" aria-label={o.visible ? "Ocultar" : "Mostrar"} title={o.visible ? "Ocultar" : "Mostrar"}>
                {o.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
              <button type="button" onClick={() => alternarBloqueio(o)} className={`rounded p-2 hover:bg-slate-100 ${bloq ? "text-amber-600" : "text-slate-500"}`} aria-label={bloq ? "Desbloquear" : "Bloquear"} title={bloq ? "Desbloquear" : "Bloquear"}>
                {bloq ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
              </button>
              <div className="flex flex-col">
                <button type="button" onClick={() => mover(o, 1)} disabled={idx === n - 1} className="rounded px-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-25" aria-label="Subir camada" title="Subir">
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => mover(o, -1)} disabled={idx === 0} className="rounded px-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-25" aria-label="Descer camada" title="Descer">
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </li>
          )
        })}
      </ul>
      {n > 0 && <p className="text-xs text-slate-500">Shift + clique seleciona várias. Arraste para reordenar. Duplo clique renomeia.</p>}
    </div>
  )
}
