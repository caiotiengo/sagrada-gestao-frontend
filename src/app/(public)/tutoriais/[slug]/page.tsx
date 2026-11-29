import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'

import { APP_NAME, ROUTES, SITE_URL, siteUrl } from '@/constants'
import {
  PLATFORM_LABELS,
  PUBLISHED_TUTORIALS,
  TUTORIAL_AUDIENCES,
  getTutorial,
  tutorialNeighbors,
  tutorialPlatforms,
} from '@/constants/tutorial-helpers'
import type { Tutorial } from '@/constants/tutorials'
import { LOGIN_URL, SIGNUP_URL } from '@/components/landing/site-chrome'
import { StoreBadges } from '@/components/landing/store-badges'
import { platformPrePaintScript } from '@/components/tutorials/platform-pre-paint'
import { PlatformSwitch } from '@/components/tutorials/platform-switch'
import { TutorialPlatformContent } from '@/components/tutorials/tutorial-content'
import { TutorialsShell } from '@/components/tutorials/tutorials-shell'

type Params = { slug: string }

// Só os tutoriais com captura viram página; o resto é 404
export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return PUBLISHED_TUTORIALS.map((t) => ({ slug: t.slug }))
}

/** Imagem de compartilhamento: pôster do vídeo ou o último print (o resultado). */
function ogImage(t: Tutorial) {
  for (const p of ['web', 'app'] as const) {
    const c = t.platforms[p]
    if (!c) continue
    if (c.video) return { url: siteUrl(c.video.poster), width: c.video.width, height: c.video.height }
    const last = c.steps[c.steps.length - 1].image
    return { url: siteUrl(last.src), width: last.width, height: last.height }
  }
  return { url: siteUrl('/og-landing.png'), width: 1200, height: 630 }
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const t = getTutorial(slug)
  if (!t) return {}
  const url = siteUrl(ROUTES.TUTORIAL(t.slug))
  const title = `${t.title} | Tutoriais`
  const image = { ...ogImage(t), alt: t.title }
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: t.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      url,
      siteName: APP_NAME,
      title: `${title} | ${APP_NAME}`,
      description: t.summary,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: `${title} | ${APP_NAME}`, description: t.summary, images: [image.url] },
  }
}

const btnGold =
  'inline-flex h-12 items-center justify-center gap-2 rounded-full bg-sg-gold px-6 text-sm font-semibold text-[#1b1c45] shadow-[0_8px_30px_-8px_rgb(225_183_92/0.7)] transition hover:-translate-y-0.5 hover:bg-[#ecc677] focus-visible:ring-3 focus-visible:ring-[#e1b75c]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121335] focus-visible:outline-none'

function Cta({ t }: { t: Tutorial }) {
  if (t.audience === 'filhos') {
    return (
      <section aria-labelledby="cta-title" className="landing-sky relative isolate mt-14 overflow-hidden rounded-3xl px-6 py-10 text-center text-white sm:px-10">
        <div className="landing-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <h2 id="cta-title" className="font-display text-3xl font-medium text-balance sm:text-4xl">
          Baixe o app da sua casa
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-white/75">
          Grátis para quem é da casa, no iPhone e no Android. Prefere o computador?{' '}
          <Link href={LOGIN_URL} className="font-semibold text-[#e8c27a] underline-offset-4 hover:underline">
            Entre pelo site
          </Link>
          .
        </p>
        <StoreBadges align="center" className="mt-7 text-white" />
      </section>
    )
  }
  return (
    <section aria-labelledby="cta-title" className="landing-sky relative isolate mt-14 overflow-hidden rounded-3xl px-6 py-10 text-center text-white sm:px-10">
      <div className="landing-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <h2 id="cta-title" className="font-display text-3xl font-medium text-balance sm:text-4xl">
        Ainda não tem conta? Comece agora.
      </h2>
      <p className="mx-auto mt-3 max-w-lg text-white/75">Tudo liberado, sem cartão. Depois, a partir de R$ 34,90/mês.</p>
      <div className="mt-7 flex justify-center">
        <Link href={SIGNUP_URL} className={btnGold}>
          Teste grátis por 14 dias <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

function Neighbor({ t, dir }: { t: Tutorial; dir: 'prev' | 'next' }) {
  return (
    <Link
      href={ROUTES.TUTORIAL(t.slug)}
      rel={dir}
      className={`landing-card group flex min-h-20 flex-col justify-center rounded-2xl p-4 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sg-primary ${dir === 'next' ? 'text-right sm:col-start-2' : ''}`}
    >
      <span className={`flex items-center gap-1 text-xs font-semibold text-sg-muted ${dir === 'next' ? 'justify-end' : ''}`}>
        {dir === 'prev' && <ArrowLeft className="size-3.5" aria-hidden="true" />}
        {dir === 'prev' ? 'Anterior' : 'Próximo'}
        {dir === 'next' && <ArrowRight className="size-3.5" aria-hidden="true" />}
      </span>
      <span className="mt-1 font-semibold text-pretty group-hover:text-sg-primary">{t.title}</span>
    </Link>
  )
}

export default async function TutorialPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const t = getTutorial(slug)
  if (!t) notFound()

  const available = tutorialPlatforms(t)
  const audience = TUTORIAL_AUDIENCES.find((a) => a.id === t.audience)
  const { prev, next } = tutorialNeighbors(t.slug)

  return (
    <TutorialsShell
      hero={
        <div className="max-w-3xl">
          <nav aria-label="Trilha" className="text-sm text-white/70">
            <ol className="flex flex-wrap items-center gap-1">
              <li>
                <Link href={ROUTES.TUTORIALS} className="hover:text-white">
                  Tutoriais
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li>
                <Link href={`${ROUTES.TUTORIALS}#${t.audience}`} className="hover:text-white">
                  {audience?.label}
                </Link>
              </li>
            </ol>
          </nav>
          <p className="mt-6 font-mono text-xs font-bold tracking-[0.18em] text-[#e8c27a] uppercase">Tutorial {t.number}</p>
          <h1 className="font-display mt-3 text-4xl leading-[1.08] font-medium text-balance sm:text-5xl">{t.title}</h1>
          <p className="mt-4 text-lg text-pretty text-white/75">{t.summary}</p>
        </div>
      }
    >
      <script dangerouslySetInnerHTML={{ __html: platformPrePaintScript(available) }} />
      <noscript>
        <style>{`[data-tut-panel]{display:block!important}`}</style>
      </noscript>

      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <PlatformSwitch available={available} />
          <p className="text-sm text-sg-muted">Escolha onde você vai fazer.</p>
        </div>

        {available.map((p) => {
          const content = t.platforms[p]!
          const title = p === 'web' && t.titleWeb ? t.titleWeb : t.title
          return (
            <section key={p} data-tut-panel={p} aria-label={`${title}, no ${PLATFORM_LABELS[p].toLowerCase()}`} className="mt-8">
              {title !== t.title && <p className="mb-6 text-lg font-semibold">No computador: {title}</p>}
              <TutorialPlatformContent content={content} platform={p} title={title} />
            </section>
          )
        })}

        <Cta t={t} />

        {(prev || next) && (
          <nav aria-label="Outros tutoriais" className="mt-10 grid gap-3 sm:grid-cols-2">
            {prev && <Neighbor t={prev} dir="prev" />}
            {next && <Neighbor t={next} dir="next" />}
          </nav>
        )}
        <p className="mt-8 text-center text-sm">
          <Link href={ROUTES.TUTORIALS} className="font-semibold text-sg-primary underline-offset-4 hover:underline">
            Ver todos os tutoriais
          </Link>
        </p>
      </div>
    </TutorialsShell>
  )
}
