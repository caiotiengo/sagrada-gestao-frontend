/**
 * Endereço das chamadas ao back (SAG-22). Módulo puro, sem Firebase, para ter teste.
 *
 * - "single" (padrão): tudo pela function única `api`, em POST .../api/<nome>.
 * - "callables": volta para uma function por ação, como era antes.
 *
 * A escolha é do build (NEXT_PUBLIC_API_MODE). Não há troca automática em caso
 * de erro: repetir uma escrita pelo outro caminho poderia duplicar um pagamento.
 */
export type ApiMode = 'single' | 'callables'

/** A function `api` só existe nesta região, seja qual for NEXT_PUBLIC_FUNCTIONS_REGION. */
export const API_REGION = 'us-central1'

/** Valor desconhecido derruba o build, para um erro de digitação não anular a volta em silêncio. */
export function parseApiMode(value: string | undefined): ApiMode {
  if (!value || value === 'single') return 'single'
  if (value === 'callables') return 'callables'
  throw new Error(`NEXT_PUBLIC_API_MODE inválido: "${value}". Use "single" ou "callables".`)
}

export function buildApiUrl(
  name: string,
  target: { projectId: string; emulator?: { host: string; port: number } | null },
): string {
  const { projectId, emulator } = target
  if (emulator) {
    return `http://${emulator.host}:${emulator.port}/${projectId}/${API_REGION}/api/${name}`
  }
  return `https://${API_REGION}-${projectId}.cloudfunctions.net/api/${name}`
}
