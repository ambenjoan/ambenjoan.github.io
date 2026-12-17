# Guia del web «Amb en Joan»

Aquest web està fet amb **HTML, CSS i JavaScript purs**, sense programes intermedis ni bases de dades. Ho pots tocar tot, i per veure'l només has d'obrir `index.html` amb el navegador (doble clic).

---

## 1. Com està organitzat

```
web/
├── index.html              ← pàgina d'inici
├── recursos.html           ← diccionaris i eines
├── avis-legal.html, privacitat.html, accessibilitat.html
├── 404.html                ← pàgina d'error
├── js/
│   ├── configuracio.js     ← ★ EL FITXER QUE MÉS TOCARÀS
│   ├── tema.js             ← llista de temes de colors
│   ├── jocs.js             ← llista de jocs
│   ├── cerca-index.js      ← contingut del cercador (generat automàticament)
│   ├── dates.js            ← data d'actualització de cada pàgina (generat automàticament)
│   └── web.js              ← funcionament (no cal tocar-lo)
├── estils/
│   ├── estil.css           ← colors i aspecte («Quadern modern»)
│   └── lletres/            ← lletres Inter (text) i Sora (títols), dins el mateix web
├── imatges/                ← imatges generals del web
├── continguts/             ← ★ unitats escrites en Markdown (vegeu l'apartat 3)
│   └── 4-eso/up3/…         ← es converteixen soles en cursos/4-eso/up3.html
├── cursos/
│   ├── 1-eso/
│   │   ├── index.html      ← pàgina del curs (lectures, avaluació)
│   │   ├── up1.html, up2.html  ← una pàgina per unitat de programació
│   │   └── materials/      ← PDF i imatges d'aquest curs
│   └── 4-eso/ (igual)
├── jocs/
│   ├── index.html          ← pàgina de jocs (es genera amb js/jocs.js)
│   ├── el-cau-ferrat-perdut/  ← Part I (Modernisme)
│   └── el-glosari-perdut/     ← Part II (Noucentisme)
├── plantilles/
│   ├── unitat-markdown/    ← ★ model d'unitat en Markdown (per copiar a continguts/)
│   └── up.html             ← plantilla d'UP en HTML (amb exemples de tot)
├── eines/
│   ├── construeix.py       ← converteix continguts/ en pàgines (s'executa sol en publicar)
│   ├── comprova.py         ← detecta enllaços trencats i errors abans de publicar
│   ├── indexa.py           ← actualitza el cercador (s'executa sol en publicar)
│   ├── dates.py            ← calcula les dates d'actualització (s'executa sol)
│   ├── vendor/markdown/    ← biblioteca Python-Markdown (llicència BSD; no la toquis)
│   └── primera-publicacio.sh ← crea el repositori a GitHub (només un cop)
├── publica.sh              ← publica els canvis (Ctrl+Maj+B a l'editor)
└── .vscode/tasks.json      ← tasques de l'editor (publicar, previsualitzar…)
```

**Programa recomanat per editar:** [Visual Studio Code](https://code.visualstudio.com/) (gratuït). Acoloreix el codi i t'avisa si deixes una etiqueta sense tancar.

---

## 2. Tasques habituals

### Canviar el nom del web o el curs escolar
Obre `js/configuracio.js` i canvia `titol`, `assignatura` i `cursEscolar`.

### Publicar una unitat de programació nova (per exemple, la UP3)
La manera més ràpida és escriure-la en **Markdown** (apartat 3). Si la vols fer directament en HTML:

1. Copia `plantilles/up.html` dins la carpeta del curs (`cursos/1-eso/`).
2. Canvia-li el nom: `up3.html`.
3. Obre-la i canvia, a l'etiqueta `<body>`, `data-unitat="up3.html"`. Canvia també `UPX`, el títol, l'entradeta i les dates de la prova.
4. Omple cada apartat (tipus de text, gramàtica, llengües, ortografia, lèxic, projecte). Si un apartat encara no té materials, deixa-hi la línia «Encara no hi ha materials penjats». Si la UP no té algun apartat, esborra'l (i també el seu botó de l'índex, a `<ul class="index-up">`).
5. A `js/configuracio.js`, a la UP3, posa `publicada: true`.

Cada UP de la configuració té aquests camps: `fitxer`, `codi` (UP3), `avaluacio` (1, 2 o 3), `titol`, `descripcio` (continguts en una línia), `prova` (dates) i `publicada`. La pàgina del curs agrupa les UP per avaluacions automàticament.

El menú, la llista d'unitats i els botons «anterior / següent» s'actualitzen sols.

### Afegir un PDF
1. Desa el PDF a la carpeta `materials` del curs. **Posa-li un nom sense espais, accents ni majúscules, començant per la UP**: `up3-fitxa-essa-sonora.pdf` (els servidors web solen fallar amb espais i accents).
2. A la unitat, copia un bloc com aquest dins de `<ul class="recursos">`:

```html
<li>
  <a class="recurs" href="materials/up3-fitxa-essa-sonora.pdf">
    <span class="recurs__tipus">PDF</span>
    <span class="recurs__nom">Fitxa: la essa sonora i la sorda
      <span class="recurs__detall">Teoria i exercicis · 3 pàgines · per imprimir i fer a mà</span></span>
  </a>
</li>
```

Per a una presentació de Canva o un enllaç, és el mateix bloc canviant `PDF` per `CANVA` o `ENLLAÇ` i posant-hi l'adreça completa (`https://…`). Els enllaços externs s'obren sols en una pestanya nova.

### Exercicis, anàlisi d'oracions i taules
A `plantilles/up.html` hi ha un exemple de cada bloc per copiar:
- **Practicam** (`<div class="practica">`): exercicis per fer al quadern, amb enunciats numerats, llistes d'oracions i textos amb buits (`<span class="buit">__</span>`).
- **Oració analitzada** (`<p class="analisi">`): cada tros de l'oració amb la seva etiqueta (SN / Subjecte, CD…) a sota.
- **Taules**: les de tres columnes o més es transformen soles en fitxes quan es miren al mòbil.

### Afegir un vídeo
```html
<div class="video" data-youtube="aBcD1234xyz" data-titol="Títol del vídeo"></div>
```
- **YouTube:** el codi és el que hi ha després de `v=` a l'adreça (`youtube.com/watch?v=CODI`).
- **Vimeo:** canvia `data-youtube` per `data-vimeo` i posa-hi el número (`vimeo.com/123456789`).

El vídeo no es carrega fins que l'alumne hi fa clic. Així el web és més ràpid i YouTube no rep dades de ningú que no vulgui veure'l.

### Afegir una imatge
```html
<figure class="figura">
  <img src="materials/mapa-dialectes.jpg" alt="Mapa dels dialectes del català">
  <figcaption>Els dialectes del català.</figcaption>
</figure>
```
- L'`alt` és **obligatori**: és el que llegeixen els lectors de pantalla.
- Redueix les fotos abans de penjar-les (1600 px d'amplada com a màxim). Una foto de mòbil sense reduir pot pesar 5 MB.

### Activar un curs nou (per exemple, 2n d'ESO)
1. Copia la carpeta `cursos/1-eso` i reanomena-la `cursos/2-eso`.
2. Esborra les unitats i els materials de 1r que no et serveixin.
3. A `cursos/2-eso/index.html`, canvia `1r d'ESO` per `2n d'ESO` i `data-curs="1-eso"` per `data-curs="2-eso"`.
4. A `js/configuracio.js`, posa `actiu: true` a 2n d'ESO i afegeix-hi les unitats.

### El cercador i l'índex de cada pàgina (automàtics)
- **Cercador** (lupa de la capçalera, o tecles `/` o `Ctrl+K`): busca a totes les pàgines de cursos, unitats, jocs i recursos. No distingeix accents ni majúscules, i també troba «pellicula» si algú escriu sense punt volat.
- L'índex del cercador (`js/cerca-index.js`) **es genera sol** cada vegada que publiques amb Ctrl+Maj+B. No l'has d'editar mai a mà. Si vols veure'l actualitzat abans de publicar, usa la tasca «Previsualitza el web» o «Comprova errors».
- **Índex de la pàgina**: a les pàgines de curs i d'UP surt sol a partir dels títols `<h2>` (apartats) i `<h3>` (temes). A l'ordinador és una columna a la dreta que ressalta l'apartat que s'està llegint; al mòbil és un botó flotant «Índex» i una fletxa per tornar a dalt.
- Perquè funcionin, cada títol necessita un identificador (`id="..."`). **No cal que el posis tu**: en publicar, l'eina l'afegeix sola als títols nous.

### Fitxes d'exercicis per imprimir (automàtiques)
A cada tema que té un bloc **✎ Practicam** surt un botó **«Imprimeix els exercicis»**, i a dalt de cada UP, **«Imprimeix tots els exercicis de la unitat»**. Imprimeixen només els exercicis, en blanc i negre i sense menús, amb una capçalera per posar-hi el nom, el grup i la data. Abans d'imprimir es pot triar:
- **Capçalera amb nom, grup i data** (activada per defecte).
- **Línies per escriure les respostes**: afegeix dues línies davall de cada oració i unes quantes després de cada pregunta oberta. Gasta més paper.

Els buits (`____`) surten com una ratlla per escriure-hi a sobre. No cal fer res perquè funcioni: qualsevol bloc `<div class="practica">` (o «Practicam» d'una unitat en Markdown) en té. Amb **Ctrl+P** el navegador continua imprimint la pàgina sencera (teoria inclosa), també en blanc i negre.

### Data d'actualització (automàtica)
Cada pàgina mostra quan es va actualitzar per darrera vegada, i a la pàgina de cada curs cada unitat porta la seva data i l'etiqueta **Novetat** durant 7 dies. La data surt sola de l'historial de GitHub en publicar (`eines/dates.py` → `js/dates.js`): una unitat també compta com a actualitzada quan hi canvies un material (`materials/up3-…`). No l'has de tocar mai.

### Canviar els colors i els temes
L'estil del web és el **Quadern modern**: capçalera en una banda de color, títols amb la lletra **Sora**, text amb **Inter**, apartats de cada UP numerats i exercicis emmarcats amb el color principal. Té tres temes que l'alumnat pot triar amb els botons rodons de la capçalera: **verd fosc** (per defecte), **vermell fosc** i **clar**. El navegador recorda el tema triat.

- Cada tema té, a més dels colors del text i dels fons, tres colors propis: `--accent` (exercicis, enllaços, etiquetes), `--banda` (capçalera i portada) i `--marca` (el cursor `_` del nom i l'apartat del menú on som).
- **Les lletres** són dins `estils/lletres/` i el web les serveix ell mateix: no hi ha cap connexió a Google Fonts. Inter ja hi és; **Sora** la baixa sola `publica.sh` el primer cop (`eines/baixa-lletres.sh`). Si no hi ha connexió, els títols surten en Inter i no es trenca res. Totes dues tenen llicència lliure OFL (fitxers `ofl-*.txt`).

- Els colors de cada tema són a `estils/estil.css`: el verd a l'apartat 1 (`:root`) i els altres a l'apartat 1b (`:root[data-tema="vermell"]` i, per al tema clar, `:root[data-tema="crema"]`: el nom intern continua sent «crema» perquè els navegadors dels alumnes recordin el tema que ja havien triat).
- **Per afegir un tema nou:** copia un bloc de l'apartat 1b, canvia-li el nom (`data-tema="blau"`) i els colors, afegeix-lo a la llista `TEMES` de `js/tema.js` i dona-li color al botó a l'apartat 3b de l'estil (`.tema-boto[data-tema-valor="blau"]`).
- **Per canviar el tema per defecte:** posa'l el primer de la llista `TEMES` de `js/tema.js`.
- Si canvies `--text`, `--accent`, `--banda` o `--marca`, comprova el contrast a <https://webaim.org/resources/contrastchecker/> (com a mínim 4,5:1 amb el fons).

### Afegir un joc
Els jocs són a la carpeta `jocs/`, cadascun a la seva carpeta (`jocs/el-cau-ferrat-perdut/`, `jocs/el-glosari-perdut/`…). La pàgina «Jocs» i l'avís «Joc d'aquesta unitat» de cada UP es generen sols a partir de `js/jocs.js`.

1. Copia **només la carpeta `joc/`** del paquet dins `jocs/` i canvia-li el nom (sense espais ni accents): `jocs/la-tercera-part/`.
2. Posa-hi una imatge de portada amb el nom `portada.jpg` (una captura de l'escena inicial, unes 960 × 540 px).
3. A `js/jocs.js`, copia un bloc `{ … }` i canvia'n les dades. El camp `unitat` indica a quina UP surt l'avís «Joc d'aquesta unitat». Si el joc també serveix per repassar altres UP del mateix curs, afegeix-hi el camp opcional `"relacionades": ["up1.html"]`: a aquestes UP hi sortirà un avís més discret, «Per si vols practicar més» (és el cas de *Paraules cara a cara*, que és de la UP2 i també surt a la UP1). Atenció: és JSON, així que tots els textos van entre cometes dobles i no hi pot haver cap coma després de l'últim bloc.
4. Al fitxer `index.html` del joc, treu la línia de Google Fonts (`fonts.googleapis.com`) i afegeix l'enllaç de tornada, igual que als jocs que ja hi ha. Si no ho fas, el joc també funciona, però carregarà lletres de Google. Si el joc necessita una lletra concreta, desa-la dins la seva carpeta, com la Atkinson Hyperlegible Next de `jocs/paraules-cara-a-cara/lletres/`.
5. **No pugis mai** la carpeta `documentacio/`: hi ha el solucionari del professorat.

L'eina de comprovació (Ctrl+Maj+B) avisa si a `js/jocs.js` hi ha un error o si falta l'`index.html` o la `portada.jpg` d'algun joc.

---

## 3. Escriure les unitats en Markdown (la manera ràpida)

En lloc d'escriure HTML, pots fer les unitats amb **fitxers Markdown (.md)**, els mateixos que exporta Google Docs. En publicar, `eines/construeix.py` els converteix en la pàgina de la unitat, amb l'aspecte de sempre: índex, cercador, exercicis, fitxes imprimibles, mode mòbil…

### 3.1 On van els fitxers
Una carpeta per unitat dins `continguts/<curs>/`, i dins, **una carpeta per apartat** i **un fitxer per tema**:

```
continguts/
└── 4-eso/
    └── up3/
        ├── unitat.md                    ← (opcional) una o dues frases de presentació
        ├── 1-gramatica/
        │   ├── 1-subjecte-i-predicat.md
        │   └── 2-complements-del-verb.md
        ├── 2-ortografia/
        │   └── 1-la-hac.md
        └── 3-literatura/
            ├── 1-el-noucentisme.md
            └── esquema-noucentisme.pdf  ← els fitxers que enllacis es copien sols a materials/
```

- El **número** del davant decideix l'ordre i no surt al web.
- Noms d'apartat que coneix (amb el títol que posa): `tipus-de-text`, `gramatica`, `llengues` («Les llengües i els seus parlants»), `ortografia`, `lexic`, `literatura`, `lectura`, `comunicacio-oral`, `projecte` («Projecte final»). Per a qualsevol altre, crea dins la carpeta un fitxer `titol.txt` amb el nom tal com l'has de veure (amb accents).
- El títol de la unitat, el codi (UP3) i l'avaluació surten de `js/configuracio.js`. Recorda posar-hi `publicada: true`.
- Model per copiar: `plantilles/unitat-markdown/` (copia-la a `continguts/4-eso/up3/` i canvia'n el contingut).

### 3.2 La feina de cada tema, pas a pas
1. A Google Docs: **Fitxer → Baixa → Markdown (.md)**.
2. Desa'l (o mou-lo) a la carpeta de l'apartat i posa-li nom: `1-subjecte-i-predicat.md`.
3. A l'editor: **Ctrl+Maj+P → «Previsualitza el web»** i mira la unitat.
4. Llegeix els **avisos (⚠)** del terminal i corregeix al `.md` el que calgui (vegeu 3.4).
5. **Ctrl+Maj+B** per publicar.

Els avisos (⚠) no impedeixen publicar; els errors (✗) sí.

### 3.3 Què reconeix sol
| Al document | Al web |
|---|---|
| Primera línia en negreta o amb `#` | Títol del tema (si és en MAJÚSCULES, el passa a minúscules) |
| `Llibre: pàg. 45` just davall del títol | Etiqueta «Llibre, pàg. 45» |
| Línies en negreta curtes o en majúscules, i títols amb `##` | Subtítols |
| **PRACTICAM!**, **EXERCICIS**, **ACTIVITATS** | Obre un bloc **✎ Practicam** (es tanca al subtítol següent) |
| **1. Enunciat en negreta** (dins o fora d'un Practicam) | Enunciat numerat. Si comença per un verb com *Completa, Subratlla, Quin…* obre un Practicam sol |
| Línies `a) …`, `b) …` / `1) …` / `– …` | Llista d'oracions de l'exercici |
| `___` o `\_\_` (dos guions baixos o més) | Buit per omplir |
| Paràgraf amb tres buits o més dins un exercici | Text per completar (requadre) |
| Requadre de Google Docs (taula d'una sola cel·la) | Caixa destacada |
| Taules | Taules (al mòbil es tornen fitxes) |
| Imatges enganxades al document | Es desen a `materials/` i surten al web |
| Enllaç de YouTube o Vimeo sol en una línia | Vídeo (només es carrega en fer-hi clic) |
| `[Nom](fitxa.pdf)` sol en una línia, o enllaç de Canva | Targeta de material |

### 3.4 El que **no** pot fer sol (revisa sempre)
- **Errors d'escriptura.** El convertidor copia el text tal com és: si al document diu *Véns* o *sines*, al web també. Per revisar-ho mentre escrius, instal·la a Code - OSS l'extensió de codi obert **LTeX+** (Extensions → cerca «ltex+»): subratlla els errors dels `.md` amb LanguageTool. El web ja està configurat perquè la faci servir en **català balear** (`.vscode/settings.json`). El primer cop es baixa el corrector, i després funciona sense connexió.
- **Anàlisis alineades amb tabuladors.** Al web no queden alineades (surt l'avís «text alineat amb tabuladors»). Refes-les amb el bloc `::: analisi` (vegeu 3.5).
- **Noms propis en títols en MAJÚSCULES.** «LA RENAIXENÇA» → «La Renaixença» ho sap fer, però no coneix tots els noms. L'avís llista els títols canviats: si n'hi ha cap de malament, escriu-lo bé al `.md`.
- **Descripció de les imatges.** Les persones cegues senten la descripció en lloc de veure la imatge. Escriu-la entre els claudàtors: `![Esquema dels tipus d'oració coordinada](…)`. Si no hi és, surt un avís.
- **Drets d'autor.** Tot el que posis a `continguts/` es publica (i el `.md` també queda visible a GitHub). **No hi posis lletres de cançons senceres ni fragments llargs de llibres d'autors vius**: deixa el títol i l'autor i un enllaç al vídeo o a la font, i que l'alumnat llegeixi el text al dossier en paper.
- **Dades personals.** Revisa que no hi hagi el nom del centre, de companys ni d'alumnes.

### 3.5 Si ho escrius tu directament
```markdown
# Títol del tema
Llibre: pàg. 45

Text normal amb **negreta** i *cursiva*.

## Subtítol
- Llista
- de punts

::: caixa Recorda
Idea clau.
:::

::: atencio Alerta
Error freqüent.
:::

::: text Títol del text (opcional)
Un text llarg per llegir o completar amb buits: cas___.
:::

::: analisi
L'Anna | SN / Subjecte || estudia grec. | SV / Predicat verbal
:::

| Columna A | Columna B |
| --- | --- |
| dada | dada |

![Descripció de la imatge](foto.jpg "Peu de foto opcional")

https://www.youtube.com/watch?v=XXXXXXXXXXX

[Fitxa d'exercicis](fitxa.pdf) — 4 pàgines · per imprimir

## Practicam

**1. Enunciat de l'exercici.**

a) Primera oració.
b) Segona oració.
```
A l'anàlisi, `||` separa els trossos i `|` separa les paraules de l'etiqueta. Si una etiqueta comença amb `~`, aquell tros surt en gris.

### 3.6 Unitats que ja estan fetes en HTML
Les pàgines fetes a mà (com les UP1 i UP2 actuals) **no es toquen mai**: si a `continguts/` hi ha una carpeta per a una unitat que ja té pàgina HTML feta a mà, l'eina s'atura i t'avisa. Si vols passar-la a Markdown, esborra la pàgina HTML (l'antiga queda a l'historial de GitHub). Les pàgines generades porten a dalt el comentari «GENERAT AUTOMÀTICAMENT»: **no les editis**, perquè es tornen a fer cada vegada que publiques. Edita el `.md`.

### 3.7 Com organitzar molts materials
- **Una unitat cada vegada**, la que estàs fent a classe. Amb els documents ben fets a Google Docs, un tema són 5–10 minuts (exportar, previsualitzar, revisar avisos).
- Si un document té molta maquetació (anàlisis amb tabuladors, taules per maquetar), val més passar-lo a PDF i enllaçar-lo com a material.
- També me'ls pots passar a mi (Claude) per lots: els reviso a fons (ortografia, coherència, drets d'autor) i et retorno la carpeta de `continguts/` ja feta.

---

## 4. Publicar i actualitzar el web des de CachyOS

Tot amb programari lliure: **Code - OSS** (la versió de codi obert de VS Code), **git** i **GitHub CLI** (`gh`).

### 4.1 Instal·lació (una sola vegada)
Obre un terminal i escriu:
```bash
sudo pacman -S --needed git github-cli code python
```

### 4.2 Iniciar sessió a GitHub (una sola vegada)
```bash
gh auth login
```
Respon: **GitHub.com** → **HTTPS** → **Yes** (autenticar Git) → **Login with a web browser**. Copia el codi que surt, s'obrirà el navegador i l'enganxes. És l'única vegada que el necessitaràs.

### 4.3 Crear l'organització (una sola vegada, al navegador)
GitHub no permet crear organitzacions des del terminal. A github.com: **+ → New organization → Free**, amb un nom neutre com `ambenjoan`. Així l'adreça del web no mostra el teu nom d'usuari.

### 4.4 Primera publicació (una sola vegada)
Descomprimeix el ZIP i mou la carpeta on vulguis tenir el web, per exemple `~/ambenjoan`. Després:
```bash
cd ~/ambenjoan
bash eines/primera-publicacio.sh ambenjoan
```
L'script comprova el web, crea el repositori `ambenjoan/ambenjoan.github.io`, hi puja tots els fitxers i activa GitHub Pages. Els canvis es registren a nom d'«Amb en Joan», amb el correu privat que dona GitHub, no amb el teu correu real. En un parell de minuts el web és a `https://ambenjoan.github.io`.

### 4.5 Feina de cada dia: tot des de l'editor
```bash
code ~/ambenjoan
```
- Edites els fitxers a l'editor.
- **Ctrl+Maj+B** → genera les unitats en Markdown, actualitza el cercador i les dates, comprova el web i el **publica**. Si troba un enllaç trencat o un error a la configuració, s'atura i no publica res.
- **Ctrl+Maj+P** → «Tasks: Run Task» → més opcions:
  - **Previsualitza el web**: obre el web a `http://localhost:8000` per veure els canvis abans de publicar-los.
  - **Comprova errors**: només fa la comprovació, sense publicar.
  - **Publica el web amb un missatge**: et demana una frase per recordar què has canviat (p. ex. «UP3 de 1r d'ESO»).
- També pots publicar des del terminal: `./publica.sh` o `./publica.sh "UP3 de 1r d'ESO"`.

El panell **Control de codi font** de l'editor (la icona de les branques) mostra quins fitxers has canviat i tot l'historial. Si t'equivoques, pots tornar a qualsevol versió anterior.

### 4.6 Alternativa sense terminal
Si mai ho necessites, també pots pujar fitxers des de la web de GitHub: al repositori, **Add file → Upload files**.

### Domini propi (opcional)
Si més endavant vols una adreça pròpia (per exemple, un domini **.cat**), la connectes a GitHub Pages des de **Settings → Pages → Custom domain**. El web continua sent gratuït; només pagues el domini.

## 5. Abans de publicar, revisa

- [ ] Que les imatges que surten dins els PDF (fotos, il·lustracions) siguin teves, lliures o amb permís per publicar-les.
- [ ] Que no hi hagi noms, fotos ni treballs d'alumnes sense autorització.
- [ ] Que el material d'altres autors en citi la procedència.
- [ ] Que no hi hagi lletres de cançons senceres ni fragments llargs de llibres amb drets d'autor (tampoc als `.md` de `continguts/`).
- [ ] Que les unitats en Markdown no donin avisos (⚠) importants: imatges sense descripció, noms propis mal escrits, anàlisis desalineades.
- [ ] Esborra els PDF d'exemple i els enllaços de Canva d'exemple.

---

## 6. Si alguna cosa no funciona

| Problema | Causa probable |
|---|---|
| El menú i les llistes no surten | Hi ha un error a `configuracio.js`: falta una coma, una cometa o un claudàtor. Obre el navegador, prem F12 i mira la pestanya «Consola»: t'indicarà la línia. |
| Una UP no s'obre des de la llista | Té `publicada: false` o el `fitxer` no coincideix amb el nom real del fitxer. |
| Els botons «anterior / següent» no surten | `data-unitat` del `<body>` no coincideix amb el nom del fitxer. |
| Un PDF dona error 404 | El nom té espais, accents o majúscules diferents. A Internet, `Fitxa.pdf` i `fitxa.pdf` són fitxers diferents. |
| L'eina diu «no puc generar … ja existeix i està fet a mà» | Hi ha una carpeta a `continguts/` per a una unitat que ja té pàgina HTML feta a mà. Vegeu 3.6. |
| Un tema en Markdown surt tot dins un «Practicam» | Hi ha un enunciat numerat que no s'ha tancat: posa un subtítol (`## …`) on acaben els exercicis. |
| Una línia del Markdown surt com a títol i no ho és | Les línies curtes en negreta es consideren títols. Treu-ne la negreta o afegeix-hi un punt final. |
| La pàgina es veu sense colors | El camí cap a `estil.css` no és correcte (revisa els `../../`). |
