import {
  httpsCallable,
  httpsCallableFromURL,
  type HttpsCallable,
  type HttpsCallableResult,
} from 'firebase/functions'
import { API_MODE, apiUrl, functions, auth } from './firebase'
import { trackError } from './analytics'
import { withRequestKey } from './request-key'

/** Único ponto do site que escolhe o endereço da chamada (ver api-url.ts). */
function callableFor<TRequest, TResponse>(name: string): HttpsCallable<TRequest, TResponse> {
  return API_MODE === 'single'
    ? httpsCallableFromURL<TRequest, TResponse>(functions, apiUrl(name))
    : httpsCallable<TRequest, TResponse>(functions, name)
}

/**
 * Refresh Firebase ID token and retry once when the session expired.
 */
async function withTokenRefresh<T>(attempt: () => Promise<T>): Promise<T> {
  try {
    return await attempt()
  } catch (error: unknown) {
    const code = (error as { code?: string })?.code
    // Só sessão expirada vale um novo token. permission-denied é regra de
    // negócio (sem permissão) e repetir só duplica a chamada.
    if (code === 'functions/unauthenticated') {
      // Force-refresh the token and retry once
      if (auth.currentUser) {
        await auth.currentUser.getIdToken(true)
        return await attempt()
      }
    }
    throw error
  }
}

/**
 * Helper to call Firebase Cloud Functions with typed request/response.
 * Wraps the Firebase callable with proper typing.
 * Automatically retries once with a fresh token on auth errors.
 */
export async function callFunction<TRequest, TResponse>(
  name: string,
  data: TRequest
): Promise<TResponse> {
  try {
    const fn = callableFor<TRequest, { success: true; data: TResponse }>(name)
    const result = await withRequestKey(name, data, (payload) => withTokenRefresh(async () => {
      const r: HttpsCallableResult<{ success: true; data: TResponse }> = await fn(payload)
      return r
    }))
    return result.data.data
  } catch (error: unknown) {
    const message = (error as { message?: string })?.message || 'Unknown error'
    // Casa bloqueada por pagamento pendente: o layout da Gestão escuta e troca a tela.
    const reason = (error as { details?: { reason?: string } })?.details?.reason
    if (reason === 'house_blocked' && typeof window !== 'undefined') {
      window.dispatchEvent(new Event('sg:house-blocked'))
    }
    trackError(message, `callable:${name}`)
    throw error
  }
}

/**
 * For functions that return a simple message/status (no nested data).
 */
export async function callFunctionRaw<TRequest, TResponse>(
  name: string,
  data: TRequest
): Promise<TResponse> {
  const fn = callableFor<TRequest, TResponse>(name)
  const result = await withTokenRefresh(() => fn(data))
  return result.data
}
