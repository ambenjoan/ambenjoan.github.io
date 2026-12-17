# CLAUDE.md — «Amb en Joan · Llengua Catalana i Literatura»

Aquest fitxer explica a Claude Code què és aquest web, per a qui és, què s'ha decidit i què no s'ha de fer mai. Llegeix-lo sencer abans de tocar res. Les decisions que hi ha aquí ja estan preses amb el professor: no les canviïs pel teu compte. Si creus que n'hi ha alguna de millorable, proposa-ho i espera la resposta.

> ⚠ **Aquest fitxer és públic.** El repositori és públic i GitHub Pages en serveix tots els fitxers. No hi escriguis mai dades personals, el nom del centre ni res que no pugui llegir un alumne.

---

## 1. Què és el web i per què existeix

- **Què és:** el web docent d'en Joan, professor de **Llengua Catalana i Literatura** a un institut de les **Illes Balears**. Es publica a <https://ambenjoan.github.io/> (repositori `ambenjoan/ambenjoan.github.io`, GitHub Pages, branca `main`).
- **Objectiu:** centralitzar tots els materials de l'assignatura en un sol lloc propi i durador, ordenats per cursos i **unitats de programació (UP)**, i convertir-ho a poc a poc en una mena de **llibre de text virtual**. Ho vol tenir en un lloc propi i no dispers en núvols on els materials s'acaben oblidant.
- **Per a qui:**
  - Alumnat de **1r d'ESO** (12-13 anys) i de **4t d'ESO** (15-16 anys), que són els cursos actius ara.
  - Més endavant, 2n i 3r d'ESO i 1r i 2n de Batxillerat. Ara surten com «en preparació».
  - Tot ha de ser **atractiu, comprensible i clar per a adolescents**.
- **Què NO és:**
  - **És un web només de consulta.** No hi ha notes, ni lliuraments, ni registre, ni formularis. L'alumnat treballa **en paper**, al quadern.
  - **No és una plataforma** (Moodle, Classroom…). No s'hi han d'afegir comptes, bases de dades ni serveis de tercers.
- **Voluntat del professor:**
  - Feina feta **amb rigor, sense errors**, professional i pulcra.
  - Educativa, pensada per a l'alumnat.
  - Que ell la pugui **mantenir sol** des de CachyOS, amb eines de codi obert: Code - OSS, git, github-cli.

---

## 2. Com treballar amb en Joan

- **Idioma:** parla-li sempre en **català**. Escriu-li en un to proper però professional.
- **Rigor per sobre de la velocitat:**
  - Comprova abans d'afirmar.
  - No inventis dades: pàgines del llibre, dates, cites, autors o anys.
  - Si un fet de llengua o de literatura és dubtós, **marca'l i pregunta**. No l'afirmis.
- **Informa-li de tot el que importa:** dubtes, errors que detectis als seus materials, riscos i millores possibles. Explica-ho breu i clar.
- **No canviïs el seu contingut sense dir-ho.** Pots corregir errades evidents (ortografia, numeració, concordança), però enumera totes les correccions al resum final.
- **Dels canvis de sentit, pregunta-li abans.** Per exemple, una data que no quadra entre dos documents, una afirmació literària dubtosa o el títol que ell ha donat a un text.
- **Desfer i publicar:**
  - Ell revisa els canvis al panell de Git de Code - OSS. Fes canvis acotats i fàcils de revisar.
  - **No publiquis (git push / `publica.sh`) si no t'ho demana.** Prepara-ho i digues-li que pot prémer **Ctrl+Maj+B**.
- **Entorn:**
  - El sistema és **CachyOS** (Arch Linux).
  - El terminal interactiu és **fish**, no bash. Els scripts del projecte s'executen amb `bash` o `python3`.
  - Si li dones ordres per escriure, que funcionin a fish.

---

## 3. Línies vermelles (absolutes; no s'hi negocia)

1. **Cap dada personal ni del centre.** Al web no hi pot sortir:
   - el nom de l'institut, ni el llinatge, el correu o el telèfon del professor;
   - noms d'alumnes o de companys;
   - fotos de persones.

   Si un material original en conté (capçaleres de PDF, peus de pàgina de Canva…), **no el publiquis** fins que n'hagis tret la dada. Si no es pot treure, demana-li una altra versió.
   - *Precedent:* un PDF fet amb Canva sobre barbarismes **no es va publicar** perquè hi sortia el nom del centre.
2. **Cap solucionari ni resposta d'exercicis**, de cap material ni de cap joc. Les carpetes `documentacio/` dels jocs contenen el solucionari: **no es copien mai** al web. El `.gitignore` bloqueja `documentacio/` i `*solucionari*` com a xarxa de seguretat, però no hi confiïs: **no ho copiïs**.
3. **Cap dada de l'alumnat ni cap nota.** No hi ha d'haver formularis, comptes, galetes de seguiment, analítica, comptadors de visites ni píxels.
4. **Cap connexió a tercers en carregar la pàgina.**
   - Res de Google Fonts, CDN de JavaScript, analítica ni incrustacions automàtiques.
   - Les lletres són dins `estils/lletres/`.
   - Els vídeos es carreguen **només quan l'alumne hi fa clic** (façana de `web.js`, amb `youtube-nocookie.com`).
   - La pàgina `privacitat.html` promet tot això: si mai canvia, s'ha d'actualitzar la pàgina **i avisar en Joan**.
5. **Respecte als drets d'autor** (vegeu l'apartat 5):
   - Res de lletres de cançons senceres.
   - Res de fragments llargs de llibres amb drets.
   - Res d'imatges o personatges protegits.
6. **100 % en català.** Tota la interfície i tots els textos del web: botons, avisos, `aria-label`, `alt`, `title`, comentaris de codi visibles i missatges dels scripts.
7. **No esborrar mai la carpeta del projecte ni `.git`**, ni reescriure l'historial (`push --force`, `rebase` de commits publicats) sense que ell ho demani explícitament.
8. **No editar a mà els fitxers generats:**
   - `js/cerca-index.js`
   - `js/dates.js`
   - qualsevol pàgina que comenci amb el comentari `GENERAT AUTOMÀTICAMENT`

---

## 4. Llengua i contingut didàctic

- **Normativa:**
  - Català normatiu de l'**IEC**, amb l'ortografia de **2017**: *dona* (no «dóna»), *vens* (no «véns»), *soc*, *sotssecretari*, *adeu*…
  - El web usa algunes **formes balears** pròpies de la veu del professor: «**Practicam**» als blocs d'exercicis i «Nom i **llinatges**» al full d'exercicis imprès. Mantén-les. No hi barregis formes d'altres varietats dins un mateix text.
- **Tracte:** l'alumne es **tuteja** («Tria el teu curs», «Fes-ho al quadern»). Les frases han de ser curtes i clares.
- **Majúscules:**
  - Els moviments i períodes van amb majúscula: **Renaixença**, **Modernisme**, **Noucentisme**.
  - Els títols d'obres van en cursiva amb `<cite>` o `<em>`.
- **Correcció dels materials d'en Joan:**
  - Els originals poden tenir errades. Aquestes ja es van corregir en publicar-los, i **no s'han de reintroduir** si es tornen a processar:
    - *Véns* → *Vens*; *dóna* → *dona*;
    - «sines», «dels mateix», «l'altre de subordinada», «sots-secretari», «sorpès»;
    - *sebata*, *folòsof*, *euripeu*, *Competa*, «d'un ulls»…
  - Cada correcció s'ha d'enumerar al resum per a en Joan.
- **Exemples gramaticals:**
  - Comprova que cada exemple il·lustri de veritat el que diu el títol. *Precedent:* «Se'n diuen moltes coses» es va treure com a exemple d'oració impersonal perquè no ho és.
  - No posis com a incorrectes formes que són correctes. *Precedent:* *alcançar* és català vàlid.
- **Literatura: dades amb compte.** Anys, obres i atribucions s'han de verificar. Si dos documents d'en Joan no coincideixen, **no en triïs un**: pregunta-li.
- **Pàgines del llibre de text («Llibre, pàg. X»):** posa-les només si surten als materials d'en Joan. **No les inventis mai.**

---

## 5. Drets d'autor

- **Material propi d'en Joan:** llicència **CC BY-NC-SA 4.0** (surt al peu).
- **No reproduir al web:**
  - lletres de cançons (s'ha fet així amb Zoo, Txarango i Manel);
  - fragments llargs de llibres amb drets (Rodoreda, *Solitud*, Sagarra, Riera Llorca, Canela, Folck, Moers…).

  En lloc d'això, posa el títol, l'autor i un enllaç al vídeo o a la font. El text sencer, l'alumnat el té al dossier en paper.
- **Domini públic (es poden reproduir):** a Espanya, en general, les obres d'autors morts fa més de 80 anys, en el cas dels autors morts abans de 1987. Per exemple, Maragall (*La vaca cega*, *Oda a Espanya*), Verdaguer, Guimerà, Oller i Rusiñol. Si hi ha qualsevol dubte sobre una obra (traduccions, edicions modernes, autors morts més tard, com **Caterina Albert / Víctor Català, morta el 1966**), **no la reprodueixis** i pregunta-ho.
- **Imatges:** només les d'en Joan, les lliures amb llicència compatible o les fetes expressament. Cap personatge, logotip ni portada protegida. Cap foto de persones reals que no sigui d'arxiu lliure.

---

## 6. Disseny: estil «Quadern modern» (decidit, no es canvia sense permís)

### 6.1 Com es va decidir
- **Estil anterior:** a l'inici el web tenia un estil «Matrix», amb verd fòsfor, lletra monoespaiada, prefixos `##` i `>` i una pluja de caràcters a la portada. Es va descartar perquè era massa vist i cansava.
- **Propostes:** se'n van fer quatre (A Llibre, B Quadern modern, C Fanzine, D Scriptorium).
- **Votació:** l'**alumnat de 1r i de 4t** va triar la **B, Quadern modern**, i en Joan la va adoptar el desembre de 2026.
- **Dos elements de la C (Fanzine) que hi va afegir:**
  1. el **cursor `_` que parpelleja** al final del nom del web, com una màquina d'escriure que espera;
  2. al menú superior, **l'apartat on som surt marcat amb un quadre ple de color** (cantonades rectes).
- **Què li agrada i què no:**
  - **Li agrada:** sobri i modern però amb personalitat, una mica «humà» i amb una picada d'ullet a la cultura digital.
  - **No li agrada** el que «sembla fet per IA»: botons de píndola arrodonits per tot arreu, degradats lila, el neó sobre negre i les etiquetes en MAJÚSCULES espaiades.

### 6.2 Principis
- La **capçalera** és una **banda de color** (`--banda`). A la **portada**, la banda continua i hi ha el títol gran.
- **Títols** en **Sora** (700-800, interlletratge lleugerament negatiu). **Text** en **Inter**. La lletra monoespaiada **només** per a codi, buits (`.buit`) i fórmules.
- Els **apartats de cada UP van numerats**: el número surt dins un quadre de color (comptador CSS a `.bloc > h2::before`).
- Els **exercicis** («✎ Practicam») són el que més ha de destacar. Van emmarcats amb el color principal i tenen la capçalera plena de color.
- Les etiquetes (UP1, PDF, «Novetat») són **rectangles amb cantonades suaus** (`--radi-petit`, 7 px), **no píndoles**.
- Les fitxes, caixes i exercicis tenen `--radi` (14 px). Les etiquetes del text van en **minúscules normals** (sentence case), no en majúscules espaiades.
- **Cap animació decorativa** a part del cursor `_`. Totes les animacions s'aturen amb `prefers-reduced-motion`.
- Cap icona emoji a la interfície. Les icones són SVG senzills, de traç.

### 6.3 Temes (tres; no se n'ha de treure cap)
L'alumne els tria amb els botons rodons de la capçalera, i `js/tema.js` el recorda (`localStorage`, clau `tema`).

| Tema | id intern | Nom visible | `--banda` | `--accent` | `--marca` | `--fons` |
|---|---|---|---|---|---|---|
| Fosc verd (per defecte) | `verd` | Verd fosc | `#173d2d` | `#3ccf8e` | `#c6f36b` | `#0f1513` |
| Fosc vermell | `vermell` | Vermell fosc | `#4a161c` | `#ff7a6b` | `#ffc46b` | `#141011` |
| Clar | `crema` | Clar | `#1f4d3a` | `#1b7049` | `#f2c14e` | `#faf7f0` |

- **L'id intern del tema clar és `crema`**, per compatibilitat amb el que tenen desat els navegadors dels alumnes. **No el reanomenis.**
- **On són els colors:** tots són variables CSS a `estils/estil.css`, a l'apartat 1 (verd, a `:root`) i a l'apartat 1b (`:root[data-tema="vermell"]`, `:root[data-tema="crema"]`). **No posis colors fixos dins els components:** fes-hi servir sempre les variables.
- **Variables clau:**
  - `--accent`: exercicis, enllaços, etiquetes. El text que hi va a sobre és `--sobre-accent`.
  - `--banda`: capçalera i portada. Text a sobre: `--sobre-banda` i `--banda-suau`.
  - `--marca`: cursor i apartat actiu del menú. Text a sobre: `--sobre-marca`.
  - `--focus`: contorn del focus de teclat i caixes d'atenció.
- **Contrast obligatori WCAG AA:** 4,5:1 per al text normal en **els tres temes**. Qualsevol canvi de color s'ha de calcular. *Precedent:* l'accent del tema clar es va enfosquir de `#1f7a52` a `#1b7049` perquè sobre les caixes tenyides donava 4,45:1.
- **Barra del navegador al mòbil:** `<meta name="theme-color">` val `#173d2d`, i `tema.js` l'adapta a cada tema.

### 6.4 Lletres
- **On són:** `estils/lletres/`, amb llicència OFL (`ofl-inter.txt`, `ofl-sora.txt`).
- **Inter** (400, 400 cursiva, 600, 700 i 800): ja hi és, en `.woff`.
- **Sora** (variable, `sora-latin.woff2` i `sora-latin-ext.woff2`): la baixa `eines/baixa-lletres.sh`, des del CDN de Fontsource (`cdn.jsdelivr.net`). Només es baixa una vegada: a partir d'aleshores es desa i es publica dins el repositori, i els alumnes no es connecten a cap servidor extern. `publica.sh` la baixa sola si falta. Si no s'ha pogut baixar, els títols surten en Inter, i no es trenca res.
- **No afegeixis lletres noves ni enllaços a Google Fonts.**
- *Excepció autoritzada per en Joan (17/12/2026):* el joc *Paraules cara a cara* fa servir **Atkinson Hyperlegible Next** (OFL, pensada per a alumnes amb dislèxia), allotjada dins `jocs/paraules-cara-a-cara/lletres/`. Només la fa servir aquest joc.

### 6.5 Elements que no s'han de tornar a posar
- La pluja de caràcters a la portada (eliminada).
- El prompt `$` de la portada.
- Els prefixos `##` i `>` als títols.
- La lletra monoespaiada als títols o al menú.

---

## 7. Accessibilitat (WCAG 2.1 AA com a referència)

- **Estructura:** HTML semàntic i jerarquia de títols correcta. Cada pàgina té un `h1`, els apartats són `h2` i els temes `h3`.
- **Navegació:** enllaç «Vés al contingut», focus visible (`--focus`) i navegació completa amb el teclat.
- **Imatges:** totes amb `alt` descriptiu en català. Les decoratives porten `alt=""`.
- **Taules:** dins `.taula-contenidor`, amb `<th scope>`. Al mòbil, `web.js` les converteix en fitxes (`table.apila`).
- **Mides:** res desborda a 360 px d'amplada. Al mòbil, els controls principals (menú, cercador, temes, botons flotants) fan entre 40 i 44 px; no els facis més petits.
- **Impressió:** amb Ctrl+P es pot imprimir qualsevol pàgina en blanc i negre, sense menú.

---

## 8. Arquitectura tècnica

### 8.1 Principis
- **Web estàtic pur:** HTML, CSS i JS propis.
  - **Sense frameworks, sense npm i sense pas de compilació** per al web. Les eines són Python 3 i Bash.
  - Ha de continuar sent editable a mà per en Joan, que sap una mica d'HTML i de CSS.
- **Rutes:**
  - Rutes **relatives**. Cada `<body>` porta `data-arrel` (`""`, `"../"` o `"../../"`).
  - Excepció: `404.html`, que fa servir rutes absolutes (`/`).
- **Allotjament:** GitHub Pages (`.nojekyll`).

### 8.2 Estructura
```
index.html, recursos.html, avis-legal.html, privacitat.html, accessibilitat.html, 404.html
cursos/<curs>/index.html            pàgina del curs (UP, lectures, com s'avalua)
cursos/<curs>/upN.html              una pàgina per UP (a mà o generada des de continguts/)
cursos/<curs>/materials/upN-…       PDF, imatges… (prefix de la UP: decideix la data d'actualització)
continguts/<curs>/upN/<apartat>/<tema>.md   unitats en Markdown → cursos/<curs>/upN.html
jocs/index.html, jocs/<joc>/        aventures gràfiques (cada una autònoma, amb portada.jpg)
js/configuracio.js                  ★ cursos, unitats, menú, títol, curs escolar, llicència
js/jocs.js                          ★ llista de jocs (ha de ser JSON vàlid)
js/web.js                           tot el comportament (capçalera, menú, cercador, índex, impressió…)
js/tema.js                          temes (es carrega dins <head> perquè no faci pampallugues)
js/cerca-index.js, js/dates.js      GENERATS (no s'editen)
estils/estil.css, estils/lletres/   aspecte i lletres
eines/construeix.py                 Markdown → pàgines d'UP
eines/indexa.py                     afegeix id als h2/h3 i genera el cercador
eines/dates.py                      dates d'actualització a partir de git
eines/comprova.py                   detecta errors abans de publicar
eines/baixa-lletres.sh              baixa Sora
eines/vendor/markdown/              Python-Markdown inclòs (BSD), no es toca
plantilles/up.html                  model d'UP en HTML amb tots els blocs
plantilles/unitat-markdown/         model d'UP en Markdown
publica.sh                          publica (Ctrl+Maj+B)
LLEGEIX-ME.md                       guia completa per a en Joan (en català)
```

### 8.3 Com es pinta cada pàgina
- **Atributs del `<body>`:** `web.js` llegeix `data-arrel`, `data-seccio` (`inici`, `recursos`, `jocs`, `legal`), `data-curs` i `data-unitat`.
- **Què genera `web.js`:**
  - capçalera, menú, peu, molles de pa i botons anterior/següent;
  - llistes de cursos i d'unitats (des de `configuracio.js`);
  - cercador (`/` o Ctrl+K), índex de la pàgina (lateral si la pantalla fa 70 rem o més; botó flotant al mòbil);
  - dates d'actualització, avís «Novetat» (7 dies) i avís del joc de la UP;
  - fitxes imprimibles, taules al mòbil i façanes dels vídeos.
- **Regla de `data-unitat`:** ha de coincidir **exactament** amb el nom del fitxer i amb `js/configuracio.js`. Si no, `comprova.py` dona error.
- **Normes de `configuracio.js`:** és JavaScript, no JSON.
  - Els textos van entre cometes dobles.
  - Hi ha una coma després de cada element.
  - Cada unitat té `{ fitxer, codi, titol, descripcio, prova, publicada }`.
  - Opcionalment, hi pot haver `avaluacio: 1|2|3`. Ara **no es fa servir**: el nombre d'UP per trimestre és orientatiu i en Joan no les vol agrupades per avaluació.
- **Dates de les proves:** el camp `prova` està buit. **No hi posis dates:** les afegirà ell.

### 8.4 Components (classes CSS; el model és a `plantilles/up.html`)
- **Estructura d'una UP:**
  - `section.bloc` > `h2`;
  - després, `.tema` > `.bloc__tema` (`h3` + `span.llibre`) i el contingut.
- **Exercicis:**
  - `div.practica` > `div.practica__cap`, amb `p.practica__titol` «✎ Practicam» i `p.practica__etiqueta` «Fes-ho al quadern»;
  - a dins, `div.practica__cos`, amb `p.enunciat` (`span.enunciat__num`), `ol.llista-oracions`, `.llista-lletres` i `.llista-oracions--columnes`;
  - per als buits: `div.text-exercici` i `span.buit` (amb guions baixos a dins).
- **Anàlisi sintàctica:** `p.analisi` > `span.seg` (> `span` + `small` amb l'etiqueta); `.seg--neutre` per als trossos en gris.
- **Caixes destacades:** `div.caixa` (+ `p.caixa__titol`); `.caixa--atencio` per als avisos.
- **Materials:** `ul.recursos` > `a.recurs` (`.recurs__tipus` PDF/CANVA/…, `.recurs__nom`, `.recurs__detall`).
- **Vídeos:** `div.video` amb `data-youtube="ID"` o `data-vimeo="número"` i `data-titol`.
- **Imatges:** `figure.figura`. Altres blocs: `.columnes`, `.formula`, `.poema`, `.etapes`, `details.desplegable` i `p.pendent` (per a «Encara no hi ha materials penjats»).
- **Full d'exercicis imprès:** les classes són `full`, `full__…` i `full--espai`. **No facis servir `fitxa`**: aquest nom ja és de les targetes de la portada. Aquesta confusió de noms ja havia provocat un error a la impressió.

### 8.5 Unitats en Markdown (`continguts/` → `eines/construeix.py`)
- **Estructura:** `continguts/<curs>/upN/` amb `unitat.md` (opcional) i carpetes `N-apartat/`, amb un `.md` per tema.
- **Noms d'apartat coneguts:** `tipus-de-text`, `gramatica`, `llengues`, `ortografia`, `lexic`, `literatura`, `lectura`, `comunicacio-oral`, `projecte`. Per a qualsevol altre, cal un `titol.txt`.
- **Exportacions de Google Docs:** el convertidor les accepta i reconeix:
  - títols en negreta, «PRACTICAM!» / «EXERCICIS» i enunciats numerats;
  - llistes a) b) c), buits `\_\_` i requadres d'una cel·la;
  - imatges incrustades (les desa a `materials/`), vídeos i PDF.
- **Pàgines fetes a mà:** **mai no se sobreescriuen**. L'eina s'atura amb un error si ja n'hi ha una.
- **Pàgines generades:** porten el comentari `GENERAT AUTOMÀTICAMENT`. S'editen els `.md`, no l'HTML.
- **Què no fa el convertidor:** no corregeix l'ortografia ni detecta drets d'autor. Les anàlisis alineades amb tabuladors no queden bé al web. Revisa sempre els avisos (⚠) que treu.
- **Tot és públic:** el que hi ha a `continguts/` també es publica.

### 8.6 Jocs
- **Què són:** aventures gràfiques de literatura fetes amb Claude (**4t d'ESO**) i jocs de gramàtica dissenyats per en Joan (**1r d'ESO**). Són oberts a tothom des del menú «Jocs». En vindran més.
- **Quins n'hi ha:**
  - *El Cau Ferrat perdut* (Part I · Modernisme) → `4-eso/up2.html`;
  - *El Glosari perdut* (Part II · Noucentisme) → `4-eso/up3.html`. El seu avís sortirà sol quan es publiqui la UP3.
  - *Paraules cara a cara* (Nivell 1 · Substantius i adjectius) → `1-eso/up2.html`, i relacionat amb `1-eso/up1.html` (camp `relacionades`). És un sol `index.html` amb la lletra a `lletres/`. També surt a la llista de materials de l'adjectiu de la UP2.
- **Cada joc és autònom:** com a mínim `index.html` i `portada.jpg` (960 × 540). Les aventures, a més, tenen `continguts.js`, `escenes.js`, `joc.js`, `mapa.js` i `pintura.js`. **No es toca la lògica ni els textos dels jocs** sense que ho demani en Joan.
- **Adaptacions que ja s'han fet (i que s'han de repetir als jocs nous):**
  - treure els enllaços a Google Fonts i fer servir lletres del sistema;
  - afegir `theme-color` i la icona del web;
  - afegir el botó **←** que torna a `../index.html`.
- **Partides desades:** cada joc té una clau de `localStorage` **diferent** (`caufer_aventura_v2`, `caufer_part2_v1`; *Paraules cara a cara*: `duel-name`, `duel-c1-best-<nom>` i `pcc-zoom`). Un joc nou n'ha de tenir una de nova i única, perquè una partida no esborri l'altra.
- **Per afegir-ne un:**
  1. copia la carpeta a `jocs/<nom>/` (**sense `documentacio/`**);
  2. afegeix un bloc a `js/jocs.js`, que ha de ser JSON vàlid. El camp opcional `relacionades` (llista d'UP del mateix curs) hi afegeix un avís discret «Per si vols practicar més»;
  3. si el joc desa alguna dada nova al navegador, actualitza `privacitat.html`.

### 8.7 Fitxes imprimibles
- **On surten:** a cada tema amb exercicis hi ha el botó «Imprimeix els exercicis», i a dalt de la UP, «Imprimeix tots els exercicis de la unitat».
- **Què imprimeixen:** només els exercicis, en blanc i negre. Opcionalment, amb capçalera de nom, grup i data i amb línies per escriure.
- **Opcions recordades:** `localStorage`, clau `fitxa`.
- **Codi:** `imprimeixFitxes()` a `web.js` i el final d'`estil.css`.

---

## 9. Flux de feina i publicació

- **Previsualitzar:** tasca de Code - OSS «Previsualitza el web» (servidor a `http://localhost:8000`). Abans de servir-lo, baixa Sora si falta, construeix les unitats en Markdown, indexa el cercador i calcula les dates.
- **Comprovar:** tasca «Comprova errors», o `python3 eines/construeix.py && python3 eines/indexa.py && python3 eines/dates.py && python3 eines/comprova.py`.
- **Publicar:** **Ctrl+Maj+B** executa `bash ./publica.sh`, que fa per ordre:
  1. baixa Sora si falta;
  2. `construeix.py`;
  3. `indexa.py`;
  4. `dates.py`;
  5. `comprova.py`. Si troba errors, **atura la publicació**.
  6. `git add -A`, commit amb la data i `git push`.
- **Ordres de Git:** si fas commits, que tinguin missatges en català, curts i descriptius. Fes servir la identitat de Git ja configurada; no la canviïs.
- **Noms de fitxer:** en minúscules, sense espais ni accents i amb guionets. Els materials porten el prefix de la UP: `up3-fitxa-ortografia.pdf`.
- **PDF grans:** si un PDF supera uns quants MB, comprimeix-lo (per exemple, amb qpdf o Ghostscript) sense perdre llegibilitat.
- **Curs escolar:**
  - La portada el llegeix de `cursEscolar` a `configuracio.js`.
  - Les pàgines `cursos/1-eso/index.html` i `cursos/4-eso/index.html` encara tenen «curs 2026-2027» escrit a mà. És una millora pendent.

### 9.1 Comprovacions abans de dir que una feina està acabada
- [ ] `comprova.py` sense errors.
- [ ] Revisat a la previsualització en **els tres temes** i a l'amplada de mòbil (360-390 px), sense desbordaments laterals.
- [ ] Contrast AA de qualsevol color nou (els tres temes).
- [ ] Res nou que es connecti a un servidor extern en carregar la pàgina.
- [ ] Cap dada personal ni del centre, cap solucionari i cap text amb drets.
- [ ] Textos en català normatiu, revisats.
- [ ] La impressió (Ctrl+P i «Imprimeix els exercicis») continua funcionant.
- [ ] `LLEGEIX-ME.md` actualitzat si canvia com es fa alguna tasca, i `privacitat.html` i `accessibilitat.html` si canvia el que s'hi explica.
- [ ] Resum final per a en Joan: què s'ha fet, quines correccions de contingut s'han aplicat i què queda pendent o dubtós.

---

## 10. Pendents i dubtes oberts (no els resolguis sense en Joan)

- **Esquema de 4t (UP1):** les afirmacions «12ena» / «setena» i «segle XI» es van ometre perquè no estaven confirmades.
- **Renaixença:** la presentació diu 1830-1841 i el dossier, 1833. Està per aclarir quina data es fa servir.
- **Per verificar:** «Els cants dels Joves» (es manté el títol d'en Joan) i el mot «ratada».
- **Joc Part I:** el text final diu «Llibreta», però la secció del joc es diu «Arxiu». No s'ha canviat perquè és text del joc.
- **4t d'ESO:**
  - UP2, documents administratius i ortografia: pendents de material.
  - UP1, «o/u àtones»: pendent.
  - UP3 a UP6: sense publicar.
- **1r d'ESO:** UP1 amb temes pendents; UP3 a UP6 sense publicar.
- **Lletres:** cal comprovar que Sora s'ha baixat i publicat bé (que existeixin `estils/lletres/sora-latin.woff2` i `sora-latin-ext.woff2`).
- **Millora pendent:** fer que l'any del curs de les pàgines de curs surti de `configuracio.js`.
- **Paraules cara a cara:** la llista de nivells futurs no inclou «Pronoms» (UP4 de 1r). Està per decidir si s'hi afegeix. En Joan ha decidit mantenir al banc d'adjectius *xop*, *magre*, *estret*, *lliure* i *estrany*, tot i que també tenen ús de substantiu.
