// Confere o modo manutenção num servidor local, simulando o Firebase Hosting
// (header x-fh-requested-host). Mesmo build de scripts/check-domains.mjs:
//
//   MAINTENANCE_MODE=on npx next start -p 3611
//   TARGET=http://localhost:3611 node scripts/check-maintenance.mjs
//
// Com a manutenção desligada, use scripts/check-domains.mjs (nada pode mudar).

const TARGET = process.env.TARGET || 'http://localhost:3611'
const ROOT = 'sagradagestao.com.br'
const APP = `app.${ROOT}`
const HOUSE = `casadeaxeexemplo.${ROOT}`
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X)'
const ANDROID = 'Mozilla/5.0 (Linux; Android 15; Pixel 9)'

/** [host, path, status esperado, extra] */
const CASES = [
  [ROOT, '/', 503],
  [ROOT, '/tutoriais', 503],
  [APP, '/login', 503],
  [APP, '/login?_rsc=abc', 503, { headers: { RSC: '1' } }],
  [APP, '/admin/membros', 503],
  [APP, '/c/casa-x/cadastro?token=abc', 503],
  [HOUSE, '/', 503],
  ['servico.a.run.app', '/login', 503],
  // redirects e reservados não mudam
  [ROOT, '/login', 308, { location: `https://${APP}/login` }],
  [APP, '/', 307, { location: `https://${APP}/login` }],
  [`admin.${ROOT}`, '/login', 404],
  // continuam no ar
  [ROOT, '/baixar', 200, { body: 'Baixe o app' }],
  [ROOT, '/baixar', 307, { headers: { 'user-agent': IPHONE }, location: 'https://apps.apple.com/' }],
  [ROOT, '/baixar', 307, { headers: { 'user-agent': ANDROID }, location: 'https://play.google.com/' }],
  [APP, '/baixar', 200],
  [APP, '/.well-known/apple-app-site-association', 200],
  [APP, '/.well-known/assetlinks.json', 200],
  [ROOT, '/robots.txt', 200],
  [ROOT, '/sitemap.xml', 200],
  [ROOT, '/icon.svg', 200],
  [ROOT, '/og-landing.png', 200],
  [ROOT, '/badges/app-store-pt-br.svg', 200],
  [ROOT, '/firebase-messaging-sw.js', 200],
]

const get = (host, path, headers = {}) =>
  fetch(`${TARGET}${path}`, { redirect: 'manual', headers: { 'x-fh-requested-host': host, ...headers } })

// JS e CSS que a própria página /baixar usa
const baixar = await (await get(ROOT, '/baixar')).text()
const assets = [...new Set([...baixar.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)].map((m) => m[1]))]
if (!assets.length) {
  console.log('FALHA /baixar não referencia nenhum asset')
  process.exit(1)
}
for (const a of assets) CASES.push([ROOT, a.replaceAll('&amp;', '&'), 200])

let failed = 0
for (const [host, path, status, extra = {}] of CASES) {
  const res = await get(host, path, extra.headers)
  const body = await res.text()
  const problems = []
  if (res.status !== status) problems.push(`status ${res.status} (esperado ${status})`)
  if (status === 503) {
    if (!body.includes('Estamos em manutenção, voltamos em instantes')) problems.push('corpo sem o aviso')
    if (!Number(res.headers.get('retry-after'))) problems.push('sem Retry-After')
    if (res.headers.get('cache-control') !== 'no-store') problems.push(`cache-control ${res.headers.get('cache-control')}`)
  }
  if (extra.body && !body.includes(extra.body)) problems.push(`corpo sem "${extra.body}"`)
  if (extra.location && !(res.headers.get('location') || '').startsWith(extra.location)) {
    problems.push(`location ${res.headers.get('location')}`)
  }
  if (problems.length) failed++
  console.log(`${problems.length ? 'FALHA' : 'ok   '} ${`${host}${path}`.padEnd(62)} ${problems.join('; ') || res.status}`)
}

console.log(failed ? `\n${failed} de ${CASES.length} falharam` : `\n${CASES.length} verificações ok`)
process.exit(failed ? 1 : 0)
