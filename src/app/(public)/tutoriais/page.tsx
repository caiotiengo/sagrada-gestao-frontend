import type { Metadata } from 'next'

import { APP_NAME, ROUTES, SITE_URL, siteUrl } from '@/constants'
import { TUTORIAL_AUDIENCES } from '@/constants/tutorial-helpers'
import { TUTORIALS } from '@/constants/tutorials'
import { AudienceTabs } from '@/components/tutorials/audience-tabs'
import { TutorialCard } from '@/components/tutorials/tutorial-card'
import { TutorialsShell } from '@/components/tutorials/tutorials-shell'

const TITLE = 'Tutoriais'
const DESCRIPTION = `Passo a passo do ${APP_NAME}, no celular e no computador: cadastrar a casa, a chave PIX, convidar os filhos, lançar e pagar a mensalidade e usar a agenda.`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: siteUrl(ROUTES.TUTORIALS) },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl(ROUTES.TUTORIALS),
    siteName: APP_NAME,
    title: `${TITLE} | ${APP_NAME}`,
    description: DESCRIPTION,
    images: [{ url: siteUrl('/og-landing.png'), width: 1200, height: 630, alt: APP_NAME }],
  },
  twitter: { card: 'summary_large_image', title: `${TITLE} | ${APP_NAME}`, description: DESCRIPTION, images: [siteUrl('/og-landing.png')] },
}

export default function TutorialsPage() {
  const tabs = TUTORIAL_AUDIENCES.map((a) => ({
    id: a.id,
    label: a.label,
    content: (
      <>
        <p className="text-sm text-sg-muted">{a.intro}</p>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TUTORIALS.filter((t) => t.audience === a.id).map((t) => (
            <TutorialCard key={t.slug} t={t} />
          ))}
        </ul>
      </>
    ),
  }))

  return (
    <TutorialsShell
      hero={
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold tracking-[0.18em] text-[#e8c27a] uppercase">Ajuda</p>
          <h1 className="font-display mt-3 text-5xl leading-[1.05] font-medium sm:text-6xl">Tutoriais</h1>
          <p className="mt-4 text-lg text-pretty text-white/75 sm:text-xl">Passo a passo, no celular e no computador.</p>
        </div>
      }
    >
      <AudienceTabs tabs={tabs} />
    </TutorialsShell>
  )
}
