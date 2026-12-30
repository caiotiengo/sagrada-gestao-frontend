import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import { buildApiUrl, parseApiMode } from './api-url.ts'

describe('buildApiUrl', () => {
  it('produção', () =>
    assert.equal(
      buildApiUrl('listMembers', { projectId: 'sagrada-gestao' }),
      'https://us-central1-sagrada-gestao.cloudfunctions.net/api/listMembers',
    ))
  it('emulador, com o host e a porta configurados', () =>
    assert.equal(
      buildApiUrl('listMembers', { projectId: 'demo-sagrada', emulator: { host: '192.168.0.10', port: 5611 } }),
      'http://192.168.0.10:5611/demo-sagrada/us-central1/api/listMembers',
    ))
})

describe('parseApiMode', () => {
  it('sem valor usa a function única', () => {
    assert.equal(parseApiMode(undefined), 'single')
    assert.equal(parseApiMode(''), 'single')
    assert.equal(parseApiMode('single'), 'single')
  })
  it('callables volta ao modo antigo', () => assert.equal(parseApiMode('callables'), 'callables'))
  it('valor desconhecido falha', () => assert.throws(() => parseApiMode('callable'), /NEXT_PUBLIC_API_MODE/))
})
