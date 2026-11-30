/* MAPA.JS — mapa de viatge de Catalunya i Mallorca. (No cal tocar-lo.) */
"use strict";
/* ---------- Geografia (lon, lat) ---------- */
const MW = 700, MH = 620;
function proj(lon, lat) { return [(lon + 0.6) / 5.6 * MW, (42.9 - lat) / 4 * MH]; }
const COSTA_CAT = [[3.05, 42.9], [3.04, 42.7], [3.1, 42.52], [3.17, 42.43], [3.32, 42.32], [3.18, 42.26], [3.13, 42.12], [3.22, 41.95], [3.13, 41.85], [3.03, 41.78], [2.93, 41.72],
  [2.79, 41.67], [2.44, 41.54], [2.17, 41.38], [1.98, 41.27], [1.81, 41.23], [1.72, 41.22], [1.25, 41.11], [1.06, 41.07], [0.8, 40.88], [0.86, 40.72], [0.72, 40.58], [0.48, 40.54],
  [0.47, 40.47], [0.2, 40.2], [0.03, 39.98], [-0.2, 39.7], [-0.33, 39.47], [-0.25, 39.1], [-0.15, 38.9], [-0.6, 38.9], [-0.6, 42.9]];
const MALLORCA = [[2.35, 39.58], [2.38, 39.55], [2.53, 39.5], [2.65, 39.56], [2.79, 39.36], [3.05, 39.27], [3.27, 39.42], [3.48, 39.71], [3.4, 39.77], [3.15, 39.8], [3.21, 39.96], [3.03, 39.9], [2.7, 39.8], [2.45, 39.65]];
const MENORCA = [[3.83, 39.99], [4.05, 39.92], [4.3, 39.82], [4.32, 39.87], [4.1, 40.02], [3.85, 40.05]];
const EIVISSA = [[1.22, 38.99], [1.42, 39.09], [1.6, 39.03], [1.55, 38.9], [1.3, 38.9]];
const FRONTERA = [[3.17, 42.43], [2.9, 42.47], [2.5, 42.35], [2.1, 42.42], [1.7, 42.5], [1.4, 42.6], [0.7, 42.85], [0.6, 42.9]];
const EBRE = [[0.8, 40.7], [0.6, 40.82], [0.5, 41.0], [0.3, 41.2], [0.2, 41.32], [-0.2, 41.5], [-0.6, 41.6]];
const CIUTATS = [["Girona", 2.82, 41.98], ["Olot", 2.49, 42.18], ["L'Escala", 3.13, 42.12], ["Tarragona", 1.25, 41.12], ["Lleida", 0.62, 41.62], ["Pollença", 3.02, 39.88], ["Sant Llorenç", 3.28, 39.61], ["Palma", 2.65, 39.57], ["València", -0.33, 39.47]];
const BADGE = { sitges: [-30, 42, "r"], barcelona: [44, 30, "r"], teatre: [-52, -48, "l"], muntanya: [-46, -34, "l"], costa: [46, 16, "r"], mallorca: [0, -58, "r"] };
const ORDRE_LLOCS = ["sitges", "barcelona", "teatre", "muntanya", "costa", "mallorca"];

function poli(g, pts, fill, stroke) {
  g.beginPath(); pts.forEach(([lo, la], i) => { const [x, y] = proj(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); });
  if (fill) { g.closePath(); g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.stroke(); }
}
let FONS_MAPA = null;
function fonsMapa() {
  if (FONS_MAPA) return FONS_MAPA;
  const c = document.createElement("canvas"); c.width = MW; c.height = MH; const g = c.getContext("2d");
  g.fillStyle = "#0c1315"; g.fillRect(0, 0, MW, MH);
  g.strokeStyle = "rgba(90,130,140,.07)"; g.lineWidth = 1;
  for (let i = -MH; i < MW; i += 7) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + MH, MH); g.stroke(); }
  [MALLORCA, MENORCA, EIVISSA, COSTA_CAT].forEach(t => { [14, 8, 3].forEach((w, k) => { g.lineWidth = w; g.lineJoin = "round"; poli(g, t, null, `rgba(120,160,160,${[.03, .05, .1][k]})`); }); });
  [COSTA_CAT, MALLORCA, MENORCA, EIVISSA].forEach(t => poli(g, t, "#1b201d"));
  g.save(); g.beginPath(); [COSTA_CAT, MALLORCA, MENORCA, EIVISSA].forEach(t => t.forEach(([lo, la], i) => { const [x, y] = proj(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); })); g.clip();
  for (let i = 0; i < 14000; i++) { g.fillStyle = Math.random() > .5 ? "rgba(255,240,200,.05)" : "rgba(0,0,0,.2)"; g.fillRect(Math.random() * MW, Math.random() * MH, 1, 1); }
  g.restore();
  g.lineWidth = 1.4; [COSTA_CAT, MALLORCA, MENORCA, EIVISSA].forEach(t => poli(g, t, null, "#6d7d70"));
  g.setLineDash([6, 4]); g.lineWidth = 1.2; poli(g, FRONTERA, null, "rgba(196,106,53,.55)"); g.setLineDash([]);
  g.lineWidth = 1.6; poli(g, EBRE, null, "rgba(80,130,150,.6)");
  g.strokeStyle = "rgba(200,190,160,.06)"; g.lineWidth = 1; g.setLineDash([2, 6]);
  for (let lo = 0; lo <= 4.5; lo += 1) { const [x] = proj(lo, 40); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, MH); g.stroke(); }
  for (let la = 39; la <= 42.5; la += 1) { const [, y] = proj(0, la); g.beginPath(); g.moveTo(0, y); g.lineTo(MW, y); g.stroke(); }
  g.setLineDash([]); g.font = "10px 'IBM Plex Mono', monospace"; g.fillStyle = "rgba(200,190,160,.35)";
  for (let la = 39; la <= 42; la += 1) { const [, y] = proj(0, la); g.fillText(la + "°N", 6, y - 3); }
  for (let lo = 0; lo <= 4; lo += 1) { const [x] = proj(lo, 40); g.fillText(lo + "°E", x + 3, MH - 8); }
  g.font = "600 13px 'Barlow Condensed', sans-serif"; g.fillStyle = "rgba(220,210,180,.28)";
  const rot = (t, lo, la, sp) => { const [x, y] = proj(lo, la); g.save(); g.translate(x, y); g.fillText(t.split("").join(sp || " "), 0, 0); g.restore(); };
  rot("CATALUNYA", 0.15, 41.95, "  "); rot("FRANÇA", 1.6, 42.75, "  "); rot("ARAGÓ", -0.5, 41.2, " ");
  g.font = "italic 15px Spectral, Georgia, serif"; g.fillStyle = "rgba(140,180,180,.3)"; rot("Mar Mediterrània", 1.0, 40.2, " ");
  g.font = "10px 'IBM Plex Mono', monospace";
  CIUTATS.forEach(([n, lo, la]) => { const [x, y] = proj(lo, la); g.fillStyle = "rgba(220,210,180,.5)"; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = "rgba(220,210,180,.42)"; g.fillText(n, x + 5, y + 3); });
  return (FONS_MAPA = c);
}
function hexagon(g, x, y, r) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath(); }
function icona(g, k, x, y) {
  g.strokeStyle = "#f0c46a"; g.fillStyle = "#f0c46a"; g.lineWidth = 1.6; g.beginPath();
  if (k === "sitges") { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 3 : 7; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath(); g.fill(); }
  else if (k === "barcelona") { g.rect(x - 5, y - 4, 8, 8); g.moveTo(x + 3, y - 2); g.arc(x + 4, y, 2.5, -Math.PI / 2, Math.PI / 2); g.stroke(); }
  else if (k === "teatre") { g.moveTo(x - 7, y + 6); g.lineTo(x - 7, y - 3); g.arc(x, y - 3, 7, Math.PI, 0); g.lineTo(x + 7, y + 6); g.stroke(); g.fillRect(x - 3, y, 6, 6); }
  else if (k === "muntanya") { g.moveTo(x - 8, y + 6); g.lineTo(x - 2, y - 6); g.lineTo(x + 2, y); g.lineTo(x + 4, y - 3); g.lineTo(x + 8, y + 6); g.closePath(); g.stroke(); }
  else if (k === "costa") { g.moveTo(x, y - 7); g.lineTo(x, y + 3); g.lineTo(x + 6, y + 3); g.closePath(); g.moveTo(x - 7, y + 6); g.quadraticCurveTo(x - 4, y + 3, x - 1, y + 6); g.quadraticCurveTo(x + 2, y + 9, x + 7, y + 6); g.stroke(); }
  else if (k === "ploma") { g.moveTo(x - 6, y + 8); g.quadraticCurveTo(x - 2, y - 2, x + 7, y - 8); g.quadraticCurveTo(x + 3, y + 2, x - 6, y + 8); g.stroke(); g.moveTo(x - 6, y + 8); g.lineTo(x - 8, y + 10); g.stroke(); }
  else if (k === "llibre") { g.moveTo(x, y - 5); g.lineTo(x, y + 7); g.moveTo(x, y - 5); g.quadraticCurveTo(x - 4, y - 8, x - 8, y - 5); g.lineTo(x - 8, y + 7); g.quadraticCurveTo(x - 4, y + 4, x, y + 7); g.moveTo(x, y - 5); g.quadraticCurveTo(x + 4, y - 8, x + 8, y - 5); g.lineTo(x + 8, y + 7); g.quadraticCurveTo(x + 4, y + 4, x, y + 7); g.stroke(); }
  else if (k === "lira") { g.moveTo(x - 6, y - 7); g.quadraticCurveTo(x - 9, y + 4, x - 3, y + 7); g.lineTo(x + 3, y + 7); g.quadraticCurveTo(x + 9, y + 4, x + 6, y - 7); g.moveTo(x - 6, y - 4); g.lineTo(x + 6, y - 4); [-2, 0, 2].forEach(d => { g.moveTo(x + d, y - 4); g.lineTo(x + d, y + 7); }); g.stroke(); }
  else if (k === "columna") { g.rect(x - 7, y - 8, 14, 3); g.rect(x - 7, y + 6, 14, 3); g.moveTo(x - 4, y - 5); g.lineTo(x - 4, y + 6); g.moveTo(x, y - 5); g.lineTo(x, y + 6); g.moveTo(x + 4, y - 5); g.lineTo(x + 4, y + 6); g.stroke(); }
  else { g.arc(x, y - 2, 5, 0, Math.PI * 2); g.moveTo(x, y + 3); g.lineTo(x, y + 8); g.stroke(); }
}
