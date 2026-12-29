/**
 * callable.ts e firebase.ts de verdade, com o SDK do Firebase, contra um
 * servidor HTTP local. Os dois modos rodam no mesmo processo: `?mode=` recarrega
 * os módulos com outro NEXT_PUBLIC_API_MODE.
 */
import { after, before, beforeEach, describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { createServer, type IncomingMessage, type Server } from 'node:http'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import * as nodeModule from 'node:module'
import type { AddressInfo } from 'node:net'

// @types/node 20 ainda não descreve registerHooks (Node 22.15+).
type Resolve = (specifier: string, context: { parentURL?: string }) => { url: string }
const { registerHooks } = nodeModule as unknown as {
  registerHooks: (hooks: {
    resolve: (specifier: string, context: { parentURL?: string }, next: Resolve) => { url: string }
  }) => void
}

// Resolve './firebase' como './firebase.ts' e repassa o ?mode= aos módulos do site.
registerHooks({
  resolve(specifier, context, next) {
    const mode = context.parentURL?.match(/\/src\/lib\/[^?]*\?mode=(\w+)$/)?.[1]
    if (mode && specifier.startsWith('./')) return next(`${specifier}.ts?mode=${mode}`, context)
    return next(specifier, context)
  },
})

type Call = { path: string; auth: string | undefined; body: unknown }
type Reply = { status: number; json: unknown }
type Callable = typeof import('./callable.ts')
type Firebase = typeof import('./firebase.ts')

let server: Server
let calls: Call[] = []
let replies: Reply[] = []
const mods = {} as Record<'single' | 'callables', { callable: Callable; firebase: Firebase }>

const ok = (data: unknown): Reply => ({ status: 200, json: { result: { success: true, data } } })
const fail = (status: number, code: string, details?: unknown): Reply => ({
  status,
  json: { error: { status: code, message: 'mensagem do back', details } },
})

async function readBody(req: IncomingMessage): Promise<unknown> {
  let raw = ''
  for await (const chunk of req) raw += chunk
  return JSON.parse(raw)
}

function setUser(firebase: Firebase, user: unknown) {
  Object.defineProperty(firebase.auth, 'currentUser', { configurable: true, writable: true, value: user })
}

before(async () => {
  server = createServer(async (req, res) => {
    calls.push({ path: req.url ?? '', auth: req.headers.authorization, body: await readBody(req) })
    const reply = replies.shift() ?? { status: 500, json: { error: { status: 'INTERNAL', message: 'sem resposta' } } }
    res.writeHead(reply.status, { 'Content-Type': 'application/json' }).end(JSON.stringify(reply.json))
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  Object.assign(process.env, {
    NEXT_PUBLIC_FIREBASE_API_KEY: 'fake',
    NEXT_PUBLIC_FIREBASE_PROJECT_ID: 'demo-sagrada',
    NEXT_PUBLIC_USE_EMULATORS: 'true',
    NEXT_PUBLIC_EMULATOR_HOST: '127.0.0.1',
    NEXT_PUBLIC_FUNCTIONS_EMULATOR_PORT: String((server.address() as AddressInfo).port),
  })
  for (const mode of ['single', 'callables'] as const) {
    process.env.NEXT_PUBLIC_API_MODE = mode
    const callable = `./callable.ts?mode=${mode}`
    const firebase = `./firebase.ts?mode=${mode}`
    mods[mode] = { callable: await import(callable), firebase: await import(firebase) }
  }
})

after(() => {
  server.closeAllConnections()
  server.close()
})

beforeEach(() => {
  calls = []
  replies = []
})

for (const mode of ['single', 'callables'] as const) {
  const path = mode === 'single' ? '/demo-sagrada/us-central1/api/listMembers' : '/demo-sagrada/us-central1/listMembers'

  describe(`chamadas no modo ${mode}`, () => {
    it('usa o endereço certo, manda { data } e devolve os dados', async () => {
      replies = [ok([{ id: 'm1' }])]
      const data = await mods[mode].callable.callFunction('listMembers', { houseId: 'h1' })
      assert.deepEqual(data, [{ id: 'm1' }])
      assert.deepEqual(calls, [{ path, auth: undefined, body: { data: { houseId: 'h1' } } }])
    })

    it('callFunctionRaw devolve a resposta inteira', async () => {
      replies = [ok('x')]
      assert.deepEqual(await mods[mode].callable.callFunctionRaw('listMembers', {}), { success: true, data: 'x' })
      assert.equal(calls[0].path, path)
    })

    it('sessão expirada: renova o token e repete uma vez', async () => {
      const { callable, firebase } = mods[mode]
      const forced: boolean[] = []
      setUser(firebase, { getIdToken: async (force: boolean) => { forced.push(force); return 't' } })
      try {
        replies = [fail(401, 'UNAUTHENTICATED'), ok('novo')]
        assert.equal(await callable.callFunction('listMembers', {}), 'novo')
        assert.equal(calls.length, 2)
        assert.deepEqual(forced.filter(Boolean), [true])
      } finally {
        setUser(firebase, null)
      }
    })

    it('outros erros não repetem a chamada nem tentam o outro caminho', async () => {
      const cases: [Reply, string][] = [
        [fail(403, 'PERMISSION_DENIED'), 'functions/permission-denied'],
        [fail(404, 'NOT_FOUND'), 'functions/not-found'],
        [fail(500, 'INTERNAL'), 'functions/internal'],
        [fail(503, 'UNAVAILABLE'), 'functions/unavailable'],
      ]
      for (const [reply, code] of cases) {
        calls = []
        replies = [reply]
        await assert.rejects(mods[mode].callable.callFunction('createPayment', {}), {
          code,
          message: 'mensagem do back',
        })
        assert.equal(calls.length, 1, code)
      }
    })

    it('casa bloqueada dispara sg:house-blocked e mantém os detalhes do erro', async () => {
      const target = new EventTarget()
      let events = 0
      target.addEventListener('sg:house-blocked', () => { events += 1 })
      Object.defineProperty(globalThis, 'window', { configurable: true, value: target })
      try {
        replies = [fail(400, 'FAILED_PRECONDITION', { reason: 'house_blocked' }), fail(400, 'FAILED_PRECONDITION')]
        await assert.rejects(mods[mode].callable.callFunction('listMembers', {}), {
          code: 'functions/failed-precondition',
          details: { reason: 'house_blocked' },
        })
        assert.equal(events, 1)
        await assert.rejects(mods[mode].callable.callFunction('listMembers', {}))
        assert.equal(events, 1)
      } finally {
        Reflect.deleteProperty(globalThis, 'window')
      }
    })
  })
}

it('só callable.ts e firebase.ts falam com as functions', () => {
  const src = join(import.meta.dirname, '..')
  const found = readdirSync(src, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !file.endsWith('.test.ts'))
    .filter((file) => /firebase\/functions|httpsCallable|cloudfunctions\.net/.test(readFileSync(join(src, file), 'utf8')))
    .sort()
  assert.deepEqual(found, ['lib/api-url.ts', 'lib/callable.ts', 'lib/firebase.ts'])
})
