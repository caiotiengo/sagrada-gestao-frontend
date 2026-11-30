import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Monitor, PlayCircle, Smartphone } from 'lucide-react'

import { ROUTES } from '@/constants'
import { PLATFORM_LABELS, tutorialPlatforms } from '@/constants/tutorial-helpers'
import type { Tutorial, TutorialStep } from '@/constants/tutorials'
import { cn } from '@/lib/utils'

function Thumb({ t }: { t: Tutorial }) {
  // Tela da ação principal (penúltimo passo): o 1º passo costuma ser o mesmo painel em vários tutoriais.
  const key = (steps?: TutorialStep[]) => steps?.[Math.max(0, steps.length - 2)]?.image
  const app = key(t.platforms.app?.steps)
  // Com captura do app, o card mostra o celular (cada tutorial fica diferente); senão, o computador.
  const web = app ? undefined : key(t.platforms.web?.steps)
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl border-b border-sg-line bg-sg-alt" aria-hidden="true">
      <div className="landing-dots pointer-events-none absolute inset-0" />
      {web ? (
        <Image
          src={web.src}
          alt=""
          width={web.width}
          height={web.height}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
          className="absolute inset-0 size-full object-cover object-top"
        />
      ) : app ? (
        <Image
          src={app.src}
          alt=""
          width={app.width}
          height={app.height}
          sizes="160px"
          className="absolute top-4 left-1/2 h-[calc(100%+2rem)] w-auto -translate-x-1/2 rounded-t-2xl border-4 border-b-0 border-[#1b1c45] object-cover object-top shadow-xl"
        />
      ) : null}
      <span className="absolute top-3 left-3 flex size-9 items-center justify-center rounded-full bg-sg-gold font-mono text-sm font-bold text-[#1b1c45] shadow">
        {t.number}
      </span>
    </div>
  )
}

export function TutorialCard({ t }: { t: Tutorial }) {
  const platforms = tutorialPlatforms(t)
  const published = platforms.length > 0
  const hasVideo = platforms.some((p) => t.platforms[p]?.video)

  const body = (
    <>
      {published ? (
        <Thumb t={t} />
      ) : (
        <div className="relative flex aspect-[16/10] items-center justify-center rounded-t-3xl border-b border-dashed border-sg-line bg-sg-alt/60" aria-hidden="true">
          <span className="absolute top-3 left-3 flex size-9 items-center justify-center rounded-full border border-sg-line font-mono text-sm font-bold text-sg-muted">
            {t.number}
          </span>
          <span className="rounded-full border border-sg-line px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.16em] text-sg-muted uppercase">
            Em breve
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg leading-snug font-semibold text-balance">
          {t.title}
          {!published && <span className="sr-only"> (em breve)</span>}
        </h3>
        <p className="mt-2 text-sm text-pretty text-sg-muted">{t.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 text-xs font-medium text-sg-muted">
          {published ? (
            <>
              {platforms.map((p) => {
                const Icon = p === 'app' ? Smartphone : Monitor
                return (
                  <span key={p} className="inline-flex items-center gap-1">
                    <Icon className="size-3.5" aria-hidden="true" /> {PLATFORM_LABELS[p]}
                  </span>
                )
              })}
              {hasVideo && (
                <span className="inline-flex items-center gap-1">
                  <PlayCircle className="size-3.5" aria-hidden="true" /> Vídeo
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-sg-primary">
                Ver passo a passo <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </>
          ) : (
            <span>Este tutorial está sendo preparado.</span>
          )}
        </div>
      </div>
    </>
  )

  const base = 'landing-card flex h-full flex-col rounded-3xl'
  if (!published) {
    return (
      <li>
        <div className={cn(base, 'opacity-75')}>
          {body}
        </div>
      </li>
    )
  }
  return (
    <li>
      <Link
        href={ROUTES.TUTORIAL(t.slug)}
        className={cn(
          base,
          'group transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sg-primary',
        )}
      >
        {body}
      </Link>
    </li>
  )
}
