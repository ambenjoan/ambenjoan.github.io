#!/usr/bin/env bash
# =====================================================================
#  PRIMERA PUBLICACIÓ (només s'executa UNA vegada)
#  Crea el repositori a GitHub, hi puja el web i activa GitHub Pages.
#
#  Abans:  1) organització creada a GitHub (p. ex. «ambenjoan»)
#          2) sessió iniciada amb:  gh auth login
#  Ús:     ./eines/primera-publicacio.sh ambenjoan
# =====================================================================
set -euo pipefail
cd "$(dirname "$0")/.."

org="${1:-}"
if [ -z "$org" ]; then
  echo "Escriu el nom de l'organització. Exemple:  ./eines/primera-publicacio.sh ambenjoan"
  exit 1
fi
repo="$org/$org.github.io"

command -v git >/dev/null || { echo "Falta git:  sudo pacman -S git"; exit 1; }
command -v gh  >/dev/null || { echo "Falta GitHub CLI:  sudo pacman -S github-cli"; exit 1; }
gh auth status >/dev/null 2>&1 || { echo "Primer inicia sessió:  gh auth login"; exit 1; }

echo "1/4 Comprovant el web…"
python3 eines/comprova.py

echo "2/4 Preparant el control de versions…"
[ -d .git ] || git init -q -b main
# Autor dels canvis: «Amb en Joan» i el correu privat que dona GitHub (no el teu correu real)
if [ -z "$(git config --local user.name || true)" ]; then
  git config --local user.name "Amb en Joan"
  git config --local user.email "$(gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"')"
fi
git add -A
git commit -q -m "Primera versió del web" || echo "   (no hi havia res de nou per desar)"

echo "3/4 Creant el repositori $repo i pujant-hi el web…"
gh repo create "$repo" --public --source=. --remote=origin --push \
   --description "Amb en Joan - Llengua Catalana i Literatura"

echo "4/4 Activant GitHub Pages…"
gh api -X POST "repos/$repo/pages" -f "source[branch]=main" -f "source[path]=/" >/dev/null 2>&1 \
  || echo "   (GitHub Pages ja estava activat)"

echo
echo "✓ Fet. D'aquí a un parell de minuts el web serà a:  https://$org.github.io"
echo "  A partir d'ara, per publicar canvis: Ctrl+Maj+B a l'editor, o  ./publica.sh"
