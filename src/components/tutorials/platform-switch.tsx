'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { Monitor, Smartphone } from 'lucide-react'

import { PLATFORM_LABELS, PLATFORM_ORDER } from '@/constants/tutorial-helpers'
import type { TutorialPlatform } from '@/constants/tutorials'
import { cn } from '@/lib/utils'

import { PLATFORM_ATTR as ATTR, PLATFORM_STORAGE_KEY as STORAGE_KEY } from './platform-pre-paint'

function preferredPlatform(available: TutorialPlatform[]): TutorialPlatform {
  let saved: string | null = null
  try {
    saved = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    // armazenamento bloqueado (aba anônima, cookies desligados)
  }
  if (saved && available.includes(saved as TutorialPlatform)) return saved as TutorialPlatform
  const byDevice: TutorialPlatform = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'app' : 'web'
  return available.includes(byDevice) ? byDevice : available[0]
}

function apply(platform: TutorialPlatform) {
  document.documentElement.setAttribute(ATTR, platform)
  // Vídeo do painel que saiu de cena não continua tocando escondido
  document.querySelectorAll<HTMLVideoElement>(`[data-tut-panel]:not([data-tut-panel="${platform}"]) video`).forEach((v) => v.pause())
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: [ATTR] })
  return () => mo.disconnect()
}
const getSnapshot = () => document.documentElement.getAttribute(ATTR)
const getServerSnapshot = () => null

/** Seletor "Celular | Computador". A escolha fica salva neste navegador. */
export function PlatformSwitch({ available }: { available: TutorialPlatform[] }) {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  // Navegação pelo cliente não roda o script inline: aplica aqui também
  useEffect(() => {
    apply(preferredPlatform(available))
  }, [available])

  function choose(p: TutorialPlatform) {
    apply(p)
    try {
      window.localStorage.setItem(STORAGE_KEY, p)
    } catch {
      // sem armazenamento: vale só nesta página
    }
  }

  return (
    <div role="group" aria-label="Ver o tutorial no" className="inline-flex rounded-2xl border border-sg-line bg-sg-card/70 p-1">
      {PLATFORM_ORDER.map((p) => {
        const enabled = available.includes(p)
        const selected = current === p
        const Icon = p === 'app' ? Smartphone : Monitor
        return (
          <button
            key={p}
            type="button"
            aria-pressed={selected}
            disabled={!enabled}
            onClick={() => choose(p)}
            className={cn(
              'inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sg-primary',
              selected ? 'bg-sg-primary text-sg-primary-fg shadow' : 'text-sg-muted hover:bg-sg-alt hover:text-sg-fg',
              !enabled && 'cursor-not-allowed opacity-50 hover:bg-transparent hover:text-sg-muted',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {PLATFORM_LABELS[p]}
            {!enabled && <span className="text-xs font-normal">(em breve)</span>}
          </button>
        )
      })}
    </div>
  )
}
