/**
 * Ações de dinheiro que criam um registro novo a cada envio (SAG-23).
 *
 * Se a resposta se perde (rede, 503) e a pessoa envia de novo, ou clica duas
 * vezes, o back precisa saber que é a mesma ação. Mandamos `requestKey`: a mesma
 * enquanto os dados forem os mesmos e o envio não tiver dado certo; o back
 * devolve o resultado já gravado em vez de lançar em dobro. Depois do sucesso, a
 * próxima ação igual (outra venda do mesmo item) ganha chave nova.
 */
const MONEY_ACTIONS = new Set([
  'createPayment',
  'createDebt',
  'payDebt',
  'createMemberCharge',
  'registerSale',
  'registerSaleBatch',
  'payQuota',
  'registerExternalContribution',
])

/** Depois disto sem sucesso, um envio igual é tratado como uma ação nova. */
export const REUSE_WINDOW_MS = 10 * 60 * 1000

const unconfirmed = new Map<string, { key: string; at: number }>()

/** Identifica a tentativa; não é segredo (o back separa por casa e pessoa). */
function newKey(): string {
  const part = () => Math.random().toString(36).slice(2, 12).padEnd(10, '0')
  return `${Date.now().toString(36)}-${part()}${part()}`
}

export async function withRequestKey<TData, TResult>(
  name: string,
  data: TData,
  send: (data: TData) => Promise<TResult>
): Promise<TResult> {
  if (!MONEY_ACTIONS.has(name)) return send(data)

  const now = Date.now()
  for (const [id, a] of unconfirmed) if (now - a.at > REUSE_WINDOW_MS) unconfirmed.delete(id)

  const id = `${name}:${JSON.stringify(data)}`
  const key = unconfirmed.get(id)?.key ?? newKey()
  unconfirmed.set(id, { key, at: now })

  const result = await send({ ...data, requestKey: key })
  // Só esta tentativa: um envio mais novo com os mesmos dados tem a própria chave.
  if (unconfirmed.get(id)?.key === key) unconfirmed.delete(id)
  return result
}
