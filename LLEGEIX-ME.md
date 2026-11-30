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
│   └── web.js              ← funcionament (no cal tocar-lo)
├── estils/
│   └── estil.css           ← colors i aspecte
├── imatges/                ← imatges generals del web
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
│   └── up.html             ← plantilla per a UP noves (amb exemples de tot)
├── eines/
│   ├── comprova.py         ← detecta enllaços trencats i errors abans de publicar
│   ├── indexa.py           ← actualitza el cercador (s'executa sol en publicar)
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

### Canviar els colors i els temes
El web té tres temes que l'alumnat pot triar amb els botons rodons de la capçalera: **verd** (per defecte), **vermell fosc** i **crema**. El navegador recorda el tema triat.

- Els colors de cada tema són a `estils/estil.css`: el verd a l'apartat 1 (`:root`) i els altres a l'apartat 1b (`:root[data-tema="vermell"]`, `:root[data-tema="crema"]`).
- **Per afegir un tema nou:** copia un bloc de l'apartat 1b, canvia-li el nom (`data-tema="blau"`) i els colors, afegeix-lo a la llista `TEMES` de `js/tema.js` i dona-li color al botó a l'apartat 3b de l'estil (`.tema-boto[data-tema-valor="blau"]`).
- **Per canviar el tema per defecte:** posa'l el primer de la llista `TEMES` de `js/tema.js`.
- Si canvies `--text` o `--accent`, comprova el contrast a <https://webaim.org/resources/contrastchecker/> (com a mínim 4,5:1 amb el fons).

### Afegir un joc
Els jocs són a la carpeta `jocs/`, cadascun a la seva carpeta (`jocs/el-cau-ferrat-perdut/`, `jocs/el-glosari-perdut/`…). La pàgina «Jocs» i l'avís «Joc d'aquesta unitat» de cada UP es generen sols a partir de `js/jocs.js`.

1. Copia **només la carpeta `joc/`** del paquet dins `jocs/` i canvia-li el nom (sense espais ni accents): `jocs/la-tercera-part/`.
2. Posa-hi una imatge de portada amb el nom `portada.jpg` (una captura de l'escena inicial, unes 960 × 540 px).
3. A `js/jocs.js`, copia un bloc `{ … }` i canvia'n les dades. El camp `unitat` indica a quina UP surt l'avís del joc. Atenció: és JSON, així que tots els textos van entre cometes dobles i no hi pot haver cap coma després de l'últim bloc.
4. Al fitxer `index.html` del joc, treu la línia de Google Fonts (`fonts.googleapis.com`) i afegeix l'enllaç de tornada, igual que als dos jocs que ja hi ha. Si no ho fas, el joc també funciona, però carregarà lletres de Google.
5. **No pugis mai** la carpeta `documentacio/`: hi ha el solucionari del professorat.

L'eina de comprovació (Ctrl+Maj+B) avisa si a `js/jocs.js` hi ha un error o si falta l'`index.html` o la `portada.jpg` d'algun joc.

---

## 3. Publicar i actualitzar el web des de CachyOS

Tot amb programari lliure: **Code - OSS** (la versió de codi obert de VS Code), **git** i **GitHub CLI** (`gh`).

### 3.1 Instal·lació (una sola vegada)
Obre un terminal i escriu:
```bash
sudo pacman -S --needed git github-cli code python
```

### 3.2 Iniciar sessió a GitHub (una sola vegada)
```bash
gh auth login
```
Respon: **GitHub.com** → **HTTPS** → **Yes** (autenticar Git) → **Login with a web browser**. Copia el codi que surt, s'obrirà el navegador i l'enganxes. És l'única vegada que el necessitaràs.

### 3.3 Crear l'organització (una sola vegada, al navegador)
GitHub no permet crear organitzacions des del terminal. A github.com: **+ → New organization → Free**, amb un nom neutre com `ambenjoan`. Així l'adreça del web no mostra el teu nom d'usuari.

### 3.4 Primera publicació (una sola vegada)
Descomprimeix el ZIP i mou la carpeta on vulguis tenir el web, per exemple `~/ambenjoan`. Després:
```bash
cd ~/ambenjoan
bash eines/primera-publicacio.sh ambenjoan
```
L'script comprova el web, crea el repositori `ambenjoan/ambenjoan.github.io`, hi puja tots els fitxers i activa GitHub Pages. Els canvis es registren a nom d'«Amb en Joan», amb el correu privat que dona GitHub, no amb el teu correu real. En un parell de minuts el web és a `https://ambenjoan.github.io`.

### 3.5 Feina de cada dia: tot des de l'editor
```bash
code ~/ambenjoan
```
- Edites els fitxers a l'editor.
- **Ctrl+Maj+B** → actualitza el cercador, comprova el web i el **publica**. Si troba un enllaç trencat o un error a la configuració, s'atura i no publica res.
- **Ctrl+Maj+P** → «Tasks: Run Task» → més opcions:
  - **Previsualitza el web**: obre el web a `http://localhost:8000` per veure els canvis abans de publicar-los.
  - **Comprova errors**: només fa la comprovació, sense publicar.
  - **Publica el web amb un missatge**: et demana una frase per recordar què has canviat (p. ex. «UP3 de 1r d'ESO»).
- També pots publicar des del terminal: `./publica.sh` o `./publica.sh "UP3 de 1r d'ESO"`.

El panell **Control de codi font** de l'editor (la icona de les branques) mostra quins fitxers has canviat i tot l'historial. Si t'equivoques, pots tornar a qualsevol versió anterior.

### 3.6 Alternativa sense terminal
Si mai ho necessites, també pots pujar fitxers des de la web de GitHub: al repositori, **Add file → Upload files**.

### Domini propi (opcional)
Si més endavant vols una adreça pròpia (per exemple, un domini **.cat**), la connectes a GitHub Pages des de **Settings → Pages → Custom domain**. El web continua sent gratuït; només pagues el domini.

## 4. Abans de publicar, revisa

- [ ] Que les imatges que surten dins els PDF (fotos, il·lustracions) siguin teves, lliures o amb permís per publicar-les.
- [ ] Que no hi hagi noms, fotos ni treballs d'alumnes sense autorització.
- [ ] Que el material d'altres autors en citi la procedència.
- [ ] Esborra els PDF d'exemple i els enllaços de Canva d'exemple.

---

## 5. Si alguna cosa no funciona

| Problema | Causa probable |
|---|---|
| El menú i les llistes no surten | Hi ha un error a `configuracio.js`: falta una coma, una cometa o un claudàtor. Obre el navegador, prem F12 i mira la pestanya «Consola»: t'indicarà la línia. |
| Una UP no s'obre des de la llista | Té `publicada: false` o el `fitxer` no coincideix amb el nom real del fitxer. |
| Els botons «anterior / següent» no surten | `data-unitat` del `<body>` no coincideix amb el nom del fitxer. |
| Un PDF dona error 404 | El nom té espais, accents o majúscules diferents. A Internet, `Fitxa.pdf` i `fitxa.pdf` són fitxers diferents. |
| La pàgina es veu sense colors | El camí cap a `estil.css` no és correcte (revisa els `../../`). |
