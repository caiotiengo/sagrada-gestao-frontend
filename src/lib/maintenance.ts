// ========================================
// Modo manutenção (usado pelo middleware)
// ========================================
//
// Ligado pela variável de EXECUÇÃO `MAINTENANCE_MODE` do Cloud Run (não é
// NEXT_PUBLIC_*, então não entra no build). Desligado por padrão.
// Como ligar e desligar: scripts/maintenance.sh e docs/MANUTENCAO.md.
//
// Este arquivo não importa nada (nem do Next) para rodar direto no `node --test`.

/** Segundos sugeridos para tentar de novo (header Retry-After). */
export const MAINTENANCE_RETRY_AFTER = 300

/** Só estes valores ligam; ausente, vazio, "off", "0" ou erro de digitação deixam o site no ar. */
export function isMaintenanceOn(value: string | undefined): boolean {
  return ['on', '1', 'true'].includes((value ?? '').trim().toLowerCase())
}

const STATIC_FILE_RE = /\.(?:png|jpe?g|webp|avif|gif|svg|ico|mp4|webm|js|css|map|woff2?|json|txt|xml)$/i

/**
 * Continua respondendo durante a manutenção: o link de baixar o app, os
 * universal links (`/.well-known/`), robots/sitemap e os arquivos estáticos.
 * Os assets fora do matcher do middleware (`/_next/static`, `/badges`,
 * `/media`...) nem chegam aqui.
 */
export function isOpenDuringMaintenance(pathname: string): boolean {
  if (pathname === '/baixar' || pathname === '/baixar/') return true
  return pathname.startsWith('/.well-known/') || pathname.startsWith('/_next/') || STATIC_FILE_RE.test(pathname)
}

export function maintenanceHeaders(): Record<string, string> {
  return {
    'content-type': 'text/html; charset=utf-8',
    'retry-after': String(MAINTENANCE_RETRY_AFTER),
    // Nem o CDN do Hosting nem o navegador podem guardar esta resposta.
    'cache-control': 'no-store',
  }
}

/** Página sem dependência nenhuma: não carrega o JS do sistema nem fontes. Recarrega sozinha a cada minuto. */
export const MAINTENANCE_HTML = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="60">
<title>Em manutenção | Sagrada Gestão</title>
<link rel="icon" href="/icon.svg">
<style>
:root{color-scheme:light dark}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#fafafa;color:#1c1917}
main{max-width:26rem;padding:2rem 1.25rem;text-align:center}
h1{font-size:1.375rem;line-height:1.35;margin:1.25rem 0 .75rem}
p{margin:0;line-height:1.6;color:#57534e}
@media (prefers-color-scheme:dark){body{background:#1c1917;color:#fafaf9}p{color:#d6d3d1}}
</style>
</head>
<body>
<main>
<img src="/icon.svg" alt="Sagrada Gestão" width="64" height="64">
<h1>Estamos em manutenção, voltamos em instantes</h1>
<p>Seus dados estão guardados. Esta página se atualiza sozinha.</p>
</main>
</body>
</html>
`
