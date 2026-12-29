import { describe, it, mock } from 'node:test'
import assert from 'node:assert/strict'
import { REUSE_WINDOW_MS, withRequestKey } from './request-key.ts'

type Sent = { amount: number; requestKey?: string }
const sale = { amount: 10 }

/** Envia e devolve a chave usada; `fail` simula resposta perdida. */
async function key(name: string, data: { amount: number }, fail = false) {
  let used: string | undefined
  await withRequestKey(name, data, async (d) => {
    used = (d as Sent).requestKey
    if (fail) throw new Error('internal')
  }).catch(() => undefined)
  return used
}

describe('withRequestKey', () => {
  it('repete a chave até dar certo e troca depois do sucesso', async () => {
    const first = await key('registerSale', sale, true)
    assert.match(first!, /^[A-Za-z0-9_-]{16,64}$/)
    assert.equal(await key('registerSale', { ...sale }, true), first)
    assert.equal(await key('registerSale', sale), first)
    assert.notEqual(await key('registerSale', sale), first)
  })

  it('clique duplo: os dois envios em andamento levam a mesma chave', async () => {
    const [a, b] = await Promise.all([key('payDebt', sale), key('payDebt', sale)])
    assert.equal(a, b)
  })

  it('outros dados ou outra ação: outra chave', async () => {
    const a = await key('createDebt', sale, true)
    assert.notEqual(await key('createDebt', { amount: 11 }, true), a)
    assert.notEqual(await key('payQuota', sale, true), a)
  })

  it('a chave vence na janela', async () => {
    const a = await key('createPayment', sale, true)
    const t = mock.method(Date, 'now', () => new Date().getTime() + REUSE_WINDOW_MS + 1)
    assert.notEqual(await key('createPayment', sale, true), a)
    t.mock.restore()
  })

  it('não mexe nas outras chamadas nem nos dados de quem chamou', async () => {
    assert.equal(await key('listPayments', sale), undefined)
    await key('createDebt', sale)
    assert.deepEqual(sale, { amount: 10 })
  })
})
