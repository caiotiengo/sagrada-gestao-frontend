# Modo manutenção do site

Mostra "Estamos em manutenção, voltamos em instantes" com HTTP `503` e `Retry-After: 300`.
Vem desligado. Liga com a variável de execução `MAINTENANCE_MODE=on` no Cloud Run
(`on`, `1` ou `true`; qualquer outro valor deixa o site no ar). Não precisa de build.

| Continua no ar | Entra em manutenção |
| --- | --- |
| `/baixar` (no celular, vai para a loja), `/.well-known/*`, `robots.txt`, `sitemap.xml`, arquivos estáticos (`/_next/static`, `/badges`, `/media`, imagens e vídeos dos tutoriais), redirects entre domínios | Landing, tutoriais, páginas legais, login, o sistema inteiro e os sites das casas |

Fecha só o site. **Não bloqueia o back**: o app, e quem já está com o sistema aberto no
navegador, continuam chamando as functions.

## Ligar e desligar

```bash
scripts/maintenance.sh on          # só mostra os comandos
scripts/maintenance.sh on --yes
scripts/maintenance.sh off --yes
```

O script também republica o Hosting, e isso é necessário: `/login` e outras páginas prontas
saem com `s-maxage=31536000` e ficam no CDN. Trocar só a variável deixaria essas páginas no
ar. A pasta `public/` publicada é a da pasta atual, então rode na mesma versão que está no ar.

A versão no ar precisa ter este recurso. Antes do primeiro deploy com ele, a variável não faz
nada; nesse caso, publique já em manutenção:

```bash
scripts/deploy-web.sh --yes --maintenance
scripts/maintenance.sh off --yes   # depois de conferir
```

Um deploy normal mantém a variável como estava. Voltar o tráfego para uma revisão antiga volta
também o valor que ela tinha (ou nenhum, se for anterior ao recurso).

## Chamadas ao back (`NEXT_PUBLIC_API_MODE`)

Fica no `Dockerfile`, entra no build:

- `single`: tudo pela function única `api`. É o padrão. O `deploy-web.sh` só publica se
  `/api/health` responder.
- `callables`: uma function por ação, como antes. Para voltar por aqui, troque no `Dockerfile`,
  commite e rode `scripts/deploy-web.sh --yes --callables`. Mais rápido: voltar o tráfego do
  Cloud Run para a revisão anterior e republicar o Hosting.

## Testar local

```bash
# build com as envs de DOMINIOS.md (seção Testes) e emuladores
cp -R public .next/standalone/ && cp -R .next/static .next/standalone/.next/
MAINTENANCE_MODE=on PORT=3611 node .next/standalone/server.js
TARGET=http://localhost:3611 node scripts/check-maintenance.mjs   # ligada
TARGET=http://localhost:3611 node scripts/check-domains.mjs       # desligada: nada muda
```
