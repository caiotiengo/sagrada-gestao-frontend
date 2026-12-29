#!/usr/bin/env bash
# Liga e desliga a página de manutenção do web de PRODUÇÃO.
#
#   scripts/maintenance.sh on           # só mostra o que faria
#   scripts/maintenance.sh on --yes     # liga
#   scripts/maintenance.sh off --yes    # desliga
#
# O que faz: troca MAINTENANCE_MODE no Cloud Run (revisão nova, mesma imagem, sem
# build) e republica o Hosting, porque é isso que limpa o CDN. Sem limpar, páginas
# prontas como /login continuam saindo do cache mesmo com a manutenção ligada.
#
# Só tem efeito se a versão no ar já tiver o src/lib/maintenance.ts. Na primeira
# vez, use scripts/deploy-web.sh --yes --maintenance. Detalhes: docs/MANUTENCAO.md.
set -euo pipefail

PROJECT=sagrada-gestao
SERVICE=sagrada-gestao-frontend
REGION=southamerica-east1
CHECK_URL=https://app.sagradagestao.com.br/login

fail() { echo "ERRO: $*" >&2; exit 1; }

MODE=""; YES=0
for a in "$@"; do
  case "$a" in
    on|off) MODE="$a" ;;
    --yes) YES=1 ;;
    *) fail "argumento desconhecido: $a" ;;
  esac
done
[ -n "$MODE" ] || fail "use: scripts/maintenance.sh on|off [--yes]"
EXPECTED=200; [ "$MODE" = on ] && EXPECTED=503

cd "$(dirname "$0")/.."

# gcloud nesta máquina precisa de um Python compatível
if [ -z "${CLOUDSDK_PYTHON:-}" ] && [ -x /opt/homebrew/bin/python3.12 ]; then
  export CLOUDSDK_PYTHON=/opt/homebrew/bin/python3.12
fi

# O Hosting publica a pasta public/ daqui: ela precisa ser a que está no ar.
if [ -n "$(git status --porcelain -- public firebase.json)" ]; then
  fail "há mudanças não commitadas em public/ ou firebase.json"
fi

CMD_RUN=(gcloud run services update "$SERVICE" --region "$REGION" --project "$PROJECT"
  --update-env-vars "MAINTENANCE_MODE=$MODE")
CMD_HOSTING=(npx firebase deploy --only hosting --project "$PROJECT" -m "manutencao $MODE")

echo "Pasta: $(pwd) ($(git rev-parse --abbrev-ref HEAD) $(git rev-parse --short HEAD))"
echo "Comandos:"
echo "  ${CMD_RUN[*]}"
echo "  ${CMD_HOSTING[*]}"
if [ "$YES" != 1 ]; then
  echo "Nada foi alterado. Rode com --yes para aplicar."
  exit 0
fi

"${CMD_RUN[@]}"
"${CMD_HOSTING[@]}"

CODE=""
for _ in 1 2 3 4 5 6; do
  CODE=$(curl -s -o /dev/null -w '%{http_code}' "$CHECK_URL" || true)
  [ "$CODE" = "$EXPECTED" ] && break
  sleep "${CHECK_INTERVAL:-5}"
done
[ "$CODE" = "$EXPECTED" ] || fail "$CHECK_URL respondeu $CODE (esperado $EXPECTED). Confira se a revisão nova recebe 100% do tráfego e se ela tem o modo manutenção."
echo "Manutenção: $MODE ($CHECK_URL respondeu $CODE)"
