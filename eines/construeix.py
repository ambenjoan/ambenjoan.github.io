#!/usr/bin/env python3
"""
CONSTRUEIX — converteix els continguts escrits en Markdown en pàgines d'unitat.

    continguts/<curs>/<upN>/<apartat>/<tema>.md   →   cursos/<curs>/<upN>.html

Exemple:
    continguts/4-eso/up3/
        unitat.md                       (opcional: presentació de la unitat)
        1-gramatica/
            1-subjecte-i-predicat.md    (un fitxer = un tema)
            2-complements.md
        2-literatura/
            1-noucentisme.md
            esquema.pdf                 (els fitxers que enllacis es copien sols)

Accepta tant Markdown escrit a mà com el que exporta Google Docs
(Fitxer → Baixa → Markdown): reconeix els títols en negreta, els blocs
d'exercicis («PRACTICAM!», «EXERCICIS»…), els buits (____), les imatges
incrustades, els vídeos, els PDF… La guia completa és a LLEGEIX-ME.md.

No cal executar-lo a mà: ho fan publica.sh (Ctrl+Maj+B) i «Previsualitza el web».
Les pàgines fetes a mà (sense la marca de «GENERAT AUTOMÀTICAMENT») no es toquen mai.
"""
import base64, hashlib, html, re, shutil, sys, unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "vendor"))
import markdown  # noqa: E402  (versió inclosa a eines/vendor: no cal instal·lar res)
from markdown.extensions.tables import TableExtension  # noqa: E402
from markdown.extensions.sane_lists import SaneListExtension  # noqa: E402

ARREL = Path(__file__).resolve().parent.parent
CONTINGUTS = ARREL / "continguts"
MARCA = "GENERAT AUTOMÀTICAMENT"

# Noms dels apartats segons el nom de la carpeta (sense el número del davant).
# Per a un apartat que no sigui aquí, posa-hi un fitxer «titol.txt» amb el nom.
APARTATS = {
    "tipus-de-text": "Tipus de text",
    "gramatica": "Gramàtica",
    "llengues": "Les llengües i els seus parlants",
    "ortografia": "Ortografia",
    "lexic": "Lèxic",
    "literatura": "Literatura",
    "lectura": "Lectura",
    "comunicacio-oral": "Comunicació oral",
    "projecte": "Projecte final",
}
AVALUACIONS = {1: "Primera avaluació", 2: "Segona avaluació", 3: "Tercera avaluació"}

# En passar un títol de MAJÚSCULES a minúscules, aquestes paraules es mantenen així
SIGLES = {"CD", "CI", "CRV", "CC", "CPRED", "CAG", "SN", "SV", "SADJ", "SADV", "SPREP", "PV", "PN",
          "ESO", "UP", "IEC", "AVL", "RAE", "TIC", "UE", "ONU", "EUA", "UIB", "TV", "ADN"}
ROMANS = re.compile(r"^(?=[IVXLC]{2,}$)C{0,3}(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$")
NOMS_PROPIS = {w.lower(): w for w in """Renaixença Modernisme Noucentisme Romanticisme Realisme Naturalisme
    Catalunya Mallorca Menorca Eivissa Formentera Balears València Andorra Espanya França Itàlia Europa Amèrica
    Barcelona Palma Sitges Verdaguer Guimerà Oller Maragall Rusiñol Albert Víctor Català Llull Rodoreda
    Carner Ors Sagarra Riba Espriu Pedrolo Canigó Jocs Florals Cau Ferrat""".split()}

avisos, errors = [], []
CARACTERS_GDOCS = {"\u00a0": " ", "\u2003": " ", "\u2002": " ", "\u200b": ""}


# ------------------------------------------------------------------ utilitats
def sense_accents(t):
    return unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode()


def slug(t):
    t = sense_accents(t.lower().replace("l·l", "ll").replace("·", ""))
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-") or "apartat"


def sense_numero(nom):
    """«2-gramatica» → «gramatica»; «10 Lèxic.md» → «Lèxic.md»"""
    return re.sub(r"^\d+[\s._-]*", "", nom)


def ordre(p):
    m = re.match(r"(\d+)", p.name)
    return (int(m.group(1)) if m else 10**6, p.name.lower())


def pla(t):
    """Text sense marques de Markdown, per analitzar-lo."""
    t = re.sub(r"\\(.)", r"\1", t)
    return re.sub(r"[*_`]", "", t).strip()


def esc(t):
    return html.escape(t, quote=True)


def majuscules(t):
    lletres = [c for c in t if c.isalpha()]
    return len(lletres) >= 3 and sum(c.isupper() for c in lletres) / len(lletres) > 0.8


def minuscules_frase(t):
    """«L'ORACIÓ COMPOSTA I EL CD» → «L'oració composta i el CD»"""
    trossos = re.split(r"([^\w·]+)", t)
    sortida = []
    for tros in trossos:
        if not tros or not tros[0].isalnum():
            sortida.append(tros); continue
        if tros.upper() in SIGLES or ROMANS.match(tros):
            sortida.append(tros)
        else:
            sortida.append(NOMS_PROPIS.get(tros.lower(), tros.lower()))
    r = "".join(sortida)
    for i, c in enumerate(r):
        if c.isalpha():
            return r[:i] + c.upper() + r[i + 1:]
    return r


class Conversor:
    """Markdown → HTML (paràgrafs, llistes, taules, negretes, enllaços…)."""
    def __init__(self):
        self.md = markdown.Markdown(extensions=[TableExtension(), SaneListExtension()], output_format="html")

    def blocs(self, text):
        self.md.reset()
        h = self.md.convert(text)
        return re.sub(r"⟦buit(\d+)⟧", lambda m: '<span class="buit">' + "_" * int(m.group(1)) + "</span>", h)

    def linia(self, text):
        h = self.blocs(text).strip()
        m = re.fullmatch(r"<p>(.*)</p>", h, re.S)
        return m.group(1) if m else h


CONV = Conversor()


# ----------------------------------------------------- configuracio.js
def llegeix_configuracio():
    t = (ARREL / "js" / "configuracio.js").read_text(encoding="utf-8")
    camp = lambda bloc, nom: (re.search(nom + r':\s*"((?:[^"\\]|\\.)*)"', bloc) or [None, ""])[1].replace('\\"', '"')
    cursos = {}
    for m in re.finditer(r'\{\s*id:\s*"([^"]+)"(.*?)(?=\{\s*id:\s*"|\n\s*\]\s*,?\s*\n\s*menu|\Z)', t, re.S):
        bloc = m.group(2)
        unitats = {}
        for u in re.finditer(r"\{[^{}]*?fitxer:[^{}]*\}", bloc, re.S):
            ub = u.group(0)
            av = re.search(r"avaluacio:\s*(\d)", ub)
            unitats[camp(ub, "fitxer")] = {
                "codi": camp(ub, "codi"), "titol": camp(ub, "titol"), "descripcio": camp(ub, "descripcio"),
                "avaluacio": int(av.group(1)) if av else 0,
                "publicada": bool(re.search(r"publicada:\s*true", ub)),
            }
        cursos[m.group(1)] = {"nom": camp(bloc, "nom"), "unitats": unitats}
    return cursos


# ------------------------------------------------------------ un tema (.md)
class Tema:
    def __init__(self, fitxer: Path, curs: str, up: str, ids: set):
        self.f, self.curs, self.up, self.ids = fitxer, curs, up, ids
        self.rel = fitxer.relative_to(ARREL).as_posix()
        self.materials = ARREL / "cursos" / curs / "materials"
        self.titol, self.llibre = "", ""
        self.sortida, self.md = [], []
        self.practica = False
        self.n_imatge = 0
        self.titols_canviats = []

    def avisa(self, text, linia=None):
        avisos.append(f"{self.rel}{':' + str(linia) if linia else ''}: {text}")

    # ---- fitxers: imatges incrustades i fitxers enllaçats
    def desa_material(self, nom, dades: bytes):
        self.materials.mkdir(parents=True, exist_ok=True)
        desti = self.materials / nom
        if not desti.exists() or desti.read_bytes() != dades:
            desti.write_bytes(dades)
        return "materials/" + nom

    def extreu_imatges(self, text):
        base = f"{self.up}-{slug(self.f.stem)}"
        refs = {}

        def desa(tipus, dades64):
            self.n_imatge += 1
            ext = {"jpeg": "jpg", "svg+xml": "svg"}.get(tipus, tipus)
            dades = base64.b64decode(re.sub(r"\s+", "", dades64))
            return self.desa_material(f"{base}-imatge-{self.n_imatge}.{ext}", dades)

        def defin(m):
            refs[m.group(1).lower()] = desa(m.group(2), m.group(3))
            return ""
        text = re.sub(r"^\[([^\]]+)\]:\s*<?data:image/([a-z+]+);base64,([A-Za-z0-9+/=\s]+?)>?\s*$", defin, text, flags=re.M | re.I)
        text = re.sub(r"!\[([^\]]*)\]\(data:image/([a-z+]+);base64,([A-Za-z0-9+/=\s]+)\)",
                      lambda m: f"![{m.group(1)}]({desa(m.group(2), m.group(3))})", text, flags=re.I)

        def usa(m):
            cami = refs.get((m.group(2) or m.group(1)).lower())
            return f"![{m.group(1)}]({cami})" if cami else m.group(0)
        return re.sub(r"!\[([^\]]*)\]\[([^\]]*)\]", usa, text)

    def copia_enllacats(self, text):
        """Els fitxers enllaçats que són al costat del .md es copien a materials/."""
        def canvia(m):
            obre, desti, resta = m.group(1), m.group(2), m.group(3) or ""
            if re.match(r"^([a-z]+:|#|/|materials/|\.\./)", desti, re.I):
                return m.group(0)
            origen = (self.f.parent / desti.replace("%20", " "))
            if not origen.is_file():
                self.avisa(f"l'enllaç «{desti}» apunta a un fitxer que no és a la carpeta del tema")
                return m.group(0)
            nom = f"{self.up}-{slug(origen.stem)}{origen.suffix.lower()}"
            return f"{obre}({self.desa_material(nom, origen.read_bytes())}{resta})"
        return re.sub(r"(!?\[[^\]]*\])\(([^)\s]+)(\s+\"[^\"]*\")?\)", canvia, text)

    # ---- sortida
    def buida_md(self):
        if not any(l.strip() for l in self.md):
            self.md = []; return
        linies = []
        for l in self.md:
            # Markdown necessita una línia en blanc abans d'una llista
            if re.match(r"^\s*([-*+]|\d+\.)\s+\S", l) and linies and linies[-1].strip() \
                    and not re.match(r"^\s*([-*+]|\d+\.)\s+", linies[-1]):
                linies.append("")
            linies.append(l)
        h = CONV.blocs(buits("\n".join(linies)))
        h = arregla_taules(h, self.practica)
        if self.practica:
            # Paràgraf llarg amb molts buits = text per completar
            h = re.sub(r"<p>((?:(?!</p>).)*?(?:class=\"buit\"(?:(?!</p>).)*?){3,})</p>",
                       r'<div class="text-exercici"><p>\1</p></div>', h, flags=re.S)
        self.sortida.append(h)
        self.md = []

    def inline(self, t):
        return CONV.linia(buits(t))

    def obre_practica(self, titol="✎ Practicam"):
        self.tanca_practica()
        self.buida_md()
        self.sortida.append(
            '<div class="practica">\n<div class="practica__cap">'
            f'<p class="practica__titol">{esc(titol)}</p><p class="practica__etiqueta">Fes-ho al quadern</p></div>\n'
            '<div class="practica__cos">')
        self.practica = True

    def tanca_practica(self):
        if self.practica:
            self.buida_md()
            self.sortida.append("</div>\n</div>")
            self.practica = False

    def titol_net(self, t, linia, avisa=True):
        t = pla(t)
        t = re.sub(r"^\d+(\s*\.\s*\d+)*\s*[.)]?\s+", "", t).strip().rstrip(":.").strip()
        if majuscules(t):
            nou = minuscules_frase(t)
            if nou != t and avisa:
                self.titols_canviats.append((linia, t, nou))
            t = nou
        return t

    def posa_titol(self, text, linia):
        if not self.titol:
            # «ORTOGRAFIA: La b i la v» → «La b i la v» (l'apartat ja ho diu)
            sense = re.sub(r"^(tipus de text|gramàtica|gramatica|ortografia|lèxic|lexic|literatura|llengües|llengua|"
                           r"comunicació oral)\s*[:.\-–]\s*", "", text, flags=re.I)
            if sense and sense != text:
                text = sense[0].upper() + sense[1:]
            self.titol = text
        else:
            self.tanca_practica()
            self.buida_md()
            self.sortida.append(f"<h4>{esc(text)}</h4>")

    # ---- anàlisi de línies
    @staticmethod
    def es_practica(text):
        return re.match(r"^(\d+(\s*\.\s*\d+)*\s*[.)]?\s*)?(practicam|practiquem|practica|pràctica|exercicis?|activitats?)\b",
                        pla(text), re.I)

    def titol_practica(self, text):
        t = self.titol_net(text, None, avisa=False).rstrip("!¡ ").strip()
        return "✎ Practicam" if re.fullmatch(r"(practicam|practiquem|practica|pràctica|exercicis?|activitats?)", t, re.I) else "✎ " + t

    def processa(self):
        text = self.f.read_text(encoding="utf-8-sig").replace("\r\n", "\n").replace("\r", "\n")
        for a, b in CARACTERS_GDOCS.items():
            text = text.replace(a, b)
        text = self.extreu_imatges(text)
        text = self.copia_enllacats(text)
        text = re.sub(r"\\([~=%$@^&\"'])", r"\1", text)
        # Google Docs: «\<\<text\>\>» → «text»; la resta de \< i \> → < i > com a text
        text = text.replace("\\<\\<", "«").replace("\\>\\>", "»").replace("<<", "«").replace(">>", "»")
        text = text.replace("\\<", "&lt;").replace("\\>", "&gt;")
        linies = text.split("\n")
        tabuladors = []

        i = 0
        while i < len(linies):
            l = linies[i].rstrip("\n")
            n = i + 1
            if "\t" in l:
                if l.count("\t") >= 2 and l.strip():
                    tabuladors.append(n)
                l = re.sub(r"\t+", " ", l)
            s = l.strip()

            # Línia en blanc
            if not s:
                self.md.append(""); i += 1; continue

            # Llibre: pàg. 33
            m = re.match(r"^\**llibre\s*[:,]\s*(.+?)\**$", s, re.I)
            if m and not self.sortida and not any(x.strip() for x in self.md):
                self.llibre = pla(m.group(1)); i += 1; continue

            # Blocs especials ::: nom
            m = re.match(r"^:::\s*(\w[\w-]*)?\s*(.*)$", s)
            if m:
                i = self.bloc_especial(linies, i, m.group(1), m.group(2)); continue

            # Títol amb #
            m = re.match(r"^(#{1,6})\s+(.*?)\s*#*$", s)
            if m:
                t = m.group(2)
                if self.titol and self.es_practica(t):
                    self.obre_practica(self.titol_practica(t))
                else:
                    self.posa_titol(self.titol_net(t, n), n)
                i += 1; continue

            # Línia sencera en negreta (així surten els títols i enunciats de Google Docs)
            m = re.match(r"^(?:(\d+)\s*[.)]\s+)?\*\*(.+)\*\*\s*$", s)
            if m and "**" not in m.group(2):
                self.linia_negreta(m.group(1), m.group(2), n)
                i += 1; continue

            # Taula
            if s.startswith("|"):
                j = i
                while j < len(linies) and linies[j].strip().startswith("|"):
                    j += 1
                self.taula(linies[i:j], n)
                i = j; continue

            # Vídeo o material sol en una línia
            if self.video(s) or self.recursos(linies, i):
                i = self.saltar_recursos(linies, i); continue

            # Imatge sola en una línia → figura
            m = re.fullmatch(r"!\[([^\]]*)\]\(([^)\s]+)(?:\s+\"([^\"]*)\")?\)", s)
            if m:
                self.figura(m.group(1), m.group(2), m.group(3), n)
                i += 1; continue

            # Seqüències a) b) c) / 1) 2) 3) / – guionets
            m = re.match(r"^([a-z]|\d+)\)(\s+|$)|^([a-z])\.\s+|^[–•·]\s+", s)
            if m or (self.practica and re.match(r"^-\s+", s)):
                j = self.llista(linies, i)
                if j > i:
                    i = j; continue

            self.md.append(l)
            i += 1

        self.tanca_practica()
        self.buida_md()
        if not self.titol:
            self.titol = sense_numero(self.f.stem).replace("-", " ").strip().capitalize()
            self.avisa(f"no té cap títol; he fet servir el nom del fitxer («{self.titol}»)")
        if tabuladors:
            self.avisa("hi ha text alineat amb tabuladors (línies " + ", ".join(map(str, tabuladors[:8]))
                       + ("…" if len(tabuladors) > 8 else "") + "): al web no queda alineat. Si és una anàlisi, "
                       "fes servir el bloc «::: analisi»")
        if self.titols_canviats:
            llista = " · ".join(f"«{ara}»" for _, _, ara in self.titols_canviats)
            self.avisa(f"he passat {len(self.titols_canviats)} títols de MAJÚSCULES a minúscules ({llista}). "
                       "Si algun porta un nom propi, escriu-lo bé al .md")

    def linia_negreta(self, numero, text, n):
        t = pla(text)
        if re.fullmatch(r"<?https?://\S+>?", t):
            # Enllaç sol en negreta: vídeo o enllaç normal
            if not self.video(t):
                self.md.append(t)
            return
        if re.search(r"\S\s{3,}\S", t):
            # Paraules separades amb molts espais: és text alineat (p. ex. etiquetes d'anàlisi), no un títol
            self.md.append(f"**{text}**")
            return
        if self.titol and self.es_practica(text) and len(t) < 60:
            self.obre_practica(self.titol_practica(text)); return
        num = numero
        m = re.match(r"^(\d+)\s*[.)]\s*(.+)$", t)
        if not num and m:
            num = m.group(1)
            text = re.sub(r"^\s*\d+\s*\\?[.)]\s*", "", text)
            t = m.group(2)
        if not self.titol and len(t) <= 100:
            self.posa_titol(self.titol_net(text, n), n)
            return
        if sembla_titol(t):
            # «2. L'artista i els corrents del Modernisme» → títol (i tanca els exercicis, si n'hi havia)
            if self.practica and not num and not majuscules(t):
                self.buida_md(); self.sortida.append(f"<p><strong>{self.inline(text)}</strong></p>"); return
            self.posa_titol(self.titol_net(text, n), n)
            return
        if num and (self.practica or sembla_enunciat(t)):
            if not self.practica:
                self.obre_practica()
            self.buida_md()
            self.sortida.append(f'<p class="enunciat"><span class="enunciat__num">{esc(num)}.</span>{self.inline(text.strip())}</p>')
            return
        if self.practica and sembla_enunciat(t):
            self.buida_md()
            self.sortida.append(f'<p class="enunciat">{self.inline(text.strip())}</p>')
            return
        self.md.append(f"**{text}**")

    def bloc_especial(self, linies, i, nom, titol):
        nom = (nom or "").lower()
        if nom == "__tanca__":
            self.tanca_practica()
            return i + 1
        j = i + 1
        cos = []
        while j < len(linies) and not re.match(r"^\s*:::\s*$", linies[j]):
            cos.append(linies[j]); j += 1
        if j >= len(linies):
            self.avisa(f"el bloc «::: {nom}» no es tanca (falta una línia amb «:::»)", i + 1)
        self.buida_md()
        contingut = "\n".join(cos)
        if nom in ("caixa", "recorda", "atencio", "alerta"):
            classe = "caixa caixa--atencio" if nom in ("atencio", "alerta") else "caixa"
            cap = f'<p class="caixa__titol">{self.inline(titol)}</p>' if titol else ""
            self.sortida.append(f'<div class="{classe}">{cap}{arregla_taules(CONV.blocs(buits(contingut)), False)}</div>')
        elif nom == "text":
            cap = f'<p class="text-exercici__titol">{self.inline(titol)}</p>' if titol else ""
            self.sortida.append(f'<div class="text-exercici">{cap}{CONV.blocs(buits(contingut))}</div>')
        elif nom == "analisi":
            for l in cos:
                if not l.strip():
                    continue
                trossos = []
                for seg in l.split("||"):
                    if "|" in seg:
                        paraules, etiqueta = seg.rsplit("|", 1)
                    else:
                        paraules, etiqueta = seg, ""
                    neutre = etiqueta.strip().startswith("~")
                    etiqueta = etiqueta.strip().lstrip("~").strip()
                    trossos.append(f'<span class="seg{" seg--neutre" if neutre else ""}"><span>{self.inline(paraules.strip())}</span>'
                                   f'<small>{esc(etiqueta)}</small></span>')
                self.sortida.append('<p class="analisi">' + "\n".join(trossos) + "</p>")
        elif nom in ("practica", "practicam", "exercicis"):
            # El contingut es llegeix amb les mateixes regles que la resta del text
            self.obre_practica(("✎ " + titol) if titol else "✎ Practicam")
            linies[i + 1:j + 1] = cos + ["::: __tanca__"]
            return i + 1
        else:
            self.avisa(f"bloc desconegut «::: {nom}» (es pot fer servir: caixa, atencio, text, analisi, practica)", i + 1)
            self.md.extend(cos)
        return j + 1

    def taula(self, files, n):
        cel = lambda f: [c.strip() for c in f.strip().strip("|").split("|")]
        separador = next((k for k, f in enumerate(files) if re.fullmatch(r"\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?", f.strip())), None)
        columnes = len(cel(files[separador])) if separador is not None else 0
        if columnes == 1:
            # Google Docs converteix els requadres en taules d'una cel·la → caixa
            textos = [cel(f)[0] for k, f in enumerate(files) if k != separador and cel(f)[0]]
            # Google Docs posa tot el requadre en una sola línia: els salts de línia
            # hi queden com a dos espais o <br>, i les vinyetes com «o», «•» o «-».
            trossos = []
            for tx in textos:
                trossos += [x.strip() for x in re.split(r"\s{2,}|<br\s*/?>", tx) if x.strip()]
            parts, llista = [], []
            for x in trossos:
                mv = re.match(r"^(?:o|•|-|–|·)\s+(.*)$", x)
                if mv:
                    llista.append(f"<li>{self.inline(mv.group(1))}</li>"); continue
                if llista:
                    parts.append("<ul>" + "".join(llista) + "</ul>"); llista = []
                parts.append(f"<p>{self.inline(x)}</p>")
            if llista:
                parts.append("<ul>" + "".join(llista) + "</ul>")
            self.buida_md()
            self.sortida.append('<div class="caixa">' + "".join(parts) + "</div>")
            return
        if separador is None:
            self.avisa("hi ha una taula sense la línia separadora (| --- |): es mostra com a text", n)
        self.md.append("")
        self.md.extend(files)
        self.md.append("")

    def video(self, s):
        m = re.fullmatch(r"(?:\[([^\]]*)\]\()?<?(https?://(?:www\.|m\.)?(?:youtube(?:-nocookie)?\.com/(?:watch\?v=|embed/|shorts/)|youtu\.be/)([\w-]{11})[^\s)>]*)>?\)?", s)
        if m:
            self.buida_md()
            titol = pla(m.group(1) or "") or self.titol_anterior() or "Vídeo"
            self.sortida.append(f'<div class="video" data-youtube="{esc(m.group(3))}" data-titol="{esc(titol)}"></div>')
            return True
        m = re.fullmatch(r"(?:\[([^\]]*)\]\()?<?https?://(?:www\.)?vimeo\.com/(\d+)[^\s)>]*>?\)?", s)
        if m:
            self.buida_md()
            titol = pla(m.group(1) or "") or "Vídeo"
            self.sortida.append(f'<div class="video" data-vimeo="{esc(m.group(2))}" data-titol="{esc(titol)}"></div>')
            return True
        return False

    def titol_anterior(self):
        """Si just abans hi ha un subtítol, el vídeo en pren el nom."""
        if self.sortida and not any(l.strip() for l in self.md):
            m = re.fullmatch(r"<h4>(.*)</h4>", self.sortida[-1])
            if m:
                return html.unescape(m.group(1))
        return ""

    RECURS = re.compile(r"^(?:[-*]\s+)?\[([^\]]+)\]\(([^)\s]+)\)\s*(?:[—–-]\s*(.+))?$")

    def es_recurs(self, s):
        m = self.RECURS.match(s)
        if not m:
            return None
        desti = m.group(2).lower()
        if re.search(r"\.(pdf|docx?|odt|pptx?|odp|xlsx?|ods|zip)$", desti) or re.search(r"canva\.com|genial\.ly|view\.genially|docs\.google|drive\.google|wordwall|kahoot|padlet", desti):
            return m
        return None

    def recursos(self, linies, i):
        return bool(self.es_recurs(linies[i].strip()))

    def saltar_recursos(self, linies, i):
        if linies[i].strip() and self.es_recurs(linies[i].strip()):
            items = []
            while i < len(linies) and self.es_recurs(linies[i].strip()):
                m = self.es_recurs(linies[i].strip())
                desti = m.group(2)
                ext = Path(desti.split("?")[0]).suffix.lower().lstrip(".")
                tipus = ("CANVA" if "canva.com" in desti else "GENIALLY" if "genial" in desti
                         else "PDF" if ext == "pdf" else "DOCUMENT" if ext in ("doc", "docx", "odt")
                         else "PRESENTACIÓ" if ext in ("ppt", "pptx", "odp") else "ENLLAÇ")
                detall = f'\n              <span class="recurs__detall">{self.inline(m.group(3))}</span>' if m.group(3) else ""
                items.append(f'''<li>
            <a class="recurs" href="{esc(desti)}">
              <span class="recurs__tipus">{tipus}</span>
              <span class="recurs__nom">{self.inline(m.group(1))}{detall}</span>
            </a>
          </li>''')
                i += 1
            self.buida_md()
            self.sortida.append('<ul class="recursos">\n          ' + "\n          ".join(items) + "\n        </ul>")
            return i
        return i + 1  # era un vídeo

    def figura(self, alt, src, peu, n):
        self.buida_md()
        if not alt.strip():
            alt = f"Imatge de l'apartat «{self.titol}»" if self.titol else "Imatge"
            self.avisa(f"una imatge no té descripció; escriu-la entre els claudàtors: ![descripció]({src[:40]}…)", n)
        cap = f"<figcaption>{self.inline(peu)}</figcaption>" if peu else ""
        self.sortida.append(f'<figure class="figura"><img src="{esc(src)}" alt="{esc(pla(alt))}" loading="lazy">{cap}</figure>')

    def llista(self, linies, i):
        """Agrupa línies seguides com «a) …», «1) …» o «– …» en una llista."""
        patrons = [("lletres", r"^(?P<n>[a-z])[).](?:\s+(?P<t>.*))?$"), ("numeros", r"^(?P<n>\d+)\)(?:\s+(?P<t>.*))?$"),
                   ("guions", r"^(?:[–•·]|-)\s+(?P<t>.*)$")]
        s = linies[i].strip()
        for tipus, pat in patrons:
            if re.match(pat, s):
                break
        else:
            return i
        items, j = [], i
        while j < len(linies):
            m = re.match(pat, linies[j].strip())
            if not m:
                break
            items.append((m.group("t") or "").strip())
            j += 1
        # Una sola línia «a) …» no és una llista (pot ser text normal)
        if len(items) < 2 and tipus != "guions":
            return i
        if tipus == "guions" and not self.practica:
            self.md.append("")
            self.md.extend("- " + it for it in items)
            self.md.append("")
            return j
        self.buida_md()
        classe = "llista-oracions" + (" llista-lletres" if tipus == "lletres" else "")
        if tipus == "lletres" and items:
            primera = re.match(pat, s).group("n")
            inici = f' start="{ord(primera) - 96}"' if primera != "a" else ""
        elif tipus == "numeros":
            primera = int(re.match(pat, s).group("n"))
            inici = f' start="{primera}"' if primera != 1 else ""
        else:
            inici = ""
        lis = "".join(f"<li>{self.inline(it)}</li>" for it in items)
        self.sortida.append(f'<ol class="{classe}"{inici}>{lis}</ol>')
        return j

    def html(self):
        base = slug(self.titol)
        ident, k = base, 2
        while ident in self.ids:
            ident = f"{base}-{k}"; k += 1
        self.ids.add(ident)
        llibre = f'\n          <span class="llibre">Llibre, {esc(self.llibre)}</span>' if self.llibre else ""
        cos = "\n".join(self.sortida).strip()
        if not cos:
            cos = '<p class="pendent">Encara no hi ha materials penjats. Treballa-ho amb el llibre.</p>'
        cos = "\n".join("        " + l if l.strip() else "" for l in cos.split("\n"))
        return f'''      <!-- ---------- {esc(self.titol)} ---------- -->
      <div class="tema">
        <div class="bloc__tema">
          <h3 id="{ident}">{esc(self.titol)}</h3>{llibre}
        </div>
{cos}
      </div>'''


VERBS_ENUNCIAT = re.compile(r"^(completa|completeu|escriu|escriviu|subratlla|subratllau|subratllau|indica|indicau|digues|digueu|"
    r"assenyala|analitza|analitzau|classifica|relaciona|llegeix|llegiu|respon|responeu|substitueix|omple|ompliu|tradueix|"
    r"observa|busca|cerca|fes|feu|explica|identifica|marca|copia|transforma|corregeix|redacta|justifica|posa|troba|ordena|"
    r"uneix|separa|compara|anota|defineix|elabora|resumeix|contesta|encercla|afegeix|canvia|converteix|construeix|inventa|"
    r"imagina|pensa|mira|escolta|recorda|reescriu|esbrina|investiga|prepara|presenta|comenta|descriu|argumenta|distingeix|"
    r"agrupa|enllaça|tria|endevina|quin|quina|quins|quines|què|com|per què|on|quan|qui|quant|quanta|quants|quantes|creus|saps)\b", re.I)


def sembla_enunciat(t):
    return bool(VERBS_ENUNCIAT.match(t)) or t.rstrip().endswith(("?", ":")) or len(t) > 90


def sembla_titol(t):
    if len(t) > 80:
        return False
    return (majuscules(t) and not t.rstrip().endswith("?")) or \
        (not t.rstrip().endswith((".", ":", "?", "!", ")")) and not VERBS_ENUNCIAT.match(t))



def buits(t):
    """Dos o més guions baixos (també els que Google Docs escriu \\_\\_) = buit per omplir."""
    protegits = []

    def protegeix(m):
        protegits.append(m.group(0)); return f"\x00{len(protegits) - 1}\x00"
    t = re.sub(r"\]\([^)]*\)|<https?://[^>]*>|https?://\S+", protegeix, t)
    # Es deixa una marca que Markdown no toca; Conversor.blocs la canvia pel buit
    t = re.sub(r"(?:\\_|_){2,}", lambda m: f"⟦buit{max(2, min(12, m.group(0).count('_')))}⟧", t)
    return re.sub(r"\x00(\d+)\x00", lambda m: protegits[int(m.group(1))], t)


def arregla_taules(h, practica):
    h = re.sub(r' style="text-align: (left|center|right);"', "", h)
    h = re.sub(r'<td align="(left|center|right)">', "<td>", h)
    h = re.sub(r'<th align="(left|center|right)">', "<th>", h)
    h = h.replace("<th>", '<th scope="col">')

    def una(m):
        t = m.group(0)
        cap = re.search(r"<thead>\s*<tr>(.*?)</tr>\s*</thead>", t, re.S)
        if cap:
            cel = re.findall(r"<th[^>]*>(.*?)</th>", cap.group(1), re.S)
            if all(not re.sub(r"<[^>]+>|&nbsp;|\s", "", c) for c in cel):
                t = t.replace(cap.group(0), "")          # capçalera buida: fora
            elif practica:
                fila = "<tr>" + "".join(f"<td>{c}</td>" for c in cel) + "</tr>"
                t = t.replace(cap.group(0), "").replace("<tbody>", "<tbody>\n" + fila, 1)
        return '<div class="taula-contenidor">' + t + "</div>"
    return re.sub(r"<table>.*?</table>", una, h, flags=re.S)


# --------------------------------------------------------------- una unitat
def construeix_unitat(carpeta: Path, curs: str, config: dict):
    up = carpeta.name
    fitxer = f"{up}.html"
    desti = ARREL / "cursos" / curs / fitxer
    rel_font = carpeta.relative_to(ARREL).as_posix()
    if desti.exists() and MARCA not in desti.read_text(encoding="utf-8")[:600]:
        errors.append(f"{rel_font}: no puc generar cursos/{curs}/{fitxer} perquè ja existeix i està fet a mà. "
                      f"Si vols substituir-la per la versió de {rel_font}, esborra cursos/{curs}/{fitxer} "
                      "(l'antiga queda guardada a l'historial de GitHub) i torna-ho a provar.")
        return
    dades_curs = config.get(curs, {"nom": curs, "unitats": {}})
    u = dades_curs["unitats"].get(fitxer)
    if not u:
        avisos.append(f"{rel_font}: la unitat {fitxer} no és a js/configuracio.js; la pàgina es genera però no sortirà a la llista del curs")
        u = {"codi": up.upper(), "titol": up.upper(), "descripcio": "", "avaluacio": 0, "publicada": False}
    elif not u["publicada"]:
        avisos.append(f"{rel_font}: a js/configuracio.js la unitat {fitxer} encara té «publicada: false» (no la veuran els alumnes)")

    presentacio = ""
    f_unitat = carpeta / "unitat.md"
    if f_unitat.exists():
        presentacio = CONV.blocs(buits(f_unitat.read_text(encoding="utf-8-sig"))).strip()
    if not presentacio and u["descripcio"]:
        presentacio = f"<p>{esc(u['descripcio'])}</p>"
    descripcio_meta = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", presentacio)).strip()[:300]

    ids, seccions, n_temes = set(), [], 0
    for ap in sorted((d for d in carpeta.iterdir() if d.is_dir()), key=ordre):
        clau = slug(sense_numero(ap.name))
        f_titol = ap / "titol.txt"
        if f_titol.exists():
            titol_ap = f_titol.read_text(encoding="utf-8").strip()
        elif clau in APARTATS:
            titol_ap = APARTATS[clau]
        else:
            titol_ap = sense_numero(ap.name).replace("-", " ").strip().capitalize()
            avisos.append(f"{ap.relative_to(ARREL).as_posix()}: no conec l'apartat «{ap.name}»; es dirà «{titol_ap}». "
                          "Si vols un altre nom (amb accents), crea-hi un fitxer titol.txt")
        ident = clau
        k = 2
        while ident in ids:
            ident = f"{clau}-{k}"; k += 1
        ids.add(ident)
        temes = []
        for f in sorted(ap.glob("*.md"), key=ordre):
            t = Tema(f, curs, up, ids)
            t.processa()
            temes.append(t.html())
            n_temes += 1
        cos = "\n\n".join(temes) if temes else '      <p class="pendent">Encara no hi ha materials penjats. Treballa-ho amb el llibre.</p>'
        seccions.append(f'''    <!-- ============================================================ {esc(titol_ap.upper())} -->
    <section class="bloc" aria-labelledby="{ident}">
      <h2 id="{ident}">{esc(titol_ap)}</h2>

{cos}
    </section>''')
    for f in carpeta.glob("*.md"):
        if f.name != "unitat.md":
            avisos.append(f"{f.relative_to(ARREL).as_posix()}: aquest fitxer no és dins cap apartat (carpeta) i no surt al web")

    av = f"\n        <li>{AVALUACIONS[u['avaluacio']]}</li>" if u.get("avaluacio") in AVALUACIONS else ""
    codi = u["codi"] or up.upper()
    pagina = f'''<!DOCTYPE html>
<!-- {MARCA} a partir de {rel_font}/
     No editis aquest fitxer: canvia els .md d'aquella carpeta i torna a publicar (Ctrl+Maj+B). -->
<html lang="ca">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(codi)}. {esc(u["titol"])} · {esc(dades_curs["nom"])} · Amb en Joan</title>
  <meta name="description" content="{esc(codi)} de {esc(dades_curs["nom"])}: {esc(descripcio_meta)}">
  <meta name="theme-color" content="#173d2d">
  <link rel="icon" href="../../imatges/icona.svg" type="image/svg+xml">
  <script src="../../js/tema.js"></script>
  <link rel="stylesheet" href="../../estils/estil.css">
</head>
<body data-arrel="../../" data-curs="{esc(curs)}" data-unitat="{esc(fitxer)}">
  <a class="salta" href="#contingut">Vés al contingut</a>
  <header id="capcalera" class="capcalera"></header>

  <main id="contingut" class="contenidor">
    <div class="capcalera-pagina">
      <nav id="molles" class="molles" aria-label="Sou aquí"></nav>
      <ul class="dades-up">
        <li><strong>{esc(codi)}</strong></li>{av}
      </ul>
      <h1>{esc(u["titol"])}</h1>
      {presentacio}
    </div>

{chr(10).join(seccions) if seccions else '    <p class="pendent">Encara no hi ha materials penjats.</p>'}

    <!-- Botons «anterior / següent»: es generen sols -->
    <nav id="navegacio-unitat" class="navegacio-unitat" aria-label="Navegació entre unitats"></nav>
  </main>

  <footer id="peu" class="peu"></footer>

  <script src="../../js/configuracio.js"></script>
  <script src="../../js/web.js"></script>
</body>
</html>
'''
    if not desti.exists() or desti.read_text(encoding="utf-8") != pagina:
        desti.write_text(pagina, encoding="utf-8")
    print(f"✓ cursos/{curs}/{fitxer} ← {rel_font}/ ({len(seccions)} apartats, {n_temes} temes)")


def main():
    if not CONTINGUTS.is_dir():
        return 0
    config = llegeix_configuracio()
    for dir_curs in sorted(d for d in CONTINGUTS.iterdir() if d.is_dir()):
        if not (ARREL / "cursos" / dir_curs.name).is_dir():
            errors.append(f"continguts/{dir_curs.name}: no hi ha cap curs amb aquest nom (han de ser com cursos/: 1-eso, 4-eso…)")
            continue
        for dir_up in sorted((d for d in dir_curs.iterdir() if d.is_dir()), key=ordre):
            if not re.fullmatch(r"up\d+", dir_up.name):
                avisos.append(f"{dir_up.relative_to(ARREL).as_posix()}: les carpetes d'unitat s'han de dir up1, up2, up3…")
                continue
            construeix_unitat(dir_up, dir_curs.name, config)
    for a in avisos:
        print("⚠", a)
    for e in errors:
        print("✗", e)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
