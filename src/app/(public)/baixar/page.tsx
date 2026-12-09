/*
 * Link único para baixar o app: sagradagestao.com.br/baixar
 * iPhone/iPad vai direto para a App Store, Android para o Google Play.
 * Computador (ou aparelho desconhecido) vê a página com os dois selos.
 * Usado nos textos de WhatsApp, e-mails e Instagram.
 */
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

import { APP_NAME } from '@/constants'
import { APP_STORE_URL, PLAY_STORE_URL } from '@/constants/stores'
import { StoreBadges } from '@/components/landing/store-badges'
import { storeForUserAgent } from '@/lib/store-redirect'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Baixar o app',
  description: `Baixe o app do ${APP_NAME} para iPhone ou Android.`,
}

export default async function BaixarPage() {
  const ua = (await headers()).get('user-agent') ?? ''
  const store = storeForUserAgent(ua)
  if (store === 'ios') redirect(APP_STORE_URL)
  if (store === 'android') redirect(PLAY_STORE_URL)

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Baixe o app do {APP_NAME}</h1>
      <p className="text-muted-foreground">
        Avisos e eventos da casa na hora, a mensalidade e o comprovante do PIX a um toque. Entre com o mesmo e-mail e senha.
      </p>
      <StoreBadges align="center" />
      <p className="text-sm text-muted-foreground">Abra este link no celular para ir direto para a loja.</p>
    </main>
  )
}
