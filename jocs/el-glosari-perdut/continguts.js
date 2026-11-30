/* =====================================================================
   CONTINGUTS.JS — PART II: NOUCENTISME. AQUÍ POTS EDITAR ELS TEXTOS DEL JOC
   ---------------------------------------------------------------------
   - Obre aquest fitxer amb el Bloc de notes (o qualsevol editor de text).
   - Canvia només el que va ENTRE COMETES "..." (o entre accents greus `...`).
   - Desa el fitxer i recarrega el joc al navegador (tecla F5).
   Fonts: temes 55 i 56 del temari; lletra.uoc.edu (Eugeni d'Ors);
   magpoesia.mallorcaweb.com/carner/sobrelapoesia.html (Josep Carner).
   ===================================================================== */
window.C = { npcs: {}, objectes: {} };

/* Configuració d'aquesta part del joc (no cal tocar-la) */
C.joc = { clau: "caufer_part2_v1", inici: "veu", guia: "dors",
  ordre: ["veu", "iec", "montseny", "concert", "platja", "mancomunitat"],
  badges: { veu: [-62, 36, "l"], iec: [-58, -42, "l"], concert: [50, -36, "r"], mancomunitat: [52, 34, "r"], montseny: [40, -30, "r"], platja: [-54, 30, "l"] },
  icones: { veu: "ploma", iec: "llibre", montseny: "muntanya", concert: "lira", platja: "costa", mancomunitat: "columna" },
  plural: "Glosses", llibre: "Glosari", parlem: "Parlem de la glossa perduda" };

C.meta = {
  titol: "El Glosari perdut",
  part: "Part II · Noucentisme",
  subtitol: "Una aventura pel Noucentisme català",
  nivellPerDefecte: 2,
  nivells: [
    { id: 1, nom: "Nivell 1 · ESO (1r–2n)" },
    { id: 2, nom: "Nivell 2 · ESO (3r–4t)" },
    { id: 3, nom: "Nivell 3 · Batxillerat" }
  ],
  final: [
    "Les cinc paraules clau tornen al Glosari: Arbitrarisme, Classicisme, Civilitat, Mediterranisme i Imperialisme.",
    "Xènius les publicarà a La Veu de Catalunya, i la Catalunya ideal tindrà el seu programa: ordre, mesura i obra ben feta.",
    "Però el 1917 morirà Prat de la Riba, i el 1923 la dictadura de Primo de Rivera posarà fi a les realitzacions noucentistes.",
    "Has completat la Part II. Fes una captura de l'Arxiu (Progrés) i ensenya-la al professor."
  ]
};

/* Les cinc glosses perdudes (una per escena) */
C.fulles = {
  iec:          { nom: "Glossa de l'Arbitrarisme", resum: "Qualsevol tema serveix: el que compta és l'obra ben feta. Treball minuciós, esforç, disciplina i estudi davant la inspiració i la improvisació." },
  montseny:     { nom: "Glossa del Classicisme", resum: "La formació clàssica com a model: mètrica tradicional, harmonia, ordre i mesura, contra el desordre romàntic i modernista." },
  concert:      { nom: "Glossa de la Civilitat", resum: "La ciutat és el millor lloc per viure: una polis amb normes de convivència, urbanitat i comportament cívic. Barcelona ha de ser el model." },
  platja:       { nom: "Glossa del Mediterranisme", resum: "El Mediterrani és el pont entre Catalunya i el seu origen, Grècia i Roma. Contra els corrents d'origen nòrdic, la llum i la serenor mediterrànies." },
  mancomunitat: { nom: "Glossa de l'Imperialisme", resum: "No és conquesta: és política social, intervenció dels poders públics i una cultura tan sòlida que esdevingui model per a altres societats." }
};

/* Fitxes de l'Arxiu */
C.autors = {
  dors:      { nom: "Eugeni d'Ors (1881-1954)", nota: "Ideòleg del Noucentisme. Des del 1906 publica el Glosari a La Veu de Catalunya amb el pseudònim Xènius; també signa Octavi de Romeu. Va encunyar el terme «noucentisme». Obres: La ben plantada (1911), Gualba, la de mil veus (1915). Secretari de l'IEC (1911); el 1920, apartat dels càrrecs, marxa a Madrid." },
  fabra:     { nom: "Pompeu Fabra", nota: "Encarregat per la Mancomunitat de fixar la norma del català: Normes ortogràfiques (1913), Gramàtica catalana (1918) i Diccionari general de la llengua catalana (1932). Primer l'ortografia, després la sintaxi i finalment el lèxic." },
  riba:      { nom: "Carles Riba", nota: "Poeta i traductor noucentista. Va traduir l'Odissea d'Homer i altres obres antigues i modernes." },
  guerau:    { nom: "Guerau de Liost (Jaume Bofill i Mates, 1878-1933)", nota: "Nascut a Olot, de família de propietaris de Viladrau. Poeta, polític i orador. La muntanya d'ametistes (1908), prologada per Eugeni d'Ors, és el manifest de la poesia noucentista: el Montseny com a natura ordenada i civilitzada. També La ciutat d'ivori, Selvatana d'amor, Ofrena rural i Sàtires." },
  carner:    { nom: "Josep Carner (1884-1970)", nota: "«El príncep dels poetes», el poeta noucentista per excel·lència. Els fruits saborosos (1906) obre la seva etapa noucentista; després, Auques i ventalls, El cor quiet i, a l'exili, Nabí. Col·labora amb Pompeu Fabra i dirigeix l'Editorial Catalana (1917)." },
  lopezpico: { nom: "Josep Maria López-Picó", nota: "Poeta noucentista, fundador i director de La Revista. Turment Froment (1910). Poesia intel·lectual i reflexiva, que obre el pas a la poesia pura." },
  folch:     { nom: "Josep Maria Folch i Torres", nota: "Polígraf extraordinari: literatura infantil (Patufet), juvenil, d'aventures i novel·la rosa. Literatura popular de gran difusió que propaga els ideals cívics i lingüístics de l'època." },
  maillol:   { nom: "Aristides Maillol", nota: "Escultor de la Catalunya Nord. Va deixar l'estil modernista i amb el nu femení Mediterrània va fixar un cànon de bellesa mediterrània: formes plenes, harmonioses i serenes, inspirades en l'escultura grega." },
  prat:      { nom: "Enric Prat de la Riba", nota: "Líder de la Lliga Regionalista i president de la Mancomunitat, que aplega les quatre diputacions catalanes. La nacionalitat catalana (1906). Va morir el 1917." }
};

/* ---------- PERSONATGES (diàlegs i proves) ---------- */
C.npcs.dors = {
  nom: "Eugeni d'Ors (Xènius)", autor: "dors",
  dialeg: [
    "Benvingut a la redacció de La Veu de Catalunya. Em diuen Xènius: cada dia hi publico una glossa.",
    "Fa anys vas recuperar les fulles del Llibre de la Festa de Rusiñol. Ara necessito el teu ofici per a una cosa més seriosa.",
    "He perdut les cinc paraules clau del meu Glosari. Sense elles, el Noucentisme no té programa. Les tenen persones que no et coneixeran.",
    "Fes com aleshores: observa, llegeix, esbrina qui són i guanya't la seva confiança. Comença per l'Institut d'Estudis Catalans: t'ho marco al mapa."
  ],
  dialegFinal: ["Arbitrarisme, Classicisme, Civilitat, Mediterranisme, Imperialisme... Les cinc paraules tornen a ser al seu lloc. Gràcies, periodista."]
};
C.npcs.fabra = {
  nom: "Pompeu Fabra", autor: "fabra", fulla: "iec",
  dialeg: ["Ordre, primer de tot. Una llengua sense norma no pot entrar a les escoles ni als usos oficials.", "La glossa que busques parla de feina ben feta. Demostra'm que la saps fer."],
  dialegDespres: ["Fitxa a fitxa, paraula a paraula. Ves al Montseny: hi trobaràs un poeta que firma amb un altre nom."],
  proves: [
    { nivell: 1, tipus: "tria", pregunta: "Quina institució va encarregar a Pompeu Fabra les normes de la llengua catalana?",
      opcions: ["La Mancomunitat de Catalunya", "La revista L'Avenç", "Els Jocs Florals", "La Lliga Regionalista"], correcta: 0,
      explicacio: "El govern de la Mancomunitat li va encarregar convertir el català en una llengua moderna, apta per a tots els usos formals." },
    { nivell: 2, tipus: "ordena", pregunta: "Ordena les tres grans obres de la normativa de Fabra:",
      elements: ["Normes ortogràfiques (1913)", "Gramàtica catalana (1918)", "Diccionari general de la llengua catalana (1932)"],
      explicacio: "Primer l'ortografia, després la sintaxi i finalment el lèxic." },
    { nivell: 3, tipus: "tria", pregunta: "Quan es va crear la Secció Filològica de l'Institut d'Estudis Catalans?",
      opcions: ["1911", "1906", "1918", "1923"], correcta: 0,
      explicacio: "El 1911, per elaborar un model normatiu de referència per a la llengua catalana i difondre'l." }
  ]
};
C.npcs.riba = {
  nom: "Carles Riba", autor: "riba",
  dialeg: ["Homer hauria de poder parlar en català, amb la mateixa mesura i la mateixa música.", "Els clàssics són el nostre model. Saps què hi ha a les prestatgeries d'aquest Institut?"],
  dialegDespres: ["Traduir és també una manera de fer país."],
  proves: [
    { nivell: 1, tipus: "tria", pregunta: "Quina obra d'Homer va traduir Carles Riba al català?",
      opcions: ["L'Odissea", "L'Eneida", "La Divina Comèdia", "Les metamorfosis"], correcta: 0,
      explicacio: "Riba va traduir l'Odissea i moltes altres obres antigues i modernes." },
    { nivell: 2, tipus: "tria", pregunta: "Quina col·lecció, patrocinada per Francesc Cambó, es dedicava a traduir els clàssics grecollatins?",
      opcions: ["La Fundació Bernat Metge", "L'Editorial Catalana", "La Biblioteca Univers", "Edicions Proa"], correcta: 0,
      explicacio: "La Bernat Metge. Les traduccions van tenir molta qualitat gràcies a la normativització de la llengua." },
    { nivell: 3, tipus: "relaciona", pregunta: "Relaciona cada nom amb la seva aportació:",
      parelles: [["Carles Riba", "Traducció de l'Odissea"], ["Josep Maria de Sagarra", "Traducció de gran part de Shakespeare"], ["Fundació Bernat Metge", "Clàssics grecs i llatins"], ["Josep Carner", "Direcció de l'Editorial Catalana"]],
      explicacio: "Traduccions i editorials van fer possible la difusió de la literatura noucentista." }
  ]
};
C.npcs.guerau = {
  nom: "Guerau de Liost", autor: "guerau", fulla: "montseny",
  dialeg: ["Aquí dalt la natura no fa por: l'home en coneix les lleis i la domina.", "Si vols la glossa, demostra que saps mirar la muntanya com la miro jo."],
  dialegDespres: ["Baixa a Barcelona: aquest vespre hi ha concert, i hi trobaràs el príncep dels poetes."],
  proves: [
    { nivell: 1, tipus: "tria", pregunta: "Quin és el nom real de Guerau de Liost?",
      opcions: ["Jaume Bofill i Mates", "Josep Maria López-Picó", "Carles Riba", "Josep Maria de Sagarra"], correcta: 0,
      explicacio: "Jaume Bofill i Mates (Olot, 1878 – Barcelona, 1933): poeta, polític i un dels grans oradors del seu temps." },
    { nivell: 2, tipus: "tria", pregunta: "Com és la natura a La muntanya d'ametistes, en contrast amb la dels modernistes?",
      opcions: ["Ordenada i civilitzada: l'home en coneix les lleis i la domina", "Salvatge, tràgica i despietada", "Plena de misteri i de forces ocultes", "Un simple decorat sense importància"], correcta: 0,
      explicacio: "El poeta l'analitza amb una actitud serena, freda i distant, evitant les efusions romàntiques: és una rèplica al ruralisme modernista." },
    { nivell: 3, tipus: "relaciona", pregunta: "Relaciona cada llibre de Guerau de Liost amb el seu tema:",
      parelles: [["La muntanya d'ametistes", "El Montseny, natura ordenada (1908)"], ["La ciutat d'ivori", "La urbs ideal i la vida interior"], ["Selvatana d'amor", "Natura idíl·lica amb to intimista"], ["Sàtires", "Defectes de la societat, amb humor"]],
      explicacio: "Montseny, ciutat, intimitat i les passions de la gent: els grans grups temàtics de la seva poesia." },
    { nivell: 1, tipus: "tria", pregunta: "A «Alquímies solars», en què converteix el sol les coses que toca?",
      opcions: ["En or", "En cendra", "En pedra", "En aigua"], correcta: 0, pista: "Busca el full arrapat a la font.",
      explicacio: "Com el rei Midas: el sol troba la pedra filosofal dels alquimistes i fa ressorgir «fetes d'or» les coses grises." },
    { nivell: 2, tipus: "tria", pregunta: "Quina forma mètrica té «Alquímies solars»?",
      opcions: ["Un sonet: dos quartets i dos tercets", "Un romanç de versos lliures", "Una cançó popular amb tornada", "Una prosa poètica"], correcta: 0, pista: "Compta els versos del full de la font.",
      explicacio: "Catorze versos amb rima exacta: la forma clàssica per excel·lència. Els noucentistes volen l'obra ben feta." },
    { nivell: 3, tipus: "tria", pregunta: "A «El gorg negre», amb quina imatge el poeta veu el gorg que el mira?",
      opcions: ["Un ull ciclopi", "Un mirall de plata", "Una boca de llop", "Un pou sense fons"], correcta: 0, pista: "Llegeix el full que hi ha vora el gorg.",
      explicacio: "El Ciclop, el gegant d'un sol ull de l'Odissea: fins i tot el paisatge fosc es mira amb ulls de clàssic." }
  ]
};
C.npcs.carner = {
  nom: "Josep Carner", autor: "carner", fulla: "concert",
  dialeg: ["Qualsevol cosa pot ser poesia, si la poses en el vers just: una col, unes bledes, una anècdota en un concert.", "La glossa de la ciutat? Te la dono si em demostres que coneixes la meva feina."],
  dialegDespres: ["Ara, cap a la mar. A la Catalunya Nord hi ha un escultor que fa dones de pedra serenes com el Mediterrani."],
  proves: [
    { nivell: 1, tipus: "tria", pregunta: "Amb quin sobrenom es coneix Josep Carner?",
      opcions: ["El príncep dels poetes", "El poeta del dolor", "El glosador", "El patriarca"], correcta: 0,
      explicacio: "És considerat el poeta noucentista per excel·lència. Josep Pla admirava el domini absolut que tenia de la llengua." },
    { nivell: 1, tipus: "tria", pregunta: "A «Les cireres ingènues», a qui considera benaventurat la mare?",
      opcions: ["Qui sap prendre l'alegria", "Qui busca el profit", "Qui vol la vanitat", "Qui té més cireres"], correcta: 0,
      pista: "Llegeix el llibre que hi ha damunt la cadira.",
      explicacio: "La mare beneeix el més petit, que s'alegra de les cireres sense vanitat ni interès: una lliçó de vida senzilla, molt noucentista." },
    { nivell: 2, tipus: "tria", pregunta: "Quin llibre obre l'etapa noucentista de Carner?",
      opcions: ["Els fruits saborosos", "Nabí", "El cor quiet", "La muntanya d'ametistes"], correcta: 0,
      explicacio: "Els fruits saborosos (1906), poemes parnassians amb una estètica de la quotidianitat." },
    { nivell: 3, tipus: "relaciona", pregunta: "Relaciona cada etapa de Carner amb un llibre:",
      parelles: [["Formació", "Primer llibre de sonets"], ["Noucentista", "Auques i ventalls"], ["Postsimbolista", "El cor quiet"], ["Exili", "Nabí"]],
      explicacio: "Nabí, la història del profeta Jonàs en deu cants, és un dels millors poemes de la literatura catalana." }
  ]
};
C.npcs.lopezpico = {
  nom: "Josep Maria López-Picó", autor: "lopezpico",
  dialeg: ["Vull una poesia que pensi, que no només senti.", "Si et quedes al concert, parlem de versos."],
  dialegDespres: ["La poesia pura és el camí."],
  proves: [
    { nivell: 2, tipus: "tria", pregunta: "Quina publicació va fundar i dirigir López-Picó?",
      opcions: ["La Revista", "La Veu de Catalunya", "Joventut", "Patufet"], correcta: 0,
      explicacio: "La Revista, una de les publicacions literàries de l'època noucentista." },
    { nivell: 3, tipus: "tria", pregunta: "Cap a quin model poètic va obrir camí la poesia reflexiva de López-Picó?",
      opcions: ["La poesia pura, dominant a partir de 1918", "El drama rural", "La poesia jocfloralesca", "El simbolisme decadentista"], correcta: 0,
      explicacio: "Una poesia intel·lectual i reflexiva que va marcar el pas cap a la poesia pura." }
  ]
};
C.npcs.folch = {
  nom: "Josep Maria Folch i Torres", autor: "folch",
  dialeg: ["Els nens també han de llegir en català! I els joves, i les famílies senceres.", "Si m'endevines, t'explico com ho faig per arribar a tanta gent."],
  dialegDespres: ["Un país que llegeix és un país que creix."],
  proves: [
    { nivell: 1, tipus: "tria", pregunta: "Amb quina revista infantil es relaciona Folch i Torres?",
      opcions: ["Patufet", "La Revista", "Catalònia", "Pèl i Ploma"], correcta: 0,
      explicacio: "Folch i Torres va escriure una molt significativa literatura infantil, lligada al Patufet." },
    { nivell: 2, tipus: "tria", pregunta: "Quin paper va tenir la literatura popular de Folch i Torres en aquesta època?",
      opcions: ["Propagar els ideals cívics i lingüístics entre un públic molt ampli", "Atacar el programa noucentista", "Recuperar els Jocs Florals", "Escriure només per als intel·lectuals"], correcta: 0,
      explicacio: "Literatura popular de gran difusió: infantil, juvenil, d'aventures i novel·la rosa." }
  ]
};
C.npcs.maillol = {
  nom: "Aristides Maillol", autor: "maillol", fulla: "platja",
  dialeg: ["La bellesa és serena, robusta, en repòs. Com la mar quan no hi ha vent.", "La glossa de la mar? Primer digues-me què has après de la meva pedra."],
  dialegDespres: ["Torna a Barcelona. Al Palau de la Mancomunitat t'espera l'última glossa."],
  proves: [
    { nivell: 1, tipus: "tria", pregunta: "Com es titula el nu femení amb què Maillol va fixar el cànon de bellesa mediterrània?",
      opcions: ["Mediterrània", "La Ben Plantada", "Solitud", "La Balanguera"], correcta: 0,
      explicacio: "Mediterrània: una obra de serenor clàssica, inspirada directament en les escultures gregues." },
    { nivell: 2, tipus: "tria", pregunta: "Quin tipus de bellesa proposa Maillol, oposada a la modernista?",
      opcions: ["Robusta, de formes plenes i harmonioses, d'aire serè", "Malaltissa i vaporosa", "Tràgica i torturada", "Geomètrica i abstracta"], correcta: 0,
      explicacio: "Bellesa mediterrània, contra la bellesa modernista de caràcter més aviat nòrdic." },
    { nivell: 3, tipus: "relaciona", pregunta: "Relaciona cada artista amb el seu gir cap al classicisme:",
      parelles: [["Aristides Maillol", "Abandona el Modernisme i esculpeix Mediterrània"], ["Pablo Picasso", "De l'època blava a l'època rosa (1905)"], ["Isidre Nonell", "Figures femenines en colors càlids (1907)"]],
      explicacio: "Arreu d'Europa hi ha un retorn al classicisme, al racionalisme i a l'objectivitat." }
  ]
};
C.npcs.benplantada = {
  nom: "La Ben Plantada",
  dialeg: ["Diuen que sóc la imatge de la bellesa catalana. Jo només he vingut a estiuejar...", "El senyor que ho escriu tot en glosses em mira com si fos una estàtua."],
  dialegDespres: ["Potser el que veu no sóc jo, sinó el que ell voldria."],
  proves: [
    { nivell: 1, tipus: "tria", pregunta: "On passa La ben plantada, d'Eugeni d'Ors?",
      opcions: ["En una colònia d'estiuejants d'un poblet de la costa", "En una masia del Montseny", "En un cafè de Barcelona", "En un balneari de muntanya"], correcta: 0,
      explicacio: "Una senyoreta nouvinguda desperta l'interès del protagonista, que hi projecta tots els seus ideals estètics i morals." },
    { nivell: 2, tipus: "tria", pregunta: "Per què, si es llegeix bé, la Ben Plantada resulta desmesurada i gairebé monstruosa?",
      opcions: ["Perquè el narrador, enamorat, no veu la realitat: la sent", "Perquè és una dona malalta", "Perquè l'autor la vol ridiculitzar obertament", "Perquè és una estàtua de pedra"], correcta: 0,
      explicacio: "D'Ors dissimula les desproporcions amb una adjectivació positiva i hiperbòlica: convida a riure's de tot, també de la cultura catalana." },
    { nivell: 3, tipus: "omple", pregunta: "Completa: La ben plantada es va publicar l'any ___ .",
      respostes: ["1911"],
      explicacio: "L'estiu del 1911." }
  ]
};
C.npcs.prat = {
  nom: "Enric Prat de la Riba", autor: "prat", fulla: "mancomunitat",
  dialeg: ["Biblioteques, escoles, museus, carreteres: Catalunya ha d'estar a l'altura d'Europa.", "L'última glossa és la més ambiciosa. Demostra que l'entens."],
  dialegDespres: ["Torna a La Veu: Xènius espera les cinc glosses."],
  proves: [
    { nivell: 1, tipus: "tria", pregunta: "Quin llibre de Prat de la Riba es va publicar el 1906?",
      opcions: ["La nacionalitat catalana", "El Glosari", "La ben plantada", "Els fruits saborosos"], correcta: 0,
      explicacio: "Hi apareix per primera vegada el mot «imperialisme» en el sentit noucentista." },
    { nivell: 2, tipus: "tria", pregunta: "Què vol dir «imperialisme» per als noucentistes?",
      opcions: ["Política social, intervenció dels poders públics i una cultura que sigui model per a altres societats", "Conquerir territoris per la força", "Tornar a l'Edat Mitjana", "Viure al marge de la política"], correcta: 0,
      explicacio: "Imperialisme és sinònim de política social, responsabilitat, solidaritat i justícia social." },
    { nivell: 3, tipus: "ordena", pregunta: "Ordena aquests fets del més antic al més recent:",
      elements: ["La nacionalitat catalana i inici del Glosari (1906)", "Creació de la Secció Filològica de l'IEC (1911)", "Normes ortogràfiques (1913)", "Fundació de l'Editorial Catalana (1917)", "Dictadura de Primo de Rivera (1923)"],
      explicacio: "1906 és la data inicial del Noucentisme; 1923, la final de les seves realitzacions." }
  ]
};

/* ---------- IDENTITATS: com es presenten abans de saber qui són ---------- */
C.identitats = {
  fabra: { desconegut: "Un home d'ulleres i barba grisa, entre fitxes de paraules",
    dialeg: ["De jove ja vaig ajudar L'Avenç en la reforma lingüística. Ara la Mancomunitat m'ha encarregat posar ordre a la llengua.",
             "L'any passat vam publicar les normes d'ortografia. Després vindran la gramàtica i el diccionari.",
             "Treballo a la Secció Filològica d'aquest Institut, creada el 1911."],
    pistes: ["Va ajudar L'Avenç en la reforma lingüística", "Encàrrec de la Mancomunitat: fixar la norma del català", "Normes ortogràfiques (1913); treballa a la Secció Filològica de l'IEC"] },
  riba: { desconegut: "Un jove de mirada concentrada, amb un volum grec obert",
    dialeg: ["Tradueixo els antics i els moderns. Ara mateix, un viatge llarg per mar: el d'un heroi que torna a casa.",
             "També escric versos, però la meva feina és fer que els grans clàssics parlin la nostra llengua."],
    pistes: ["Tradueix clàssics antics i moderns", "Treballa en la traducció de l'Odissea", "Poeta noucentista"] },
  guerau: { desconegut: "Un senyor elegant que contempla el Montseny",
    dialeg: ["Firmo els versos amb un nom que no és el del registre. Vaig néixer a Olot, però la meva família té propietats a Viladrau.",
             "Fa sis anys vaig publicar un llibre que passa revista a tots els éssers d'aquesta muntanya, des de les pedres fins als homes. El pròleg el va escriure Xènius.",
             "També faig política. Diuen que parlo bé en públic."],
    pistes: ["Escriu amb pseudònim", "Nascut a Olot (1878); família de Viladrau, al Montseny", "Llibre de 1908 sobre el Montseny, amb pròleg d'Eugeni d'Ors", "Polític i gran orador"] },
  carner: { desconegut: "Un jove elegant, de somriure irònic",
    dialeg: ["Vaig començar a publicar als dotze anys, amb noms falsos, perquè el meu pare no ho sabés. Als quinze ja guanyava premis als Jocs Florals.",
             "Fa deu anys vaig anar a Mallorca i hi vaig conèixer Costa i Llobera i Alcover. Són els meus mestres.",
             "Ajudo Pompeu Fabra: he proposat moltes paraules noves per a la llengua."],
    pistes: ["Publica des dels dotze anys amb pseudònims", "Va conèixer Costa i Llobera i Alcover a Mallorca (1904)", "Col·labora amb Fabra; autor de molts neologismes"] },
  lopezpico: { desconegut: "Un home prim, amb una revista sota el braç",
    dialeg: ["El 1910 vaig publicar un llibre de títol estrany, que sona com un joc de paraules.", "Penso fundar i dirigir una revista literària que es dirà, simplement, La Revista."],
    pistes: ["Llibre Turment Froment (1910)", "Fundador i director de La Revista", "Poesia intel·lectual i reflexiva"] },
  folch: { desconegut: "Un home afable, envoltat de criatures",
    dialeg: ["Escric per a infants, per a joves, per a famílies: aventures, contes, novel·les.", "Cada setmana els nens esperen una revista que porta el nom del personatge més petit de les rondalles."],
    pistes: ["Escriu literatura infantil i juvenil", "Relacionat amb una revista infantil molt popular", "Literatura de gran difusió"] },
  maillol: { desconegut: "Un escultor de barba llarga, amb barret de palla",
    dialeg: ["Sóc de la Catalunya Nord. De jove feia obres modernistes, però vaig deixar-ho cap al 1900.",
             "Vaig esculpir una dona nua, serena, de formes plenes. Li vaig posar el nom d'aquesta mar."],
    pistes: ["Escultor de la Catalunya Nord", "Va abandonar el Modernisme cap al 1900", "Autor d'un nu femení que porta el nom de la mar"] },
  prat: { desconegut: "Un home de bigoti i posat de governant",
    dialeg: ["Fa uns anys vaig escriure un llibre per definir la nació catalana.", "Ara presideixo una institució que aplega les quatre diputacions. I dirigeixo el partit que hi ha al darrere.",
             "Necessito intel·lectuals que m'ajudin. Per això he confiat càrrecs a Xènius."],
    pistes: ["Autor de La nacionalitat catalana (1906)", "President de la Mancomunitat (les quatre diputacions)", "Líder de la Lliga Regionalista"] }
};
C.altresAutors = ["Josep Maria de Sagarra", "Joan Salvat-Papasseit", "Josep Puig i Cadafalch", "Francesc Cambó", "Ernest Martínez Ferrando", "Alexandre Plana"];
C.identitats.maillol.alternatives = ["Pablo Picasso", "Isidre Nonell", "Josep Clarà"];
C.identitats.prat.alternatives = ["Francesc Cambó", "Josep Puig i Cadafalch", "Valentí Almirall"];
C.identitats.fabra.alternatives = ["Antoni Maria Alcover", "Josep Carner", "Carles Riba"];

/* ---------- DOCUMENTS AMAGATS (★ = pista d'examen) ----------
   Camp «poema»: si vols afegir-hi el text sencer d'un poema, enganxa'l entre
   els accents greus `...`. Els textos de Carner i d'Eugeni d'Ors encara tenen
   drets d'autor (Carner fins al 2051, d'Ors fins al 2035): fes-ne ús d'aula. */
C.objectes.glosari = { titol: "Un retall del Glosari", nom: "Un retall de diari damunt la taula", examen: true,
  text: "Glosari, de Xènius, a La Veu de Catalunya (des del 1906): comentaris breus sobre política, lletres, arts, filosofia o urbanitat, en un to agressiu i demolidor contra el Modernisme. Aquí neix el mot «noucentisme»: un joc entre nou (el contrari de vell) i nou (el 9 del 1900), a imitació del Quattrocento i el Cinquecento italians." };
C.objectes.nacionalitat = { titol: "La nacionalitat catalana", nom: "Un llibre a la prestatgeria", examen: true, pistaDe: "prat",
  text: "Llibre de Prat de la Riba publicat el 1906. Aquell any és la data d'inici del Noucentisme: també és el del Primer Congrés Internacional de la Llengua Catalana i el del primer Glosari." };
C.objectes.octavi = { titol: "Un dibuix signat «O. de R.»", nom: "Un dibuix penjat a la paret", examen: false,
  text: "O. de R.: Octavi de Romeu, un altre pseudònim d'Eugeni d'Ors. De jove hi signava poesies, articles, narracions i fins i tot dibuixos." };
C.objectes.normes = { titol: "Normes ortogràfiques", nom: "Un fullet acabat d'imprimir", examen: true, pistaDe: "fabra",
  text: "Normes ortogràfiques de l'Institut d'Estudis Catalans (1913). És la primera de les tres fases de la normativització de Pompeu Fabra: ortografia, després sintaxi i finalment lèxic. L'objectiu: convertir el català en una llengua moderna, apta per a tots els usos formals." };
C.objectes.odissea = { titol: "Quartilles d'una traducció", nom: "Unes quartilles plenes d'esmenes", examen: false, pistaDe: "riba",
  text: "Una traducció en curs: el viatge d'un heroi que torna a Ítaca després de la guerra de Troia. L'autor de la traducció prepara l'Odissea d'Homer en català." };
C.objectes.bernatmetge = { titol: "Un volum de clàssics", nom: "Un volum relligat a la prestatgeria", examen: true,
  text: "Els noucentistes estimen els clàssics i els tradueixen. La Fundació Bernat Metge, patrocinada per Francesc Cambó, es dedica a traduir els autors grecs i llatins." };
C.objectes.ametistes = { titol: "La muntanya d'ametistes", nom: "Un llibre damunt la roca", examen: true, pistaDe: "guerau", poema: ``,
  text: "Llibre de Guerau de Liost (1908), amb pròleg d'Eugeni d'Ors: model de poesia i manifest del Noucentisme. És un cant al Montseny que passa revista, ordenadament, a tots els éssers de la muntanya: la geologia, els astres i els vents; la vida vegetal i animal; el pas del temps; i finalment l'activitat humana." };
C.objectes.excursio = { titol: "Notes d'un excursionista", nom: "Una llibreta oblidada al banc", examen: true,
  text: "La natura noucentista és amable i harmònica, dominada per l'ésser humà i lligada a la ciutat: una Arcàdia. Res a veure amb la natura incontrolable i esfereïdora dels drames rurals modernistes." };
C.objectes.alquimies = { titol: "Full de versos: «Alquímies solars»", nom: "Un full arrapat a la font", examen: true, pistaDe: "guerau",
  poema: `ALQUÍMIES SOLARS

Oh sol, oh màgic poderós
que, sense filtres ni col·liris,
desfent la garba de ton iris
l'atzur destries en colors!

És, ta expertesa, sobirana:
amb magistral facilitat
prodigues, lúcid, ton esclat
per les muntanyes i la plana.

La pedra atenys filosofal.
Quan et passeges triomfal
com un rei Midas que no mor,

la teva llarga vara poses
sobre la cendra de les coses...
I ressorgeixen fetes d'or.`,
  text: "Un sonet signat «G. de L.». El sol fa d'alquimista: com un rei Midas, converteix en or tot el que toca. Fixa't en la forma: catorze versos, rima exacta, vocabulari culte i precís. Ni una paraula sobrera: és el classicisme noucentista, l'obra ben feta. La natura no espanta; s'admira i s'ordena." };
C.objectes.gorg = { titol: "Full de versos: «El gorg negre»", nom: "Un full damunt una pedra, vora el gorg", examen: false, pistaDe: "guerau",
  poema: `EL GORG NEGRE

Sinistre gorg de condormides aigües
que el visitant conjures, impassible,
amb veis metàl·lics que en ton gruix fulguren,
filets sanguinis de ton ull ciclopi.

T'és, un penyal, parpella monstruosa
que un regalim adollaria tebi,
com una trena càustica de llàgrimes.
Tan absolut seria ton mutisme!

En tes riberes s'aplegà una ossera
de branques nues, de clofolles buides,
cranis baumats i rierencs compactes
i anònima barreja de polsines.

Arbres no tens que a ton espill s'aboquin
fora del tronc espellofat d'un roure.
L'aigua que et sobra, com un tel llenega
al gorg de més avall que se't retira.

Un laberíntic corriol, per sota
d'alzines corbes i pollades, mena,
llimant esqueis, a ton recinte mític.
Si un roc et tiren, treus bombolles d'ira.

Oh gorg! Debades ton secret pouava:
res no copsà, l'esguard, de ton misteri;
però ton ull ciclopi, que no mira,
sí que m'entrà per sempre més a l'ànima.`,
  text: "També signat «G. de L.». Ara el paisatge és fosc i misteriós, però el poeta no s'hi perd: l'observa amb un vocabulari riquíssim i precís (ciclopi, baumats, espellofat, polsines) i el converteix en art. El misteri no el destrueix com als drames rurals modernistes: li queda «per sempre més a l'ànima»." };
C.objectes.cireres = { titol: "Els fruits saborosos", nom: "Un llibre damunt d'una cadira", examen: true, pistaDe: "carner", poema: ``,
  text: "Els fruits saborosos (1906) obre l'etapa noucentista de Josep Carner: poemes parnassians, amb una estètica de la quotidianitat i noms grecs. En «Les cireres ingènues», Pantídia porta uns infants a un prat un dia clar de juny; la mare els reparteix cireres; el més petit s'hi alegra sense vanitat ni interès, i la mare el beneeix: és feliç qui sap gaudir de l'alegria." };
C.objectes.programa = { titol: "Programa de mà del concert", nom: "Un programa de mà", examen: false, pistaDe: "carner",
  text: "Al dors, a llapis, un títol: «En el concert». Per a Carner, una anècdota que gairebé tothom passaria per alt pot donar peu a un poema. És l'arbitrarisme: qualsevol tema és bo, el que compta és com es fa." };
C.objectes.patufet = { titol: "Un exemplar del Patufet", nom: "Una revista infantil per terra", examen: false, pistaDe: "folch",
  text: "La revista infantil més llegida de Catalunya. La literatura popular de gran difusió també propaga els ideals cívics i lingüístics de l'època." };
C.objectes.turment = { titol: "Turment Froment", nom: "Un llibret de poemes", examen: false, pistaDe: "lopezpico",
  text: "Turment Froment (1910), de Josep Maria López-Picó: una poesia intel·lectual i reflexiva." };
C.objectes.mediterrania = { titol: "Un esbós de guix", nom: "Un esbós damunt la base de fusta", examen: true, pistaDe: "maillol",
  text: "Esbós de Mediterrània, d'Aristides Maillol: un nu femení robust, de formes plenes i harmonioses, d'aire serè i reposat. Fixa el cànon de la bellesa mediterrània, oposada a la bellesa modernista, més aviat nòrdica." };
C.objectes.benplantadaLlibre = { titol: "La ben plantada", nom: "Un llibre oblidat a la cadira de vímet", examen: true,
  text: "Obra narrativa d'Eugeni d'Ors (1911). En una colònia d'estiuejants d'un poblet de la costa, Xènius s'enamora d'una senyoreta nouvinguda i hi projecta tots els seus ideals: s'ha llegit com el paradigma de la bellesa femenina catalana. Però el retrat és desmesurat: el narrador, enamorat, no veu la realitat, la sent." };
C.objectes.postal = { titol: "Una postal de París", nom: "Una postal clavada a la caseta de banys", examen: true,
  text: "Picasso deixa l'època blava (marginats, captaires, bohemis) i pinta escenes amables en tons càlids: l'època rosa (1905); el 1906 fa una sèrie de factura absolutament clàssica. El 1907, Nonell també canvia: figures femenines en colors càlids. Arreu d'Europa es torna al classicisme." };
C.objectes.cartellMancomunitat = { titol: "Cartell de la Mancomunitat", nom: "Un cartell a la paret", examen: true, pistaDe: "prat",
  text: "La Mancomunitat aplega les quatre diputacions catalanes. Programa de renovació: biblioteques, museus, escoles, millora de carreteres i camins, i normalització de la llengua. Vol situar Catalunya a l'altura dels països europeus." };
C.objectes.escolaBib = { titol: "Projecte d'una escola", nom: "Uns plànols damunt la taula", examen: false,
  text: "Esborrany d'una Escola de Bibliotecàries per a les noves biblioteques del país. Eugeni d'Ors la crearà i la dirigirà." };

/* ---------- DETALLS (coses que es poden mirar) ---------- */
C.detalls = {
  rotativa:  { nom: "La impremta", text: "La Veu de Catalunya surt cada dia. Els noucentistes necessiten la premsa, els llibres i l'oratòria per convèncer el país del seu projecte." },
  finestraVeu: { nom: "La finestra", text: "Barcelona creix. Per als noucentistes ha de ser la gran capital, mirall i plataforma de la Catalunya ideal." },
  prestatges: { nom: "Les prestatgeries", text: "Arbitrarisme: treball minuciós, a la biblioteca, consultant molts llibres. Triomf de l'esforç i l'estudi sobre la improvisació bohèmia." },
  fitxer:    { nom: "El fitxer", text: "Milers de fitxes de paraules. Fixar la llengua és el primer pas per fer-la apta per a la ciència, l'escola i l'administració." },
  cims:      { nom: "Els cims", text: "El Montseny: per a Guerau de Liost, paradigma de la natura ordenada, civilitzada i intel·lectualitzada." },
  poble:     { nom: "El poble, a baix", text: "Viladrau, on la família de Jaume Bofill i Mates té propietats." },
  font:      { nom: "La font", text: "Una font arranjada, amb un banc al costat: fins i tot la muntanya té urbanitat." },
  orquestra: { nom: "L'orquestra", text: "Música, ordre i mesura. El públic escolta en silenci: la civilitat és saber comportar-se a cada moment." },
  public:    { nom: "El públic", text: "Senyors i senyores de la burgesia catalanista: el Noucentisme és l'acord entre la intel·lectualitat i la burgesia." },
  aranya:    { nom: "L'aranya de llum", text: "Llum elèctrica, salons, ciutat: la temàtica urbana passa per davant del ruralisme, que es considera primitiu." },
  escultura: { nom: "El bloc de pedra", text: "Una figura encara a mig fer: volums plens, rodons, en repòs. Res de la línia nerviosa del Modernisme: només serenor." },
  gorgNegre: { nom: "El gorg", text: "Aigua fosca i quieta entre roques. Al Montseny, el més famós és el Gorg Negre, a Gualba. Algú hi ha deixat un full escrit, sota una pedra perquè no se l'endugui el vent." },
  mar:       { nom: "La mar", text: "El Mediterrani: pont entre Catalunya i el seu origen, Grècia i Roma." },
  caseta:    { nom: "Les casetes de banys", text: "Una colònia d'estiuejants, com la de La ben plantada." },
  columnes:  { nom: "Les columnes", text: "Classicisme: imitacions clàssiques o renaixentistes en l'arquitectura. Catalunya no havia tingut Renaixement i el vol recuperar." },
  mapaCarreteres: { nom: "El mapa de carreteres", text: "Carreteres i camins provincials: la Mancomunitat també vol modernitzar el territori." },
  escala:    { nom: "L'escala d'honor", text: "Una escala de pedra noble. Aquí es decideix com ha de ser la Catalunya ideal." }
};

/* ---------- LLOCS DEL MAPA ---------- */
C.llocs = {
  veu:          { nom: "La Veu de Catalunya", lloc: "Barcelona", tipus: "Redacció del diari", lon: 2.172, lat: 41.386, obre: "inici", viatge: 1,
    desc: "La redacció del diari de la Lliga. Cada dia hi surt una glossa de Xènius.", rumor: "Xènius ha perdut alguna cosa. Diuen que sense això el seu Glosari no té programa." },
  iec:          { nom: "Institut d'Estudis Catalans", lloc: "Barcelona", tipus: "Biblioteca i Secció Filològica", lon: 2.177, lat: 41.383, obre: "guia", viatge: 1,
    desc: "Prestatgeries plenes de llibres i fitxes de paraules: aquí es fixa la llengua.", rumor: "Un home d'ulleres posa ordre a la llengua paraula per paraula. Al seu costat, un jove fa parlar Homer en català." },
  montseny:     { nom: "El Montseny", lloc: "Viladrau", tipus: "Muntanya", lon: 2.40, lat: 41.80, obre: "iec", viatge: 1,
    desc: "Una muntanya amable, amb camins i fonts arranjades.", rumor: "Un senyor que firma amb un altre nom contempla la muntanya com si en fes l'inventari." },
  concert:      { nom: "Un concert a Barcelona", lloc: "Barcelona", tipus: "Sala de concerts", lon: 2.175, lat: 41.388, obre: "montseny", viatge: 1,
    desc: "Un vespre de música, el públic ben vestit i en silenci.", rumor: "Hi assisteix el príncep dels poetes. També hi ha qui escriu per a les criatures i qui somia una revista." },
  platja:       { nom: "Una platja mediterrània", lloc: "Catalunya Nord", tipus: "Colònia d'estiueig", lon: 3.10, lat: 42.50, obre: "concert", viatge: 2, mar: true,
    desc: "Casetes de banys, cadires de vímet i un escultor que treballa a l'aire lliure.", rumor: "Un escultor fa dones de pedra serenes com la mar. I hi estiueja una senyoreta que tothom mira." },
  mancomunitat: { nom: "Palau de la Mancomunitat", lloc: "Barcelona", tipus: "Govern", lon: 2.177, lat: 41.383, obre: "platja", viatge: 2,
    desc: "Columnes, escales nobles i mapes de carreteres: el govern de la Catalunya ideal.", rumor: "El president vol biblioteques, escoles i museus per a tot el país. Té l'última glossa." }
};
C.pistesGuia = [
  "Comença per l'Institut d'Estudis Catalans. Obre el mapa i viatja-hi.",
  "Una glossa! Ara puja al Montseny: hi viu el poeta d'una muntanya d'ametistes.",
  "Dues glosses! Aquest vespre hi ha concert a Barcelona. No hi faltaràs, oi?",
  "Tres glosses! Ara cap a la mar, a la Catalunya Nord.",
  "Quatre glosses! L'última és al Palau de la Mancomunitat."
];
C.ui = {
  fullaGuanyada: "Has recuperat una glossa del Glosari!",
  nomPerDefecte: "Periodista",
  identifica: "Qui creus que és?",
  identificaBe: "Identificat! Ara confia en tu.",
  identificaMal: "No quadra amb les pistes. Escolta'l i llegeix els documents.",
  notaEpoca: "Nota d'època",
  notaFi: "El joc reuneix en un sol any tot el Noucentisme."
};
C.aventura = {
  intro: ["Barcelona, 1914. Fa quinze anys vas recuperar les fulles del Llibre de la Festa per a Rusiñol. Ara ets periodista de La Veu de Catalunya.",
          "Xènius t'ha fet venir a la redacció. Mira al teu voltant i parla amb ell."],
  senseDesti: "Encara no saps on anar. Parla primer amb Xènius.",
  fi: "Tens les cinc glosses. Torna a la redacció de La Veu de Catalunya i porta-les a Xènius."
};

/* ---------- NOTES D'ÈPOCA: el joc passa el 1914 ---------- */
C.anyJoc = 1914;
C.notesEpoca = {
  "Escola de Bibliotecàries": 1915, "Gualba, la de mil veus": 1915, "Oceanografia del tedi": 1916, "Tina i la Guerra Gran": 1916,
  "Editorial Catalana": 1917, "Gramàtica catalana": 1918, "Diccionari general de la llengua catalana": 1932,
  "Primo de Rivera": 1923, "El cor quiet": 1925, "Auques i ventalls": 1935, "Nabí": 1941
};
C.notesSenseAny = {};
