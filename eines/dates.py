#!/usr/bin/env python3
"""Calcula la data de la darrera actualització de cada pàgina i la desa a js/dates.js.

   · Si una pàgina té canvis que encara no s'han publicat → data d'avui.
   · Si no en té → data del darrer commit que la va canviar (historial de git).
   · Una unitat (upN.html) també es considera actualitzada quan canvia
     algun dels seus materials (cursos/<curs>/materials/upN-…).

   El web mostra aquestes dates a cada pàgina i a la llista d'unitats.
   No cal executar-lo a mà: ho fa publica.sh (Ctrl+Maj+B).
"""
import datetime, json, re, subprocess
from pathlib import Path

ARREL = Path(__file__).resolve().parent.parent
SORTIDA = ARREL / "js" / "dates.js"
EXCLOSES = {"404.html"}
CARPETES_EXCLOSES = {".git", ".vscode", "eines", "plantilles", "continguts"}
AVUI = datetime.date.today().isoformat()


def git(*args):
    r = subprocess.run(["git", *args], cwd=ARREL, capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else None


def pagines():
    for p in sorted(ARREL.rglob("*.html")):
        rel = p.relative_to(ARREL)
        if p.name in EXCLOSES or set(rel.parts) & CARPETES_EXCLOSES:
            continue
        # Les pàgines internes de cada joc (jocs/<joc>/index.html) no mostren la data
        if rel.parts[0] == "jocs" and len(rel.parts) > 2:
            continue
        yield p


def main():
    hi_ha_git = git("rev-parse", "--is-inside-work-tree") is not None
    pendents = set()
    if hi_ha_git:
        # Fitxers modificats o nous que encara no s'han publicat
        sortida = git("status", "--porcelain", "-z", "--untracked-files=all") or ""
        for entrada in sortida.split("\0"):
            if len(entrada) > 3:
                pendents.add(entrada[3:])

    def data_de(f: Path):
        rel = f.relative_to(ARREL).as_posix()
        if not hi_ha_git:
            return datetime.date.fromtimestamp(f.stat().st_mtime).isoformat()
        if rel in pendents:
            return AVUI
        return (git("log", "-1", "--format=%cs", "--", rel) or "").strip() or AVUI

    dates = {}
    for p in pagines():
        rel = p.relative_to(ARREL)
        d = data_de(p)
        m = re.fullmatch(r"(up\d+)\.html", p.name)
        if rel.parts[0] == "cursos" and m:
            materials = p.parent / "materials"
            if materials.is_dir():
                for f in materials.glob(m.group(1) + "-*"):
                    d = max(d, data_de(f))
        dates[rel.as_posix()] = d

    contingut = ("/* Generat automàticament per eines/dates.py: no l'editis a mà. */\n"
                 "window.DATES = " + json.dumps(dates, indent=1, sort_keys=True) + ";\n")
    if not SORTIDA.exists() or SORTIDA.read_text(encoding="utf-8") != contingut:
        SORTIDA.write_text(contingut, encoding="utf-8")
    print(f"✓ Dates d'actualització: {len(dates)} pàgines.")


if __name__ == "__main__":
    main()
