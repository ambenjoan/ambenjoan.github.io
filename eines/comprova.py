#!/usr/bin/env python3
"""Comprova el web abans de publicar-lo:
   · enllaços i imatges que apunten a fitxers que no existeixen
   · noms de fitxer amb espais, accents o majúscules (donen problemes a Internet)
   · data-unitat que no coincideix amb el nom del fitxer
   · unitats publicades a configuracio.js sense fitxer
"""
import re, sys, unicodedata
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote

ARREL = Path(__file__).resolve().parent.parent
IGNORA = {".git", ".vscode", "eines", "plantilles", "continguts"}
errors, avisos = [], []

class Enllacos(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs = []; self.body = {}
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        for clau in ("href", "src"):
            if a.get(clau): self.refs.append(a[clau])
        if tag == "body": self.body = a

def visible(p):
    return not any(part in IGNORA for part in p.relative_to(ARREL).parts)

pagines = [p for p in ARREL.rglob("*.html") if visible(p)]
for pag in pagines:
    rel = pag.relative_to(ARREL)
    lector = Enllacos(); lector.feed(pag.read_text(encoding="utf-8"))
    for ref in lector.refs:
        u = urlparse(ref)
        if u.scheme or ref.startswith(("#", "mailto:", "tel:", "javascript:")) or not u.path:
            continue
        cami = unquote(u.path)
        desti = (ARREL / cami.lstrip("/")) if cami.startswith("/") else (pag.parent / cami)
        if desti.is_dir(): desti = desti / "index.html"
        if not desti.exists():
            errors.append(f"{rel}: l'enllaç «{ref}» apunta a un fitxer que no existeix")
    unitat = lector.body.get("data-unitat")
    if unitat and unitat != pag.name:
        errors.append(f"{rel}: data-unitat=\"{unitat}\" no coincideix amb el nom del fitxer ({pag.name})")

for f in ARREL.rglob("*"):
    if f.is_file() and visible(f) and not f.name.startswith("."):
        nom = f.name
        sense_accents = unicodedata.normalize("NFKD", nom).encode("ascii", "ignore").decode()
        if " " in nom or sense_accents != nom or nom != nom.lower():
            if f.suffix.lower() not in (".md",):
                avisos.append(f"{f.relative_to(ARREL)}: el nom té espais, accents o majúscules; millor reanomenar-lo (p. ex. «up3-fitxa-ortografia.pdf»)")

config = (ARREL / "js" / "configuracio.js").read_text(encoding="utf-8")
for bloc in re.finditer(r'id:\s*"([^"]+)"[^\[]*?actiu:\s*true,\s*unitats:\s*\[(.*?)\n\s*\]', config, re.S):
    curs, unitats = bloc.group(1), bloc.group(2)
    for u in re.finditer(r'\{[^{}]*?fitxer:\s*"([^"]+)"[^{}]*?\}', unitats, re.S):
        if re.search(r'publicada:\s*true', u.group(0)) and not (ARREL / "cursos" / curs / u.group(1)).exists():
            errors.append(f"configuracio.js: la unitat «{u.group(1)}» de {curs} està publicada però el fitxer no existeix")

# Jocs de js/jocs.js: cada carpeta ha de tenir index.html i portada.jpg
import json
fj = ARREL / "js" / "jocs.js"
if fj.exists():
    t = fj.read_text(encoding="utf-8")
    try:
        for j in json.loads(t[t.index("= [") + 2:t.rindex(";")]):
            for f in ("index.html", "portada.jpg"):
                if not (ARREL / "jocs" / j["carpeta"] / f).exists():
                    errors.append(f"js/jocs.js: falta jocs/{j['carpeta']}/{f}")
            curs = j.get("curs", "")
            if not (ARREL / "cursos" / curs).exists():
                avisos.append(f"js/jocs.js: el joc «{j['titol']}» diu que és del curs «{curs}», que no té carpeta")
            for up in j.get("relacionades", []):
                if not (ARREL / "cursos" / curs / up).exists():
                    avisos.append(f"js/jocs.js: el joc «{j['titol']}» té com a relacionada «{up}», que no existeix a cursos/{curs}/")
    except (ValueError, KeyError) as e:
        errors.append(f"js/jocs.js no és JSON vàlid o li falta un camp: {e}")

for a in avisos: print("⚠", a)
for e in errors: print("✗", e)
if errors:
    sys.exit(1)
print(f"✓ Comprovació correcta: {len(pagines)} pàgines sense enllaços trencats.")
