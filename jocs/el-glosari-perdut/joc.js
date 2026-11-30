/* JOC.JS — motor de l'aventura gràfica: escena, clics, diàlegs, identificació, proves i Arxiu. (No cal tocar-lo.) */
"use strict";
const $ = id => document.getElementById(id);
const CLAU = C.joc.clau;
const G = { st: null, mode: "titol", dq: [], dcb: null, dop: null, zona: null, observa: 0, };
const cv = $("cv"), cx = cv.getContext("2d"); let tick = 0; const FIXES = {};

/* ---------- Estat ---------- */
function partidaNova(nom, nivell) { return { nom, nivell, fulles: {}, resolts: {}, secrets: {}, detalls: {}, identificats: {}, pistes: {}, vistos: {}, autors: {}, punts: 0, errors: 0, provesOk: 0, observacions: 0, escena: C.joc.inici, visitats: { [C.joc.inici]: 1 }, dia: 1, final: false, inici: Date.now() }; }
function desa() { try { localStorage.setItem(CLAU, JSON.stringify(G.st)); } catch (e) {} }
function carrega() { try { const s = localStorage.getItem(CLAU); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
function esborra() { try { localStorage.removeItem(CLAU); } catch (e) {} }
function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim(); }
function barreja(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function codi() { const s = G.st, t = s.nom + "|" + s.punts + "|" + Object.keys(s.fulles).sort() + "|" + Object.keys(s.secrets).sort() + "|" + Object.keys(s.identificats).sort(); let h = 7; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h.toString(36).toUpperCase().padStart(6, "0").slice(0, 6); }
function nomCurt(k) { return C.autors[k] ? C.autors[k].nom.replace(/\s*\(.*\)\s*$/, "") : k; }
function esIdentificat(id) { return !C.identitats[id] || !!G.st.identificats[id]; }
function nomNpc(id) { return esIdentificat(id) ? C.npcs[id].nom : C.identitats[id].desconegut; }
function apuntaPistes(id, llista) { const p = G.st.pistes[id] = G.st.pistes[id] || []; let n = 0; llista.forEach(t => { if (!p.includes(t)) { p.push(t); n++; } }); return n; }
function clauEscena() { return G.st ? G.st.escena : C.joc.inici; }
function nTotal() { return C.joc.ordre.filter(k => ESCENES[k].fulla).length; }
function esc_() { return ESCENES[clauEscena()]; }
function nFulles() { return Object.keys(G.st.fulles).length; }
function llocObert(k) { const o = C.llocs[k].obre; return o === "inici" || ((o === "guia" || o === C.joc.guia) ? !!G.st.rusinolVist : !!G.st.fulles[o]); }
function gentEscena() { return esc_().zones.filter(z => z.tipus === "persona").map(z => z.id); }
function docsEscena() { return esc_().zones.filter(z => z.tipus === "document").map(z => z.id); }

function updHud() {
  if (!G.st) return; const e = esc_(), gent = gentEscena().filter(id => C.identitats[id]), docs = docsEscena();
  $("hFulla").textContent = nFulles() + "/" + nTotal(); $("hFullaNom").textContent = C.joc.plural;
  $("hIdent").textContent = gent.filter(id => G.st.identificats[id]).length + "/" + gent.length;
  $("hDocs").textContent = docs.filter(d => G.st.secrets[d]).length + "/" + docs.length;
  $("hPunts").textContent = G.st.punts;
}
let toastT = 0;
function toast(msg, ms) { const t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, ms || 2800); }
function notesEpoca(text) {
  const t = String(text).replace(/<[^>]*>/g, " "), n = [];
  for (const [obra, any] of Object.entries(C.notesEpoca || {})) if (t.includes(obra) && any > C.anyJoc) n.push(`${obra} és de ${any}, ${any - C.anyJoc} ${any - C.anyJoc > 1 ? "anys" : "any"} després d'aquesta escena.`);
  for (const [clau, txt] of Object.entries(C.notesSenseAny || {})) if (new RegExp(clau, "i").test(t)) n.push(txt);
  return n.length ? `<span class="tag">${esc(C.ui.notaEpoca)}</span> ${esc(n.join(" "))} ${esc(C.ui.notaFi)}` : "";
}
function modal(html, mode) { const ne = (mode === "prova" || mode === "arxiu") ? "" : notesEpoca(html); if (ne) html += `<p class="nota-epoca">${ne}</p>`; $("card").innerHTML = html; $("modal").hidden = false; G.mode = mode || "modal"; $("card").scrollTop = 0; }
function tancaModal() { $("modal").hidden = true; G.mode = "joc"; updHud(); desa(); }

/* ---------- Veu: diàlegs i opcions sota l'escena ---------- */
function dialeg(nom, linies, cb, opcions) { G.dq = linies.slice(); G.dcb = cb || null; G.dop = opcions || null; G.dnom = nom; G.mode = "dialeg"; avancaDialeg(); }
function avancaDialeg() {
  if (G.mode === "opcions") return;
  if (!G.dq.length) { tancaDialeg(); const cb = G.dcb; G.dcb = null; if (cb) cb(); return; }
  $("vNom").textContent = G.dnom || ""; const txt = G.dq.shift(); $("vText").textContent = txt; $("vText").classList.remove("buit"); const ne = notesEpoca(txt); $("vNota").innerHTML = ne; $("vNota").hidden = !ne;
  const op = $("vOpcions"); op.innerHTML = ""; $("vSeg").hidden = false;
  if (!G.dq.length && G.dop) {
    G.mode = "opcions"; $("vSeg").hidden = true;
    G.dop.forEach((o, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = (i + 1) + ". " + o.t; b.onclick = ev => { ev.stopPropagation(); const f = o.f; tancaDialeg(); G.dop = null; f(); }; op.appendChild(b); });
  }
}
function tancaDialeg() { $("vNota").hidden = true; G.mode = "joc"; $("vOpcions").innerHTML = ""; $("vSeg").hidden = true; $("vNom").textContent = esc_().nom; $("vText").textContent = "Fes clic sobre les persones i els objectes de l'escena."; $("vText").classList.add("buit"); }

/* ---------- Accions ---------- */
function accio(z) {
  if (z.tipus === "persona") return parla(z.id);
  if (z.tipus === "document") return examina(z.id);
  if (z.tipus === "sortida") return obreMapa();
  const d = C.detalls[z.id]; if (!G.st.detalls[z.id]) { G.st.detalls[z.id] = 1; G.st.punts += 2; desa(); updHud(); }
  dialeg(d.nom, [d.text]);
}
function parla(id) {
  const npc = C.npcs[id], s = G.st; s.vistos[id] = clauEscena();
  if (id === C.joc.guia) return parlaRusinol(npc);
  if (!esIdentificat(id)) {
    const ide = C.identitats[id], nou = apuntaPistes(id, ide.pistes); desa();
    dialeg(ide.desconegut, ide.dialeg, null, [
      { t: "Crec que sé qui sou...", f: () => identificaDialeg(id) },
      { t: "Apuntar-ho a l'Arxiu i continuar observant", f: () => { if (nou) toast("Pistes noves a l'Arxiu"); } }]);
    return;
  }
  if (npc.autor) s.autors[npc.autor] = 1;
  const pen = pendents(id), fet = (npc.proves || []).length && !pen, linies = fet && npc.dialegDespres ? npc.dialegDespres : npc.dialeg;
  if (pen > 0) dialeg(npc.nom, linies, null, [
    { t: C.joc.parlem + " (" + pen + (pen > 1 ? " proves" : " prova") + " de confiança)", f: () => jocProva(id, () => { tancaModal(); if (npc.fulla && !pendents(id)) guanyaFulla(npc.fulla); }) },
    { t: "Una altra estona", f: () => {} }]);
  else dialeg(npc.nom, linies, () => { if (npc.fulla && !s.fulles[npc.fulla]) guanyaFulla(npc.fulla); else desa(); });
}
function candidats(id) { const bo = C.npcs[id].autor, ide = C.identitats[id], pool = ide.alternatives || Object.keys(C.autors).filter(k => k !== bo && k !== C.joc.guia).concat(C.altresAutors || []); return barreja([bo].concat(barreja(pool).slice(0, 3))); }
function resolIdentitat(id, k) { if (k === C.npcs[id].autor) { G.st.identificats[id] = 1; G.st.autors[k] = 1; G.st.punts += 15; desa(); updHud(); return true; } G.st.errors++; desa(); return false; }
function identificaDialeg(id) {
  const ide = C.identitats[id];
  dialeg("Tu", [C.ui.identifica], null, candidats(id).map(k => ({ t: "Sou " + nomCurt(k) + "?", f: () => {
    if (resolIdentitat(id, k)) { toast(C.ui.identificaBe + " +15"); dialeg(C.npcs[id].nom, ["Ho has endevinat. Veig que t'has fixat en el que dic."], () => parla(id)); }
    else dialeg(ide.desconegut, ["No... Em confons amb algú altre."], () => toast(C.ui.identificaMal, 3500));
  } })));
}
function examina(id) {
  const o = C.objectes[id], nou = !G.st.secrets[id];
  if (nou) { G.st.secrets[id] = 1; G.st.punts += o.examen ? 8 : 5; if (o.pistaDe) apuntaPistes(o.pistaDe, ["Document «" + o.titol + "»" + (o.poema ? " (poema sencer a l'apartat Documents)" : "") + ": " + o.text]); desa(); updHud(); }
  modal(`<div class="eyebrow">${o.examen ? "★ Pista d'examen" : "Document trobat"}</div><h2>${esc(o.titol)}</h2>${o.poema ? `<div class="doc poema">${esc(o.poema)}</div>` : ""}<div class="doc${o.examen ? " ex" : ""}">${esc(o.text)}</div>` +
    (o.pistaDe && nou ? `<p class="petit">AQUEST DOCUMENT PARLA D'ALGÚ: S'HA AFEGIT AL SEU DOSSIER</p>` : "") + `<div class="peu"><button class="btn" id="ok" type="button">Guardar a l'Arxiu</button></div>`);
  $("ok").onclick = tancaModal; $("ok").focus();
}
function guanyaFulla(key) {
  if (G.st.fulles[key]) return; G.st.fulles[key] = 1; G.st.punts += 25; desa(); updHud(); const f = C.fulles[key], n = nFulles(), nou = Object.keys(C.llocs).find(k => C.llocs[k].obre === key);
  modal(`<div class="eyebrow">${esc(C.joc.llibre)} · ${n}/${nTotal()}</div><h2>${esc(C.ui.fullaGuanyada)}</h2><div class="doc ex"><h5>${esc(f.nom)}</h5>${esc(f.resum)}</div>` +
    (nou ? `<p class="petit">NOU LLOC AL MAPA: ${esc(C.llocs[nou].nom.toUpperCase())}</p>` : "") + (n === 5 ? `<p><b>${esc(C.aventura.fi)}</b></p>` : "") +
    `<div class="peu"><button class="btn" id="ok" type="button">Continuar · +25</button><button class="btn sec" id="mp" type="button">Obrir el mapa</button></div>`);
  $("ok").onclick = tancaModal; $("mp").onclick = () => { tancaModal(); obreMapa(); };
}
function parlaRusinol(npc) {
  const n = nFulles(); G.st.autors[C.joc.guia] = 1;
  if (n >= nTotal()) {
    if (G.st.final) return dialeg(npc.nom, ["El Llibre ja és complet gràcies a tu. Pots tornar a qualsevol lloc a buscar els documents que et faltin."]);
    return dialeg(npc.nom, npc.dialegFinal, () => { G.st.final = true; G.st.punts += 50; desa(); updHud();
      modal(`<div class="eyebrow">Aventura completada</div><h2>${esc(C.meta.titol)}</h2>${C.meta.final.map(t => `<p>${esc(t)}</p>`).join("")}<div class="peu"><button class="btn" id="pr" type="button">Veure el progrés</button><button class="btn sec" id="ok" type="button">Seguir explorant</button></div>`);
      $("pr").onclick = () => arxiu("progres"); $("ok").onclick = tancaModal; });
  }
  const primera = !G.st.rusinolVist;
  dialeg(npc.nom, primera ? npc.dialeg : [(C.pistesGuia || C.pistesRusinol)[Math.min(n, (C.pistesGuia || C.pistesRusinol).length - 1)]], () => { if (primera) { G.st.rusinolVist = true; toast("Nou lloc al mapa: " + C.llocs[C.joc.ordre[1]].nom); } desa(); updHud(); });
}

/* ---------- Mapa de viatge ---------- */
function obreMapa() {
  if (!G.st.rusinolVist) return dialeg(esc_().nom, [C.aventura.senseDesti]);
  const ks = C.joc.ordre, aqui = clauEscena();
  modal(`<div class="eyebrow">Mapa de viatge · Dia ${G.st.dia}</div><h2>On vols anar?</h2><div class="mapa2"><canvas id="cvMapa" width="700" height="620"></canvas><div class="destins">` +
    ks.map(k => { const l = C.llocs[k]; if (!llocObert(k)) return `<div class="desti bloc"><b>???</b><small>Encara no en tens notícia</small></div>`;
      const ids = ESCENES[k].zones.filter(z => z.tipus === "persona" && C.identitats[z.id]).map(z => z.id), docs = ESCENES[k].zones.filter(z => z.tipus === "document").map(z => z.id), f = ESCENES[k].fulla;
      return `<button class="desti${k === aqui ? " aqui" : ""}" data-k="${k}" type="button"><b>${esc(l.nom)}</b><small>${esc(l.lloc)} · ${k === aqui ? "sou aquí" : l.viatge + (l.viatge > 1 ? " dies" : " dia")}</small><small>${f ? (G.st.fulles[f] ? "Fulla recuperada" : "Fulla pendent") + " · " : ""}${ids.length ? ids.filter(i => G.st.identificats[i]).length + "/" + ids.length + " identificats · " : ""}${docs.filter(d => G.st.secrets[d]).length}/${docs.length} documents</small><i>${esc(l.rumor)}</i></button>`; }).join("") +
    `</div></div><div class="peu"><button class="btn sec" id="tanca" type="button">Quedar-me aquí</button></div>`, "arxiu");
  const g = $("cvMapa").getContext("2d"); g.drawImage(fonsMapa(), 0, 0);
  for (let i = 1; i < ks.length; i++) { if (!llocObert(ks[i])) continue; const [x1, y1] = proj(C.llocs[ks[i - 1]].lon, C.llocs[ks[i - 1]].lat), [x2, y2] = proj(C.llocs[ks[i]].lon, C.llocs[ks[i]].lat); g.beginPath(); g.moveTo(x1, y1); if (C.llocs[ks[i]].mar) g.quadraticCurveTo((x1 + x2) / 2 + 60, (y1 + y2) / 2, x2, y2); else g.lineTo(x2, y2); g.setLineDash(G.st.visitats[ks[i]] ? [] : [7, 5]); g.strokeStyle = G.st.visitats[ks[i]] ? "rgba(143,174,120,.9)" : "rgba(217,164,65,.9)"; g.lineWidth = 2; g.stroke(); g.setLineDash([]); }
  ks.forEach(k => { if (!llocObert(k)) return; const l = C.llocs[k], [x, y] = proj(l.lon, l.lat), [dx, dy, costat] = C.joc.badges[k], bx = x + dx, by = y + dy;
    g.strokeStyle = "rgba(240,196,106,.6)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(bx, by); g.stroke(); g.fillStyle = "#f0c46a"; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill();
    hexagon(g, bx, by, 17); g.fillStyle = "#14181a"; g.fill(); g.strokeStyle = k === aqui ? "#f0e9d8" : G.st.visitats[k] ? "#86a873" : "#d9a441"; g.lineWidth = k === aqui ? 3 : 2; g.stroke(); icona(g, (C.joc.icones || {})[k] || k, bx, by);
    g.font = "700 16px 'Barlow Condensed', 'Arial Narrow', sans-serif"; const nom = l.nom.toUpperCase(), w = g.measureText(nom).width + 14, lx = costat === "r" ? bx + 24 : bx - 24 - w; g.fillStyle = "rgba(12,14,15,.85)"; g.fillRect(lx, by - 11, w, 22); g.fillStyle = "#f0e9d8"; g.fillText(nom, lx + 7, by + 5); });
  document.querySelectorAll(".desti[data-k]").forEach(b => b.onclick = () => viatja(b.dataset.k)); $("tanca").onclick = tancaModal;
}
function viatja(k) {
  const primer = !G.st.visitats[k]; if (k !== G.st.escena) { G.st.dia += C.llocs[k].viatge; G.st.escena = k; }
  G.st.visitats[k] = 1; preparaEscena(); tancaModal(); tancaDialeg();
  if (primer) dialeg("Quadern de viatge · Dia " + G.st.dia, [C.llocs[k].desc, "Rumor: " + C.llocs[k].rumor]);
}

/* ---------- Enigmes (proves de confiança) ---------- */
function provesDe(id) { return (C.npcs[id].proves || []).filter(p => p.nivell <= G.st.nivell); }
function pendents(id) { return provesDe(id).length - (G.st.resolts[id] || 0); }
function jocProva(id, fiProves) {
  const npc = C.npcs[id], llista = provesDe(id), idx = G.st.resolts[id] || 0;
  if (idx >= llista.length) { fiProves(); return; }
  const p = llista[idx]; let intents = 0;
  const cap = `<div class="eyebrow">Prova de confiança · ${idx + 1}/${llista.length}</div><h2>${esc(npc.nom)}</h2><p class="pregunta">${esc(p.pregunta)}</p>`;
  const peuResposta = () => {
    const pts = intents === 0 ? 10 : intents === 1 ? 5 : 2;
    G.st.punts += pts; G.st.provesOk++; G.st.resolts[id] = idx + 1; desa(); updHud();
    return `<div class="fb ok">Correcte · +${pts} punts<span class="expl">${esc(p.explicacio || "")}</span></div>${(ne => ne ? `<p class="nota-epoca">${ne}</p>` : "")(notesEpoca([p.pregunta, p.explicacio].concat(p.opcions || [], p.elements || [], (p.parelles || []).flat()).join(" ")))}<div class="peu"><button class="btn" id="seg" type="button">Continua</button></div>`;
  };
  const final = () => { $("seg").onclick = () => { tancaModal(); jocProva(id, fiProves); }; $("seg").focus(); };
  const falla = zona => { intents++; G.st.errors++; zona.innerHTML = `<div class="fb ko">No és correcte. Torna-ho a provar.${p.pista ? `<span class="expl"><b>Pista:</b> ${esc(p.pista)}</span>` : ""}</div>`; };
  if (p.tipus === "tria") {
    const ordre = barreja(p.opcions.map((t, i) => ({ t, i })));
    modal(cap + ordre.map((o, k) => `<button class="opcio" data-k="${k}" type="button">${esc(o.t)}</button>`).join("") + `<div id="fb"></div>`, "prova");
    document.querySelectorAll(".opcio").forEach(b => b.onclick = () => {
      const o = ordre[+b.dataset.k];
      if (o.i === p.correcta) { document.querySelectorAll(".opcio").forEach(x => x.disabled = true); b.classList.add("ok"); $("fb").innerHTML = peuResposta(); final(); }
      else { b.classList.add("ko"); b.disabled = true; falla($("fb")); }
    });
  } else if (p.tipus === "omple") {
    modal(cap + `<input class="resposta" id="resp" autocomplete="off" placeholder="Escriu la resposta..."><div class="peu"><button class="btn" id="cmp" type="button">Comprova</button></div><div id="fb"></div>`, "prova");
    const prova = () => { const v = norm($("resp").value); if (!v) return;
      if (p.respostes.some(r => norm(r) === v)) { $("resp").disabled = true; $("cmp").hidden = true; $("fb").innerHTML = peuResposta(); final(); } else falla($("fb")); };
    $("cmp").onclick = prova; $("resp").onkeydown = e => { if (e.key === "Enter") prova(); }; $("resp").focus();
  } else if (p.tipus === "ordena") {
    const ordre = barreja(p.elements.map((t, i) => ({ t, i }))); let triat = [];
    const pinta = () => {
      modal(cap + `<p class="petit">TOCA ELS ELEMENTS EN ORDRE, DEL PRIMER A L'ÚLTIM</p>` +
        ordre.map((o, k) => `<button class="opcio ${triat.includes(k) ? "fix" : ""}" data-k="${k}" type="button" ${triat.includes(k) ? "disabled" : ""}>${triat.includes(k) ? (triat.indexOf(k) + 1) + ". " : ""}${esc(o.t)}</button>`).join("") +
        `<div class="peu"><button class="btn sec" id="rei" type="button">Torna a començar</button></div><div id="fb"></div>`, "prova");
      document.querySelectorAll(".opcio").forEach(b => b.onclick = () => {
        triat.push(+b.dataset.k); if (triat.length < ordre.length) { pinta(); return; }
        if (triat.every((k, pos) => ordre[k].i === pos)) { pinta(); document.querySelectorAll(".opcio").forEach(x => x.classList.add("ok")); $("rei").hidden = true; $("fb").innerHTML = peuResposta(); final(); }
        else { triat = []; pinta(); falla($("fb")); }
      });
      $("rei").onclick = () => { triat = []; pinta(); };
    };
    pinta();
  } else if (p.tipus === "relaciona") {
    const dreta = barreja(p.parelles.map((q, i) => ({ t: q[1], i }))); const par = {}; let esq = null;
    const pinta = () => {
      const usades = Object.values(par);
      modal(cap + `<p class="petit">TRIA UN ELEMENT DE L'ESQUERRA I DESPRÉS LA SEVA PARELLA</p><div class="grid2"><div>` +
        p.parelles.map((q, i) => `<button class="opcio ${esq === i ? "sel" : ""} ${par[i] !== undefined ? "fix" : ""}" data-e="${i}" type="button">${esc(q[0])}</button>`).join("") + `</div><div>` +
        dreta.map((o, k) => `<button class="opcio ${usades.includes(k) ? "fix" : ""}" data-d="${k}" type="button" ${usades.includes(k) ? "disabled" : ""}>${esc(o.t)}</button>`).join("") + `</div></div>` +
        `<div class="peu"><button class="btn sec" id="rei" type="button">Torna a començar</button></div><div id="fb"></div>`, "prova");
      document.querySelectorAll("[data-e]").forEach(b => b.onclick = () => { esq = +b.dataset.e; if (par[esq] !== undefined) delete par[esq]; pinta(); });
      document.querySelectorAll("[data-d]").forEach(b => b.onclick = () => {
        if (esq === null) { toast("Primer tria un element de l'esquerra."); return; }
        par[esq] = +b.dataset.d; esq = null;
        if (Object.keys(par).length < p.parelles.length) { pinta(); return; }
        if (p.parelles.every((q, i) => dreta[par[i]].i === i)) { pinta(); document.querySelectorAll(".opcio").forEach(x => { x.classList.remove("fix"); x.classList.add("ok"); x.disabled = true; }); $("rei").hidden = true; $("fb").innerHTML = peuResposta(); final(); }
        else { for (const k in par) delete par[k]; pinta(); falla($("fb")); }
      });
      $("rei").onclick = () => { for (const k in par) delete par[k]; esq = null; pinta(); };
    };
    pinta();
  }
}



/* ---------- Arxiu ---------- */
function arxiu(tab) {
  const s = G.st, tabs = [["persones", "Persones"], ["documents", "Documents"], ["progres", "Progrés"]]; let cos = "";
  if (tab === "persones") {
    cos = Object.keys(C.identitats).map(id => {
      if (!s.vistos[id]) return `<div class="fitxa bloc"><h4>Persona per conèixer</h4><p class="petit">ENCARA NO HI HAS PARLAT</p></div>`;
      const ide = s.identificats[id], a = C.autors[C.npcs[id].autor], pist = s.pistes[id] || [];
      return `<div class="fitxa"><div class="eyebrow">${esc(C.llocs[s.vistos[id]].nom)}</div><div class="capf"><h4>${esc(ide ? nomCurt(C.npcs[id].autor) : C.identitats[id].desconegut)}</h4><span class="xip ${ide ? "ok" : "no"}">${ide ? "identificat" : "desconegut"}</span></div>
        ${ide ? `<div class="doc" style="font-size:14px">${esc(a.nota)}</div>` : ""}<p class="petit">PISTES (${pist.length})</p><ul class="pistes">${pist.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        ${ide ? (pendents(id) > 0 ? `<p class="petit" style="color:var(--ambre)">${pendents(id)} PROVES PENDENTS: TORNA-HI A PARLAR</p>` : "") : `<p class="petit">QUAN SÀPIGUES QUI ÉS, PARLA-HI I DIGUES-L'HI.</p>`}</div>`;
    }).join("");
  } else if (tab === "documents") {
    const docs = Object.keys(C.objectes), tro = docs.filter(k => s.secrets[k]);
    cos = tro.map(k => `<div class="doc${C.objectes[k].examen ? " ex" : ""}"><h5>${C.objectes[k].examen ? "★ " : ""}${esc(C.objectes[k].titol)}</h5>${C.objectes[k].poema ? `<div class="poema">${esc(C.objectes[k].poema)}</div>` : ""}${esc(C.objectes[k].text)}</div>`).join("") + (docs.length - tro.length ? `<div class="fitxa bloc"><h4>${docs.length - tro.length} documents per trobar</h4><p class="petit">REPARTITS PELS SIS LLOCS</p></div>` : "");
  } else {
    const gent = Object.keys(C.npcs), tot = gent.reduce((a, id) => a + provesDe(id).length, 0), ide = gent.filter(id => C.identitats[id]), totDocs = Object.keys(C.objectes);
    cos = `<div class="fitxa"><div class="eyebrow">Expedient</div><h4>${esc(s.nom)}</h4><div class="stat"><span>Nivell</span><b>${esc(C.meta.nivells.find(n => n.id === s.nivell).nom)}</b><span>Data</span><b>${new Date().toLocaleString("ca-ES")}</b><span>Codi de progrés</span><b><span class="codi">${codi()}</span></b>
      <span>Punts</span><b>${s.punts}</b><span>${esc(C.joc.plural)} recuperades</span><b>${nFulles()}/${nTotal()}</b><span>Escriptors identificats</span><b>${ide.filter(id => s.identificats[id]).length}/${ide.length}</b><span>Proves resoltes</span><b>${s.provesOk}/${tot}</b><span>Errades</span><b>${s.errors}</b><span>Documents</span><b>${totDocs.filter(k => s.secrets[k]).length}/${totDocs.length}</b><span>Dies de viatge</span><b>${s.dia}</b><span>Aventura</span><b>${s.final ? "completada" : "en curs"}</b><span>Detalls observats</span><b>${Object.keys(s.detalls).length}</b><span>Ajudes «Observar»</span><b>${s.observacions}</b></div></div>
      <p class="petit">FES UNA CAPTURA D'AQUESTA PANTALLA PER LLIURAR-LA AL PROFESSOR.</p><div class="peu"><button class="btn sec" id="nova" type="button">Nova partida</button></div>`;
  }
  modal(`<div class="eyebrow">Arxiu de l'expedient</div><div class="subtabs">${tabs.map(([k, t]) => `<button class="${k === tab ? "actiu" : ""}" data-a="${k}" type="button">${t}</button>`).join("")}</div>${cos}<div class="peu"><button class="btn" id="tanca" type="button">Tornar a l'escena</button></div>`, "arxiu");
  document.querySelectorAll("[data-a]").forEach(b => b.onclick = () => arxiu(b.dataset.a)); $("tanca").onclick = tancaModal;
  if ($("nova")) $("nova").onclick = () => { modal(`<h2>Nova partida</h2><p>Segur que vols esborrar aquesta partida?</p><div class="peu"><button class="btn" id="si" type="button">Sí, esborra-la</button><button class="btn sec" id="no" type="button">No</button></div>`); $("si").onclick = () => { esborra(); G.st = null; titol(); }; $("no").onclick = () => arxiu("progres"); };
}

/* ---------- Pantalla inicial ---------- */
function titol() {
  const g = carrega(), nd = C.meta.nivellPerDefecte || 1;
  modal(`<div class="eyebrow">${esc(C.meta.part || "")} · ${esc(C.meta.subtitol)}</div><h2 style="font-size:38px;letter-spacing:.1em">${esc(C.meta.titol)}</h2>` +
    (g ? `<button class="btn" id="cont" type="button">Continuar la partida de ${esc(g.nom)}</button><div class="eyebrow" style="margin-top:16px">O comença'n una de nova</div>` : "") +
    `<p class="petit">EL TEU NOM</p><input class="resposta" id="nom" maxlength="24" autocomplete="off" placeholder="${esc(C.ui.nomPerDefecte)}"><p class="petit" style="margin-top:12px">NIVELL</p>${C.meta.nivells.map(n => `<button class="opcio ${n.id === nd ? "sel" : ""}" data-n="${n.id}" type="button">${esc(n.nom)}</button>`).join("")}
    <div class="peu"><button class="btn" id="comenca" type="button">Començar</button></div>`, "titol");
  let nivell = nd; document.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { nivell = +b.dataset.n; document.querySelectorAll("[data-n]").forEach(x => x.classList.toggle("sel", x === b)); });
  $("comenca").onclick = () => { esborra(); G.st = partidaNova(($("nom").value || "").trim() || C.ui.nomPerDefecte, nivell); desa(); preparaEscena(); tancaModal(); tancaDialeg(); dialeg(esc_().nom, C.aventura.intro); };
  if (g) $("cont").onclick = () => { G.st = Object.assign(partidaNova(g.nom, g.nivell), g); preparaEscena(); tancaModal(); tancaDialeg(); };
}

/* ---------- Escena: dibuix, cursor i clics ---------- */
function preparaEscena() { const k = clauEscena(); if (!FIXES[k]) { const c = document.createElement("canvas"); c.width = 640; c.height = 360; esc_().pinta(c.getContext("2d")); FIXES[k] = c; } $("xNom").textContent = esc_().nom; $("xSub").textContent = esc_().sub; updHud(); }
function zonaA(x, y) { return esc_().zones.find(z => x >= z.r[0] && x <= z.r[0] + z.r[2] && y >= z.r[1] && y <= z.r[1] + z.r[3]) || null; }
function etiqueta(z) {
  if (z.tipus === "persona") return "Parlar · " + nomNpc(z.id);
  if (z.tipus === "document") return G.st.secrets[z.id] ? "Rellegir · " + C.objectes[z.id].titol : "Examinar · " + (C.objectes[z.id].nom || "Un document");
  if (z.tipus === "sortida") return "Marxar · Obrir el mapa de viatge";
  return "Mirar · " + C.detalls[z.id].nom;
}
function bucle() {
  tick++; cx.drawImage(FIXES[clauEscena()], 0, 0);
  cx.globalCompositeOperation = "lighter";
  esc_().flames.forEach(([x, y, r], i) => { const a = .05 + Math.sin(tick * .11 + i * 2) * .018 + Math.sin(tick * .37 + i) * .012, gr = cx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,200,120,${a})`); gr.addColorStop(1, "rgba(255,200,120,0)"); cx.fillStyle = gr; cx.fillRect(x - r, y - r, r * 2, r * 2); });
  cx.globalCompositeOperation = "source-over";
  if (G.st && G.mode === "joc") {
    if (G.observa > 0) { G.observa--; esc_().zones.forEach(z => { const x = z.r[0] + z.r[2] / 2, y = z.r[1] + Math.min(z.r[3] / 2, 30); cx.save(); cx.translate(x, y); cx.rotate(Math.PI / 4); cx.strokeStyle = `rgba(246,227,140,${Math.min(1, G.observa / 30)})`; cx.strokeRect(-3, -3, 6, 6); cx.restore(); }); }
    const z = G.zona; if (z) { const [x, y, w, h] = z.r, s = 6; cx.strokeStyle = "rgba(246,227,140,.9)"; cx.lineWidth = 1; cx.beginPath();
      [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([a, b, dx, dy]) => { cx.moveTo(a + dx * s, b); cx.lineTo(a, b); cx.lineTo(a, b + dy * s); }); cx.stroke(); }
  }
  requestAnimationFrame(bucle);
}
function posPunter(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 640 / r.width, (e.clientY - r.top) * 360 / r.height]; }
cv.addEventListener("pointermove", e => {
  if (!G.st || G.mode !== "joc") { G.zona = null; $("etq").hidden = true; return; }
  const [x, y] = posPunter(e), z = zonaA(x, y), et = $("etq"); G.zona = z; cv.style.cursor = z ? "pointer" : "default";
  if (!z || e.pointerType === "touch") { et.hidden = true; return; }
  et.textContent = etiqueta(z); et.hidden = false; const r = $("escena").getBoundingClientRect();
  et.style.left = Math.min(r.width - et.offsetWidth - 6, Math.max(6, e.clientX - r.left - et.offsetWidth / 2)) + "px"; et.style.top = Math.max(4, e.clientY - r.top - 38) + "px";
});
cv.addEventListener("pointerleave", () => { G.zona = null; $("etq").hidden = true; });
cv.addEventListener("click", e => {
  if (!G.st) return; if (G.mode === "dialeg") return avancaDialeg(); if (G.mode !== "joc") return;
  const [x, y] = posPunter(e), z = zonaA(x, y); $("etq").hidden = true; G.zona = null; if (z) accio(z);
});
$("veu").addEventListener("click", () => { if (G.mode === "dialeg") avancaDialeg(); });
$("bObserva").addEventListener("click", () => { if (G.st && G.mode === "joc") { G.observa = 150; G.st.observacions++; desa(); } });
$("bMapa").addEventListener("click", () => { if (G.st && G.mode === "joc") obreMapa(); });
$("bArxiu").addEventListener("click", () => { if (G.st && G.mode === "joc") arxiu("persones"); });
window.addEventListener("keydown", e => {
  if (G.mode === "opcions") { const b = $("vOpcions").children[+e.key - 1]; if (b) b.click(); return; }
  if (G.mode === "dialeg" && [" ", "Enter"].includes(e.key)) { e.preventDefault(); avancaDialeg(); }
  else if (e.key === "Escape" && (G.mode === "modal" || G.mode === "arxiu")) tancaModal();
});
function mida() { const a = $("app"), w = Math.max(280, Math.min(a.clientWidth - 32, 1280, (window.innerHeight - $("barra").offsetHeight - 236) * 16 / 9)); $("escena").style.width = w + "px"; $("veu").style.width = w + "px"; }
window.addEventListener("resize", mida);
preparaEscena(); mida(); tancaDialeg(); titol(); requestAnimationFrame(bucle);
