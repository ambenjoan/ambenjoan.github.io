/* =====================================================================
   CONFIGURACIÓ DEL WEB
   ---------------------------------------------------------------------
   Aquest és l'ÚNIC fitxer que has de tocar per:
     · canviar el nom del web
     · activar o desactivar cursos
     · afegir, reordenar o amagar unitats
   El menú, les fitxes de les pàgines de curs i els botons
   «anterior / següent» de les unitats es generen a partir d'aquí.

   Normes per no trencar res:
     · Tots els textos van entre cometes dobles: "així".
     · Si un text conté cometes dobles, escriu-les així: \"
       (l'apòstrof ' es pot escriure normal: "l'alumnat").
     · Cada element d'una llista acaba amb una coma.
   ===================================================================== */

const WEB = {
  titol: "Amb en Joan",
  assignatura: "Llengua Catalana i Literatura",
  cursEscolar: "2026-2027",

  // Llicència del material propi (apareix al peu de totes les pàgines)
  llicencia: {
    nom: "CC BY-NC-SA 4.0",
    url: "https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca"
  },

  /* ---------------------------------------------------------------
     CURSOS
     · id:      nom de la carpeta dins de /cursos (no el canviïs)
     · actiu:   true = es mostra i s'hi pot entrar
                false = surt com «en preparació»
     · unitats: llista d'unitats. Cada unitat té:
         fitxer:      nom del fitxer HTML de la unitat
         codi:        etiqueta curta (UP1, UP2...)
         titol:       títol que surt a les fitxes i al menú
         descripcio:  continguts principals, en una línia
         avaluacio:   OPCIONAL. 1, 2 o 3 agrupa les unitats per avaluacions.
                      Si no el poses, surten totes en una sola llista.
         prova:       dates de la prova (o "" si encara no n'hi ha)
         publicada:   true = visible · false = surt com «properament»
     --------------------------------------------------------------- */
  cursos: [
    {
      id: "1-eso", nom: "1r d'ESO", etapa: "ESO", actiu: true,
      unitats: [
        { fitxer: "up1.html", codi: "UP1", publicada: true,
          titol: "La comunicació i el substantiu",
          descripcio: "Elements de la comunicació · El substantiu · So i grafia · El diccionari",
          prova: "" },
        { fitxer: "up2.html", codi: "UP2", publicada: true,
          titol: "La descripció i l'adjectiu",
          descripcio: "Text descriptiu · L'adjectiu · Variació lingüística · o/u àtones i b/v · Polisèmia",
          prova: "" },
        { fitxer: "up3.html", codi: "UP3", publicada: false,
          titol: "La narració i el determinant",
          descripcio: "Text narratiu · El determinant · Dialectes · Essa sonora i sorda · Camps lèxics",
          prova: "" },
        { fitxer: "up4.html", codi: "UP4", publicada: false,
          titol: "L'explicació i els pronoms",
          descripcio: "Text explicatiu · Pronoms · Llengües d'Espanya · J/G, X/IX, TX/IG · Frases fetes",
          prova: "" },
        { fitxer: "up5.html", codi: "UP5", publicada: false,
          titol: "La conversa i el verb",
          descripcio: "Text conversacional · El verb · La síl·laba · Derivació i composició",
          prova: "" },
        { fitxer: "up6.html", codi: "UP6", publicada: false,
          titol: "Les instruccions i l'adverbi",
          descripcio: "Text instructiu · L'adverbi · Accentuació · Barbarismes",
          prova: "" },
      ]
    },
    {
      id: "2-eso", nom: "2n d'ESO", etapa: "ESO", actiu: false, unitats: []
    },
    {
      id: "3-eso", nom: "3r d'ESO", etapa: "ESO", actiu: false, unitats: []
    },
    {
      id: "4-eso", nom: "4t d'ESO", etapa: "ESO", actiu: true,
      unitats: [
        { fitxer: "up1.html", codi: "UP1", publicada: true,
          titol: "La llengua, per tot arreu",
          descripcio: "Origen del català · Neologismes i manlleus · Multilingüisme · Sintagmes i complements · La Renaixença",
          prova: "" },
        { fitxer: "up2.html", codi: "UP2", publicada: false,
          titol: "Els documents administratius",
          descripcio: "La instància i el currículum · L'oració composta · Oclusives i hac · El Modernisme",
          prova: "" },
        { fitxer: "up3.html", codi: "UP3", publicada: false,
          titol: "Organitzem el pensament",
          descripcio: "L'esquema i el mapa d'idees · Juxtaposades i coordinades · Essa sorda i sonora · Noucentisme i Escola Mallorquina",
          prova: "" },
        { fitxer: "up4.html", codi: "UP4", publicada: false,
          titol: "L'argumentació i les avantguardes",
          descripcio: "L'argumentació · Subordinades de relatiu · La puntuació · Frases fetes · Les avantguardes",
          prova: "" },
        { fitxer: "up5.html", codi: "UP5", publicada: false,
          titol: "L'argumentació (II) i la postguerra",
          descripcio: "L'argumentació (II) · Subordinada substantiva · Apòstrof, contracció i guionet · Sinònims i antònims · Postguerra",
          prova: "" },
        { fitxer: "up6.html", codi: "UP6", publicada: false,
          titol: "La carta formal i la literatura contemporània",
          descripcio: "La carta formal · Subordinada adverbial · Ortografia general · Literatura contemporània",
          prova: "" },
      ]
    },
    {
      id: "1-batx", nom: "1r de Batxillerat", etapa: "Batxillerat", actiu: false, unitats: []
    },
    {
      id: "2-batx", nom: "2n de Batxillerat", etapa: "Batxillerat", actiu: false, unitats: []
    },
  ],

  // Enllaços del menú superior (a més dels cursos actius)
  menu: [
    { text: "Jocs", enllac: "jocs/index.html" },
    { text: "Recursos", enllac: "recursos.html" },
  ]
};
