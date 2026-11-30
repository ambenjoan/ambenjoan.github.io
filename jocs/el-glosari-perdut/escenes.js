/* ESCENES.JS — PART II: NOUCENTISME. Cada lloc és un dibuix (pinta) i unes zones on es pot fer clic.
   Zones: r = [x, y, amplada, alçada] sobre una imatge de 640 x 360.
   tipus: "persona" (id de C.npcs), "document" (id de C.objectes), "detall" (id de C.detalls), "sortida". */
"use strict";
const ESCENES = {};

/* ---------- Personatges de la Part II ---------- */
const DORS = { abric: "#2b2a2c", pantalo: "#2b2a2c", cabell: "#1c1512", bigoti: "#1c1512", corbata: "#832c22", llarg: true, paper: true };
const FABRA = { abric: "#3a3440", pantalo: "#2b2a2c", cabell: "#96928e", barba: "#96928e", ulleres: true, corbata: "#1c1512" };
const RIBA = { abric: "#44586a", pantalo: "#2e3a46", cabell: "#3a2a20", corbata: "#1f2f40", llibret: true, pell: "#e0b08a" };
const GUERAU = { abric: "#4a3626", pantalo: "#3a2a20", cabell: "#2a1e18", bigoti: "#2a1e18", barret: "bombi", cbarret: "#2a1e18", llarg: true, corbata: "#33523c" };
const CARNER = { abric: "#1f2f40", pantalo: "#1c1a1c", cabell: "#2a1e18", corbata: "#a8402c", llarg: true, pell: "#e6b48c" };
const LOPEZPICO = { abric: "#3a3a2c", pantalo: "#2b2a2c", cabell: "#1c1512", ulleres: true, paper: true, corbata: "#1c1512" };
const FOLCH = { abric: "#5e4530", pantalo: "#3a2a20", cabell: "#3a2a20", bigoti: "#3a2a20", corbata: "#a8402c" };
const MAILLOL = { abric: "#d8ccb2", pantalo: "#6e6b6a", cabell: "#c2bdb4", barba: "#c2bdb4", barret: "canotier", cbarret: "#e0c595", corbata: "#d8ccb2", pell: "#c99470" };
const PRAT = { abric: "#1c1a1c", pantalo: "#1c1a1c", cabell: "#2a1e18", bigoti: "#2a1e18", barba: "#2a1e18", llarg: true, corbata: "#181210" };
const BENPLANTADA = { abric: "#efe6d4", pantalo: "#efe6d4", faldilla: true, cabell: "#3a2a20", monyo: true, camisa: "#fbf3da", corbata: "#c9a877", pell: "#e6ba96" };
const NEN1 = { abric: "#832c22", pantalo: "#2b2a2c", cabell: "#5e4530", corbata: "#e8dcc4", pell: "#e6ba96" };
const NEN2 = { abric: "#44667c", pantalo: "#44667c", faldilla: true, cabell: "#3a2a20", camisa: "#fbf3da", corbata: "#44667c", pell: "#e6ba96" };

/* Peces comunes d'aquesta part */
function finestral(g, x, y, w, h, cels) {
  g.fillStyle = "#e0d6c0"; g.fillRect(x - 5, y - 5, w + 10, h + 10);
  const gr = g.createLinearGradient(0, y, 0, y + h); cels.forEach((c, i) => gr.addColorStop(i / (cels.length - 1), c)); g.fillStyle = gr; g.fillRect(x, y, w, h);
  g.fillStyle = "#e0d6c0"; g.fillRect(x + w / 2 - 2, y, 4, h); for (let j = 1; j < 3; j++) g.fillRect(x, y + j * h / 3 - 1.5, w, 3);
  llum(g, x + w / 2, y + h / 2, w * 1.1, "rgba(255,245,215,A)", .1);
}
function prestatgeria(g, x, y, w, h, s) {
  g.fillStyle = "#2a1e18"; g.fillRect(x, y, w, h); g.fillStyle = "#3a2a20"; g.fillRect(x - 3, y - 4, w + 6, 5);
  for (let yy = y + 4; yy < y + h - 12; yy += 22) {
    for (let xx = x + 3; xx < x + w - 3;) { const bw = 3 + rnd(xx, yy + s) * 4, bh = 14 + rnd(xx, yy) * 5;
      g.fillStyle = ["#5e1f1a", "#1f2f40", "#22382b", "#6b4a14", "#3a2a20", "#e0c595", "#832c22"][Math.floor(rnd(xx + s, yy) * 7)]; g.fillRect(xx, yy + 18 - bh, bw, bh);
      if (rnd(xx, yy + 3) > .6) { g.fillStyle = "#c49a2c"; g.fillRect(xx, yy + 18 - bh + 3, bw, 1); } xx += bw + .5; }
    g.fillStyle = "#4a3626"; g.fillRect(x, yy + 18, w, 3);
  }
}
function escriptori(g, x, y, w) {
  el(g, x + w / 2, y + 46, w * .55, 6, "rgba(0,0,0,.4)"); g.fillStyle = "#3a2a20"; g.fillRect(x + 4, y + 8, 6, 38); g.fillRect(x + w - 10, y + 8, 6, 38);
  poly(g, [[x - 4, y], [x + w + 4, y], [x + w, y + 10], [x, y + 10]], gradX(g, x, x + w, "#5e4530", .25)); g.fillStyle = "#33523c"; g.fillRect(x + 6, y - 1, w - 12, 3);
}
function laminaGreen(g, x, y) { g.fillStyle = "#c49a2c"; g.fillRect(x - 1, y - 14, 2, 14); g.fillRect(x - 6, y - 1, 12, 2); el(g, x, y - 16, 9, 5, "#22382b"); el(g, x, y - 15, 8, 3, "#33523c"); llum(g, x, y - 8, 40, "rgba(255,220,140,A)", .5); }

/* =================== 1 · LA VEU DE CATALUNYA =================== */
function pintaVeu(g) {
  const W = 640, H = 360, T = 236;
  cel(g, W, T, ["#3a4a3a", "#4c5a46", "#5a6650"]); taques(g, 0, 0, W, T, 1800, "rgba(220,230,200,.05)", "rgba(10,20,10,.08)", 2);
  g.fillStyle = "#e0d6c0"; g.fillRect(0, 0, W, 14); g.fillStyle = "#c2bdb4"; g.fillRect(0, 14, W, 3);
  finestral(g, 150, 46, 70, 128, ["#7f9fb0", "#a8c0cc"]); finestral(g, 270, 46, 70, 128, ["#7f9fb0", "#a8c0cc"]);
  // façana de davant a través del vidre
  [[156, 120, 26], [190, 104, 24], [276, 112, 30], [312, 98, 22]].forEach(([x, y, w]) => { g.fillStyle = "#b0a58e"; g.fillRect(x, y, w, 174 - y); g.fillStyle = "#6e6b6a"; for (let j = y + 8; j < 170; j += 14) g.fillRect(x + 4, j, w - 8, 6); });
  // prestatgeria amb llibres i dibuix
  prestatgeria(g, 16, 40, 108, 188, 3);
  g.fillStyle = "#e8e2d6"; g.fillRect(380, 64, 50, 62); g.strokeStyle = "#2a1e18"; g.lineWidth = 1; g.strokeRect(380, 64, 50, 62); g.fillStyle = "#c49a2c"; g.fillRect(376, 60, 58, 3);
  g.strokeStyle = "#3a2a20"; g.beginPath(); g.arc(405, 88, 10, 0, 7); g.moveTo(395, 112); g.quadraticCurveTo(405, 96, 415, 112); g.stroke(); g.fillStyle = "#3a2a20"; g.font = "italic 6px Georgia"; g.fillText("O. de R.", 410, 122);
  // vidriera de la impremta
  g.fillStyle = "#2a1e18"; g.fillRect(452, 30, 188, 200); g.fillStyle = "rgba(156,184,194,.25)"; g.fillRect(458, 36, 176, 150);
  for (let x = 458; x < 634; x += 44) { g.fillStyle = "#2a1e18"; g.fillRect(x, 36, 3, 150); }
  g.fillStyle = "#4a484a"; g.fillRect(476, 120, 130, 60); el(g, 500, 120, 18, 18, "#6e6b6a"); el(g, 556, 120, 18, 18, "#6e6b6a"); el(g, 500, 120, 6, 6, "#2b2a2c"); el(g, 556, 120, 6, 6, "#2b2a2c");
  g.fillStyle = "#f1e9d8"; poly(g, [[518, 112], [540, 112], [586, 150], [560, 152]], "#f1e9d8"); g.fillStyle = "#2b2a2c"; g.fillRect(470, 176, 140, 6);
  g.fillStyle = "#c49a2c"; g.font = "bold 9px Georgia"; g.fillText("IMPREMTA", 512, 54);
  // sòcol de fusta i terra
  g.fillStyle = "#3a2a20"; g.fillRect(0, 200, 452, 36); for (let x = 0; x < 452; x += 46) { g.strokeStyle = "#2a1e18"; g.strokeRect(x + 4, 204, 38, 28); }
  terraPersp(g, W, T, H, "#4a3626", "#775a3c", 320, 14);
  // escriptoris amb màquina d'escriure i diaris
  escriptori(g, 140, 262, 150);
  g.fillStyle = "#181210"; g.fillRect(170, 246, 34, 16); g.fillStyle = "#2b2a2c"; g.fillRect(172, 238, 30, 9); g.fillStyle = "#f1e9d8"; g.fillRect(178, 228, 18, 12);
  poly(g, [[222, 254], [262, 252], [266, 262], [226, 264]], "#e8e2d6"); g.fillStyle = "#3a2a20"; for (let i = 0; i < 4; i++) g.fillRect(228, 255 + i * 2, 30 - i * 3, .8); g.fillStyle = "#1c1512"; g.font = "bold 4px Georgia"; g.fillText("LA VEU", 232, 255);
  [[110, 300], [570, 300]].forEach(([x, y]) => { for (let i = 0; i < 6; i++) { poly(g, [[x - 18, y - i * 4], [x + 18, y - i * 4 - 1], [x + 18, y - i * 4 + 3], [x - 18, y - i * 4 + 4]], i % 2 ? "#e8e2d6" : "#d8ccb2"); } });
  laminaGreen(g, 270, 258);
  persona(g, 380, 320, 136, DORS);
  llum(g, 240, 110, 220, "rgba(255,245,220,A)", .08);
  acaba(g, W, H, 300, 170, .7, 24);
}
ESCENES.veu = { nom: "La Veu de Catalunya", sub: "Barcelona, primavera de 1914", pinta: pintaVeu, flames: [[270, 250, 30]],
  zones: [ { tipus: "document", id: "glosari", r: [220, 248, 50, 20] }, { tipus: "document", id: "nacionalitat", r: [16, 40, 108, 120] }, { tipus: "document", id: "octavi", r: [376, 58, 58, 70] },
    zp("dors", 380, 320, 136), { tipus: "detall", id: "rotativa", r: [452, 30, 188, 200] }, { tipus: "detall", id: "finestraVeu", r: [145, 41, 200, 138] },
    { tipus: "sortida", id: "sortida", r: [0, 300, 60, 60] } ] };

/* =================== 2 · INSTITUT D'ESTUDIS CATALANS =================== */
function pintaIEC(g) {
  const W = 640, H = 360, T = 240;
  cel(g, W, T, ["#5e4530", "#775a3c", "#6b4a30"]); taques(g, 0, 0, W, T, 1600, "rgba(255,230,180,.05)", "rgba(20,10,0,.08)", 5);
  // finestral gòtic al fons
  g.fillStyle = "#c2bdb4"; g.beginPath(); g.moveTo(262, 196); g.lineTo(262, 92); g.quadraticCurveTo(262, 40, 320, 30); g.quadraticCurveTo(378, 40, 378, 92); g.lineTo(378, 196); g.fill();
  g.save(); g.beginPath(); g.moveTo(270, 190); g.lineTo(270, 94); g.quadraticCurveTo(270, 48, 320, 38); g.quadraticCurveTo(370, 48, 370, 94); g.lineTo(370, 190); g.clip();
  cel(g, W, 200, ["#6a8ea0", "#9cb8c2"]); g.fillStyle = "#93846a"; g.fillRect(270, 120, 100, 80); for (let x = 276; x < 370; x += 18) { g.fillStyle = "#6e6b6a"; g.beginPath(); g.moveTo(x, 190); g.lineTo(x, 140); g.arc(x + 7, 140, 7, Math.PI, 0); g.lineTo(x + 14, 190); g.fill(); }
  g.restore(); g.fillStyle = "#c2bdb4"; g.fillRect(318, 40, 4, 156); g.fillRect(270, 110, 100, 3);
  llum(g, 320, 110, 150, "rgba(255,245,215,A)", .1);
  // prestatgeries altes
  prestatgeria(g, 8, 20, 232, 214, 7); prestatgeria(g, 400, 20, 232, 214, 11);
  // escala de biblioteca
  g.strokeStyle = "#3a2a20"; g.lineWidth = 3; g.beginPath(); g.moveTo(560, 236); g.lineTo(590, 30); g.moveTo(586, 236); g.lineTo(614, 30); g.stroke(); g.lineWidth = 2; for (let y = 50; y < 230; y += 18) { g.beginPath(); g.moveTo(590 - (y - 30) * .146, y); g.lineTo(614 - (y - 30) * .137, y); g.stroke(); }
  terraPersp(g, W, T, H, "#5e4530", "#93724c", 320, 14);
  // fitxer
  poly(g, [[478, 300], [478, 236], [552, 236], [552, 300]], gradX(g, 478, 552, "#6b4a30", .2)); for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { g.strokeStyle = "#2a1e18"; g.lineWidth = 1; g.strokeRect(482 + i * 23, 240 + j * 15, 20, 12); g.fillStyle = "#c49a2c"; g.fillRect(490 + i * 23, 245 + j * 15, 4, 2); }
  g.fillStyle = "#e8e2d6"; g.fillRect(500, 228, 20, 8);
  // taula llarga amb llums verds
  escriptori(g, 120, 270, 330); laminaGreen(g, 190, 266); laminaGreen(g, 390, 266);
  poly(g, [[146, 262], [176, 260], [178, 268], [148, 270]], "#f1e9d8"); g.fillStyle = "#832c22"; g.fillRect(150, 262, 22, 3);
  for (let i = 0; i < 4; i++) poly(g, [[300 + i * 3, 266 - i * 2], [336 + i * 3, 264 - i * 2], [337 + i * 3, 268 - i * 2], [301 + i * 3, 270 - i * 2]], i % 2 ? "#f1e9d8" : "#e8dcc4");
  g.fillStyle = "#3a2a20"; for (let i = 0; i < 3; i++) g.fillRect(306, 258 - i * 2 + 4, 24, .8);
  poly(g, [[228, 262], [258, 260], [258, 268], [228, 270]], "#1f2f40"); g.fillStyle = "#e0c595"; g.fillRect(230, 262, 26, 1);
  persona(g, 100, 334, 128, FABRA); persona(g, 440, 316, 120, RIBA);
  acaba(g, W, H, 320, 170, .72, 24);
}
ESCENES.iec = { nom: "Institut d'Estudis Catalans", sub: "Barcelona, 1914", fulla: "iec", pinta: pintaIEC, flames: [[190, 258, 36], [390, 258, 36]],
  zones: [ { tipus: "document", id: "normes", r: [144, 256, 36, 18] }, { tipus: "document", id: "odissea", r: [298, 254, 44, 18] }, { tipus: "document", id: "bernatmetge", r: [226, 256, 34, 16] },
    zp("fabra", 100, 334, 128), zp("riba", 440, 316, 120), { tipus: "detall", id: "prestatges", r: [8, 20, 232, 150] }, { tipus: "detall", id: "fitxer", r: [476, 228, 78, 72] },
    { tipus: "detall", id: "columnes", r: [262, 30, 116, 166] }, { tipus: "sortida", id: "sortida", r: [580, 300, 60, 60] } ] };

/* =================== 3 · EL MONTSENY =================== */
function pintaMontseny(g) {
  const W = 640, H = 360;
  cel(g, W, 200, ["#6a8ea0", "#9cb8c2", "#e8eef0"]); nuvol(g, 160, 50, 220, "rgba(251,243,218,.7)"); nuvol(g, 470, 70, 200, "rgba(251,243,218,.6)");
  // els cims amb reflexos d'ametista
  serra(g, W, 140, 70, "#6a5a7c", 2, 260); serra(g, W, 140, 70, "rgba(156,120,170,.25)", 2.3, 260); serra(g, W, 172, 50, "#4c5a6a", 5, 260);
  serra(g, W, 200, 34, "#33523c", 8, 280);
  for (let i = 0; i < 40; i++) capcada(g, rnd(i, 1) * W, 196 + rnd(i, 2) * 26, 10 + rnd(i, 3) * 8, i % 3 ? "#33523c" : "#4c7050", i);
  // Viladrau a la vall
  [[90, 214], [110, 210], [128, 216]].forEach(([x, y], i) => { g.fillStyle = i % 2 ? "#e0d6c0" : "#d8ccb2"; g.fillRect(x, y, 16, 12); poly(g, [[x - 2, y], [x + 8, y - 6], [x + 18, y]], "#a8402c"); });
  g.fillStyle = "#d8ccb2"; g.fillRect(112, 194, 6, 18); poly(g, [[110, 194], [115, 186], [120, 194]], "#a8402c");
  // prat i camí
  let gr = g.createLinearGradient(0, 230, 0, H); gr.addColorStop(0, "#6f9068"); gr.addColorStop(1, "#4c7050"); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 240); g.quadraticCurveTo(320, 222, 640, 236); g.lineTo(640, H); g.lineTo(0, H); g.fill();
  taques(g, 0, 230, W, 130, 1600, "rgba(157,181,138,.4)", "rgba(34,56,43,.3)", 3);
  for (let i = 0; i < 60; i++) { g.fillStyle = ["#e8e2d6", "#e6c552", "#96628e"][i % 3]; g.fillRect(rnd(i, 7) * W, 250 + rnd(i, 8) * 100, 2, 2); }
  poly(g, [[250, 360], [330, 300], [380, 250], [396, 250], [362, 300], [300, 360]], "#c9a877");
  // fageda en primer terme i font amb banc
  [[40, 330, 190], [600, 340, 170]].forEach(([x, y, h]) => { g.fillStyle = "#96928e"; g.fillRect(x - h * .03, y - h * .62, h * .06, h * .62); g.fillStyle = "#6e6b6a"; g.fillRect(x + h * .01, y - h * .62, h * .02, h * .62); capcada(g, x - h * .14, y - h * .6, h * .26, "#4c7050", x); capcada(g, x + h * .16, y - h * .66, h * .26, "#55784c", x + 2); capcada(g, x, y - h * .82, h * .26, "#6f9068", x + 5); });
  g.fillStyle = "#96928e"; g.fillRect(470, 262, 46, 30); g.fillStyle = "#b0a58e"; g.fillRect(466, 258, 54, 6); g.fillStyle = "#6e6b6a"; g.fillRect(490, 270, 6, 6); g.fillStyle = "#9cb8c2"; g.fillRect(492, 276, 2, 16); el(g, 493, 296, 12, 3, "#6a8ea0");
  g.fillStyle = "#5e4530"; g.fillRect(520, 288, 56, 6); g.fillRect(524, 294, 4, 10); g.fillRect(568, 294, 4, 10); g.fillRect(520, 274, 56, 4);
  poly(g, [[538, 284], [556, 283], [557, 288], [539, 289]], "#e0c595"); g.fillStyle = "#3a2a20"; g.fillRect(541, 285, 12, .8);
  // el gorg: aigua fosca entre roques, amb un full a la vora
  el(g, 126, 338, 54, 15, "#5e5a52"); el(g, 126, 337, 48, 12, "#121c20"); el(g, 118, 334, 22, 3, "rgba(156,184,194,.25)"); el(g, 140, 340, 10, 1.5, "rgba(156,184,194,.3)");
  roca(g, 80, 336, 24, 14, "#6e6b6a"); roca(g, 172, 340, 22, 12, "#6e6b6a"); roca(g, 98, 322, 26, 12, "#96928e");
  poly(g, [[90, 314], [106, 312], [108, 320], [92, 322]], "#f1e9d8"); g.fillStyle = "#3a2a20"; for (let i = 0; i < 3; i++) g.fillRect(93, 315 + i * 2, 11 - i * 2, .8);
  poly(g, [[468, 252], [482, 251], [483, 258], [469, 259]], "#f1e9d8"); g.fillStyle = "#3a2a20"; for (let i = 0; i < 3; i++) g.fillRect(470, 253 + i * 2, 10 - i * 2, .8);
  roca(g, 210, 320, 70, 34, "#96928e"); poly(g, [[196, 290], [222, 287], [224, 296], [198, 298]], "#5e3a6a"); g.fillStyle = "#c49a2c"; g.fillRect(200, 290, 20, 1.5);
  persona(g, 340, 314, 128, GUERAU);
  llum(g, 420, 60, 300, "rgba(255,240,200,A)", .16);
  acaba(g, W, H, 320, 180, .5, 22);
}
ESCENES.montseny = { nom: "El Montseny", sub: "Prop de Viladrau, un matí de 1914", fulla: "montseny", pinta: pintaMontseny, flames: [],
  zones: [ { tipus: "document", id: "ametistes", r: [192, 282, 36, 20] }, { tipus: "document", id: "excursio", r: [534, 278, 26, 14] }, { tipus: "document", id: "gorg", r: [86, 308, 26, 18] }, { tipus: "document", id: "alquimies", r: [464, 246, 22, 16] }, zp("guerau", 340, 314, 128),
    { tipus: "detall", id: "cims", r: [180, 70, 300, 110] }, { tipus: "detall", id: "poble", r: [84, 184, 66, 46] }, { tipus: "detall", id: "font", r: [464, 254, 58, 46] }, { tipus: "detall", id: "gorgNegre", r: [72, 324, 108, 28] },
    { tipus: "sortida", id: "sortida", r: [270, 320, 60, 40] } ] };

/* =================== 4 · UN CONCERT A BARCELONA =================== */
function pintaConcert(g) {
  const W = 640, H = 360, T = 210;
  cel(g, W, T, ["#2a1a1c", "#47282a", "#5e2a24"]); taques(g, 0, 0, W, T, 1500, "rgba(255,200,150,.04)", "rgba(10,0,0,.1)", 4);
  // pilastres i cortinatges
  [0, 560].forEach(x => { g.fillStyle = "#832c22"; g.fillRect(x, 0, 80, T + 30); for (let i = 0; i < 80; i += 10) { g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(x + i + 6, 0, 4, T + 30); } g.fillStyle = "#c49a2c"; g.fillRect(x, 0, 80, 6); });
  [96, 544].forEach(x => { g.fillStyle = "#e0d6c0"; g.fillRect(x - 8, 0, 16, T); g.fillStyle = "#c2bdb4"; g.fillRect(x + 4, 0, 4, T); g.fillStyle = "#c49a2c"; g.fillRect(x - 12, 40, 24, 6); });
  // escenari amb orquestra i piano de cua
  poly(g, [[110, 190], [530, 190], [546, 214], [94, 214]], gradX(g, 94, 546, "#6b4a30", .2)); g.fillStyle = "#3a2a20"; g.fillRect(94, 214, 452, 8);
  g.fillStyle = "#e0d6c0"; g.beginPath(); g.moveTo(130, 190); g.lineTo(130, 80); g.quadraticCurveTo(320, 10, 510, 80); g.lineTo(510, 190); g.lineTo(500, 190); g.lineTo(500, 84); g.quadraticCurveTo(320, 22, 140, 84); g.lineTo(140, 190); g.fill();
  poly(g, [[250, 172], [330, 170], [356, 186], [262, 190]], "#181210"); g.fillStyle = "#181210"; g.fillRect(266, 188, 3, 10); g.fillRect(340, 186, 3, 10); poly(g, [[252, 172], [330, 170], [318, 146]], "#120c0a"); g.strokeStyle = "#3a2a20"; g.lineWidth = 1; g.beginPath(); g.moveTo(330, 170); g.lineTo(318, 146); g.stroke();
  for (let i = 0; i < 9; i++) { const x = 160 + i * 34 + (i > 3 ? 70 : 0); if (x > 500) continue; persona(g, x, 196, 46, { abric: "#181210", pantalo: "#181210", cabell: "#2a1e18", camisa: "#f1e9d8", corbata: "#181210" }); g.strokeStyle = "#6b4a14"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - 6, 170); g.lineTo(x + 6, 164); g.stroke(); }
  g.fillStyle = "#181210"; g.fillRect(318, 150, 3, 40);
  // aranya de llum
  g.strokeStyle = "#c49a2c"; g.lineWidth = 1; g.beginPath(); g.moveTo(320, 0); g.lineTo(320, 30); g.stroke(); el(g, 320, 40, 40, 8, "rgba(196,154,44,.8)");
  for (let i = -4; i <= 4; i++) { g.fillStyle = "#fbf3da"; g.fillRect(318 + i * 9, 40, 3, 4); llum(g, 320 + i * 9, 42, 20, "rgba(255,220,150,A)", .5); g.fillStyle = "rgba(220,235,240,.8)"; g.fillRect(319 + i * 9, 46, 1.5, 8); }
  llum(g, 320, 60, 220, "rgba(255,210,140,A)", .22);
  // platea: files de cadires i públic d'esquena
  let gr = g.createLinearGradient(0, T, 0, H); gr.addColorStop(0, "#47282a"); gr.addColorStop(1, "#6e3a2a"); g.fillStyle = gr; g.fillRect(0, T + 12, W, H - T);
  for (let f = 0; f < 3; f++) { const y = 236 + f * 22, s = 1 + f * .14;
    for (let x = 60 + f * 8; x < 600; x += 28 * s) { if (Math.abs(x - 320) < 34) continue;
      g.fillStyle = "#3a2a20"; g.fillRect(x - 9 * s, y, 18 * s, 14 * s); g.fillStyle = "#832c22"; g.fillRect(x - 8 * s, y + 1, 16 * s, 6 * s);
      if (rnd(x, f) > .25) { const c = ["#181210", "#2b2a2c", "#1f2f40", "#5e1f1a"][Math.floor(rnd(x, f + 1) * 4)]; el(g, x, y - 4 * s, 7 * s, 8 * s, c); el(g, x, y - 15 * s, 4.5 * s, 5 * s, rnd(x, f + 4) > .5 ? "#2a1e18" : "#5e4530"); if (rnd(x, f + 2) > .7) el(g, x, y - 19 * s, 7 * s, 2 * s, "#181210"); } } }
  // primer terme: cadires buides amb el llibre i el programa
  const cadira = (x, y) => { g.fillStyle = "#3a2a20"; g.fillRect(x - 14, y - 34, 28, 30); g.fillStyle = "#832c22"; g.fillRect(x - 12, y - 32, 24, 14); g.fillStyle = "#5e1f1a"; g.fillRect(x - 13, y - 8, 26, 8); g.fillStyle = "#2a1e18"; g.fillRect(x - 12, y, 3, 14); g.fillRect(x + 9, y, 3, 14); };
  cadira(232, 318); cadira(84, 318);
  poly(g, [[222, 306], [242, 304], [244, 311], [224, 313]], "#22382b"); g.fillStyle = "#c49a2c"; g.fillRect(226, 306, 14, 1);
  poly(g, [[74, 306], [92, 305], [93, 311], [75, 312]], "#e0c595"); g.fillStyle = "#3a2a20"; g.fillRect(77, 307, 12, .8);
  poly(g, [[392, 344], [414, 340], [418, 348], [396, 352]], "#f1e9d8"); g.fillStyle = "#3a2a20"; g.fillRect(398, 344, 14, .8); g.fillRect(398, 346.5, 10, .8);
  poly(g, [[576, 346], [598, 344], [600, 352], [578, 354]], "#e6c552"); g.fillStyle = "#a8402c"; g.fillRect(580, 346, 16, 3);
  persona(g, 160, 330, 124, LOPEZPICO); persona(g, 330, 334, 132, CARNER); persona(g, 500, 330, 124, FOLCH);
  persona(g, 544, 336, 70, NEN1); persona(g, 462, 340, 64, NEN2);
  acaba(g, W, H, 320, 150, .72, 24);
}
ESCENES.concert = { nom: "Un concert a Barcelona", sub: "Un vespre de 1914", fulla: "concert", pinta: pintaConcert, flames: [[320, 44, 60]],
  zones: [ { tipus: "document", id: "cireres", r: [216, 298, 32, 18] }, { tipus: "document", id: "turment", r: [68, 298, 30, 18] }, { tipus: "document", id: "programa", r: [388, 336, 34, 20] },
    { tipus: "document", id: "patufet", r: [572, 338, 32, 20] }, zp("carner", 330, 334, 132), zp("lopezpico", 160, 330, 124), zp("folch", 500, 330, 124),
    { tipus: "detall", id: "orquestra", r: [140, 120, 360, 90] }, { tipus: "detall", id: "aranya", r: [270, 24, 100, 34] }, { tipus: "detall", id: "public", r: [380, 222, 170, 64] },
    { tipus: "sortida", id: "sortida", r: [0, 120, 70, 110] } ] };

/* =================== 5 · UNA PLATJA MEDITERRÀNIA =================== */
function pintaPlatja(g) {
  const W = 640, H = 360, HOR = 168;
  cel(g, W, HOR, ["#44667c", "#6a8ea0", "#9cb8c2", "#d8e4e6"]); nuvol(g, 420, 50, 200, "rgba(251,243,218,.55)"); llum(g, 540, 40, 160, "rgba(255,250,225,A)", .6);
  serra(g, W, HOR + 2, 34, "#6a8ea0", 6, HOR + 4); // Albera, lluny
  let gr = g.createLinearGradient(0, HOR, 0, 236); gr.addColorStop(0, "#44667c"); gr.addColorStop(1, "#2e475c"); g.fillStyle = gr; g.fillRect(0, HOR, W, 70);
  for (let i = 0; i < 120; i++) { const y = HOR + 2 + rnd(i, 1) * 64; g.fillStyle = `rgba(251,243,218,${.2 + rnd(i, 2) * .5})`; g.fillRect(rnd(i, 3) * W, y, 6 + (y - HOR) * .3, 1); }
  g.fillStyle = "#e8e2d6"; poly(g, [[430, HOR - 2], [444, HOR - 18], [446, HOR - 2]], "#e8e2d6"); g.fillStyle = "#3a2a20"; g.fillRect(426, HOR - 2, 24, 3);
  gr = g.createLinearGradient(0, 232, 0, H); gr.addColorStop(0, "#d8bb88"); gr.addColorStop(1, "#ecd6a8"); g.fillStyle = gr; g.fillRect(0, 232, W, H - 232);
  g.fillStyle = "rgba(251,243,218,.9)"; for (let x = 0; x < W; x += 3) g.fillRect(x, 231 + Math.sin(x * .07) * 2, 3, 2.5); taques(g, 0, 236, W, 124, 1400, "rgba(255,250,230,.15)", "rgba(120,90,50,.12)", 6);
  // casetes de banys a ratlles
  [[20, 174], [80, 170], [140, 176]].forEach(([x, y], k) => { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#fbf3da" : ["#2e475c", "#a8402c", "#33523c"][k]; g.fillRect(x + i * 8, y, 8, 66); } poly(g, [[x - 4, y], [x + 24, y - 16], [x + 52, y]], "#e8e2d6"); g.fillStyle = "#3a2a20"; g.fillRect(x + 18, y + 30, 12, 36); g.fillStyle = "rgba(0,0,0,.15)"; g.fillRect(x + 44, y, 4, 66); });
  g.fillStyle = "#f1e9d8"; g.fillRect(150, 196, 16, 11); g.fillStyle = "#44667c"; g.fillRect(152, 198, 12, 5); g.fillStyle = "#c49a2c"; g.fillRect(150, 196, 16, 1);
  // cadires de vímet
  const vimet = (x, y) => { g.fillStyle = "#c9a877"; g.beginPath(); g.ellipse(x, y - 30, 20, 26, 0, Math.PI, 0); g.fill(); g.fillRect(x - 20, y - 30, 40, 18); g.fillStyle = "#b08d5e"; for (let i = -18; i < 20; i += 4) g.fillRect(x + i, y - 52, 1, 40); g.fillStyle = "#93724c"; g.fillRect(x - 18, y - 12, 36, 12); el(g, x, y + 2, 22, 4, "rgba(80,50,20,.3)"); };
  vimet(250, 320); poly(g, [[238, 304], [258, 302], [260, 309], [240, 311]], "#5e1f1a"); g.fillStyle = "#e0c595"; g.fillRect(242, 304, 14, 1);
  // la Ben Plantada amb ombrel·la
  persona(g, 330, 318, 130, BENPLANTADA);
  g.strokeStyle = "#3a2a20"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(352, 250); g.lineTo(346, 196); g.stroke(); g.fillStyle = "#fbf3da"; g.beginPath(); g.ellipse(346, 196, 34, 14, -.15, Math.PI, 0); g.fill(); g.strokeStyle = "#d8ccb2"; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(346, 184); g.lineTo(346 + i * 10, 198); g.stroke(); }
  // bloc de pedra a mig esculpir i l'esbós petit
  el(g, 566, 330, 54, 7, "rgba(80,50,20,.35)"); g.fillStyle = "#6b4a30"; g.fillRect(522, 300, 90, 30);
  g.fillStyle = "#8a7a5e"; g.fillRect(528, 214, 80, 88); poly(g, [[528, 214], [540, 202], [616, 202], [608, 214]], "#a8987a"); poly(g, [[608, 214], [616, 202], [616, 290], [608, 302]], "#655843");
  g.fillStyle = "#c2b08a"; g.beginPath(); g.ellipse(556, 228, 10, 12, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(544, 242); g.quadraticCurveTo(556, 236, 572, 244); g.quadraticCurveTo(590, 262, 594, 296); g.lineTo(540, 300); g.quadraticCurveTo(536, 268, 544, 242); g.fill();
  g.fillStyle = "#b8a888"; g.beginPath(); g.ellipse(578, 282, 16, 12, -.3, 0, 7); g.fill(); g.fillStyle = "rgba(60,40,20,.35)"; g.fillRect(546, 250, 2, 40); g.fillRect(564, 240, 1.5, 14);
  for (let i = 0; i < 40; i++) { g.fillStyle = rnd(i, 7) > .5 ? "rgba(255,250,230,.35)" : "rgba(60,40,20,.25)"; g.fillRect(530 + rnd(i, 8) * 76, 206 + rnd(i, 9) * 94, 2, 1); }
  g.fillStyle = "#6b6258"; g.fillRect(596, 292, 8, 2); g.fillRect(592, 296, 14, 3);
  g.fillStyle = "#5e4530"; g.fillRect(420, 296, 36, 6); g.fillRect(424, 302, 4, 26); g.fillRect(448, 302, 4, 26);
  g.fillStyle = "#e8e2d6"; g.beginPath(); g.ellipse(438, 286, 7, 10, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(437, 274, 4, 4, 0, 0, 7); g.fill();
  persona(g, 486, 326, 128, MAILLOL);
  llum(g, 400, 120, 340, "rgba(255,245,210,A)", .14);
  acaba(g, W, H, 320, 170, .45, 22);
}
ESCENES.platja = { nom: "Una platja mediterrània", sub: "Catalunya Nord, estiu de 1914", fulla: "platja", pinta: pintaPlatja, flames: [],
  zones: [ { tipus: "document", id: "benplantadaLlibre", r: [234, 298, 30, 16] }, { tipus: "document", id: "mediterrania", r: [418, 262, 40, 40] }, { tipus: "document", id: "postal", r: [146, 192, 24, 18] },
    zp("benplantada", 330, 318, 130), zp("maillol", 486, 326, 128), { tipus: "detall", id: "mar", r: [180, 168, 220, 60] }, { tipus: "detall", id: "caseta", r: [16, 156, 128, 84] },
    { tipus: "detall", id: "escultura", r: [524, 194, 84, 136] }, { tipus: "sortida", id: "sortida", r: [0, 300, 60, 60] } ] };

/* =================== 6 · PALAU DE LA MANCOMUNITAT =================== */
function pintaMancomunitat(g) {
  const W = 640, H = 360, T = 236;
  cel(g, W, T, ["#93846a", "#b0a58e", "#a09478"]); taques(g, 0, 0, W, T, 2000, "rgba(255,245,220,.06)", "rgba(40,30,20,.08)", 8);
  for (let y = 10; y < T; y += 16) for (let x = (y / 16 % 2) * 20; x < W; x += 40) { g.strokeStyle = "rgba(60,50,40,.18)"; g.lineWidth = 1; g.strokeRect(x, y, 40, 16); }
  // arcada gòtica amb el pati al fons
  for (let i = 0; i < 3; i++) { const x = 150 + i * 90;
    g.fillStyle = "#3a4a3a"; g.beginPath(); g.moveTo(x, T - 40); g.lineTo(x, 90); g.quadraticCurveTo(x + 4, 52, x + 35, 40); g.quadraticCurveTo(x + 66, 52, x + 70, 90); g.lineTo(x + 70, T - 40); g.fill();
    g.save(); g.clip(); cel(g, W, 200, ["#9cb8c2", "#d8e4e6"]); capcada(g, x + 35, 150, 30, "#4c7050", i); for (let k = 0; k < 5; k++) el(g, x + 20 + k * 8, 140 + rnd(k, i) * 30, 2.5, 2.5, "#de8a5a"); g.fillStyle = "#b0a58e"; g.fillRect(x, 170, 70, 30); g.restore();
    g.fillStyle = "#d8ccb2"; g.fillRect(x - 6, 70, 6, T - 110); g.fillRect(x + 70, 70, 6, T - 110); g.fillStyle = "#e0d6c0"; g.fillRect(x - 9, 66, 12, 6); g.fillRect(x + 67, 66, 12, 6); }
  g.fillStyle = "#93846a"; g.fillRect(140, T - 40, 300, 40); g.fillStyle = "#c2bdb4"; g.fillRect(140, T - 42, 300, 4);
  // mapa de Catalunya amb carreteres
  g.fillStyle = "#5e4530"; g.fillRect(20, 50, 110, 120); g.fillStyle = "#e8dcc4"; g.fillRect(25, 55, 100, 110);
  poly(g, [[34, 70], [70, 62], [104, 68], [116, 84], [110, 104], [96, 124], [74, 146], [56, 158], [40, 150], [34, 120]], "#c9b48c");
  g.strokeStyle = "#a8402c"; g.lineWidth = 1; [[[60, 140], [86, 116], [104, 86]], [[60, 140], [52, 100], [50, 76]], [[86, 116], [70, 92], [52, 100]], [[86, 116], [100, 100], [110, 96]]].forEach(l => { g.beginPath(); l.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); });
  [[60, 140], [86, 116], [104, 86], [50, 76], [52, 100]].forEach(([x, y]) => el(g, x, y, 2, 2, "#1c1512"));
  // cartell
  g.fillStyle = "#f1e9d8"; g.fillRect(470, 54, 56, 80); g.fillStyle = "#1f2f40"; g.fillRect(470, 54, 56, 16); g.fillStyle = "#c49a2c"; g.fillRect(470, 126, 56, 8);
  g.fillStyle = "#f1e9d8"; g.font = "bold 5px Georgia"; g.fillText("MANCOMUNITAT", 473, 64); g.fillStyle = "#1c1512"; g.font = "5px Georgia"; ["Biblioteques", "Escoles", "Museus", "Carreteres"].forEach((t, i) => g.fillText(t, 476, 82 + i * 10));
  // escala d'honor
  g.fillStyle = "#7a6c56"; g.fillRect(540, 60, 100, T - 60);
  for (let i = 0; i < 11; i++) { const y = T - 16 - i * 15, x = 548 + i * 7; g.fillStyle = "#d8ccb2"; g.fillRect(x, y, 640 - x, 4); g.fillStyle = "#a09478"; g.fillRect(x, y + 4, 640 - x, 11); g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(x, y + 13, 640 - x, 2); }
  for (let i = 0; i < 10; i++) { const x = 552 + i * 7, y = T - 20 - i * 15; g.fillStyle = "#e0d6c0"; g.fillRect(x, y - 20, 3, 20); }
  g.strokeStyle = "#e0d6c0"; g.lineWidth = 4; g.beginPath(); g.moveTo(546, T - 42); g.lineTo(620, T - 192); g.stroke(); g.fillStyle = "#e0d6c0"; g.fillRect(538, T - 54, 14, 54); g.fillStyle = "#c49a2c"; el(g, 545, T - 58, 7, 5, "#c49a2c");
  terraPersp(g, W, T, H, "#93846a", "#c2b59a", 320, 12);
  // taula amb plànols
  escriptori(g, 150, 278, 150);
  poly(g, [[176, 270], [226, 266], [230, 278], [180, 282]], "#d8e4e6"); g.strokeStyle = "#2e475c"; g.lineWidth = .8; g.strokeRect(184, 270, 18, 8); g.strokeRect(206, 268, 16, 9);
  laminaGreen(g, 268, 274);
  persona(g, 380, 330, 136, PRAT);
  llum(g, 255, 140, 260, "rgba(255,245,220,A)", .12);
  acaba(g, W, H, 320, 170, .62, 24);
}
ESCENES.mancomunitat = { nom: "Palau de la Mancomunitat", sub: "Barcelona, 1914", fulla: "mancomunitat", pinta: pintaMancomunitat, flames: [[268, 266, 30]],
  zones: [ { tipus: "document", id: "cartellMancomunitat", r: [466, 50, 64, 88] }, { tipus: "document", id: "escolaBib", r: [172, 262, 62, 22] }, zp("prat", 380, 330, 136),
    { tipus: "detall", id: "columnes", r: [140, 40, 300, 156] }, { tipus: "detall", id: "mapaCarreteres", r: [20, 50, 110, 120] }, { tipus: "detall", id: "escala", r: [536, 60, 104, 176] },
    { tipus: "sortida", id: "sortida", r: [0, 290, 60, 70] } ] };
