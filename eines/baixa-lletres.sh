#!/usr/bin/env bash
# =====================================================================
#  BAIXA-LLETRES.SH — baixa la lletra dels títols (Sora) dins el web
#  ---------------------------------------------------------------------
#  Sora és una lletra lliure (llicència OFL, estils/lletres/ofl-sora.txt).
#  Es desa dins estils/lletres/ i el web la serveix ell mateix: els
#  alumnes no es connecten a cap servidor de lletres extern.
#
#  No cal executar-lo a mà: publica.sh el crida sol si falta la lletra.
#  Si no hi ha connexió, el web continua funcionant amb la lletra Inter.
# =====================================================================
set -u
cd "$(dirname "$0")/.." || exit 1

DESTI="estils/lletres"
BASE="https://cdn.jsdelivr.net/fontsource/fonts/sora:vf@5.3.0"
mkdir -p "$DESTI"

for subconjunt in latin latin-ext; do
  fitxer="$DESTI/sora-$subconjunt.woff2"
  [ -s "$fitxer" ] && continue
  if curl -fsSL --max-time 30 -o "$fitxer.tmp" "$BASE/$subconjunt-wght-normal.woff2" \
     && [ "$(head -c 4 "$fitxer.tmp")" = "wOF2" ]; then
    mv "$fitxer.tmp" "$fitxer"
    echo "✓ Lletra Sora ($subconjunt) baixada."
  else
    rm -f "$fitxer.tmp"
    echo "⚠ No s'ha pogut baixar la lletra Sora ($subconjunt). El web farà servir Inter als títols."
    echo "  Ho tornarà a provar la propera vegada que publiquis."
    exit 0
  fi
done
