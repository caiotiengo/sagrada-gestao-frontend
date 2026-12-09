import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import { storeForUserAgent } from './store-redirect.ts'

describe('storeForUserAgent', () => {
  it('iPhone vai para a App Store', () =>
    assert.equal(storeForUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'), 'ios'))
  it('WhatsApp no iPhone (navegador interno) vai para a App Store', () =>
    assert.equal(storeForUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 WhatsApp/2.24'), 'ios'))
  it('iPad com UA de Mac vai para a App Store', () =>
    assert.equal(storeForUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'), 'ios'))
  it('Android vai para o Google Play', () =>
    assert.equal(storeForUserAgent('Mozilla/5.0 (Linux; Android 14; SM-A546E) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'), 'android'))
  it('computador fica na página', () => {
    assert.equal(storeForUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'), null)
    assert.equal(storeForUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36'), null)
    assert.equal(storeForUserAgent(''), null)
  })
})
