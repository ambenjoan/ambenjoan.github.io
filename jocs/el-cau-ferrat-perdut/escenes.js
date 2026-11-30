/* ESCENES.JS — cada lloc del joc és una escena: un dibuix (pinta) i unes zones on es pot fer clic.
   Zones: r = [x, y, amplada, alçada] sobre una imatge de 640 x 360.
   tipus: "persona" (id de C.npcs), "document" (id de C.objectes), "detall" (id de C.detalls), "sortida". */
"use strict";
const ESCENES = {};
function pintaQuatreGats(g) {
  const W = 640, H = 360, TERRA = 238;
  // paret d'estuc
  let gr = g.createLinearGradient(0, 0, 0, TERRA); gr.addColorStop(0, "#5e4530"); gr.addColorStop(.5, "#93724c"); gr.addColorStop(1, "#775a3c"); g.fillStyle = gr; g.fillRect(0, 0, W, TERRA);
  for (let i = 0; i < 2600; i++) { g.fillStyle = rnd(i, 1) > .5 ? "rgba(255,230,180,.05)" : "rgba(30,15,5,.07)"; g.fillRect(rnd(i, 2) * W, rnd(i, 3) * TERRA, 2 + rnd(i, 4) * 5, 1); }
  // bigues del sostre
  g.fillStyle = "#1c1512"; g.fillRect(0, 0, W, 16); for (let x = 20; x < W; x += 74) { poly(g, [[x, 0], [x + 22, 0], [x + 18, 30], [x + 4, 30]], "#2a1e18"); g.fillStyle = "#3a2a20"; g.fillRect(x + 5, 0, 3, 30); }
  // arc de maó amb sala del fons
  g.fillStyle = "#141110"; g.beginPath(); g.moveTo(34, TERRA); g.lineTo(34, 112); g.arc(84, 112, 50, Math.PI, 0); g.lineTo(134, TERRA); g.fill();
  llum(g, 84, 150, 46, "rgba(255,170,80,A)", .35); g.fillStyle = "#3a2a20"; g.fillRect(60, 178, 48, 4); g.fillRect(66, 182, 4, 30); g.fillRect(98, 182, 4, 30); g.fillStyle = "#e6c552"; g.fillRect(82, 166, 4, 8);
  for (let a = Math.PI; a <= Math.PI * 2 + .01; a += .15) { const c = Math.cos(a), s = Math.sin(a); g.save(); g.translate(84 + c * 57, 112 + s * 57); g.rotate(a + Math.PI / 2); g.fillStyle = rnd(a, 1) > .5 ? "#832c22" : "#a8402c"; g.fillRect(-4, -7, 8, 14); g.strokeStyle = "#c9a877"; g.lineWidth = .6; g.strokeRect(-4, -7, 8, 14); g.restore(); }
  for (let y = 114; y < TERRA - 62; y += 9) { [22, 132].forEach(x => { g.fillStyle = rnd(x, y) > .5 ? "#832c22" : "#a8402c"; g.fillRect(x, y, 14, 8); g.strokeStyle = "#c9a877"; g.lineWidth = .5; g.strokeRect(x, y, 14, 8); }); }
  // finestral emplomat
  g.fillStyle = "#2a1e18"; g.beginPath(); g.moveTo(166, 172); g.lineTo(166, 86); g.arc(204, 86, 38, Math.PI, 0); g.lineTo(242, 172); g.fill();
  gr = g.createLinearGradient(0, 50, 0, 172); gr.addColorStop(0, "#141c26"); gr.addColorStop(1, "#2e475c"); g.fillStyle = gr; g.beginPath(); g.moveTo(171, 168); g.lineTo(171, 86); g.arc(204, 86, 33, Math.PI, 0); g.lineTo(237, 168); g.fill();
  llum(g, 222, 120, 26, "rgba(255,180,90,A)", .7); g.fillStyle = "#1c1512"; g.fillRect(221, 118, 2, 50);
  g.save(); g.beginPath(); g.moveTo(171, 168); g.lineTo(171, 86); g.arc(204, 86, 33, Math.PI, 0); g.lineTo(237, 168); g.clip(); g.strokeStyle = "rgba(20,15,10,.85)"; g.lineWidth = 1; for (let i = -8; i < 12; i++) { g.beginPath(); g.moveTo(171 + i * 11, 172); g.lineTo(171 + i * 11 + 60, 50); g.moveTo(237 - i * 11, 172); g.lineTo(237 - i * 11 - 60, 50); g.stroke(); } g.restore();
  g.fillStyle = "#2a1e18"; g.fillRect(202, 50, 4, 122); g.fillRect(166, 120, 76, 3); g.fillRect(160, 170, 88, 5);
  g.fillStyle = "#5e4530"; g.fillRect(0, 48, 20, 124); g.fillRect(242, 48, 1, 1);
  // quadre, cartell i aplics
  quadreTandem(g, 292, 62, 150, 84);
  g.fillStyle = "#f1e0b8"; g.fillRect(476, 52, 44, 66); g.fillStyle = "#a8402c"; g.fillRect(476, 52, 44, 13); poly(g, [[488, 112], [492, 80], [500, 74], [508, 82], [512, 112]], "#1c1512"); el(g, 500, 72, 5, 6, "#1c1512");
  g.fillStyle = "#1c1512"; g.font = "bold 7px Georgia"; g.fillText("4 GATS", 482, 62); g.strokeStyle = "#2a1e18"; g.strokeRect(476, 52, 44, 66);
  [268, 462].forEach(x => { g.fillStyle = "#1c1512"; g.fillRect(x, 96, 3, 16); g.fillRect(x - 5, 94, 13, 3); g.fillStyle = "#f6e38c"; g.fillRect(x - 3, 84, 9, 10); llum(g, x + 1, 88, 60, "rgba(255,190,100,A)", .5); });
  // arrimador i sòcol
  g.fillStyle = "#3a2a20"; g.fillRect(0, 172, W, 5); rajoles(g, 0, 177, W, 55, 11); g.fillStyle = "#1c1512"; g.fillRect(0, 230, W, 8);
  g.fillStyle = "#141110"; g.beginPath(); g.rect(34, 172, 100, 66); g.fill(); llum(g, 84, 200, 40, "rgba(255,170,80,A)", .18);
  // terra de fusta en perspectiva
  gr = g.createLinearGradient(0, TERRA, 0, H); gr.addColorStop(0, "#4a3626"); gr.addColorStop(1, "#775a3c"); g.fillStyle = gr; g.fillRect(0, TERRA, W, H - TERRA);
  g.strokeStyle = "rgba(20,12,6,.55)"; g.lineWidth = 1; for (let i = -14; i <= 14; i++) { g.beginPath(); g.moveTo(320 + i * 30, TERRA); g.lineTo(320 + i * 96, H); g.stroke(); }
  for (let i = 0; i < 900; i++) { const y = TERRA + rnd(i, 7) * (H - TERRA); g.fillStyle = rnd(i, 8) > .5 ? "rgba(255,220,160,.06)" : "rgba(20,10,0,.1)"; g.fillRect(rnd(i, 9) * W, y, 6 + rnd(i, 5) * 22, 1); }
  // barra del bar amb prestatges
  g.fillStyle = "#1c1512"; g.fillRect(540, 60, 100, 118); [92, 126, 160].forEach(y => { g.fillStyle = "#3a2a20"; g.fillRect(544, y, 96, 4); ampolles(g, 548, y, 13, y); });
  g.fillStyle = "#93724c"; g.fillRect(524, 60, 16, 118); g.fillStyle = "#775a3c"; g.fillRect(528, 60, 3, 118);
  poly(g, [[508, 196], [640, 196], [640, 300], [520, 300]], gradX(g, 508, 640, "#3a2a20", .25)); for (let x = 530; x < 640; x += 36) { g.strokeStyle = "#1c1512"; g.lineWidth = 1.5; g.strokeRect(x, 212, 28, 74); g.strokeStyle = "rgba(255,220,160,.15)"; g.strokeRect(x + 2, 214, 24, 70); }
  g.fillStyle = "#5e4530"; g.fillRect(502, 188, 138, 9); g.fillStyle = "#b08d5e"; g.fillRect(502, 188, 138, 2); g.fillStyle = "#c49a2c"; g.fillRect(512, 288, 128, 3);
  g.fillStyle = "#c49a2c"; g.fillRect(596, 158, 18, 30); el(g, 605, 158, 10, 6, "#e6c552"); g.fillRect(602, 146, 6, 8); g.fillStyle = "#f6e38c"; g.fillRect(599, 162, 3, 20); // cafetera de llautó
  g.fillStyle = "#e8dcc4"; g.fillRect(560, 181, 8, 7); g.fillRect(574, 181, 8, 7);
  poly(g, [[522, 183], [542, 181], [545, 188], [525, 190]], "#c9a877"); poly(g, [[524, 184], [541, 182], [543, 187], [526, 189]], "#e0c595"); g.fillStyle = "#832c22"; g.fillRect(528, 184, 10, 2);
  // piano vertical
  poly(g, [[8, 206], [112, 206], [112, 318], [8, 318]], gradX(g, 8, 112, "#2a1e18", .3)); g.fillStyle = "#1c1512"; g.fillRect(4, 200, 112, 7); g.fillRect(4, 256, 116, 6);
  g.fillStyle = "#f1e0b8"; g.fillRect(10, 262, 104, 7); g.fillStyle = "#181210"; for (let x = 13; x < 112; x += 5) if ((x / 5 | 0) % 7 !== 2 && (x / 5 | 0) % 7 !== 6) g.fillRect(x, 262, 2, 4);
  g.fillStyle = "#e8dcc4"; g.fillRect(40, 226, 40, 28); g.fillStyle = "#96928e"; for (let y = 231; y < 252; y += 4) g.fillRect(44, y, 32, 1);
  g.fillStyle = "#c49a2c"; g.fillRect(92, 186, 3, 14); g.fillStyle = "#f1e0b8"; g.fillRect(92, 176, 3, 10); llum(g, 93, 172, 34, "rgba(255,200,110,A)", .7);
  // full manuscrit damunt el piano
  poly(g, [[16, 196], [48, 192], [51, 199], [19, 203]], "#fbf3da"); poly(g, [[16, 196], [48, 192], [48, 193.5], [16, 197.5]], "#e0c595"); g.fillStyle = "#3a2a20"; [0, 1, 2].forEach(i => g.fillRect(22, 196.5 + i * 1.7, 22 - i * 4, .9)); llum(g, 33, 198, 18, "rgba(255,220,150,A)", .35);
  // llum de ferro forjat
  g.strokeStyle = "#141110"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(330, 16); g.lineTo(330, 38); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.ellipse(330, 46, 44, 7, 0, 0, 7); g.stroke();
  [-40, -20, 0, 20, 40].forEach(d => { g.fillStyle = "#141110"; g.fillRect(329 + d, 36, 2, 10); g.fillStyle = "#fbf3da"; g.fillRect(328 + d, 46, 4, 6); llum(g, 330 + d, 50, 22, "rgba(255,210,130,A)", .5); });
  // personatges i taula
  persona(g, 488, 306, 122, BROSSA);
  // cadires de fusta corbada i taula amb estovalles
  const cadira = (x, y, s) => { g.strokeStyle = "#2a1e18"; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x - 7, y - 26); g.moveTo(x + 9, y); g.lineTo(x + 7, y - 26); g.moveTo(x + s * 9, y - 26); g.quadraticCurveTo(x + s * 14, y - 60, x + s * 2, y - 62); g.quadraticCurveTo(x + s * 12, y - 44, x + s * 5, y - 27); g.stroke(); el(g, x, y - 27, 12, 3.5, "#775a3c"); };
  cadira(196, 322, -1); cadira(304, 316, 1);
  el(g, 250, 322, 52, 7, "rgba(0,0,0,.4)"); poly(g, [[206, 268], [294, 268], [300, 312], [200, 312]], gradX(g, 200, 300, "#e0d6c0", .28));
  g.strokeStyle = "rgba(90,70,50,.35)"; g.lineWidth = 1; [216, 232, 250, 268, 284].forEach(x => { g.beginPath(); g.moveTo(x, 272); g.lineTo(x + (x - 250) * .08, 311); g.stroke(); });
  el(g, 250, 268, 46, 9, "#f1e9d8"); el(g, 250, 267, 44, 8, "#fbf3da");
  g.fillStyle = "#22382b"; g.fillRect(262, 240, 6, 24); g.fillRect(264, 232, 2.5, 9); g.fillStyle = "rgba(255,255,220,.4)"; g.fillRect(263, 244, 1, 16);
  g.fillStyle = "rgba(220,235,235,.75)"; g.fillRect(276, 256, 5, 8); g.fillRect(224, 257, 5, 8); g.fillStyle = "#a8402c"; g.fillRect(276, 259, 5, 5);
  poly(g, [[232, 262], [252, 259], [256, 267], [236, 270]], "#e8dcc4"); poly(g, [[236, 263], [254, 262], [256, 268], [238, 269]], "#f1e0b8"); g.fillStyle = "#6e6b6a"; g.fillRect(240, 264, 11, 1); g.fillRect(240, 266, 9, 1);
  persona(g, 330, 320, 132, MARAGALL);
  // il·luminació
  llum(g, 330, 60, 230, "rgba(255,190,110,A)", .26); llum(g, 290, 300, 150, "rgba(255,200,120,A)", .16);
  gr = g.createRadialGradient(320, 170, 120, 320, 180, 420); gr.addColorStop(0, "rgba(8,5,3,0)"); gr.addColorStop(1, "rgba(8,5,3,.8)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  quantitza(g, W, H, 26);
}
ESCENES.barcelona = {
  nom: "Els Quatre Gats", sub: "Barcelona, hivern de 1899", fulla: "barcelona", pinta: pintaQuatreGats,
  flames: [[330, 50, 70], [93, 172, 34], [269, 88, 40], [463, 88, 40]],
  zones: [
    { tipus: "document", id: "unamuno", r: [228, 255, 32, 16] },
    { tipus: "document", id: "vacaCega", r: [14, 186, 38, 18] },
    { tipus: "document", id: "joventut", r: [520, 178, 28, 14] },
    { tipus: "document", id: "quatregats", r: [474, 50, 48, 70] },
    { tipus: "persona", id: "maragall", r: [304, 186, 52, 136] },
    { tipus: "persona", id: "brossa", r: [464, 184, 50, 124] },
    { tipus: "detall", id: "tandem", r: [287, 57, 160, 94] },
    { tipus: "detall", id: "piano", r: [6, 200, 112, 120] },
    { tipus: "detall", id: "finestra", r: [166, 48, 76, 124] },
    { tipus: "detall", id: "bar", r: [556, 60, 84, 126] },
    { tipus: "sortida", id: "fons", r: [34, 62, 100, 176] }
  ]
};

/* =================== CAU FERRAT (Sitges) =================== */
function pintaCauFerrat(g) {
  const W = 640, H = 360, T = 236;
  let gr = g.createLinearGradient(0, 0, 0, T); gr.addColorStop(0, "#1a2836"); gr.addColorStop(.5, "#2e475c"); gr.addColorStop(1, "#243a4c"); g.fillStyle = gr; g.fillRect(0, 0, W, T);
  taques(g, 0, 0, W, T, 2200, "rgba(160,200,220,.05)", "rgba(5,10,20,.09)", 3);
  g.fillStyle = "#1c1512"; g.fillRect(0, 0, W, 18); for (let x = 10; x < W; x += 64) { poly(g, [[x, 0], [x + 24, 0], [x + 20, 30], [x + 4, 30]], "#2a1e18"); g.fillStyle = "#c49a2c"; g.fillRect(x + 10, 20, 4, 4); }
  // finestral gòtic amb el mar al capvespre
  g.fillStyle = "#b08d5e"; g.fillRect(52, 44, 156, 152);
  const arc = x => { g.beginPath(); g.moveTo(x, 190); g.lineTo(x, 100); g.quadraticCurveTo(x, 58, x + 32, 52); g.quadraticCurveTo(x + 64, 58, x + 64, 100); g.lineTo(x + 64, 190); g.closePath(); };
  [62, 134].forEach(x => { g.save(); arc(x); g.clip(); cel(g, W, 150, ["#2e475c", "#6a8ea0", "#de8a5a", "#f6e38c"]); g.fillStyle = "#1f2f40"; g.fillRect(0, 150, W, 50); for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(246,227,140,.5)"; g.fillRect(120 + (rnd(i, 1) - .5) * 60 * (1 + i / 20), 152 + i, 6 + rnd(i, 2) * 10, 1); } llum(g, 132, 146, 40, "rgba(255,220,140,A)", .9); poly(g, [[60, 170], [84, 150], [100, 160], [112, 190], [60, 190]], "#16241d"); g.restore(); g.strokeStyle = "#775a3c"; g.lineWidth = 2; arc(x); g.stroke(); });
  g.fillStyle = "#93724c"; g.fillRect(126, 96, 8, 96); g.fillRect(122, 90, 16, 6); g.fillStyle = "#775a3c"; g.fillRect(46, 192, 168, 7);
  // col·lecció de ferros forjats
  const ferro = (x, y, k) => { g.strokeStyle = "#0f0c0b"; g.fillStyle = "#0f0c0b"; g.lineWidth = 1.6; g.beginPath();
    if (k === 0) { g.arc(x, y - 8, 4, 0, 7); g.moveTo(x, y - 4); g.lineTo(x, y + 12); g.lineTo(x + 4, y + 12); g.moveTo(x, y + 8); g.lineTo(x + 3, y + 8); }
    else if (k === 1) { g.moveTo(x, y - 12); g.lineTo(x, y + 12); g.moveTo(x - 7, y - 4); g.lineTo(x + 7, y - 4); g.moveTo(x - 3, y - 12); g.lineTo(x + 3, y - 12); }
    else if (k === 2) { g.arc(x, y + 2, 7, 0, Math.PI); g.moveTo(x - 7, y + 2); g.lineTo(x - 7, y - 8); g.moveTo(x + 7, y + 2); g.lineTo(x + 7, y - 8); g.moveTo(x, y + 9); g.lineTo(x, y + 13); }
    else if (k === 3) { g.arc(x, y + 3, 7, 0, 7); g.moveTo(x, y - 12); g.lineTo(x, y - 4); }
    else { g.rect(x - 7, y - 10, 14, 20); g.moveTo(x - 7, y - 3); g.lineTo(x + 7, y - 3); g.moveTo(x - 7, y + 4); g.lineTo(x + 7, y + 4); g.moveTo(x, y - 10); g.lineTo(x, y + 10); }
    g.stroke(); };
  for (let r = 0; r < 2; r++) for (let i = 0; i < 11; i++) ferro(246 + i * 23 + r * 6, 52 + r * 34, Math.floor(rnd(i, r + 5) * 5));
  // quadres (Greco), cartell i plats de ceràmica
  const greco = x => { g.fillStyle = "#96701e"; g.fillRect(x - 4, 116, 52, 74); g.fillStyle = "#c49a2c"; g.fillRect(x - 2, 118, 48, 70); gr = g.createLinearGradient(0, 120, 0, 186); gr.addColorStop(0, "#1f2f40"); gr.addColorStop(1, "#1c1512"); g.fillStyle = gr; g.fillRect(x, 120, 44, 66); poly(g, [[x + 16, 184], [x + 18, 146], [x + 26, 146], [x + 30, 184]], "#6a8ea0"); el(g, x + 22, 138, 4.5, 7, "#d49e76"); el(g, x + 22, 132, 5, 3, "#3a2a20"); g.fillStyle = "rgba(240,220,170,.5)"; g.fillRect(x + 6, 124, 10, 2); };
  greco(252); greco(424);
  g.fillStyle = "#f1e0b8"; g.fillRect(338, 120, 52, 70); g.fillStyle = "#832c22"; g.fillRect(338, 120, 52, 14); g.fillStyle = "#2e475c"; g.fillRect(338, 176, 52, 14); el(g, 364, 152, 12, 12, "#e6c552"); poly(g, [[354, 174], [360, 150], [368, 150], [374, 174]], "#1c1512"); g.strokeStyle = "#2a1e18"; g.lineWidth = 1; g.strokeRect(338, 120, 52, 70);
  g.fillStyle = "#f1e0b8"; g.font = "bold 6px Georgia"; g.fillText("FESTA MODERNISTA", 340, 129);
  [[508, 62], [548, 74], [588, 60], [528, 108], [572, 112]].forEach(([x, y], i) => { el(g, x, y, 13, 13, "#e8e2d6"); el(g, x, y, 10, 10, i % 2 ? "#44667c" : "#c49a2c"); el(g, x, y, 5, 5, "#e8e2d6"); el(g, x, y, 2, 2, "#2e475c"); });
  g.fillStyle = "#3a2a20"; g.fillRect(0, 196, W, 5); rajoles(g, 0, 201, W, 30, 10); g.fillStyle = "#1c1512"; g.fillRect(0, 230, W, 6);
  // porta de sortida i arquimesa
  g.fillStyle = "#775a3c"; g.fillRect(590, 76, 50, 160); g.fillStyle = "#2a1e18"; g.beginPath(); g.moveTo(598, 236); g.lineTo(598, 110); g.quadraticCurveTo(620, 84, 640, 84); g.lineTo(640, 236); g.fill(); for (let y = 120; y < 230; y += 22) for (let x = 606; x < 640; x += 14) { g.fillStyle = "#0f0c0b"; g.fillRect(x, y, 3, 3); } g.fillStyle = "#c49a2c"; g.fillRect(602, 168, 4, 10);
  poly(g, [[478, 236], [478, 168], [572, 168], [572, 236]], gradX(g, 478, 572, "#3a2a20", .25)); g.fillStyle = "#1c1512"; g.fillRect(474, 162, 102, 7); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { g.strokeStyle = "#c49a2c"; g.lineWidth = 1; g.strokeRect(484 + i * 29, 176 + j * 28, 24, 22); g.fillStyle = "#c49a2c"; g.fillRect(494 + i * 29, 186 + j * 28, 4, 3); }
  g.fillStyle = "#44667c"; g.fillRect(500, 142, 14, 20); el(g, 507, 142, 8, 4, "#6a8ea0"); g.fillStyle = "#e8e2d6"; g.fillRect(536, 148, 18, 14);
  terraPersp(g, W, T, H, "#5e2a1e", "#8a4a32", 320, 14);
  taques(g, 0, T, W, H - T, 700, "rgba(255,200,150,.06)", "rgba(20,5,0,.12)", 9);
  llumFerro(g, 330, 44, 46);
  // taula amb el Llibre de la Festa
  el(g, 240, 330, 110, 9, "rgba(0,0,0,.45)"); g.fillStyle = "#2a1e18"; g.fillRect(150, 276, 10, 52); g.fillRect(320, 276, 10, 52); g.fillRect(170, 270, 8, 40); g.fillRect(302, 270, 8, 40);
  poly(g, [[134, 262], [346, 262], [356, 278], [124, 278]], gradX(g, 124, 356, "#5e4530", .25)); g.fillStyle = "#3a2a20"; g.fillRect(124, 278, 232, 6);
  poly(g, [[196, 258], [240, 262], [240, 274], [190, 270]], "#e8dcc4"); poly(g, [[240, 262], [286, 258], [292, 270], [240, 274]], "#f1e0b8"); g.fillStyle = "#832c22"; g.fillRect(238, 262, 3, 12); g.fillStyle = "#6e6b6a"; for (let i = 0; i < 4; i++) { g.fillRect(200, 262 + i * 2.4, 32, .8); } poly(g, [[252, 262], [262, 261], [258, 266], [266, 268], [254, 270]], "#c9a877");
  g.fillStyle = "#181210"; g.fillRect(304, 256, 8, 8); g.fillStyle = "#e8e2d6"; g.fillRect(306, 244, 1.5, 12); g.fillStyle = "#c49a2c"; g.fillRect(160, 250, 5, 14); g.fillStyle = "#f1e0b8"; g.fillRect(161, 240, 3, 10); llum(g, 162, 236, 40, "rgba(255,200,110,A)", .7);
  persona(g, 420, 324, 134, RUSINOL);
  llum(g, 130, 150, 150, "rgba(255,190,110,A)", .22); llum(g, 150, 300, 120, "rgba(255,180,100,A)", .14); llum(g, 330, 70, 220, "rgba(255,190,110,A)", .2);
  acaba(g, W, H, 320, 170, .8, 26);
}
ESCENES.sitges = { nom: "El Cau Ferrat", sub: "Sitges, tardor de 1899", pinta: pintaCauFerrat, flames: [[330, 48, 70], [162, 236, 36], [132, 146, 50]],
  zones: [ { tipus: "document", id: "llibre", r: [188, 254, 106, 22] }, zp("rusinol", 420, 324, 134), { tipus: "detall", id: "grecos", r: [246, 114, 56, 78] }, { tipus: "detall", id: "grecos", r: [418, 114, 20, 78] },
    { tipus: "detall", id: "cartellfesta", r: [336, 118, 56, 74] }, { tipus: "document", id: "ferros", r: [236, 34, 256, 76] }, { tipus: "detall", id: "finestramar", r: [52, 44, 156, 152] },
    { tipus: "detall", id: "ceramica", r: [492, 46, 112, 82] }, { tipus: "sortida", id: "sortida", r: [594, 80, 46, 156] } ] };

/* =================== LABERINT D'HORTA (Teatre Íntim) =================== */
function pintaLaberint(g) {
  const W = 640, H = 360, T = 230;
  cel(g, W, T, ["#1f2440", "#47284a", "#a8402c", "#de8a5a"]); nuvol(g, 150, 60, 180, "rgba(222,138,90,.35)"); nuvol(g, 470, 40, 220, "rgba(71,40,74,.6)"); nuvol(g, 380, 110, 160, "rgba(246,227,140,.25)");
  serra(g, W, 176, 40, "#22382b", 2, T); for (let i = 0; i < 16; i++) xiprer(g, 14 + i * 42 + rnd(i, 4) * 14, 196, 70 + rnd(i, 5) * 40, "#16241d");
  // templet neoclàssic
  g.fillStyle = "#c2bdb4"; g.fillRect(246, 190, 148, 8); poly(g, [[238, 112], [320, 84], [402, 112]], "#c2bdb4"); poly(g, [[252, 110], [320, 90], [388, 110]], "#96928e"); g.fillStyle = "#c2bdb4"; g.fillRect(240, 112, 160, 8);
  g.fillStyle = "#1c1512"; g.fillRect(256, 120, 128, 70); [256, 292, 340, 376].forEach(x => { g.fillStyle = gradX(g, x, x + 10, "#d8d2c6", .25); g.fillRect(x, 120, 10, 70); g.fillStyle = "#96928e"; g.fillRect(x - 2, 120, 14, 3); g.fillRect(x - 2, 187, 14, 3); });
  // bardisses del laberint
  const bard = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); for (let i = 0; i < w * h / 26; i++) { g.fillStyle = rnd(i, x) > .5 ? lt(c, .12) : dk(c, .25); g.fillRect(x + rnd(i, x + 1) * w, y + rnd(i, x + 2) * h, 3, 2); } g.fillStyle = dk(c, .4); g.fillRect(x, y + h - 3, w, 3); g.fillStyle = lt(c, .1); g.fillRect(x, y, w, 2); };
  bard(0, 176, 232, 56, "#22382b"); bard(408, 176, 232, 56, "#22382b"); bard(0, 196, 150, 44, "#2c4a36"); bard(500, 196, 140, 44, "#2c4a36");
  // terra de sauló
  let gr = g.createLinearGradient(0, T, 0, H); gr.addColorStop(0, "#775a3c"); gr.addColorStop(1, "#a88860"); g.fillStyle = gr; g.fillRect(0, T, W, H - T); taques(g, 0, T, W, H - T, 1600, "rgba(255,230,180,.08)", "rgba(30,15,5,.12)", 4);
  // escenari de fusta amb teló
  g.fillStyle = "#47284a"; g.fillRect(226, 122, 188, 96); for (let x = 226; x < 414; x += 10) { g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(x + 6, 122, 4, 96); } g.fillStyle = "#c49a2c"; g.fillRect(226, 122, 188, 4);
  [222, 412].forEach(x => { g.fillStyle = "#3a2a20"; g.fillRect(x, 100, 6, 132); });
  poly(g, [[200, 218], [440, 218], [452, 244], [188, 244]], gradX(g, 188, 452, "#775a3c", .2)); g.fillStyle = "#3a2a20"; g.fillRect(188, 244, 264, 10); for (let x = 200; x < 440; x += 22) { g.fillStyle = "rgba(20,10,0,.3)"; g.fillRect(x, 220, 1, 24); }
  [206, 262, 320, 378, 434].forEach(x => { g.fillStyle = "#c49a2c"; g.fillRect(x - 3, 236, 6, 6); g.fillStyle = "#fbf3da"; g.fillRect(x - 1.5, 230, 3, 6); llum(g, x, 226, 34, "rgba(255,200,110,A)", .55); });
  // fanals de paper
  g.strokeStyle = "#1c1512"; g.lineWidth = 1; g.beginPath(); g.moveTo(60, 60); g.quadraticCurveTo(200, 110, 225, 100); g.moveTo(415, 100); g.quadraticCurveTo(460, 112, 590, 58); g.stroke();
  [[100, 76, "#de8a5a"], [150, 90, "#f6e38c"], [198, 98, "#c95d3a"], [448, 104, "#f6e38c"], [500, 92, "#de8a5a"], [552, 74, "#c95d3a"]].forEach(([x, y, c]) => { el(g, x, y + 8, 7, 9, c); g.fillStyle = "#1c1512"; g.fillRect(x - 3, y - 2, 6, 2); llum(g, x, y + 8, 38, "rgba(255,190,100,A)", .5); });
  // estàtua, cavallet amb cartell, cadires
  g.fillStyle = "#96928e"; g.fillRect(560, 200, 30, 44); g.fillStyle = "#c2bdb4"; g.fillRect(556, 196, 38, 6); poly(g, [[566, 196], [570, 150], [582, 150], [586, 196]], gradX(g, 566, 586, "#d8d2c6", .25)); el(g, 576, 142, 6, 8, "#d8d2c6"); poly(g, [[582, 160], [598, 150], [600, 154], [584, 168]], "#c2bdb4");
  g.strokeStyle = "#3a2a20"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(92, 300); g.lineTo(108, 206); g.lineTo(126, 300); g.moveTo(108, 206); g.lineTo(112, 296); g.stroke(); g.fillStyle = "#f1e0b8"; g.fillRect(86, 212, 46, 60); g.fillStyle = "#1f2f40"; g.fillRect(86, 212, 46, 12); poly(g, [[100, 266], [104, 240], [114, 240], [118, 266]], "#1c1512"); el(g, 109, 234, 5, 6, "#1c1512"); g.fillStyle = "#1c1512"; g.font = "bold 7px Georgia"; g.fillText("IBSEN", 96, 221);
  const cad = (x, y) => { g.strokeStyle = "#1c1512"; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x - 7, y - 22); g.moveTo(x + 8, y); g.lineTo(x + 7, y - 22); g.moveTo(x - 8, y - 22); g.lineTo(x - 9, y - 50); g.lineTo(x + 9, y - 50); g.lineTo(x + 8, y - 22); g.moveTo(x - 9, y - 40); g.lineTo(x + 9, y - 40); g.stroke(); el(g, x, y - 22, 11, 3, "#3a2a20"); };
  [170, 214, 426, 470].forEach(x => cad(x, 344)); cad(258, 350); g.fillStyle = "#e8dcc4"; poly(g, [[250, 322], [268, 320], [270, 328], [252, 330]], "#e8dcc4"); g.fillStyle = "#6e6b6a"; g.fillRect(254, 323, 12, 1); g.fillRect(254, 326, 10, 1);
  persona(g, 300, 236, 96, PIERROT); persona(g, 372, 318, 130, GUAL);
  llum(g, 320, 190, 190, "rgba(255,190,110,A)", .22);
  acaba(g, W, H, 320, 190, .82, 26);
}
ESCENES.teatre = { nom: "Laberint d'Horta", sub: "Barcelona, un capvespre de 1899", fulla: "teatre", pinta: pintaLaberint, flames: [[206, 226, 30], [262, 226, 30], [320, 226, 30], [378, 226, 30], [434, 226, 30], [150, 98, 30], [500, 100, 30]],
  zones: [ { tipus: "document", id: "llum", r: [246, 316, 28, 16] }, { tipus: "document", id: "ibsen", r: [84, 210, 50, 64] }, zp("gual", 372, 318, 130), zp("actor", 300, 236, 96),
    { tipus: "detall", id: "templet", r: [238, 84, 164, 38] }, { tipus: "detall", id: "estatua", r: [554, 134, 48, 110] }, { tipus: "detall", id: "bardisses", r: [408, 176, 140, 56] }, { tipus: "detall", id: "fanalets", r: [90, 70, 120, 40] },
    { tipus: "sortida", id: "sortida", r: [0, 196, 80, 60] } ] };

/* =================== LA MUNTANYA DE SOLITUD =================== */
function pintaMuntanya(g) {
  const W = 640, H = 360;
  cel(g, W, 200, ["#44667c", "#6a8ea0", "#9cb8c2", "#e0c595"]); nuvol(g, 120, 50, 260, "rgba(194,189,180,.75)"); nuvol(g, 420, 34, 300, "rgba(150,146,142,.7)"); nuvol(g, 300, 84, 200, "rgba(232,226,214,.6)"); nuvol(g, 560, 96, 180, "rgba(194,189,180,.5)");
  serra(g, W, 150, 60, "#6a8ea0", 1, 260); serra(g, W, 176, 46, "#55788a", 4, 260);
  // la plana, lluny
  poly(g, [[0, 186], [150, 196], [150, 230], [0, 230]], "#c9a877"); for (let i = 0; i < 26; i++) { g.fillStyle = i % 3 ? "#9db58a" : "#b08d5e"; g.fillRect(rnd(i, 1) * 140, 190 + rnd(i, 2) * 30, 10 + rnd(i, 3) * 18, 2); } g.fillStyle = "#e8e2d6"; g.fillRect(40, 196, 5, 4); g.fillRect(48, 198, 4, 3); g.fillStyle = "#a8402c"; g.fillRect(40, 195, 5, 1.5);
  serra(g, W, 206, 44, "#4c7050", 7, 300); serra(g, W, 232, 30, "#33523c", 9, 300);
  // pastor i ramat, lluny
  for (let i = 0; i < 9; i++) el(g, 232 + rnd(i, 5) * 46, 197 + rnd(i, 6) * 8, 2.5, 1.6, "#e8e2d6"); g.fillStyle = "#2a1e18"; g.fillRect(286, 188, 2, 7); el(g, 287, 187, 1.5, 1.5, "#2a1e18"); g.fillRect(289, 186, .8, 9);
  // vessant
  let gr = g.createLinearGradient(0, 236, 0, H); gr.addColorStop(0, "#6b6a44"); gr.addColorStop(1, "#93724c"); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 250); g.quadraticCurveTo(300, 226, 640, 244); g.lineTo(640, H); g.lineTo(0, H); g.fill();
  taques(g, 0, 240, W, 120, 1500, "rgba(157,181,138,.25)", "rgba(40,30,10,.18)", 6); taques(g, 0, 240, W, 120, 500, "rgba(246,227,140,.12)", "rgba(94,69,48,.3)", 8);
  poly(g, [[0, 330], [120, 300], [300, 286], [470, 262], [486, 268], [320, 300], [150, 322], [40, 360], [0, 360]], "#b08d5e"); taques(g, 0, 262, 480, 98, 200, "rgba(255,240,200,.1)", "rgba(60,40,20,.15)", 2);
  // ermita amb espadanya
  xiprer(g, 600, 250, 150, "#22382b"); xiprer(g, 426, 250, 110, "#22382b");
  poly(g, [[444, 250], [444, 150], [504, 116], [564, 150], [564, 250]], gradX(g, 444, 564, "#e0d6c0", .22)); poly(g, [[436, 152], [504, 110], [572, 152], [564, 156], [504, 120], [444, 156]], "#a8402c");
  g.fillStyle = "#d8ccb2"; g.fillRect(492, 74, 24, 40); g.fillStyle = "#44667c"; g.beginPath(); g.moveTo(497, 110); g.lineTo(497, 92); g.arc(504, 92, 7, Math.PI, 0); g.lineTo(511, 110); g.fill(); el(g, 504, 98, 4, 5, "#96701e"); g.fillStyle = "#6b4a14"; g.fillRect(503, 102, 2, 4); poly(g, [[488, 76], [504, 64], [520, 76]], "#a8402c"); g.fillStyle = "#1c1512"; g.fillRect(503, 54, 2, 12); g.fillRect(499, 58, 10, 2);
  g.fillStyle = "#2a1e18"; g.beginPath(); g.moveTo(490, 250); g.lineTo(490, 204); g.arc(506, 204, 16, Math.PI, 0); g.lineTo(522, 250); g.fill(); g.fillStyle = "#3a2a20"; g.fillRect(492, 206, 13, 44); el(g, 504, 168, 7, 7, "#1f2f40"); taques(g, 444, 150, 120, 100, 160, "rgba(120,100,70,.18)", "rgba(255,250,235,.2)", 3);
  g.fillStyle = "#96928e"; g.fillRect(548, 262, 56, 6); g.fillRect(552, 268, 6, 12); g.fillRect(594, 268, 6, 12); poly(g, [[566, 256], [586, 255], [588, 262], [568, 263]], "#5e1f1a"); g.fillStyle = "#e8dcc4"; g.fillRect(568, 261, 20, 1.5);
  // marge de pedra seca, carta, roques i pi
  paretSeca(g, 232, 404, 276, 18, 3); poly(g, [[304, 254], [322, 253], [323, 260], [305, 261]], "#f1e0b8"); g.fillStyle = "#832c22"; g.fillRect(311, 256, 4, 3); roca(g, 328, 260, 14, 8, "#6e6b6a");
  roca(g, 60, 346, 90, 50, "#6e6b6a"); roca(g, 610, 340, 70, 40, "#6e6b6a"); roca(g, 392, 330, 40, 20, "#96928e");
  pi(g, 110, 300, 250, "#22382b");
  persona(g, 480, 304, 118, MILA); persona(g, 196, 326, 128, CATALA);
  llum(g, 380, 60, 320, "rgba(230,230,220,A)", .14);
  acaba(g, W, H, 320, 180, .6, 22);
}
ESCENES.muntanya = { nom: "La muntanya de Solitud", sub: "Empordà, un matí ennuvolat", fulla: "muntanya", pinta: pintaMuntanya, flames: [],
  zones: [ { tipus: "document", id: "albert", r: [300, 250, 28, 14] }, { tipus: "document", id: "tresnivells", r: [562, 252, 30, 14] }, zp("catala", 196, 326, 128), zp("mila", 480, 304, 118),
    { tipus: "detall", id: "ramat", r: [226, 182, 68, 24] }, { tipus: "detall", id: "ermita", r: [440, 54, 130, 150] }, { tipus: "detall", id: "plana", r: [0, 184, 150, 46] }, { tipus: "detall", id: "pimuntanya", r: [40, 60, 140, 150] },
    { tipus: "sortida", id: "sortida", r: [0, 318, 60, 42] } ] };

/* =================== BLANES =================== */
function pintaBlanes(g) {
  const W = 640, H = 360, HOR = 172, T = 238;
  cel(g, W, HOR, ["#2e475c", "#6a8ea0", "#f1e0b8", "#f6e38c", "#de8a5a"]); nuvol(g, 180, 60, 240, "rgba(222,138,90,.45)"); nuvol(g, 420, 96, 200, "rgba(246,227,140,.5)"); llum(g, 420, HOR - 4, 120, "rgba(255,230,160,A)", .8); el(g, 420, HOR - 2, 13, 13, "#fbf3da");
  let gr = g.createLinearGradient(0, HOR, 0, T); gr.addColorStop(0, "#6a8ea0"); gr.addColorStop(.2, "#44667c"); gr.addColorStop(1, "#2e475c"); g.fillStyle = gr; g.fillRect(0, HOR, W, T - HOR);
  for (let i = 0; i < 90; i++) { const y = HOR + 2 + rnd(i, 1) * (T - HOR - 6), k = (y - HOR) / 60; g.fillStyle = `rgba(251,243,218,${.25 + rnd(i, 3) * .5})`; g.fillRect(420 + (rnd(i, 2) - .5) * (40 + k * 240), y, 5 + k * 16, 1); }
  for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(156,184,194,.35)"; g.fillRect(rnd(i, 4) * W, HOR + 4 + rnd(i, 5) * 60, 10 + rnd(i, 6) * 24, 1); }
  g.fillStyle = "#1c1512"; poly(g, [[236, HOR - 1], [250, HOR - 12], [252, HOR - 1]], "#e8e2d6"); g.fillRect(232, HOR - 1, 24, 2);
  // sa Palomera
  poly(g, [[0, 110], [40, 96], [86, 118], [120, 160], [150, 200], [166, 240], [0, 240]], "#3a2a20"); poly(g, [[40, 96], [86, 118], [70, 150], [30, 130]], "#5e4530"); poly(g, [[86, 118], [120, 160], [100, 190], [70, 150]], "#4a3626"); capcada(g, 30, 104, 16, "#33523c", 2); capcada(g, 62, 106, 12, "#33523c", 5);
  // poble amb campanar
  [[470, 150, 40, 40], [506, 138, 46, 52], [548, 150, 40, 40], [584, 142, 56, 48]].forEach(([x, y, w, h], i) => { g.fillStyle = gradX(g, x, x + w, i % 2 ? "#e8e2d6" : "#e0c595", .12); g.fillRect(x, y, w, h + 50); poly(g, [[x - 3, y], [x + w / 2, y - 10], [x + w + 3, y]], "#a8402c"); g.fillStyle = "#33523c"; for (let j = 0; j < 2; j++) g.fillRect(x + 8 + j * 18, y + 12, 7, 11); });
  g.fillStyle = "#d8ccb2"; g.fillRect(524, 96, 18, 46); poly(g, [[520, 98], [533, 82], [546, 98]], "#a8402c"); g.fillStyle = "#2a1e18"; g.fillRect(530, 104, 6, 10);
  // sorra
  gr = g.createLinearGradient(0, T, 0, H); gr.addColorStop(0, "#b08d5e"); gr.addColorStop(1, "#e0c595"); g.fillStyle = gr; g.fillRect(0, T, W, H - T); g.fillStyle = "rgba(251,243,218,.85)"; for (let x = 0; x < W; x += 3) g.fillRect(x, T - 2 + Math.sin(x * .08) * 2, 3, 2.5);
  g.fillStyle = "rgba(46,71,92,.35)"; g.fillRect(0, T + 2, W, 5); taques(g, 0, T, W, H - T, 1500, "rgba(255,245,215,.12)", "rgba(90,60,30,.12)", 5);
  // llaguts
  const llagut = (x, y, s, c) => { el(g, x, y + 4 * s, 62 * s, 6 * s, "rgba(0,0,0,.35)"); poly(g, [[x - 60 * s, y - 22 * s], [x + 62 * s, y - 24 * s], [x + 46 * s, y], [x - 44 * s, y]], gradX(g, x - 60 * s, x + 60 * s, c, .2)); poly(g, [[x - 60 * s, y - 22 * s], [x + 62 * s, y - 24 * s], [x + 60 * s, y - 19 * s], [x - 58 * s, y - 17 * s]], "#e8e2d6"); g.fillStyle = "#2e475c"; g.fillRect(x - 52 * s, y - 14 * s, 104 * s, 3 * s);
    g.fillStyle = "#3a2a20"; g.fillRect(x - 2 * s, y - 96 * s, 3 * s, 74 * s); g.strokeStyle = "#3a2a20"; g.lineWidth = 2 * s; g.beginPath(); g.moveTo(x - 46 * s, y - 40 * s); g.lineTo(x + 40 * s, y - 104 * s); g.stroke(); poly(g, [[x - 44 * s, y - 42 * s], [x + 38 * s, y - 102 * s], [x + 30 * s, y - 92 * s], [x - 36 * s, y - 38 * s]], "#e0d6c0"); };
  llagut(520, 262, .6, "#5e4530"); llagut(170, 290, 1, "#6b4a14"); g.fillStyle = "#e8e2d6"; g.fillRect(140, 270, 34, 9); g.fillStyle = "#1c1512"; g.font = "bold 7px Georgia"; g.fillText("BLANES", 142, 277);
  // xarxes esteses, cistell amb papers
  g.fillStyle = "#3a2a20"; g.fillRect(560, 214, 3, 80); g.fillRect(632, 208, 3, 86); g.strokeStyle = "rgba(60,40,30,.75)"; g.lineWidth = .8; for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(562, 220 + i * 6); g.quadraticCurveTo(598, 238 + i * 6, 633, 214 + i * 6); g.stroke(); g.beginPath(); g.moveTo(566 + i * 7, 222); g.lineTo(566 + i * 7, 284); g.stroke(); }
  el(g, 420, 334, 22, 5, "rgba(0,0,0,.35)"); poly(g, [[400, 316], [440, 316], [436, 334], [404, 334]], "#93724c"); for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(40,25,10,.4)"; g.fillRect(402 + i * 6, 318, 1, 15); } poly(g, [[406, 308], [430, 306], [434, 316], [408, 318]], "#f1e0b8"); g.fillStyle = "#6e6b6a"; g.fillRect(411, 310, 16, 1); g.fillRect(411, 313, 14, 1);
  roca(g, 80, 350, 60, 26, "#6e6b6a");
  persona(g, 290, 326, 130, RUYRA); persona(g, 480, 322, 128, BERTRANA);
  llum(g, 420, 190, 260, "rgba(255,210,140,A)", .2);
  acaba(g, W, H, 340, 180, .58, 22);
}
ESCENES.costa = { nom: "La platja de Blanes", sub: "Costa Brava, a trenc d'alba", fulla: "costa", pinta: pintaBlanes, flames: [[420, 170, 60]],
  zones: [ { tipus: "document", id: "campanar", r: [398, 304, 44, 32] }, zp("ruyra", 290, 326, 130), zp("bertrana", 480, 322, 128), { tipus: "document", id: "barca", r: [108, 262, 126, 34] },
    { tipus: "detall", id: "xarxes", r: [558, 208, 80, 86] }, { tipus: "detall", id: "poble", r: [468, 82, 172, 110] }, { tipus: "detall", id: "palomera", r: [0, 96, 160, 140] }, { tipus: "detall", id: "mar", r: [330, 150, 130, 70] },
    { tipus: "sortida", id: "sortida", r: [0, 300, 50, 60] } ] };

/* =================== MALLORCA =================== */
function pintaMallorca(g) {
  const W = 640, H = 360;
  cel(g, W, 210, ["#6a8ea0", "#9cb8c2", "#f1e0b8", "#f6e38c"]); nuvol(g, 440, 50, 220, "rgba(251,243,218,.6)"); llum(g, 560, 70, 200, "rgba(255,230,160,A)", .5);
  serra(g, W, 150, 70, "#6a8ea0", 3, 260); serra(g, W, 178, 50, "#55788a", 6, 260);
  // la mar i el penya-segat amb el pi
  g.fillStyle = "#44667c"; g.fillRect(0, 176, 190, 40); for (let i = 0; i < 24; i++) { g.fillStyle = "rgba(251,243,218,.4)"; g.fillRect(rnd(i, 1) * 180, 180 + rnd(i, 2) * 30, 8 + rnd(i, 3) * 14, 1); }
  poly(g, [[0, 150], [60, 140], [104, 152], [120, 190], [110, 226], [0, 226]], "#93724c"); poly(g, [[60, 140], [104, 152], [120, 190], [96, 186], [80, 160]], "#775a3c"); pi(g, 74, 146, 96, "#33523c");
  serra(g, W, 214, 26, "#4c7050", 8, 300);
  let gr = g.createLinearGradient(0, 224, 0, H); gr.addColorStop(0, "#96603e"); gr.addColorStop(1, "#c98a5e"); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 228); g.quadraticCurveTo(320, 216, 640, 230); g.lineTo(640, H); g.lineTo(0, H); g.fill();
  taques(g, 0, 226, W, 134, 1500, "rgba(246,227,140,.14)", "rgba(80,30,10,.16)", 4); taques(g, 0, 226, W, 134, 500, "rgba(157,181,138,.3)", "rgba(111,144,104,.25)", 7);
  // possessió
  poly(g, [[452, 250], [452, 138], [640, 128], [640, 250]], gradX(g, 452, 700, "#d8b88a", .2)); poly(g, [[442, 142], [640, 118], [640, 130], [452, 150]], "#a8402c"); for (let x = 452; x < 640; x += 8) { g.fillStyle = "rgba(60,20,10,.3)"; g.fillRect(x, 140 - (x - 452) * .1, 1, 9); }
  taques(g, 452, 150, 188, 100, 240, "rgba(110,80,50,.2)", "rgba(255,240,210,.18)", 5);
  g.fillStyle = "#2a1e18"; g.beginPath(); g.moveTo(560, 250); g.lineTo(560, 196); g.arc(586, 196, 26, Math.PI, 0); g.lineTo(612, 250); g.fill(); g.strokeStyle = "#b08d5e"; g.lineWidth = 5; g.beginPath(); g.arc(586, 196, 28, Math.PI, 0); g.stroke();
  [[476, 166], [520, 163]].forEach(([x, y]) => { g.fillStyle = "#33523c"; g.fillRect(x, y, 22, 30); g.fillStyle = "#22382b"; for (let j = 3; j < 30; j += 5) g.fillRect(x, y + j, 22, 1); g.fillRect(x + 10, y, 2, 30); });
  // filosa (roda de filar) a la porta
  g.strokeStyle = "#3a2a20"; g.lineWidth = 2; g.beginPath(); g.arc(534, 232, 13, 0, 7); g.stroke(); g.lineWidth = 1; for (let a = 0; a < 6.28; a += .785) { g.beginPath(); g.moveTo(534, 232); g.lineTo(534 + Math.cos(a) * 13, 232 + Math.sin(a) * 13); g.stroke(); } g.fillStyle = "#3a2a20"; g.fillRect(520, 244, 34, 4); g.fillRect(522, 248, 3, 10); g.fillRect(549, 248, 3, 10); g.fillRect(551, 222, 2, 24); g.fillStyle = "#e8e2d6"; el(g, 552, 220, 3, 5, "#e8e2d6");
  // marges i oliveres
  paretSeca(g, 0, 452, 262, 16, 2); poly(g, [[262, 240], [282, 239], [284, 246], [264, 247]], "#e0c595"); g.fillStyle = "#832c22"; g.fillRect(265, 241, 14, 2);
  olivera(g, 392, 250, 96); olivera(g, 176, 252, 110); paretSeca(g, 0, 200, 318, 14, 6); olivera(g, 40, 352, 150); olivera(g, 610, 356, 120);
  poly(g, [[404, 182], [420, 178], [424, 190], [407, 194]], "#fbf3da"); poly(g, [[404, 182], [420, 178], [420, 180], [405, 184]], "#e0c595"); g.fillStyle = "#3a2a20"; [0, 1, 2].forEach(i => g.fillRect(408, 184 + i * 2.4, 10 - i * 2, .9)); g.strokeStyle = "#4a3a2c"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(398, 190); g.lineTo(412, 186); g.stroke();
  roca(g, 398, 336, 34, 14, "#96928e"); poly(g, [[384, 323], [398, 320], [399, 327], [385, 330]], "#e8dcc4"); poly(g, [[398, 320], [412, 322], [411, 329], [399, 327]], "#f1e0b8"); g.fillStyle = "#5e1f1a"; g.fillRect(397, 320, 2, 8); g.fillStyle = "#6e6b6a"; g.fillRect(387, 323, 9, .8); g.fillRect(387, 325, 8, .8); g.fillRect(401, 323, 8, .8); g.fillRect(401, 325, 7, .8);
  persona(g, 100, 316, 118, COSTA); persona(g, 232, 306, 116, GALMES); persona(g, 334, 330, 132, ALCOVER); persona(g, 452, 318, 124, ALOMAR);
  llum(g, 480, 150, 300, "rgba(255,210,130,A)", .2);
  acaba(g, W, H, 320, 180, .55, 22);
}
ESCENES.mallorca = { nom: "Una possessió de Mallorca", sub: "Tarda daurada vora la Serra", fulla: "mallorca", pinta: pintaMallorca, flames: [],
  zones: [ { tipus: "document", id: "escola", r: [258, 236, 30, 14] }, { tipus: "document", id: "quadernAlcover", r: [380, 314, 36, 22] }, { tipus: "document", id: "estrofaVent", r: [398, 172, 30, 26] }, { tipus: "document", id: "balanguera", r: [516, 214, 40, 46] }, zp("costa", 100, 316, 118), zp("galmes", 232, 306, 116), zp("alcover", 334, 330, 132), zp("alomar", 452, 318, 124),
    { tipus: "document", id: "pi", r: [36, 50, 80, 100] }, { tipus: "detall", id: "possessio", r: [452, 118, 188, 132] }, { tipus: "detall", id: "serra", r: [200, 90, 240, 60] }, { tipus: "detall", id: "oliveres", r: [130, 150, 90, 90] },
    { tipus: "sortida", id: "sortida", r: [570, 300, 70, 60] } ] };
