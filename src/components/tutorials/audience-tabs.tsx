'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

export type AudienceTab = { id: string; label: string; content: React.ReactNode }

/**
 * Abas acessíveis (padrão WAI-ARIA: setas, Home e End). A aba escolhida vai
 * para o hash (#filhos), para dar para mandar o link direto.
 */
export function AudienceTabs({ tabs }: { tabs: AudienceTab[] }) {
  const [active, setActive] = useState(tabs[0]?.id)
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})

  // Hash da URL (#filhos) escolhe a aba ao abrir
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1)
      if (tabs.some((t) => t.id === id)) setActive(id)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [tabs])

  function select(id: string, focus = false) {
    setActive(id)
    try {
      window.history.replaceState(null, '', `#${id}`)
    } catch {
      // sem history (iframe sandbox): segue só com o estado
    }
    if (focus) refs.current[id]?.focus()
  }

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const last = tabs.length - 1
    let next: number | null = null
    if (e.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (e.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    if (next === null) return
    e.preventDefault()
    select(tabs[next].id, true)
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Para quem é o tutorial"
        className="inline-flex max-w-full flex-wrap gap-1 rounded-2xl border border-sg-line bg-sg-card/70 p-1"
      >
        {tabs.map((t, i) => {
          const selected = t.id === active
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[t.id] = el
              }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`painel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                'min-h-11 rounded-xl px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sg-primary',
                selected ? 'bg-sg-primary text-sg-primary-fg shadow' : 'text-sg-muted hover:bg-sg-alt hover:text-sg-fg',
              )}
            >
              {t.label}
            </button>
          )
        })}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`painel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          hidden={t.id !== active}
          tabIndex={0}
          className="mt-8 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sg-primary"
        >
          {t.content}
        </div>
      ))}
    </div>
  )
}
