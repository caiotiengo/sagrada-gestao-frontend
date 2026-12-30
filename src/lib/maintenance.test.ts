import assert from 'node:assert/strict'
import { test } from 'node:test'

import { MAINTENANCE_HTML, isMaintenanceOn, isOpenDuringMaintenance, maintenanceHeaders } from './maintenance.ts'

test('desligada por padrão e só liga com valor explícito', () => {
  for (const v of [undefined, '', 'off', '0', 'false', 'nao', 'onn']) assert.equal(isMaintenanceOn(v), false, String(v))
  for (const v of ['on', 'ON', '1', 'true', ' on ']) assert.equal(isMaintenanceOn(v), true, v)
})

test('baixar o app, universal links e estáticos continuam no ar', () => {
  for (const p of [
    '/baixar', '/baixar/', '/.well-known/apple-app-site-association', '/.well-known/assetlinks.json',
    '/robots.txt', '/sitemap.xml', '/firebase-messaging-sw.js', '/tutoriais/chave-pix/app/01.webp',
  ]) assert.equal(isOpenDuringMaintenance(p), true, p)
})

test('o resto entra em manutenção', () => {
  for (const p of ['/', '/login', '/admin/membros', '/tutoriais', '/tutoriais/chave-pix', '/c/casa/cadastro', '/baixar/x', '/baixar-x']) {
    assert.equal(isOpenDuringMaintenance(p), false, p)
  }
})

test('resposta: Retry-After, sem cache e texto combinado', () => {
  const h = maintenanceHeaders()
  assert.equal(h['retry-after'], '300')
  assert.equal(h['cache-control'], 'no-store')
  assert.match(MAINTENANCE_HTML, /Estamos em manutenção, voltamos em instantes/)
  assert.doesNotMatch(MAINTENANCE_HTML, /[—–]/)
})
