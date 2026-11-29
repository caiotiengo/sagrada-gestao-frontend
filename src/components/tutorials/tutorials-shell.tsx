import { cn } from '@/lib/utils'
import { SiteFooter, SiteHeader } from '@/components/landing/site-chrome'

/** Casca das páginas de tutoriais: mesmo cabeçalho, céu e rodapé da landing. */
export function TutorialsShell({
  hero,
  children,
  fontClassName,
}: {
  hero: React.ReactNode
  children: React.ReactNode
  fontClassName?: string
}) {
  return (
    <div className={cn('landing tutorials min-h-dvh overflow-x-clip', fontClassName)}>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-[#1b1c45]"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader where="tutorials" />
      <section className="landing-sky relative isolate overflow-hidden text-white">
        <div className="landing-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-6 sm:pt-32 sm:pb-14">{hero}</div>
        <div className="landing-pano h-3 w-full" aria-hidden="true" />
      </section>
      <main id="conteudo" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {children}
      </main>
      <SiteFooter where="tutorials" />
    </div>
  )
}
