#!/bin/sh
# Instala o agente diagramador no Claude Code deste computador, para valer em todos os projetos.
# Uso (de dentro do repositório vaga-lock):  sh ferramentas/diagramacao/instalar.sh
set -e
RAIZ="$(cd "$(dirname "$0")/../.." && pwd)"
mkdir -p "$HOME/.claude/agents" "$HOME/.claude/diagramador"
cp "$RAIZ/.claude/agents/diagramador.md" "$HOME/.claude/agents/"
cp "$RAIZ/ferramentas/diagramacao/medir.mjs" "$HOME/.claude/diagramador/"
cp "$RAIZ/docs/diagramacao/regras.md" "$HOME/.claude/diagramador/"

# a régua precisa do Playwright; instala ao lado dela se ainda não houver
cd "$HOME/.claude/diagramador"
if ! node -e "require.resolve('playwright')" >/dev/null 2>&1; then
  [ -f package.json ] || echo '{"name":"diagramador","private":true}' > package.json
  npm i playwright@latest --silent
  npx playwright install chromium
fi
echo "Pronto. O agente está em ~/.claude/agents/diagramador.md e a régua em ~/.claude/diagramador/."
echo "Abra o Claude Code em qualquer projeto e peça: \"passa o site no diagramador\"."
