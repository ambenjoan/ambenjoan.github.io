/* =====================================================================
   JOCS DEL WEB
   ---------------------------------------------------------------------
   Llista dels jocs que surten a la pàgina «Jocs» i a la unitat
   de programació corresponent.

   Per afegir un joc nou:
     1. Copia la carpeta del joc dins de /jocs (p. ex. jocs/el-meu-joc/).
        El fitxer principal s'ha de dir index.html.
     2. Posa-hi una imatge de portada que es digui portada.jpg.
     3. Copia un bloc { … } d'aquesta llista i canvia'n les dades.

   Camps:
     carpeta     nom de la carpeta dins de /jocs
     titol       títol del joc
     part        etiqueta curta (p. ex. «Part I · Modernisme»)
     curs        carpeta del curs (1-eso, 4-eso…)
     unitat      fitxer de la UP on el joc surt com a «Joc d'aquesta unitat»
                 (o "" si no n'hi ha)
     relacionades  OPCIONAL. Altres UP del mateix curs on el joc surt
                 com a enllaç secundari («Per si vols practicar més»).
                 Exemple: ["up1.html"]. Si no cal, no posis el camp.
     descripcio  una o dues frases
     detall      informació pràctica (nivells, durada…)

   ATENCIÓ: aquesta llista ha de ser JSON vàlid. Tots els noms i textos
   van entre cometes dobles, i no hi pot haver cap coma després
   de l'últim bloc.
   ===================================================================== */
window.JOCS = [
  {
    "carpeta": "el-cau-ferrat-perdut",
    "titol": "El Cau Ferrat perdut",
    "part": "Part I · Modernisme",
    "curs": "4-eso",
    "unitat": "up2.html",
    "descripcio": "Sitges, 1899. El vent ha escampat les cinc fulles del Llibre de la Festa de Santiago Rusiñol. Ets aprenent de periodista de L'Avenç: recorre Catalunya i Mallorca, esbrina qui són els escriptors que guarden les fulles i guanya't la seva confiança.",
    "detall": "Sis escenes, deu escriptors per identificar i proves de literatura. Tria el nivell 2 (3r-4t d'ESO)."
  },
  {
    "carpeta": "el-glosari-perdut",
    "titol": "El Glosari perdut",
    "part": "Part II · Noucentisme",
    "curs": "4-eso",
    "unitat": "up3.html",
    "descripcio": "Barcelona, 1914. Xènius (Eugeni d'Ors) ha perdut les cinc glosses que havien de fixar les paraules clau del Noucentisme. El mateix investigador de la Part I les ha de recuperar.",
    "detall": "Sis escenes, vuit escriptors per identificar i proves de literatura. Tria el nivell 2 (3r-4t d'ESO). Es pot jugar sense haver fet la Part I."
  },
  {
    "carpeta": "paraules-cara-a-cara",
    "titol": "Paraules cara a cara",
    "part": "Nivell 1 · Substantius i adjectius",
    "curs": "1-eso",
    "unitat": "up2.html",
    "relacionades": ["up1.html"],
    "descripcio": "Dues paraules s'enfronten cara a cara i tens molt poc temps per decidir quina és el substantiu i quina l'adjectiu. Llegeix la teoria, supera la prova d'accés i guanya la partida contra el rellotge.",
    "detall": "Teoria, prova d'accés de 6 preguntes i 3 fases de cartes. Repassa el substantiu (UP1) i l'adjectiu (UP2). Al final pots copiar el resum de la partida."
  }
];
