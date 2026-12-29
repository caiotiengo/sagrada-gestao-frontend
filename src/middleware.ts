import { NextRequest, NextResponse } from 'next/server'

import { APP_STORE_URL, PLAY_STORE_URL } from '@/constants/stores'
import { DOMAIN_CONFIG, requestHost, routeRequest } from '@/lib/domain-routing'
import { MAINTENANCE_HTML, isMaintenanceOn, isOpenDuringMaintenance, maintenanceHeaders } from '@/lib/maintenance'
import { storeForUserAgent } from '@/lib/store-redirect'

const NOINDEX = 'noindex, nofollow'

export function middleware(request: NextRequest) {
  // Firebase Hosting faz proxy para o Cloud Run e manda o host original em x-fh-requested-host
  const host = requestHost(request.headers)
  const { pathname, search } = request.nextUrl

  const decision = routeRequest({ host, pathname, search }, DOMAIN_CONFIG)

  // Manutenção (variável de execução do Cloud Run): 503 em toda página. Redirects
  // de domínio e 404 de host reservado seguem iguais; o destino é que dá 503.
  if (
    isMaintenanceOn(process.env.MAINTENANCE_MODE) &&
    (decision.type === 'rewrite' || (decision.type === 'next' && !isOpenDuringMaintenance(pathname)))
  ) {
    return new NextResponse(MAINTENANCE_HTML, { status: 503, headers: maintenanceHeaders() })
  }

  // /baixar: celular vai direto para a loja (307 no servidor, sem esperar a página).
  // Computador segue para a página com os dois selos.
  if (decision.type === 'next' && (pathname === '/baixar' || pathname === '/baixar/')) {
    const store = storeForUserAgent(request.headers.get('user-agent') ?? '')
    if (store) return NextResponse.redirect(store === 'ios' ? APP_STORE_URL : PLAY_STORE_URL, 307)
  }

  switch (decision.type) {
    case 'redirect':
      // Sempre absoluto e montado com o host original: atrás do Hosting o
      // request.nextUrl tem o host interno do Cloud Run, não o do usuário.
      return NextResponse.redirect(decision.location, decision.status)
    case 'not-found':
      return new NextResponse('Not found', {
        status: 404,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': NOINDEX },
      })
    case 'rewrite': {
      const url = request.nextUrl.clone()
      url.pathname = decision.pathname
      const res = NextResponse.rewrite(url)
      if (decision.noindex) res.headers.set('x-robots-tag', NOINDEX)
      return res
    }
    case 'next': {
      const res = NextResponse.next()
      if (decision.noindex) res.headers.set('x-robots-tag', NOINDEX)
      return res
    }
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png|og-landing.png|badges/|media/|email/|__/).*)',
  ],
}
