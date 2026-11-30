/* =====================================================================
   CONTINGUTS.JS — AQUÍ POTS EDITAR ELS TEXTOS DEL JOC
   ---------------------------------------------------------------------
   - Obre aquest fitxer amb el Bloc de notes (o qualsevol editor de text).
   - Canvia només el que va ENTRE COMETES "..." . No toquis les comes,
     els claudàtors [ ] ni les claus { } del final de cada línia.
   - Si necessites una cometa dins un text, escriu \"així\" o fes servir « ».
   - Desa el fitxer i recarrega el joc al navegador (tecla F5).
   - Els textos marcats amb [VERIFICA] són fragments d'obres que convé
     que comprovis amb la teva edició de referència abans de fer-los servir a classe.
   ===================================================================== */
window.C = { npcs: {}, objectes: {} };

/* Configuració d'aquesta part del joc (no cal tocar-la) */
C.joc = { clau: "caufer_aventura_v2", inici: "sitges", guia: "rusinol",
  ordre: ["sitges", "barcelona", "teatre", "muntanya", "costa", "mallorca"],
  badges: { sitges: [-30, 42, "r"], barcelona: [44, 30, "r"], teatre: [-52, -48, "l"], muntanya: [-46, -34, "l"], costa: [46, 16, "r"], mallorca: [0, -58, "r"] },
  plural: "Fulles", llibre: "Llibre de la Festa", parlem: "Parlem del Llibre de la Festa" };

C.meta = {
  titol: "El Cau Ferrat perdut",
  part: "Part I · Modernisme",   /* la Part II serà el Noucentisme */
  subtitol: "Una aventura pel Modernisme català",
  intro: [
    "Sitges, 1899. Al Cau Ferrat, Santiago Rusiñol prepara l'última Festa Modernista...",
    "Però el vent ha escampat les cinc fulles del Llibre de la Festa: el registre de tot allò que ha fet moderna la cultura catalana.",
    "Tu ets aprenent de periodista de la revista L'Avenç. Recorre Catalunya i Mallorca, esbrina qui són els escriptors que guarden les fulles i guanya't la seva confiança."
  ],
  final: [
    "Les cinc fulles tornen a ser al Llibre! Rusiñol les cus amb fil d'orfebre.",
    "Gràcies a tu, la festa se celebrarà. El Modernisme voldria renovar un país sencer... però el 1911 arribarà el Noucentisme i ho canviarà tot.",
    "Has completat l'aventura. Fes una captura de pantalla de la teva Llibreta i ensenya-la al professor!"
  ],
  nivellPerDefecte: 2,   /* 1, 2 o 3: el nivell que surt marcat a la pantalla inicial */
  nivells: [
    { id: 1, nom: "Nivell 1 · ESO (1r–2n)" },
    { id: 2, nom: "Nivell 2 · ESO (3r–4t)" },
    { id: 3, nom: "Nivell 3 · Batxillerat" }
  ]
};

/* Les cinc fulles del Llibre de la Festa (una per zona) */
C.fulles = {
  barcelona: { nom: "Fulla dels Quatre Gats", resum: "El Modernisme neix per modernitzar la cultura catalana i obrir-la a Europa." },
  teatre:    { nom: "Fulla del Teatre Íntim", resum: "El teatre és l'art total: literatura, música, escenografia... Gual i Rusiñol el renoven." },
  muntanya:  { nom: "Fulla de la Muntanya", resum: "La narrativa rural modernista mostra una natura i uns homes aspres i tràgics." },
  costa:     { nom: "Fulla de la Costa", resum: "Ruyra i Bertrana tracten la relació entre l'home i la natura: harmonia o fera." },
  mallorca:  { nom: "Fulla de Mallorca", resum: "L'Escola Mallorquina uneix classicisme, paisatge i perfecció formal." }
};

/* Informació dels autors que va apareixent a la Llibreta */
C.autors = {
  rusinol:   { nom: "Santiago Rusiñol (1861-1931)", nota: "Pintor i escriptor. Organitzà les Festes Modernistes de Sitges. Obres: L'alegria que passa, Cigales i formigues, L'auca del senyor Esteve, L'illa de la calma." },
  brossa:    { nom: "Jaume Brossa", nota: "Redactor de L'Avenç. Amb l'article \"Viure del passat\" (1892) reclama conèixer la cultura europea per modernitzar la catalana." },
  maragall:  { nom: "Joan Maragall (1860-1911)", nota: "Gran poeta del Modernisme. Teoria de la \"paraula viva\". Obres: Visions i cants, Enllà, Seqüències (Cant espiritual, El comte Arnau)." },
  gual:      { nom: "Adrià Gual", nota: "Autor, director i pedagog. Fundà el Teatre Íntim i l'Escola Catalana d'Art Dramàtic (1913). Pioner del cinema català." },
  catala:    { nom: "Víctor Català (Caterina Albert, 1869-1966)", nota: "Escriptora del drama rural. Solitud (1905) és una de les obres fonamentals de la literatura catalana." },
  ruyra:     { nom: "Joaquim Ruyra (1858-1939)", nota: "Narrador gironí d'estil molt treballat i lèxic mariner. Marines i boscatges (1903), La parada (1919), Entre flames (1928)." },
  bertrana:  { nom: "Prudenci Bertrana (1867-1941)", nota: "Novel·lista i contista. Josafat (1906) sintetitza la novel·la decadentista. Veu la natura com a força creadora." },
  costa:     { nom: "Miquel Costa i Llobera (1854-1922)", nota: "Poeta de Pollença. Poesies (El pi de Formentor), Horacianes, Visions de Palestina. Precursor dels noucentistes." },
  alcover:   { nom: "Joan Alcover (1854-1926)", nota: "Poeta de Palma. Cap al tard (Cançons de la Serra, Elegies) i Poemes bíblics. És la poesia del dolor." },
  galmes:    { nom: "Salvador Galmés (1876-1951)", nota: "Contista de Sant Llorenç del Cardassar. Naturalisme rural pessimista: Negrures (1908), La dida." },
  alomar:    { nom: "Gabriel Alomar (1873-1941)", nota: "Gran teòric mallorquí del Modernisme. Conferència El Futurisme. Poemes a La columna de foc (1911)." }
};

/* =====================================================================
   PERSONATGES. Cada personatge té: nom, autor (per a la Llibreta),
   dialeg (el que diu en parlar-hi), proves (enigmes), i fulla (recompensa
   quan s'han resolt les proves). Nivell de cada prova: 1, 2 o 3.
   Tipus de prova: "tria", "ordena", "relaciona", "omple".
   ===================================================================== */

/* ---------- SITGES (zona inicial) ---------- */
C.npcs.rusinol = {
  nom: "Santiago Rusiñol", autor: "rusinol",
  dialeg: [
    "Benvingut al Cau Ferrat! Aquí hi guardo ferros forjats, pintures... i somnis.",
    "Sóc pintor, però també escric. Organitzo les Festes Modernistes: concerts, lectures, teatre. Volem modernitzar la cultura catalana!",
    "Desgràcia: el vent ha escampat les cinc fulles del Llibre de la Festa. Les tenen escriptors que no et coneixen: hauràs de guanyar-te la seva confiança.",
    "Primer, esbrina qui són: no et diran el nom així com així. Escolta'ls, llegeix el que trobis i apunta-ho tot a l'Arxiu.",
    "Comença pels Quatre Gats, a Barcelona. T'ho he marcat al mapa: obre'l quan vulguis viatjar."
  ],
  dialegFinal: [
    "Has recuperat les cinc fulles? Deixa-me veure... Perfecte!"
  ]
};
C.npcs.cartell_sitges = {
  nom: "Cartell", autor: null,
  dialeg: [
    "FESTES MODERNISTES · Cau Ferrat · 1892-1899. Concerts, discursos, representacions i lectures.",
    "A la segona festa s'hi va representar La intrusa de Maeterlinck, la primera obra simbolista que es va veure a l'Estat espanyol."
  ]
};

/* ---------- BARCELONA · ELS QUATRE GATS ---------- */
C.npcs.brossa = {
  nom: "Jaume Brossa", autor: "brossa",
  dialeg: [
    "Jo escric a L'Avenç. El 1892 vaig publicar \"Viure del passat\": no podem viure de la Renaixença, hem de mirar Europa!",
    "A èpoques noves, formes d'art noves. Respon-me i et dic on para en Maragall."
  ],
  dialegDespres: ["Ja veus: les revistes eren el nostre camp de batalla."],
  proves: [
    { nivell: 1, tipus: "tria",
      pregunta: "Quina revista va iniciar la campanya per a la reforma lingüística, amb l'ajuda de Pompeu Fabra?",
      opcions: ["L'Avenç", "Quatre Gats", "Pèl i Ploma", "Joventut"], correcta: 0,
      pista: "Era la revista on escrivia Jaume Brossa.",
      explicacio: "L'Avenç, a partir de 1891, volia un català modern, \"el català que ara es parla\"." },
    { nivell: 2, tipus: "ordena",
      pregunta: "Ordena aquests fets del més antic al més recent:",
      elements: ["Primera Festa Modernista a Sitges (1892)", "Neix la revista Quatre Gats (1899)", "Apareix la revista Joventut (1900)", "Es publica Els sots feréstecs (1901)", "Desapareix Pèl i Ploma (1903)"],
      explicacio: "1892 → 1899 → 1900 → 1901 → 1903." },
    { nivell: 3, tipus: "relaciona",
      pregunta: "Relaciona cada revista amb la seva característica:",
      parelles: [["L'Avenç", "Corrent regeneracionista i reforma lingüística"], ["Catalònia", "Síntesi d'esteticisme i regeneracionisme"], ["Joventut", "Revista eclèctica (1900-1906)"], ["Quatre Gats / Pèl i Ploma", "Triomf del Modernisme plàstic"]],
      explicacio: "Les revistes són la clau per entendre les etapes del Modernisme." }
  ]
};
C.npcs.maragall = {
  nom: "Joan Maragall", autor: "maragall", fulla: "barcelona",
  dialeg: [
    "Sóc poeta i periodista. Els meus versos neixen quan la paraula raja, en estat de gràcia.",
    "Per això rebutjo la retòrica i el poema premeditat: la poesia és dir les coses tal com ragen.",
    "Si respons bé, et dono la fulla que vaig guardar entre els meus papers."
  ],
  dialegDespres: ["Aquesta fulla ja és teva. Diuen que al Laberint d'Horta algú fa teatre entre els arbres."],
  proves: [
    { nivell: 1, tipus: "tria",
      pregunta: "Què defensa Maragall amb la teoria de la \"paraula viva\"?",
      opcions: ["Escriure les paraules quan sorgeixen d'una inspiració autèntica, sense retocar-les", "Fer poemes molt calculats i amb molta retòrica", "Escriure només en llatí", "Copiar els poetes dels Jocs Florals"], correcta: 0,
      pista: "Maragall odia el poema premeditat.",
      explicacio: "Per a Maragall la paraula és sagrada i espontània quan neix de la inspiració." },
    { nivell: 2, tipus: "omple",
      pregunta: "Completa: Maragall va escriure l'Elogi de la ___ i l'Elogi de la poesia.",
      respostes: ["paraula"],
      pista: "És la clau de la seva teoria poètica.",
      explicacio: "Elogi de la paraula (discurs a l'Ateneu Barcelonès) i Elogi de la poesia." },
    { nivell: 3, tipus: "relaciona",
      pregunta: "Relaciona cada llibre de Maragall amb el seu contingut:",
      parelles: [["Visions i cants", "Personatges històrics i llegendaris (Serrallonga, el comte Arnau)"], ["Enllà", "Fusió entre el jo poètic i el paisatge"], ["Les disperses", "Poemes en homenatge a amics difunts"], ["Seqüències", "Oda nova a Barcelona i Cant espiritual"]],
      explicacio: "Cinc llibres: Poesies, Visions i cants, Enllà, Les disperses i Seqüències." }
  ]
};

/* ---------- TEATRE ÍNTIM · LABERINT D'HORTA ---------- */
C.npcs.gual = {
  nom: "Adrià Gual", autor: "gual", fulla: "teatre",
  dialeg: [
    "Sóc Adrià Gual: autor, director i pedagog. Vaig fundar el Teatre Íntim per fer un teatre nou.",
    "Fem representacions en llocs insòlits: aquí, al Laberint d'Horta, o en un bosc de la Garriga.",
    "Sense actors nous no hi haurà teatre nou. Resol el meu enigma i la fulla serà teva."
  ],
  dialegDespres: ["Bona feina! La fulla és teva. Busca a l'Empordà: dalt d'una muntanya hi ha una escriptora que amaga el seu nom."],
  proves: [
    { nivell: 1, tipus: "tria",
      pregunta: "Quina companyia va fundar Adrià Gual per estrenar teatre simbolista?",
      opcions: ["El Teatre Íntim", "El Teatre Romea", "El Cau Ferrat", "Els Quatre Gats"], correcta: 0,
      explicacio: "En la primera sessió del Teatre Íntim es va estrenar Silenci." },
    { nivell: 2, tipus: "tria",
      pregunta: "Quin autor de La intrusa va influir en el teatre simbolista català?",
      opcions: ["Henrik Ibsen", "Maurice Maeterlinck", "Àngel Guimerà", "William Shakespeare"], correcta: 1,
      pista: "La intrusa és la mort, vista per un cec malalt.",
      explicacio: "Maeterlinck (simbolisme) i Ibsen (naturalisme) van ser els models." },
    { nivell: 3, tipus: "tria",
      pregunta: "En quin any es va crear l'Escola Catalana d'Art Dramàtic, dirigida per Gual?",
      opcions: ["1892", "1899", "1913", "1923"], correcta: 2,
      explicacio: "El 1913, depenent de la Mancomunitat. Pompeu Fabra hi era professor de llengua." }
  ]
};
C.npcs.actor = {
  nom: "Actor del Teatre Íntim", autor: "rusinol",
  dialeg: [
    "Assajam una obra de Rusiñol! Ell diu que el món té dues bandes: la Prosa (els burgesos) i la Poesia (els artistes).",
    "El teatre és l'art total: literatura, música, dansa, escenografia... Per això ens estimen els modernistes."
  ],
  dialegDespres: ["Si vols saber més coses de Rusiñol, mira els objectes del teatre."],
  proves: [
    { nivell: 1, tipus: "relaciona",
      pregunta: "Relaciona cada obra de Rusiñol amb el seu argument:",
      parelles: [["L'alegria que passa", "Artistes de circ arriben a un poble ensopit"], ["Cigales i formigues", "Poetes a la muntanya i gent de la plana"], ["L'auca del senyor Esteve", "Botiga de vetes i fils; el fill vol ser escultor"], ["El místic", "Basat en la biografia de Verdaguer"]],
      explicacio: "Rusiñol va representar el conflicte entre l'artista i la societat burgesa." },
    { nivell: 2, tipus: "omple",
      pregunta: "Completa: el teatre és l'art ___ perquè reuneix literatura, música, escenografia...",
      respostes: ["total"],
      explicacio: "L'art total, o art síntesi, és un dels trets del Modernisme." },
    { nivell: 3, tipus: "tria",
      pregunta: "Quina innovació van introduir els modernistes a la sala de teatre?",
      opcions: ["Apagar el llum de la sala durant la funció", "Obligar les senyores a portar capell", "Permetre entrar un cop començada l'obra", "Representar sempre obres en tres actes"], correcta: 0,
      explicacio: "També prohibiren els capells i no deixaven entrar un cop iniciada la funció; i bandejaren l'obra en tres actes." }
  ]
};

/* ---------- MUNTANYA · SOLITUD ---------- */
C.npcs.mila = {
  nom: "La Mila", autor: "catala",
  dialeg: [
    "Jo vaig deixar la plana per viure a la muntanya amb en Maties, l'ermità. No l'estimo... i aquí m'ofego de solitud.",
    "Per sort, tenc el pastor Gaietà, que és bo i savi. Però el caçador, l'Ànima, és el mal fet persona."
  ],
  dialegDespres: ["La solitud és una cosa difícil de vèncer. Gràcies per escoltar-me."],
  proves: [
    { nivell: 1, tipus: "omple",
      pregunta: "Completa: Solitud, de Víctor Català, es va publicar l'any ___ .",
      respostes: ["1905"],
      explicacio: "Va aparèixer com a fulletó al suplement de la revista Joventut." },
    { nivell: 2, tipus: "relaciona",
      pregunta: "Relaciona cada personatge de Solitud amb el seu paper:",
      parelles: [["La Mila", "Dona jove que abandona la plana per viure a la muntanya"], ["En Maties", "Marit gandul, ermità"], ["En Gaietà", "Pastor, símbol de la bondat i la saviesa natural"], ["L'Ànima", "Caçador, símbol del mal i la violència"]],
      explicacio: "El mal venç, i la Mila acaba marxant sola, lliure però encara en solitud." }
  ]
};
C.npcs.catala = {
  nom: "Víctor Català", autor: "catala", fulla: "muntanya",
  dialeg: [
    "Em dic Víctor Català... o això diu el meu pseudònim. Ja endevines qui sóc en realitat?",
    "Escric drames rurals: dramatisme i cruesa. La natura és majestuosa però despietada, i la gent, sotmesa a una força que no domina.",
    "Respon i et dono la fulla."
  ],
  dialegDespres: ["Que et vagi bé pel mar! A Blanes hi trobaràs un gironí que escriu com un orfebre."],
  proves: [
    { nivell: 1, tipus: "tria",
      pregunta: "Quin és el nom real de Víctor Català?",
      opcions: ["Caterina Albert", "Mercè Rodoreda", "Maria Antònia Salvà", "Aurora Bertrana"], correcta: 0,
      pista: "Era una dona escrivint amb nom d'home.",
      explicacio: "Caterina Albert i Paradís. L'escàndol de L'infanticida (Jocs Florals d'Olot, 1898) li va fer prendre el pseudònim." },
    { nivell: 2, tipus: "tria",
      pregunta: "Quins dos trets resumeixen el tractament que Víctor Català dóna al tema rural?",
      opcions: ["Dramatisme i cruesa", "Humor i ironia", "Idealisme i serenor", "Folklore i alegria"], correcta: 0,
      explicacio: "Una visió pessimista i tràgica: l'home sotmès a una força dominadora." },
    { nivell: 3, tipus: "ordena",
      pregunta: "Ordena les obres de Víctor Català cronològicament:",
      elements: ["Drames rurals (1902)", "Ombrívoles (1904)", "Solitud (1905)", "Caires vius (1907)"],
      explicacio: "Primera etapa: els seus millors reculls i Solitud." }
  ]
};

/* ---------- COSTA · BLANES I GIRONA ---------- */
C.npcs.ruyra = {
  nom: "Joaquim Ruyra", autor: "ruyra", fulla: "costa",
  dialeg: [
    "Ave Maria Puríssima! Així començo sempre els meus llibres.",
    "Jo treball la prosa com un orfebre: peça per peça. I faig servir molt de lèxic mariner de la Costa Brava.",
    "Vols la fulla? Doncs demostra que coneixes la meva obra."
  ],
  dialegDespres: ["El mar també és un mestre. Per aquí volta un caçador que ha escrit sobre una fera al campanar."],
  proves: [
    { nivell: 1, tipus: "tria",
      pregunta: "Amb quina invocació comencen sempre els llibres de Ruyra?",
      opcions: ["Ave Maria Puríssima", "Sant Jordi i el drac", "Bon dia, lector", "Pau i treva"], correcta: 0,
      explicacio: "Ruyra tenia una religiositat extraordinària, arcaica per a l'època." },
    { nivell: 2, tipus: "ordena",
      pregunta: "Ordena els reculls de Ruyra:",
      elements: ["Marines i boscatges (1903)", "La parada (1919)", "Entre flames (1928)"],
      explicacio: "Tres reculls en tota la seva obra: era un perfeccionista." },
    { nivell: 3, tipus: "tria",
      pregunta: "Qui és Jacobé, la narració més important de Marines i boscatges?",
      opcions: ["Una dona de Blanes que cau en la follia hereditària", "Un mariner gironí", "Un campaner", "Un pastor de muntanya"], correcta: 0,
      explicacio: "Jacobé és una dona fatal marcada per l'alcoholisme del seu pare; es converteix en dona vampir." }
  ]
};
C.npcs.bertrana = {
  nom: "Prudenci Bertrana", autor: "bertrana",
  dialeg: [
    "Sóc Prudenci Bertrana, de Girona. M'agrada la cacera i adoro la natura.",
    "Per a mi la natura és creadora. Els pervertits són l'home i la ciutat que ell ha construït!"
  ],
  dialegDespres: ["La natura sempre guanya."],
  proves: [
    { nivell: 1, tipus: "tria",
      pregunta: "Qui és Josafat, protagonista de la novel·la de Bertrana?",
      opcions: ["Un campaner de la catedral de Girona", "Un pescador de Blanes", "Un pastor de muntanya", "Un rector de poble"], correcta: 0,
      explicacio: "Josafat és un pagès de les Guilleries que viu \"com una fera engabiada\" al campanar." },
    { nivell: 2, tipus: "omple",
      pregunta: "Completa: Josafat reprèn el tema de la Bella i la ___ .",
      respostes: ["bestia", "bèstia"],
      explicacio: "Josafat, monstruós, s'enamora de Fineta, una prostituta." },
    { nivell: 3, tipus: "tria",
      pregunta: "Quina visió de la natura té Bertrana, en contrast amb Víctor Català?",
      opcions: ["Optimista: força positiva, creadora i renovadora", "Tètrica i fatalista", "Idealista i serena", "Indiferent"], correcta: 0,
      explicacio: "Per a Bertrana l'home i el món urbà són els veritablement perversos." }
  ]
};

/* ---------- MALLORCA ---------- */
C.npcs.alcover = {
  nom: "Joan Alcover", autor: "alcover", fulla: "mallorca",
  dialeg: [
    "Jo no tenc preferència pel dolor com a font d'inspiració; és el dolor que ha tingut preferència en mi.",
    "Vaig perdre la meva primera dona i dos fills. Des d'aleshores escric només en català.",
    "Si respons bé, la darrera fulla serà teva."
  ],
  dialegDespres: ["Torna a Sitges: Rusiñol t'espera amb el Llibre complet."],
  proves: [
    { nivell: 1, tipus: "tria",
      pregunta: "Quin poema d'Alcover, musicat per Amadeu Vives, és avui un himne de Mallorca?",
      opcions: ["La Balanguera", "El pi de Formentor", "La sardana", "El comte Arnau"], correcta: 0,
      explicacio: "La Balanguera és una mena de parca que fila el fil de la vida i sap que el poble no morirà." },
    { nivell: 2, tipus: "omple",
      pregunta: "Completa: Alcover va adoptar l'ús exclusiu del català després de la mort de la seva primera ___ i de dos fills.",
      respostes: ["dona"],
      explicacio: "Les desgràcies familiars expliquen la sinceritat de la seva poesia." },
    { nivell: 3, tipus: "tria",
      pregunta: "Quin símbol es repeteix de manera obsessionant en la poesia d'Alcover?",
      opcions: ["L'arbre esqueixat i ferit", "El mar en calma", "El sol ixent", "El camí de ferro"], correcta: 0,
      explicacio: "Mai és un arbre gloriós: és símbol de tragèdia, com a la poesia Desolació." }
  ]
};
C.npcs.costa = {
  nom: "Miquel Costa i Llobera", autor: "costa",
  dialeg: [
    "Vaig néixer a Pollença i estiuejava a Formentor. Allà vaig trobar un pi que volia fer servir d'exemple ètic.",
    "Cerc la bellesa, l'elegància i la reserva. Els noucentistes em tendran per mestre!"
  ],
  dialegDespres: ["El pi continua dret, mirant el mar."],
  proves: [
    { nivell: 1, tipus: "tria",
      pregunta: "Quin és el poema més famós de Costa i Llobera?",
      opcions: ["El pi de Formentor", "La Balanguera", "Cant espiritual", "L'alegria que passa"], correcta: 0,
      explicacio: "Evoca un gran pi d'una propietat familiar de Formentor." },
    { nivell: 2, tipus: "omple",
      pregunta: "Completa el primer vers [VERIFICA]: \"Mon cor estima un arbre! Més vell que l'___\".",
      respostes: ["olivera"],
      explicacio: "Poesies, 1885." },
    { nivell: 3, tipus: "tria",
      pregunta: "Quin llibre de Costa i Llobera intenta adaptar al català el vers i les estrofes clàssiques?",
      opcions: ["Horacianes", "Visions de Palestina", "Tradicions i fantasies", "Poesies"], correcta: 0,
      explicacio: "Horacianes representa la seva màxima expressió del classicisme." }
  ]
};
C.npcs.galmes = {
  nom: "Salvador Galmés", autor: "galmes",
  dialeg: [
    "Sóc de Sant Llorenç del Cardassar, d'una família pagesa. També som capellà.",
    "Escric contes curts, de tragèdia i dolor. No idealitz el camp, com altres: el veig negre."
  ],
  dialegDespres: ["Poca gent em recordarà, però quan sigui mort, els joves em descobriran."],
  proves: [
    { nivell: 1, tipus: "tria",
      pregunta: "De quin poble és Salvador Galmés?",
      opcions: ["Sant Llorenç del Cardassar", "Pollença", "Palma", "Llucmajor"], correcta: 0,
      explicacio: "Origen humil: una família pagesa que li va donar coneixement de la llengua popular." },
    { nivell: 2, tipus: "relaciona",
      pregunta: "Relaciona cada conte de Galmés amb el seu tema:",
      parelles: [["Negrures", "Assassinat per gelosia"], ["La dida", "Confrontació camp-ciutat"], ["El garriguer d'Infern", "Tragèdia que destrueix la humanitat"], ["El fill de l'aire i del mar", "Personatge innocent, personificació de la natura"]],
      explicacio: "Negrures va ser premiat als Jocs Florals de Barcelona el 1908." }
  ]
};
C.npcs.alomar = {
  nom: "Gabriel Alomar", autor: "alomar",
  dialeg: [
    "Sóc palmesà. Vaig crear la paraula \"futurisme\": només mirant al futur transformarem la societat!",
    "Els noucentistes em van marginar pel meu radicalisme."
  ],
  dialegDespres: ["El futur és dels qui el construeixen."],
  proves: [
    { nivell: 1, tipus: "omple",
      pregunta: "Completa: Alomar va pronunciar la conferència El ___ a l'Ateneu Barcelonès.",
      respostes: ["futurisme"],
      explicacio: "Terme de creació alomariana." },
    { nivell: 3, tipus: "tria",
      pregunta: "Amb quin pseudònim signava Alomar a la premsa mallorquina?",
      opcions: ["Biel de la Mel", "Víctor Català", "Joan Abella", "Miquel Dolç"], correcta: 0,
      explicacio: "També signà Albert de Beaurocher a Le Journal d'Égypte." }
  ]
};

/* =====================================================================
   OBJECTES I SECRETS. Els que tenen examen:true es marquen amb una
   estrella a la Llibreta com a "Pista d'examen".
   ===================================================================== */
C.objectes.ferros = { titol: "Col·lecció de ferros", examen: false,
  text: "Al Cau Ferrat Rusiñol hi va reunir ferros forjats de molts segles, dues obres del Greco i pintura de Casas, Nonell i Picasso." };
C.objectes.quatregats = { titol: "Cartell dels Quatre Gats", examen: true,
  text: "Quatre Gats és el nom d'una cerveseria que freqüentaven Rusiñol, Picasso i Nonell. La revista Quatre Gats (1899) només va durar un any i 15 números; Pèl i Ploma en fou la continuació (fins al 1903)." };
C.objectes.joventut = { titol: "Exemplar de Joventut", examen: true,
  text: "Joventut (1900-1906) és una revista eclèctica i nacionalista. Hi va aparèixer Solitud en forma de fulletó." };
C.objectes.unamuno = { titol: "Carta d'Unamuno", examen: false,
  text: "Maragall va mantenir una intensa relació epistolar amb intel·lectuals castellans, sobretot Miguel de Unamuno." };
C.objectes.llum = { titol: "Interruptor de la sala", examen: true,
  text: "Els modernistes van ser els primers a apagar el llum de la sala durant la funció, a prohibir els capells a les senyores i a bandejar l'obra en tres actes." };
C.objectes.ibsen = { titol: "Cartell d'Ibsen", examen: true,
  text: "Ibsen representa el teatre naturalista o \"d'idees\"; Maeterlinck, el simbolista. Hi ha, doncs, dos corrents: l'ibsenià i el maeterlinkià." };
C.objectes.albert = { titol: "Carta del Jocs Florals d'Olot", examen: true,
  text: "Caterina Albert es va donar a conèixer als Jocs Florals d'Olot de 1898 amb el monòleg L'infanticida; l'escàndol va ser majúscul en saber-se que l'autor era una dona." };
C.objectes.tresnivells = { titol: "Llibre de Solitud", examen: true,
  text: "A Solitud hi ha tres nivells de llengua: la narradora (dialectal però culta), el pastor (literari i poètic) i la resta de personatges (dialectal i vulgar)." };
C.objectes.barca = { titol: "Barca de Blanes", examen: true,
  text: "Ruyra incorpora lèxic mariner de la Costa Brava i veu una natura harmònica presidida per Déu: es desmarca de la visió tràgica de Víctor Català." };
C.objectes.campanar = { titol: "Corda del campanar", examen: true,
  text: "Josafat (1906) és, segons alguns crítics, la millor novel·la de Bertrana: la síntesi perfecta de la novel·la decadentista. Camp i ciutat s'oposen en Josafat i Fineta." };
C.objectes.pi = { titol: "El pi de Formentor", examen: false,
  text: "Costa i Llobera converteix un pi d'una propietat familiar en un exemple ètic. Es considera un dels poemes més perfectes del segle XIX." };
C.objectes.balanguera = { titol: "Fil de la Balanguera", examen: false,
  text: "La Balanguera és una parca del folklore que fila el fil de la vida. Amadeu Vives la va musicar; el Consell de Mallorca la va declarar himne oficial de Mallorca el 1996." };
C.objectes.escola = { titol: "Revista La Nostra Terra", examen: true,
  text: "L'Escola Mallorquina té tres generacions: Salvà, Ferrà i Riber (revista Migjorn); Colom, Forteza i Pons i Marquès (La Nostra Terra); Dolç i Villangómez. Es fragmenta cap al 1950 amb l'antologia de Sanchis Guarner." };
C.objectes.llibre = { titol: "Llibre de la Festa", examen: true,
  text: "Els modernistes volien modernitzar la cultura: obrir-la a Europa, crear una cultura nacional i modernitzar la llengua amb la reforma de L'Avenç. El 1911 arriba el Noucentisme." };

/* =====================================================================
   MISSATGES DEL JOC (pistes de Rusiñol segons les fulles recuperades
   i altres textos curts). Pots canviar-los lliurement.
   ===================================================================== */
C.pistesRusinol = [
  "Comença pels Quatre Gats, a Barcelona. Obre el mapa i viatja-hi.",
  "Una fulla! Al mapa ha aparegut un lloc nou: el Laberint d'Horta.",
  "Dues fulles! Ara mira cap a l'Empordà: hi ha una muntanya que amaga una novel·la.",
  "Tres fulles! La costa de Blanes t'espera. Diuen que hi ha llaguts i un campanar.",
  "Quatre fulles! Només queda Mallorca. És el viatge més llarg."
];
C.ui = {
  portaTancada: "Encara no pots anar-hi. Primer has de recuperar la fulla de la zona anterior.",
  fullaGuanyada: "Has recuperat una fulla del Llibre de la Festa!",
  secretTrobat: "Has trobat un secret!",
  examenTrobat: "Secret trobat! (Pista d'examen)",
  jaResolt: "Ja has resolt aquest enigma.",
  nomPregunta: "Com et dius, aprenent de periodista?",
  nomPerDefecte: "Aprenent"
};

/* =====================================================================
   IDENTITATS. Abans de ser identificats, els escriptors NO diuen el seu
   nom: apareixen amb una descripció i deixen anar pistes. L'alumne ha de
   deduir qui són. Fins que no els identifica, no li proposen els enigmes.
   - desconegut: com apareix el personatge abans de saber qui és
   - dialeg: el que diu abans de ser identificat (sense dir el nom!)
   - pistes: frases curtes que s'apunten al dossier quan les sents
   ===================================================================== */
C.identitats = {
  brossa: { desconegut: "Un jove redactor amb barba",
    dialeg: ["Treballo en una revista que vol canviar-ho tot. Fa uns anys vaig escriure un article contra els qui viuen del passat.",
             "A èpoques noves, formes d'art noves: aquesta és la meva divisa."],
    pistes: ["Redactor de la revista L'Avenç", "Article \"Viure del passat\" (1892)", "Divisa: «A èpoques noves, formes d'art noves»"] },
  maragall: { desconegut: "Un poeta barbut de mirada serena",
    dialeg: ["Escric al Diario de Barcelona, però el que m'importa de debò és la poesia.",
             "Els versos han de néixer tal com rajen, en estat de gràcia. Si els retoques, els mates.",
             "Una vegada, a l'Ateneu, vaig fer un discurs per elogiar la paraula."],
    pistes: ["Periodista al Diario de Barcelona", "Defensa que la paraula ha de rajar sense retocs", "Va pronunciar l'Elogi de la paraula a l'Ateneu"] },
  gual: { desconegut: "Un home amb bombí i un llibret de direcció",
    dialeg: ["Vaig escriure una obra, Nocturn, que ningú no es va atrevir a estrenar. Així que vaig fundar el meu propi teatre.",
             "Hi vam estrenar Silenci. Ara representem a l'aire lliure: aquí mateix, o en un bosc de la Garriga."],
    pistes: ["Va escriure Nocturn i Silenci", "Va fundar un teatre propi per al simbolisme", "Fa teatre a l'aire lliure (Laberint d'Horta, la Garriga)"] },
  catala: { desconegut: "Una dona amb monyo que escriu en un quadern",
    dialeg: ["Signo amb un nom que no és el meu. Als Jocs Florals d'Olot vaig presentar un monòleg i es va armar un escàndol quan van saber qui l'havia escrit.",
             "Escric sobre pagesos i muntanyes. Res d'idil·lis: dramatisme i cruesa.",
             "La meva novel·la més coneguda va sortir per entregues a la revista Joventut."],
    pistes: ["Fa servir un pseudònim masculí", "Monòleg L'infanticida, Jocs Florals d'Olot (1898)", "Novel·la publicada per entregues a Joventut (1905)"] },
  ruyra: { desconegut: "Un home gran amb canotier i barba grisa",
    dialeg: ["Ave Maria Puríssima! Perdoneu, és costum: així començo tots els meus llibres.",
             "Vaig néixer a Girona, però el mar de Blanes m'ha ensenyat les paraules: el lèxic dels pescadors.",
             "Treballo la prosa com un orfebre, peça per peça. Per això he publicat tan poc."],
    pistes: ["Els seus llibres comencen amb «Ave Maria Puríssima»", "Nascut a Girona (1858); escriu sobre la marina de Blanes", "Prosa treballada com orfebreria, amb lèxic mariner"] },
  bertrana: { desconegut: "Un caçador amb barret ample i bigoti",
    dialeg: ["Vaig voler ser enginyer, i després pintor, i no vaig acabar res. Quan vaig heretar deutes, a prop dels quaranta, em vaig fer escriptor.",
             "He escrit sobre un campaner de la catedral de Girona que viu com una fera engabiada.",
             "La natura no és cruel: el pervers és l'home de ciutat."],
    pistes: ["Es fa escriptor prop dels quaranta anys", "Novel·la sobre un campaner de la catedral de Girona", "Visió optimista i creadora de la natura"] },
  alcover: { desconegut: "Un senyor de cabells blancs, vestit de dol",
    dialeg: ["Fins fa poc escrivia en castellà, versos irònics i lleugers.",
             "Després vaig perdre la meva primera dona i dos fills. Ara només puc escriure en català, i escric del dolor.",
             "Una de les meves cançons parla d'una vella que fila i sap que el poble no morirà."],
    pistes: ["Va passar del castellà al català després d'una tragèdia familiar", "Poesia del dolor i de l'elegia", "Autor d'una cançó sobre una filadora que s'ha fet himne"] },
  costa: { desconegut: "Un capellà de cabells grisos que mira la mar",
    dialeg: ["Som de Pollença. Els estius de la meva infantesa els passava a Formentor.",
             "Vaig estudiar a Roma i allà em vaig ordenar sacerdot.",
             "Estim Horaci: vull que la nostra llengua tengui la serenor dels clàssics."],
    pistes: ["Capellà nascut a Pollença", "Estiuejava a Formentor", "Admirador d'Horaci i de la mètrica clàssica"] },
  galmes: { desconegut: "Un capellà jove, colrat pel sol",
    dialeg: ["Som fill de pagesos de Llevant. Conec la llengua del poble perquè l'he parlada sempre.",
             "Escric contes curts. Un d'ells, sobre un crim per gelosia, va guanyar als Jocs Florals de Barcelona.",
             "No idealitz el camp: el veig negre, com aquella escriptora de l'Empordà."],
    pistes: ["Capellà, fill de pagesos de Llevant (Mallorca)", "Conte premiat als Jocs Florals de Barcelona (1908)", "Només escriu narracions curtes; visió negra del camp"] },
  alomar: { desconegut: "Un intel·lectual amb ulleres i bombí",
    dialeg: ["Vaig signar articles com a «Biel de la Mel». Ara escric a El Poble Català.",
             "He inventat una paraula: no hem de mirar el passat sinó el futur.",
             "Els conservadors no em perdonen que vulgui obrir el catalanisme als obrers."],
    pistes: ["Pseudònim «Biel de la Mel»", "Va crear el terme «futurisme»", "Catalanisme liberal, obert als obrers"] }
};

/* Noms que surten com a respostes falses quan identifiques algú */
C.altresAutors = ["Raimon Casellas", "Joan Puig i Ferrater", "Josep Pous i Pagès", "Miquel dels Sants Oliver", "Ignasi Iglésias", "Miquel Ferrà"];
C.identitats.catala.alternatives = ["Maria Antònia Salvà", "Dolors Monserdà", "Mercè Rodoreda"];

/* Documents que també donen pistes sobre una persona */
C.objectes.unamuno.pistaDe = "maragall";
C.objectes.llum.pistaDe = "gual";
C.objectes.albert.pistaDe = "catala";
C.objectes.barca.pistaDe = "ruyra";
C.objectes.campanar.pistaDe = "bertrana";
C.objectes.pi.pistaDe = "costa";
C.objectes.balanguera.pistaDe = "alcover";

/* =====================================================================
   LLOCS DEL MAPA. lon/lat: posició real. obre: què cal per descobrir-lo
   ("inici" = des del principi; "rusinol" = després de parlar amb ell;
   o la clau d'una fulla). rumor: l'objectiu, explicat de manera vaga.
   ===================================================================== */
C.llocs = {
  sitges:    { nom: "Cau Ferrat", lloc: "Sitges", tipus: "Casa-taller", lon: 1.81, lat: 41.235, obre: "inici", viatge: 1,
    desc: "La casa-taller de Santiago Rusiñol, plena de ferros forjats i pintures. Aquí s'hi celebren les Festes Modernistes.",
    rumor: "Rusiñol busca algú de confiança. El vent s'ha endut alguna cosa important." },
  barcelona: { nom: "Els Quatre Gats", lloc: "Barcelona", tipus: "Cerveseria d'artistes", lon: 2.175, lat: 41.386, obre: "rusinol", viatge: 1,
    desc: "Cerveseria on es reuneixen pintors i escriptors. Hi pengen cartells i s'hi fan vetllades d'art.",
    rumor: "Hi para un poeta que diu que la paraula ha de rajar sola. Sembla que guarda una fulla entre els seus papers." },
  teatre:    { nom: "Laberint d'Horta", lloc: "Barcelona", tipus: "Jardí i teatre a l'aire lliure", lon: 2.146, lat: 41.44, obre: "barcelona", viatge: 1,
    desc: "Un jardí de bardisses i columnes. Una companyia hi assaja teatre simbolista entre els arbres.",
    rumor: "Algú dirigeix un teatre «íntim» entre les bardisses. No confia en desconeguts." },
  muntanya:  { nom: "La muntanya de Solitud", lloc: "Empordà", tipus: "Ermita i muntanya", lon: 2.98, lat: 42.13, obre: "teatre", viatge: 2,
    desc: "Una muntanya aspra amb una ermita aïllada: el paisatge d'una novel·la rural. L'autora vivia a L'Escala.",
    rumor: "Dalt la muntanya hi ha una dona que no signa amb el seu nom. I una altra que s'ofega de solitud." },
  costa:     { nom: "Blanes i Girona", lloc: "Costa Brava", tipus: "Platja i barques", lon: 2.79, lat: 41.67, obre: "muntanya", viatge: 2,
    desc: "Llaguts a la sorra i, terra endins, el campanar de la catedral de Girona.",
    rumor: "Un home escriu com un orfebre i comença sempre amb una pregària. Prop seu, un altre parla d'una fera al campanar." },
  mallorca:  { nom: "Mallorca", lloc: "Illes Balears", tipus: "Escola Mallorquina", lon: 2.65, lat: 39.57, obre: "costa", viatge: 3, mar: true,
    desc: "Oliveres, terra rossa i poetes que busquen la serenor dels clàssics.",
    rumor: "Un poeta ferit pel dol guarda la darrera fulla. També hi ha dos capellans escriptors i un teòric del futur." }
};
C.ui.identifica = "Qui creus que és?";
C.ui.identificaBe = "Identificat! Ara confia en tu.";
C.ui.identificaMal = "No quadra amb les pistes. Escolta'l i llegeix els documents.";
C.ui.noConfia = "Encara no saps qui és. No et confiarà res fins que l'identifiquis.";

/* =====================================================================
   DETALLS DE LES ESCENES (aventura gràfica): coses que es poden mirar
   però que no són documents. nom: el que surt en passar-hi el cursor.
   ===================================================================== */
C.detalls = {
  tandem:   { nom: "El quadre del tàndem", text: "Ramon Casas i Pere Romeu pedalant en un tàndem: el quadre que presideix la cerveseria. Romeu n'és l'amo; Casas, el pintor." },
  piano:    { nom: "El piano", text: "Al faristol hi ha una partitura d'Enric Morera, el músic que va posar música a L'alegria que passa, de Rusiñol." },
  finestra: { nom: "El finestral", text: "Fora, el carrer de Montsió sota la llum de gas. Barcelona s'industrialitza de pressa, i els artistes volen que la cultura també es modernitzi." },
  bar:      { nom: "La barra", text: "Ampolles i una cafetera de llautó. Aquí s'hi fan exposicions, ombres xineses i vetllades d'art." },
  grecos:   { nom: "Dues pintures antigues", text: "Dos quadres del Greco. Rusiñol els va comprar a París i els va portar al Cau Ferrat com un tresor." },
  cartellfesta: { nom: "Un cartell", text: "FESTES MODERNISTES · Cau Ferrat · 1892-1899. A la segona festa s'hi va representar La intrusa, de Maeterlinck: la primera obra simbolista que es va veure a l'Estat espanyol." },
  finestramar: { nom: "El finestral sobre el mar", text: "El mar de Sitges al capvespre. Rusiñol pot dedicar-se a l'art sense patir pels diners: és el que en diuen la «bohèmia daurada»." },
  ceramica: { nom: "Plats de ceràmica", text: "Ceràmica antiga. Els modernistes admiren l'artesania: el ferro forjat, el vidre, la ceràmica... i somien un art total que ho reuneixi tot." },
  templet:  { nom: "El templet", text: "Un templet neoclàssic entre els xiprers. Aquí el teatre surt dels escenaris comercials i es fa a l'aire lliure." },
  estatua:  { nom: "Una estàtua", text: "Una estàtua de marbre. Per als modernistes, el teatre és l'art total: literatura, música, pintura i escena alhora." },
  bardisses: { nom: "Les bardisses del laberint", text: "Parets verdes retallades. Entre aquests passadissos, una companyia assaja un teatre nou per a un públic que encara no existeix." },
  fanalets: { nom: "Els fanalets", text: "Els modernistes són els primers a fer servir la llum per crear efectes insòlits dalt de l'escenari." },
  ramat:    { nom: "Un ramat, lluny", text: "Un pastor amb el ramat. A la novel·la d'aquesta muntanya, el pastor Gaietà és la bondat i la saviesa natural." },
  ermita:   { nom: "L'ermita", text: "Una ermita aïllada. En Maties, un home gandul i passiu, ha acceptat la feina d'ermità i hi ha portat la seva dona." },
  plana:    { nom: "La plana", text: "La plana, allà baix. Algú l'ha deixada per pujar a viure aquí dalt, i l'enyora." },
  pimuntanya: { nom: "Un pi vell", text: "A la novel·la rural modernista, la natura és majestuosa, però també despietada i esquerpa." },
  xarxes:   { nom: "Les xarxes", text: "Xarxes esteses a assecar. El llenguatge dels pescadors omple les narracions marineres d'aquesta costa." },
  poble:    { nom: "El poble", text: "Blanes, amb el campanar. Aquí passen les històries de Marines i boscatges." },
  palomera: { nom: "La roca", text: "Una roca que s'endinsa al mar. La majoria d'escriptors d'aquests anys miren la muntanya; aquí, algú ha triat la mar." },
  mar:      { nom: "El sol sobre el mar", text: "Una natura en harmonia, presidida per la idea de Déu: ben lluny de la visió tràgica dels drames rurals." },
  possessio: { nom: "La possessió", text: "Una casa de camp mallorquina. Els poetes de l'illa canten un món rural tranquil i idealitzat, tot el contrari dels drames rurals." },
  serra:    { nom: "La Serra", text: "La Serra de Tramuntana. En unes cançons famoses és el símbol de la pàtria, el lloc que en guarda les essències." },
  oliveres: { nom: "Les oliveres", text: "Arbres centenaris. En la poesia d'aquesta illa l'arbre és un símbol: de vegades fort i exemplar; de vegades esqueixat pel dolor." }
};
C.objectes.unamuno.nom = "Uns papers damunt la taula";
C.objectes.joventut.nom = "Una revista a la barra";
C.objectes.quatregats.nom = "Un cartell a la paret";
Object.assign(C.objectes.llibre, { nom: "Un llibre obert damunt la taula" });
Object.assign(C.objectes.ferros, { nom: "La paret de ferros" });
Object.assign(C.objectes.llum, { nom: "Un full damunt una cadira", titol: "Normes per al públic" });
Object.assign(C.objectes.ibsen, { nom: "Un cartell en un cavallet" });
Object.assign(C.objectes.albert, { nom: "Una carta damunt el marge", titol: "Carta dels Jocs Florals d'Olot" });
Object.assign(C.objectes.tresnivells, { nom: "Un llibre al pedrís" });
Object.assign(C.objectes.barca, { nom: "El llagut varat" });
Object.assign(C.objectes.campanar, { nom: "Un cistell amb papers", titol: "Manuscrit de Josafat" });
Object.assign(C.objectes.escola, { nom: "Una revista damunt el marge" });
Object.assign(C.objectes.balanguera, { nom: "Una filosa a la porta" });
Object.assign(C.objectes.pi, { nom: "Un pi dalt del penya-segat" });
C.aventura = {
  intro: ["Sitges, tardor de 1899. Arribes al Cau Ferrat amb una carta de presentació de la revista L'Avenç.",
          "Mira al teu voltant i parla amb l'amo de la casa. Fes clic sobre les persones i els objectes."],
  senseDesti: "Encara no saps on anar. Parla primer amb l'amo de la casa.",
  fi: "Tens les cinc fulles. Torna al Cau Ferrat, a Sitges, i porta-les a Rusiñol."
};

/* =====================================================================
   NOTES D'ÈPOCA. El joc passa el 1899, però reuneix tot el Modernisme.
   Quan un diàleg o una finestra esmenta una obra posterior, surt una nota
   discreta a sota. Clau: el títol tal com apareix al text; valor: l'any.
   ===================================================================== */
C.anyJoc = 1899;
C.notesEpoca = {
  "Els sots feréstecs": 1901, "Drames rurals": 1902, "Marines i boscatges": 1903, "Pèl i Ploma": 1903, "Ombrívoles": 1904,
  "Solitud": 1905, "Josafat": 1906, "Caires vius": 1907, "Nàufrags": 1907, "Negrures": 1908, "La columna de foc": 1911,
  "Escola Catalana d'Art Dramàtic": 1913, "La parada": 1919, "Entre flames": 1928
};
C.notesSenseAny = { "futurisme": "La conferència «El futurisme» d'Alomar és de 1904, a l'Ateneu Barcelonès: cinc anys després d'aquesta escena." };
C.ui.notaEpoca = "Nota d'època";
C.ui.notaFi = "El joc reuneix en un sol moment tot el Modernisme.";

/* =====================================================================
   VERSOS DE JOAN ALCOVER (domini públic; Alcover va morir el 1926)
   Font: https://magpoesia.mallorcaweb.com/altrespoetes2/alcoverjoan.html
   ===================================================================== */
C.objectes.quadernAlcover = { titol: "Quadern de versos: «Desolació»", nom: "Un quadern damunt la pedra", examen: true, pistaDe: "alcover",
  poema: `DESOLACIÓ

Jo só l'esqueix d'un arbre, esponerós ahir,
que als segadors feia ombra a l'hora de la sesta;
mes branques una a una va rompre la tempesta,
i el llamp fins a la terra ma soca mig-partí.

Brots de migrades fulles coronen el bocí
obert i sens entranyes que de la soca resta;
cremar he vist ma llenya; com fumerol de festa,
al cel he vist anar-se'n la millor part de mi.

I l'amargor de viure xucla ma rel esclava,
i sent brostar les fulles i sent pujar la saba,
i m'aida a esperar l'hora de caure un sol de conhort.

Cada ferida mostra la pèrdua d'una branca:
sens jo, res parlaria de la meitat que em manca;
jo visc sols per plànyer lo que de mi s'és mort.`,
  text: "Sonet de Joan Alcover. El poeta es compara amb un arbre esqueixat per la tempesta: amb la mort dels fills ha perdut les branques, i viu només per plorar el que ha perdut. És la poesia del dolor, del sentiment elegíac." };
C.npcs.alcover.proves.push(
  { nivell: 1, tipus: "tria",
    pregunta: "A «Desolació», el poeta és un arbre que la tempesta ha deixat sense branques. Què representen aquestes branques perdudes?",
    opcions: ["Els fills que se li han mort", "Els poemes que ha escrit", "Els amics que l'han abandonat", "Els anys de joventut"], correcta: 0,
    pista: "Pensa en la tragèdia familiar que va canviar la seva poesia.",
    explicacio: "Alcover va perdre la primera dona i dos fills. «Cada ferida mostra la pèrdua d'una branca.»" },
  { nivell: 2, tipus: "relaciona",
    pregunta: "Relaciona cada inici de poema d'Alcover amb el seu títol:",
    parelles: [["«Jo só l'esqueix d'un arbre, esponerós ahir»", "Desolació"], ["«Faune mutilat, / brollador eixut»", "La relíquia"], ["«Sé d'una vella consirosa / a qui sos fills varen deixar»", "El dol"]],
    explicacio: "Tres elegies sobre la pèrdua: l'arbre esqueixat, el jardí de la infantesa abandonat i la mare que els fills han deixat sola." },
  { nivell: 3, tipus: "omple",
    pregunta: "Completa el darrer vers de «Desolació»: «jo visc sols per ___ lo que de mi s'és mort».",
    respostes: ["plànyer", "planyer"],
    pista: "Un verb que vol dir plorar, lamentar una pèrdua.",
    explicacio: "El poeta només viu per plorar la part de si mateix que ha mort: el dolor esdevé la raó de la seva poesia." }
);

/* =====================================================================
   TEXTOS DE JOAN MARAGALL (domini públic; Maragall va morir el 1911)
   Poema aportat pel professor. Dades: https://magpoesia.mallorcaweb.com/maragall/vidaiobra.html
   ===================================================================== */
C.objectes.vacaCega = { titol: "Full manuscrit: «La vaca cega»", nom: "Un full escrit a mà damunt el piano", examen: true, pistaDe: "maragall",
  poema: `LA VACA CEGA

Topant de cap en una i altra soca,
avançant d'esma pel camí de l'aigua,
se'n ve la vaca tota sola. És cega.
D'un cop de roc llançat amb mala traça
el vailet va buidar-li un ull, i en l'altre
se li ha posat un tel. La vaca és cega.
Ve a abeurar-se a la font com ans solia;
mes no amb el ferm posat d'altres vegades
ni amb ses companyes, no: ve tota sola.
Ses companyes, pels cingles, per les comes,
pel silenci dels prats i en la ribera,
fan dringar l'esquellot mentre pasturen
l'herba fresca a l'atzar... Ella cauria.
Topa de morro en l'esmolada pica
i recula afrontada... Però torna
i abaixa el cap a l'aigua i beu calmosa.
Beu poc, sens gaire set... Després aixeca
al cel, enorme, l'embanyada testa
amb un gran gesto tràgic; parpelleja
damunt les mortes nines, i se'n torna
orfe de llum, sota del sol que crema,
vacil·lant pels camins inoblidables,
brandant llànguidament la llarga cua.`,
  text: "Poema de Joan Maragall de la sèrie «Pirinenques» (1892-1893), dins el llibre Poesies. Un paisatge de muntanya vist amb ulls subjectius: la vaca cega, sola i ferida, també forma part de l'harmonia de la natura." };
C.npcs.maragall.proves.push(
  { nivell: 1, tipus: "tria",
    pregunta: "Al poema «La vaca cega», per què la vaca va tota sola a beure a la font?",
    opcions: ["És cega: un vailet li va buidar un ull d'un cop de roc i a l'altre se li ha posat un tel", "S'ha perdut i no troba el ramat", "Les companyes l'han expulsada del prat", "És vella i ja no pot caminar"], correcta: 0,
    pista: "Rellegeix els primers versos del full manuscrit.",
    explicacio: "Les companyes pasturen pels cingles i els prats; ella, cega, «cauria». Per això va sola, d'esma, pel camí que coneix." },
  { nivell: 2, tipus: "tria",
    pregunta: "En quin llibre de Maragall hi ha «La vaca cega»?",
    opcions: ["Poesies", "Visions i cants", "Enllà", "Seqüències"], correcta: 0,
    explicacio: "Poesies recull La vaca cega i altres poemes de paisatge pirinenc o mariner, amb una visió subjectiva de la natura." }
);

/* =====================================================================
   GABRIEL ALOMAR (domini públic; Alomar va morir el 1941)
   Poema aportat pel professor. Dades: https://escriptors.cat/autors/alomarg/biografia/
   ===================================================================== */
C.autors.alomar.nota = "Poeta, assagista, professor i polític (Palma, 1873 – el Caire, 1941). Va crear el terme «futurisme» en una conferència a l'Ateneu Barcelonès (1904). La seva poesia és a La columna de foc (1911). Republicà i catalanista d'esquerres, va ser ambaixador a Roma (1932) i va morir exiliat al Caire.";
C.objectes.estrofaVent = { titol: "Un full que s'ha endut el vent", nom: "Un full enganxat a les branques", examen: true, pistaDe: "alomar",
  poema: `ESTROFA AL VENT

Jo escric al vent aqueixa estrofa alada
per a que el vent la porti cel enllà;
jo vull seguir-la amb ma candent mirada,
plorós de no poder-la acompanyar.

Entre els hiverns, quan vibri la ventada,
el meu vers per l'espai ressonarà,
i sobre els homes sa brunzent tonada
durà el so d'un incògnit oceà.

I cantarà en la lira de les branques
i de la lluna en les crineres blanques
o en l'arquet de silenci de la nit.

I eternament la maternal Natura
l'espargirà per la infinita altura
quan el meu nom, obscur, serà extingit.`,
  text: "Sonet de Gabriel Alomar, del llibre La columna de foc. El poeta confia el vers al vent i a la Natura: el poema viurà sempre, encara que el nom de qui l'ha escrit s'oblidi. Hi ha la sonoritat i la plasticitat que la crítica atribueix a la seva poesia." };
C.npcs.alomar.proves.push(
  { nivell: 1, tipus: "tria",
    pregunta: "A «Estrofa al vent», què passarà amb el poema quan el nom del poeta s'hagi oblidat?",
    opcions: ["La Natura l'escamparà eternament per l'altura", "El vent l'esborrarà per sempre", "Només el recordaran els seus amics", "Es guardarà en un llibre tancat"], correcta: 0,
    pista: "Rellegeix l'última estrofa del full que s'ha endut el vent.",
    explicacio: "«I eternament la maternal Natura / l'espargirà per la infinita altura / quan el meu nom, obscur, serà extingit.»" },
  { nivell: 2, tipus: "tria",
    pregunta: "En quin llibre va recollir Alomar la seva poesia, com «Estrofa al vent»?",
    opcions: ["La columna de foc", "El futurisme", "Cap al tard", "Horacianes"], correcta: 0,
    explicacio: "La columna de foc (1911). El futurisme és una conferència i un assaig; Cap al tard és d'Alcover i Horacianes de Costa i Llobera." }
);
