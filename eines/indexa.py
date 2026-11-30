#!/usr/bin/env python3
"""INDEXA.PY — prepara el cercador del web.

Fa dues coses:
  1. Posa un identificador (id) als títols <h2> i <h3> que no en tenen,
     perquè el cercador i l'índex de cada pàgina hi puguin saltar.
  2. Llegeix el contingut de totes les pàgines i el desa a js/cerca-index.js,
     que és el que consulta el cercador.

S'executa sol cada vegada que publiques (publica.sh). No cal tocar-lo.
"""
import html, json, re, unicodedata
from html.parser import HTMLParser
from pathlib import Path

ARREL = Path(__file__).resolve().parent.parent
SORTIDA = ARREL / "js" / "cerca-index.js"

# Pàgines que no surten al cercador
EXCLOSES = {"404.html", "avis-legal.html", "privacitat.html", "accessibilitat.html"}
CARPETES_EXCLOSES = {".git", ".vscode", "eines", "plantilles", "continguts"}
NOM_WEB = "Amb en Joan"
MAX_TEXT = 20000  # caràcters de text per apartat


def slug(text):
    t = unicodedata.normalize("NFD", text.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    t = re.sub(r"[^a-z0-9]+", "-", t).strip("-")
    return t[:60] or "apartat"


# ---------------------------------------------------------------- 1. IDs
TITOL = re.compile(r"<h([23])((?:\s[^>]*)?)>(.*?)</h\1>", re.S)

def posa_ids(cami):
    font = cami.read_text(encoding="utf-8")
    inici = font.find("<main")
    if inici == -1:
        return 0
    usats = set(re.findall(r'\sid="([^"]+)"', font))
    afegits = 0

    def substitueix(m):
        nonlocal afegits
        nivell, attrs, interior = m.group(1), m.group(2) or "", m.group(3)
        if re.search(r'\sid="', attrs):
            return m.group(0)
        text = html.unescape(re.sub(r"<[^>]+>", "", interior)).strip()
        base = slug(text)
        nou, n = base, 2
        while nou in usats:
            nou, n = f"{base}-{n}", n + 1
        usats.add(nou)
        afegits += 1
        return f'<h{nivell} id="{nou}"{attrs}>{interior}</h{nivell}>'

    nou_text = font[:inici] + TITOL.sub(substitueix, font[inici:])
    if afegits:
        cami.write_text(nou_text, encoding="utf-8")
    return afegits


# ---------------------------------------------------------------- 2. Text
BLOCS = {"p", "li", "td", "th", "tr", "h1", "h2", "h3", "h4", "div", "section",
         "figcaption", "caption", "summary", "br", "ul", "ol", "table", "span"}

class Lector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.titol_pagina = ""
        self.en_title = self.en_main = False
        self.salta = 0                 # dins <script>/<style>
        self.titol_actiu = None        # (nivell, id) del títol que s'està llegint
        self.text_titol = []
        self.apartats = []             # {"id","nivell","titol","text":[...]}
        self.intro = []                # text abans del primer h2/h3
        self.h1 = []
        self.en_h1 = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title": self.en_title = True
        if tag == "main": self.en_main = True
        if tag in ("script", "style", "nav"): self.salta += 1
        if not self.en_main: return
        if tag == "h1": self.en_h1 = True
        if tag in ("h2", "h3"):
            self.titol_actiu = (int(tag[1]), a.get("id", ""))
            self.text_titol = []
        if tag in BLOCS: self._afegeix(" ")

    def handle_endtag(self, tag):
        if tag == "title": self.en_title = False
        if tag == "main": self.en_main = False
        if tag in ("script", "style", "nav"): self.salta -= 1
        if tag == "h1": self.en_h1 = False
        if tag in ("h2", "h3") and self.titol_actiu:
            nivell, ident = self.titol_actiu
            self.apartats.append({"id": ident, "nivell": nivell,
                                  "titol": neteja("".join(self.text_titol)), "text": []})
            self.titol_actiu = None
        if tag in BLOCS: self._afegeix(" ")

    def handle_data(self, data):
        if self.en_title: self.titol_pagina += data
        if self.salta or not self.en_main: return
        if self.en_h1: self.h1.append(data)
        if self.titol_actiu: self.text_titol.append(data); return
        self._afegeix(data)

    def _afegeix(self, t):
        (self.apartats[-1]["text"] if self.apartats else self.intro).append(t)


def neteja(t):
    return re.sub(r"\s+", " ", t).strip()


def indexa_pagina(cami):
    lector = Lector()
    lector.feed(cami.read_text(encoding="utf-8"))
    url = cami.relative_to(ARREL).as_posix()
    # Ruta llegible a partir del <title>: «UP2. … · 1r d'ESO · Amb en Joan»
    parts = [p.strip() for p in lector.titol_pagina.split("·") if p.strip()]
    parts = [p for p in parts if p != NOM_WEB and not p.startswith(NOM_WEB + " -")] or [neteja("".join(lector.h1))]
    ruta = "Inici" if url == "index.html" else " › ".join(reversed(parts))
    pagina = neteja("".join(lector.h1)) or parts[0]

    entrades = [{"u": url, "r": ruta, "t": pagina, "x": neteja("".join(lector.intro))[:MAX_TEXT]}]
    pare = ""
    for ap in lector.apartats:
        if ap["nivell"] == 2: pare = ap["titol"]
        context = ruta if ap["nivell"] == 2 or not pare else f"{ruta} › {pare}"
        entrades.append({
            "u": f"{url}#{ap['id']}" if ap["id"] else url,
            "r": context, "t": ap["titol"],
            "x": neteja("".join(ap["text"]))[:MAX_TEXT],
        })
    return entrades


def indexa_jocs():
    """Afegeix al cercador els jocs de js/jocs.js."""
    fitxer = ARREL / "js" / "jocs.js"
    if not fitxer.exists():
        return []
    text = fitxer.read_text(encoding="utf-8")
    try:
        jocs = json.loads(text[text.index("= [") + 2:text.rindex(";")])
    except ValueError as e:
        print(f"✗ js/jocs.js no és JSON vàlid: {e}")
        raise SystemExit(1)
    return [{"u": f"jocs/index.html#joc-{j['carpeta']}", "r": "Jocs",
             "t": j["titol"], "x": " ".join([j.get("part", ""), j.get("descripcio", ""), j.get("detall", "")])}
            for j in jocs]


def main():
    pagines = sorted(
        p for p in ARREL.rglob("*.html")
        if p.name not in EXCLOSES and not (set(p.relative_to(ARREL).parts) & CARPETES_EXCLOSES)
        and not (p.relative_to(ARREL).parts[0] == "jocs" and len(p.relative_to(ARREL).parts) > 2)  # els jocs mateixos
    )
    ids = sum(posa_ids(p) for p in pagines)
    index = [e for p in pagines for e in indexa_pagina(p)] + indexa_jocs()
    contingut = ("/* Fitxer generat automàticament per eines/indexa.py. No l'editis a mà. */\n"
                 "window.INDEX_CERCA = " + json.dumps(index, ensure_ascii=False, separators=(",", ":")) + ";\n")
    anterior = SORTIDA.read_text(encoding="utf-8") if SORTIDA.exists() else ""
    if contingut != anterior:
        SORTIDA.write_text(contingut, encoding="utf-8")
    nota = f" (s'han afegit {ids} identificadors a títols nous)" if ids else ""
    print(f"✓ Cercador actualitzat: {len(pagines)} pàgines, {len(index)} apartats{nota}.")


if __name__ == "__main__":
    main()
