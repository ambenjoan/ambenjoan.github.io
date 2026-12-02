#!/usr/bin/env bash
# =====================================================================
#  PUBLICA.SH — comprova el web i el publica a GitHub Pages
#  Ús:   ./publica.sh                    (missatge automàtic amb la data)
#        ./publica.sh "UP3 de 1r d'ESO"  (missatge propi)
#  Des de l'editor: Ctrl+Maj+B
# =====================================================================
set -euo pipefail
cd "$(dirname "$0")"

# 1. Genera les unitats escrites en Markdown (continguts/), actualitza el cercador
#    i les dates, i comprova errors (enllaços trencats, noms de fitxer…)
atura() { echo; echo "✗ No s'ha publicat res. Corregeix els errors i torna-ho a provar."; exit 1; }
# La lletra dels títols (Sora) es baixa sola el primer cop
[ -s estils/lletres/sora-latin.woff2 ] || bash eines/baixa-lletres.sh
if command -v python3 >/dev/null 2>&1; then
  python3 eines/construeix.py || atura
  python3 eines/indexa.py
  python3 eines/dates.py
  python3 eines/comprova.py || atura
else
  echo "(Avís: no s'ha trobat python3; se salta la comprovació.)"
fi

# 2. Hi ha canvis?
if [ -z "$(git status --porcelain)" ]; then
  echo "No hi ha canvis per publicar."
  exit 0
fi

echo
echo "Canvis que es publicaran:"
git status --short
echo

# 3. Desa i puja
missatge="${1:-Actualització del $(date '+%d/%m/%Y a les %H:%M')}"
git add -A
git commit -q -m "$missatge"
git push -q

repo="$(basename -s .git "$(git remote get-url origin)")"
echo "✓ Publicat: «$missatge»"
echo "  En un parell de minuts ho veuràs a https://$repo"
