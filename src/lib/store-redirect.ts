// Qual loja abrir pelo user-agent. Sem imports: roda direto no `node --test`.
export type Store = 'ios' | 'android' | null

export function storeForUserAgent(ua: string): Store {
  const s = ua.toLowerCase()
  if (/iphone|ipad|ipod/.test(s)) return 'ios'
  // iPadOS 13+ se apresenta como Mac; "mobile" no UA do Safari separa do Mac de verdade.
  if (/macintosh/.test(s) && /mobile\//.test(s)) return 'ios'
  if (/android/.test(s)) return 'android'
  return null
}
