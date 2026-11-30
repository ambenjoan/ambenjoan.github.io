/* PINTURA.JS — eines de dibuix: figures humanes, paleta i peces de decorat. */
"use strict";
/* ---------- utilitats ---------- */
const hx = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
const mix = (a, b, f) => { const x = hx(a), y = hx(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * f).toString(16).padStart(2, "0")).join(""); };
const dk = (c, f) => mix(c, "#000000", f), lt = (c, f) => mix(c, "#fff2d0", f);
const rnd = (x, y, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + (s || 0) * 74.7) * 43758.5453; return n - Math.floor(n); };
const PAL = ("0f0c0b 1c1512 2a1e18 3a2a20 4a3626 5e4530 775a3c 93724c b08d5e c9a877 e0c595 f1e0b8 fbf3da 3d1512 5e1f1a 832c22 a8402c c95d3a de8a5a " +
  "16241d 22382b 33523c 4c7050 6f9068 9db58a 141c26 1f2f40 2e475c 44667c 6a8ea0 9cb8c2 6b4a14 96701e c49a2c e6c552 f6e38c 5a3526 8a5438 b57a54 d49e76 ecc6a0 " +
  "2b2a2c 4a484a 6e6b6a 96928e c2bdb4 2a1a2c 47284a 181210 ffe9a8").split(" ").map(h => hx("#" + h));
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function quantitza(g, w, h, forca) { // redueix a una paleta fixa amb tramat: dona l'aspecte de pixel art
  const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, t = (BAYER[(y & 3) * 4 + (x & 3)] / 16 - .47) * forca;
    const r = d[i] + t, gg = d[i + 1] + t, b = d[i + 2] + t; let best = 0, bd = 1e9;
    for (let k = 0; k < PAL.length; k++) { const p = PAL[k], e = (r - p[0]) ** 2 * .9 + (gg - p[1]) ** 2 * 1.2 + (b - p[2]) ** 2 * .8; if (e < bd) { bd = e; best = k; } }
    d[i] = PAL[best][0]; d[i + 1] = PAL[best][1]; d[i + 2] = PAL[best][2];
  }
  g.putImageData(im, 0, 0);
}
function gradX(g, x0, x1, c, f) { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, lt(c, f)); gr.addColorStop(.45, c); gr.addColorStop(1, dk(c, f * 1.6)); return gr; }
function poly(g, pts, fill) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = fill; g.fill(); }
function el(g, x, y, rx, ry, fill) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fillStyle = fill; g.fill(); }
function llum(g, x, y, r, c, a) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c.replace("A", a)); gr.addColorStop(1, c.replace("A", 0)); g.globalCompositeOperation = "lighter"; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalCompositeOperation = "source-over"; }

/* ---------- figura humana amb proporcions reals (7,5 caps) ---------- */
function persona(g, x, y, h, o) {
  const u = h / 7.6, sk = o.pell || "#d49e76", co = o.abric, tr = o.pantalo || "#2b2a2c";
  el(g, x + u * .3, y, u * 1.5, u * .28, "rgba(0,0,0,.45)");
  const hip = y - 3.8 * u, sh = y - 6.25 * u;
  if (o.faldilla) poly(g, [[x - .75 * u, hip - .6 * u], [x + .75 * u, hip - .6 * u], [x + 1.35 * u, y - .1 * u], [x - 1.35 * u, y - .1 * u]], gradX(g, x - 1.3 * u, x + 1.3 * u, tr, .22));
  else { [-1, 1].forEach(s => { poly(g, [[x + s * .08 * u, hip], [x + s * .72 * u, hip], [x + s * .62 * u, y - .15 * u], [x + s * .14 * u, y - .15 * u]], gradX(g, x - .7 * u, x + .7 * u, tr, .2)); el(g, x + s * .42 * u, y - .08 * u, .36 * u, .15 * u, "#181210"); }); }
  // braços
  [-1, 1].forEach(s => { poly(g, [[x + s * .95 * u, sh + .1 * u], [x + s * 1.28 * u, sh + .5 * u], [x + s * 1.3 * u, hip + .1 * u], [x + s * .92 * u, hip + .1 * u]], s < 0 ? lt(co, .1) : dk(co, .3)); el(g, x + s * 1.12 * u, hip + .28 * u, .2 * u, .24 * u, s < 0 ? sk : dk(sk, .2)); });
  // tors i faldó de la levita
  const baix = o.faldilla ? hip - .5 * u : hip + (o.llarg ? 1.3 : .5) * u;
  poly(g, [[x - 1.02 * u, sh], [x + 1.02 * u, sh], [x + .92 * u, hip - .9 * u], [x + (o.llarg ? 1.0 : .88) * u, baix], [x - (o.llarg ? 1.0 : .88) * u, baix], [x - .92 * u, hip - .9 * u]], gradX(g, x - u, x + u, co, .2));
  g.strokeStyle = dk(co, .45); g.lineWidth = Math.max(1, u * .07); g.beginPath(); g.moveTo(x + .05 * u, sh + 1.1 * u); g.lineTo(x + .05 * u, baix); g.stroke();
  // camisa, corbata i solapes
  poly(g, [[x - .32 * u, sh], [x + .32 * u, sh], [x, sh + 1.15 * u]], o.camisa || "#e8dcc4");
  poly(g, [[x - .09 * u, sh + .12 * u], [x + .09 * u, sh + .12 * u], [x + .05 * u, sh + .95 * u], [x - .05 * u, sh + .95 * u]], o.corbata || "#3d1512");
  poly(g, [[x - .34 * u, sh], [x - .05 * u, sh + 1.15 * u], [x - .62 * u, sh + .55 * u]], dk(co, .18)); poly(g, [[x + .34 * u, sh], [x + .05 * u, sh + 1.15 * u], [x + .62 * u, sh + .55 * u]], dk(co, .35));
  if (o.xal) poly(g, [[x - 1.05 * u, sh - .05 * u], [x + 1.05 * u, sh - .05 * u], [x + .7 * u, sh + 1.5 * u], [x, sh + 1.9 * u], [x - .7 * u, sh + 1.5 * u]], gradX(g, x - u, x + u, o.xal, .2));
  // coll i cap
  g.fillStyle = dk(sk, .22); g.fillRect(x - .2 * u, sh - .32 * u, .4 * u, .4 * u);
  const cy = y - 7.05 * u; el(g, x, cy, .43 * u, .53 * u, gradX(g, x - .45 * u, x + .45 * u, sk, .16));
  const ha = o.cabell || "#2a1e18";
  g.beginPath(); g.ellipse(x, cy - .1 * u, .46 * u, .5 * u, 0, Math.PI, 0); g.fillStyle = ha; g.fill();
  g.fillRect(x - .46 * u, cy - .12 * u, .1 * u, .3 * u); g.fillRect(x + .36 * u, cy - .12 * u, .1 * u, .3 * u);
  if (o.monyo) el(g, x, cy - .58 * u, .22 * u, .18 * u, ha);
  if (o.barba) { g.beginPath(); g.ellipse(x, cy + .2 * u, .4 * u, .46 * u, 0, 0, Math.PI); g.fillStyle = o.barba; g.fill(); el(g, x, cy + .22 * u, .22 * u, .1 * u, dk(o.barba, .1)); }
  if (o.bigoti) { g.fillStyle = o.bigoti; g.fillRect(x - .22 * u, cy + .14 * u, .44 * u, .1 * u); }
  g.fillStyle = "#181210"; g.fillRect(x - .2 * u, cy - .02 * u, Math.max(1, .09 * u), Math.max(1, .08 * u)); g.fillRect(x + .12 * u, cy - .02 * u, Math.max(1, .09 * u), Math.max(1, .08 * u));
  g.fillStyle = dk(sk, .25); g.fillRect(x - .03 * u, cy + .04 * u, Math.max(1, .07 * u), .12 * u);
  if (o.barret === "gorra") { g.beginPath(); g.ellipse(x, cy - .28 * u, .52 * u, .3 * u, 0, Math.PI, 0); g.fillStyle = o.cbarret; g.fill(); el(g, x - .1 * u, cy - .26 * u, .56 * u, .1 * u, dk(o.cbarret, .3)); }
  if (o.barret === "bombi") { g.beginPath(); g.ellipse(x, cy - .32 * u, .44 * u, .42 * u, 0, Math.PI, 0); g.fillStyle = o.cbarret; g.fill(); el(g, x, cy - .32 * u, .68 * u, .1 * u, dk(o.cbarret, .2)); }
  if (o.barret === "ampla") { g.beginPath(); g.ellipse(x, cy - .34 * u, .4 * u, .36 * u, 0, Math.PI, 0); g.fillStyle = o.cbarret; g.fill(); el(g, x, cy - .34 * u, .95 * u, .12 * u, dk(o.cbarret, .15)); }
  if (o.barret === "canotier") { g.fillStyle = o.cbarret; g.fillRect(x - .42 * u, cy - .66 * u, .84 * u, .34 * u); g.fillStyle = "#1c1512"; g.fillRect(x - .42 * u, cy - .44 * u, .84 * u, .1 * u); el(g, x, cy - .32 * u, .8 * u, .1 * u, dk(o.cbarret, .12)); }
  if (o.ulleres) { g.strokeStyle = "#c49a2c"; g.lineWidth = Math.max(.8, u * .05); g.strokeRect(x - .27 * u, cy - .08 * u, .22 * u, .18 * u); g.strokeRect(x + .05 * u, cy - .08 * u, .22 * u, .18 * u); }
  if (o.alzacoll) { g.fillStyle = "#fbf3da"; g.fillRect(x - .2 * u, sh - .1 * u, .4 * u, .14 * u); }
  if (o.llibret) { poly(g, [[x + .85 * u, hip - .5 * u], [x + 1.5 * u, hip - .6 * u], [x + 1.5 * u, hip + .2 * u], [x + .85 * u, hip + .3 * u]], "#5e1f1a"); g.fillStyle = "#e8dcc4"; g.fillRect(x + .92 * u, hip - .45 * u, .5 * u, .08 * u); }
  if (o.paper) { poly(g, [[x - 1.5 * u, hip - .3 * u], [x - .9 * u, hip - .5 * u], [x - .8 * u, hip + .3 * u], [x - 1.4 * u, hip + .5 * u]], "#e8dcc4"); }
}
const MARAGALL = { abric: "#1f2f40", pantalo: "#2b2a2c", cabell: "#5e4530", barba: "#5e4530", llarg: true, paper: true, corbata: "#5e1f1a" };
const BROSSA = { abric: "#4c5a3a", pantalo: "#3a2a20", cabell: "#2a1e18", barba: "#2a1e18", bigoti: "#2a1e18", pell: "#c99470" };
const JUGADOR = { abric: "#2e475c", pantalo: "#4a3626", cabell: "#5e4530", barret: "gorra", cbarret: "#775a3c", corbata: "#a8402c", pell: "#dca87e" };
const DAMA = { abric: "#5e1f1a", pantalo: "#2a1a2c", faldilla: true, cabell: "#3a2a20", monyo: true, camisa: "#e8dcc4", corbata: "#5e1f1a", pell: "#e0b08a" };
const CAMBRER = { abric: "#181210", pantalo: "#181210", cabell: "#181210", bigoti: "#181210", camisa: "#f1e0b8", corbata: "#181210" };

/* ---------- peces compartides ---------- */
function rajoles(g, x0, y0, w, h, t) { // arrimador de rajola blava i groga
  for (let y = y0; y < y0 + h; y += t) for (let x = x0; x < x0 + w; x += t) {
    g.fillStyle = rnd(x, y, 2) > .5 ? "#e0c595" : "#d8bb88"; g.fillRect(x, y, t, t);
    g.fillStyle = "#2e475c"; g.beginPath(); g.moveTo(x + t / 2, y + 1); g.lineTo(x + t - 1, y + t / 2); g.lineTo(x + t / 2, y + t - 1); g.lineTo(x + 1, y + t / 2); g.fill();
    g.fillStyle = "#c49a2c"; g.fillRect(x + t / 2 - 1, y + t / 2 - 1, 2, 2); g.fillStyle = "rgba(60,40,20,.5)"; g.fillRect(x, y, t, 1); g.fillRect(x, y, 1, t);
  }
}
function quadreTandem(g, x, y, w, h) { // el quadre del tàndem (Ramon Casas), simplificat
  g.fillStyle = "#6b4a14"; g.fillRect(x - 5, y - 5, w + 10, h + 10); g.fillStyle = "#c49a2c"; g.fillRect(x - 3, y - 3, w + 6, h + 6);
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, "#c9a877"); gr.addColorStop(.75, "#e0c595"); gr.addColorStop(.76, "#93724c"); gr.addColorStop(1, "#775a3c"); g.fillStyle = gr; g.fillRect(x, y, w, h);
  const by = y + h * .76, r = h * .17, x1 = x + w * .28, x2 = x + w * .72;
  g.strokeStyle = "#1c1512"; g.lineWidth = 1.4; [x1, x2].forEach(c => { g.beginPath(); g.arc(c, by, r, 0, 7); g.stroke(); });
  g.beginPath(); g.moveTo(x1, by); g.lineTo(x1 + r * .9, by - r * 1.1); g.lineTo(x2 - r * .4, by - r * 1.1); g.lineTo(x2, by); g.moveTo(x1 + r * .9, by - r * 1.1); g.lineTo(x + w * .5, by); g.lineTo(x2 - r * .4, by - r * 1.1); g.stroke();
  [[x + w * .4, "#f1e0b8"], [x + w * .6, "#2b2a2c"]].forEach(([px, c]) => { poly(g, [[px - 4, by - r * 1.2], [px + 4, by - r * 1.2], [px + 7, by - r * 2.5], [px - 2, by - r * 2.6]], c); el(g, px + 4, by - r * 2.95, 3.2, 3.6, "#d49e76"); g.fillStyle = "#1c1512"; g.fillRect(px, by - r * 3.45, 9, 2.5); g.fillRect(px + 2, by - r * 3.8, 5, 3); });
}
function ampolles(g, x, y, n, s) { for (let i = 0; i < n; i++) { const c = ["#22382b", "#5e1f1a", "#6b4a14", "#1f2f40", "#33523c"][Math.floor(rnd(i, y, s) * 5)], hh = 12 + rnd(i, y, 3) * 8; g.fillStyle = c; g.fillRect(x + i * 7, y - hh, 5, hh); g.fillRect(x + i * 7 + 1.5, y - hh - 4, 2, 4); g.fillStyle = "rgba(255,240,200,.35)"; g.fillRect(x + i * 7 + 1, y - hh + 2, 1, hh - 5); } }


/* ---------- Peces de paisatge i decorat compartides ---------- */
const RUSINOL = { abric: "#6e2a22", pantalo: "#2b2a2c", cabell: "#1c1512", barba: "#1c1512", bigoti: "#1c1512", barret: "ampla", cbarret: "#1c1512", llarg: true, corbata: "#181210" };
const GUAL = { abric: "#3a2440", pantalo: "#2b2a2c", cabell: "#1c1512", bigoti: "#1c1512", barret: "bombi", cbarret: "#181210", corbata: "#c49a2c", llibret: true };
const PIERROT = { abric: "#e8e2d6", pantalo: "#e8e2d6", cabell: "#181210", camisa: "#fbf3da", corbata: "#181210", pell: "#f1e0c8", llarg: true };
const MILA = { abric: "#832c22", pantalo: "#3a3440", faldilla: true, cabell: "#2a1e18", xal: "#a8402c", pell: "#dca87e" };
const CATALA = { abric: "#44586a", pantalo: "#2e3a46", faldilla: true, cabell: "#3a2a20", monyo: true, corbata: "#2e3a46", pell: "#e6ba96", llibret: true };
const RUYRA = { abric: "#1f2f40", pantalo: "#2b2a2c", cabell: "#96928e", barba: "#96928e", barret: "canotier", cbarret: "#e0c595", corbata: "#2b2a2c" };
const BERTRANA = { abric: "#6b5232", pantalo: "#4a4030", cabell: "#2a1e18", bigoti: "#2a1e18", barret: "ampla", cbarret: "#4a3626", corbata: "#33523c", pell: "#c99470" };
const ALCOVER = { abric: "#1c1a1c", pantalo: "#1c1a1c", cabell: "#c2bdb4", bigoti: "#c2bdb4", corbata: "#181210", llarg: true };
const COSTA = { abric: "#181618", pantalo: "#181618", faldilla: true, cabell: "#96928e", camisa: "#181618", corbata: "#181618", alzacoll: true };
const GALMES = { abric: "#181618", pantalo: "#181618", faldilla: true, cabell: "#1c1512", camisa: "#181618", corbata: "#181618", alzacoll: true, pell: "#c99470" };
const ALOMAR = { abric: "#2f4a3a", pantalo: "#2b2a2c", cabell: "#2a1e18", bigoti: "#2a1e18", barret: "bombi", cbarret: "#1c1512", ulleres: true, corbata: "#832c22", paper: true };
function cel(g, W, h, stops) { const gr = g.createLinearGradient(0, 0, 0, h); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); g.fillStyle = gr; g.fillRect(0, 0, W, h); }
function taques(g, x, y, w, h, n, a, b, s) { for (let i = 0; i < n; i++) { g.fillStyle = rnd(i, s) > .5 ? a : b; g.fillRect(x + rnd(i, s + 1) * w, y + rnd(i, s + 2) * h, 2 + rnd(i, s + 3) * 6, 1 + rnd(i, s + 4) * 1.5); } }
function nuvol(g, x, y, w, c) { for (let i = 0; i < 7; i++) el(g, x + (i - 3) * w * .14, y + Math.sin(i * 2.1) * w * .03, w * (.16 + rnd(i, x) * .1), w * (.05 + rnd(i, y) * .04), c); }
function serra(g, W, base, amp, c, s, baix) { g.beginPath(); g.moveTo(0, baix); for (let x = 0; x <= W; x += 4) g.lineTo(x, base - (Math.sin(x * .011 + s) * .5 + Math.sin(x * .027 + s * 2) * .3 + Math.sin(x * .071 + s * 3) * .12 + rnd(x, s) * .06) * amp); g.lineTo(W, baix); g.closePath(); g.fillStyle = c; g.fill(); }
function capcada(g, x, y, r, c, s) { for (let i = 0; i < 26; i++) { const a = rnd(i, s) * 6.28, d = Math.sqrt(rnd(i, s + 1)) * r, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .7; el(g, px, py, r * .34, r * .26, py < y - r * .15 && px < x ? lt(c, .16) : py > y + r * .1 ? dk(c, .3) : c); } }
function xiprer(g, x, y, h, c) { for (let i = 0; i < 14; i++) { const t = i / 13, w = h * .13 * Math.sin(Math.PI * (t * .85 + .12)); el(g, x + (rnd(i, x) - .5) * 2, y - t * h, w, h * .07, i % 3 ? c : dk(c, .25)); } el(g, x - h * .03, y - h * .55, h * .04, h * .3, lt(c, .12)); }
function pi(g, x, y, h, c) { g.fillStyle = "#3a2a20"; g.fillRect(x - h * .025, y - h * .5, h * .05, h * .5); g.strokeStyle = "#3a2a20"; g.lineWidth = h * .02; g.beginPath(); g.moveTo(x, y - h * .45); g.lineTo(x - h * .16, y - h * .62); g.moveTo(x, y - h * .5); g.lineTo(x + h * .18, y - h * .66); g.stroke(); capcada(g, x - h * .12, y - h * .7, h * .2, c, x); capcada(g, x + h * .14, y - h * .74, h * .22, c, x + 3); capcada(g, x, y - h * .86, h * .2, lt(c, .06), x + 7); }
function olivera(g, x, y, h) { g.strokeStyle = "#4a3a2c"; g.lineCap = "round"; g.lineWidth = h * .11; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - h * .12, y - h * .25, x + h * .04, y - h * .45); g.stroke(); g.lineWidth = h * .06; g.beginPath(); g.moveTo(x, y - h * .4); g.quadraticCurveTo(x - h * .2, y - h * .5, x - h * .25, y - h * .66); g.moveTo(x + h * .03, y - h * .42); g.quadraticCurveTo(x + h * .2, y - h * .5, x + h * .24, y - h * .7); g.stroke(); g.strokeStyle = "#6e5a44"; g.lineWidth = 1; g.beginPath(); g.moveTo(x - h * .03, y - h * .05); g.quadraticCurveTo(x - h * .1, y - h * .25, x, y - h * .42); g.stroke(); g.lineCap = "butt";
  capcada(g, x - h * .24, y - h * .72, h * .2, "#6f8468", x); capcada(g, x + h * .22, y - h * .76, h * .22, "#6f8468", x + 2); capcada(g, x, y - h * .9, h * .2, "#7f9478", x + 5); }
function roca(g, x, y, w, h, c) { poly(g, [[x - w / 2, y], [x - w * .4, y - h * .6], [x - w * .1, y - h], [x + w * .25, y - h * .85], [x + w / 2, y - h * .3], [x + w / 2, y]], c); poly(g, [[x - w * .4, y - h * .6], [x - w * .1, y - h], [x + w * .05, y - h * .5], [x - w * .2, y - h * .2]], lt(c, .2)); poly(g, [[x + w * .05, y - h * .5], [x + w * .25, y - h * .85], [x + w / 2, y - h * .3], [x + w / 2, y], [x + w * .1, y]], dk(c, .25)); }
function paretSeca(g, x0, x1, y, h, s) { for (let x = x0; x < x1;) { const w = 7 + rnd(x, s) * 9; for (let j = 0; j < h; j += 5) { g.fillStyle = ["#96928e", "#b0a58e", "#6e6b6a", "#93846a"][Math.floor(rnd(x + j, s) * 4)]; g.fillRect(x + (j % 10 ? 3 : 0), y - h + j, w - 1, 4); } x += w; } g.fillStyle = "rgba(20,10,0,.3)"; g.fillRect(x0, y - 1, x1 - x0, 2); }
function llumFerro(g, x, y, rx) { g.strokeStyle = "#141110"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, y - 8); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.ellipse(x, y, rx, rx * .16, 0, 0, 7); g.stroke(); [-.9, -.45, 0, .45, .9].forEach(d => { g.fillStyle = "#141110"; g.fillRect(x - 1 + d * rx, y - 10, 2, 10); g.fillStyle = "#fbf3da"; g.fillRect(x - 2 + d * rx, y, 4, 6); llum(g, x + d * rx, y + 4, 22, "rgba(255,210,130,A)", .5); }); }
function terraPersp(g, W, y0, H, c1, c2, vx, n) { const gr = g.createLinearGradient(0, y0, 0, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, y0, W, H - y0); g.strokeStyle = "rgba(20,10,5,.5)"; g.lineWidth = 1; for (let i = -n; i <= n; i++) { g.beginPath(); g.moveTo(vx + i * 30, y0); g.lineTo(vx + i * 100, H); g.stroke(); } for (let k = 0, y = y0; y < H; k++) { y += 6 + k * 5; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } }
function acaba(g, W, H, cx, cy, fosc, forca) { const gr = g.createRadialGradient(cx, cy, 120, cx, cy, 430); gr.addColorStop(0, "rgba(8,5,3,0)"); gr.addColorStop(1, `rgba(8,5,3,${fosc})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); quantitza(g, W, H, forca || 24); }
function zp(id, x, y, h) { return { tipus: "persona", id, r: [Math.round(x - h * .18), Math.round(y - h), Math.round(h * .36), Math.round(h)] }; }
