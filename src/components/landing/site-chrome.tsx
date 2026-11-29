import Link from 'next/link'

import { APP_NAME, ROUTES, appUrl } from '@/constants'
import { cn } from '@/lib/utils'

import { BrandMark } from './brand'
import { StoreBadges } from './store-badges'

/*
  Cabeçalho e rodapé do domínio raiz (landing e tutoriais). Na landing os links
  de seção são âncoras (#planos); nas outras páginas apontam para /#planos.
*/

// Entrar e criar conta acontecem no app (app.<domínio>)
export const LOGIN_URL = appUrl(ROUTES.LOGIN)
export const SIGNUP_URL = appUrl(ROUTES.REGISTER_ADMIN)

type NavItem = { href: string; label: string; page?: boolean }

const NAV: NavItem[] = [
  { href: '#funcionalidades', label: 'Funcionalidades' },
  { href: '#site-da-casa', label: 'Site da casa' },
  { href: '#planos', label: 'Planos' },
  { href: ROUTES.TUTORIALS, label: 'Tutoriais', page: true },
  { href: '#duvidas', label: 'Dúvidas' },
]

type Where = 'landing' | 'tutorials'

function navHref(item: NavItem, where: Where) {
  if (item.page || where === 'landing') return item.href
  return `${ROUTES.HOME}${item.href}`
}

function NavLinks({ where, className, linkClassName }: { where: Where; className?: string; linkClassName: string }) {
  return (
    <>
      {NAV.map((item) => {
        const current = item.page && where === 'tutorials'
        return item.page ? (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? 'page' : undefined}
            className={cn(linkClassName, className, current && 'font-semibold')}
          >
            {item.label}
          </Link>
        ) : (
          <a key={item.href} href={navHref(item, where)} className={cn(linkClassName, className)}>
            {item.label}
          </a>
        )
      })}
    </>
  )
}

export function SiteHeader({ where = 'landing' }: { where?: Where }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#121335]/85 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={ROUTES.HOME}
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <BrandMark className="size-9" tone="gold" />
          <span className="text-base font-semibold tracking-tight">{APP_NAME}</span>
        </Link>
        <nav aria-label={where === 'landing' ? 'Seções da página' : 'Site'} className="hidden items-center gap-7 text-sm text-white/75 md:flex">
          <NavLinks where={where} linkClassName="transition hover:text-white aria-[current=page]:text-white" />
        </nav>
        <div className="flex items-center gap-2">
          <Link href={LOGIN_URL} className="rounded-full px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-white">
            Entrar
          </Link>
          <Link
            href={SIGNUP_URL}
            className="hidden rounded-full bg-sg-gold px-4 py-2 text-sm font-semibold text-[#1b1c45] transition hover:bg-[#ecc677] sm:inline-flex"
          >
            Criar conta da casa
          </Link>
        </div>
      </div>
    </header>
  )
}

export function SiteFooter({ where = 'landing' }: { where?: Where }) {
  return (
    <footer className="border-t border-sg-line px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <BrandMark className="size-8" />
          <div>
            <p className="text-sm font-semibold">{APP_NAME}</p>
            <p className="text-xs text-sg-muted">Gestão para terreiros e casas de axé</p>
          </div>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-sg-muted">
          <NavLinks where={where} linkClassName="hover:text-sg-fg" />
          <Link href={LOGIN_URL} className="hover:text-sg-fg">
            Entrar
          </Link>
          <Link href={SIGNUP_URL} className="hover:text-sg-fg">
            Criar conta da casa
          </Link>
          <Link href={ROUTES.PRIVACY} className="hover:text-sg-fg">
            Privacidade
          </Link>
          <Link href={ROUTES.TERMS} className="hover:text-sg-fg">
            Termos
          </Link>
          <Link href={ROUTES.DELETE_ACCOUNT_INFO} className="hover:text-sg-fg">
            Excluir conta
          </Link>
        </nav>
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center gap-3 sm:flex-row sm:gap-5">
        <p className="text-sm text-sg-muted">Baixe o app para iPhone e Android:</p>
        <StoreBadges size="sm" />
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-xs text-sg-muted">
        © {new Date().getFullYear()} {APP_NAME}. Uma ferramenta de administração: cada casa conduz o sagrado do seu jeito.
      </p>
    </footer>
  )
}
