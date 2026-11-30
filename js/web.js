/* =====================================================================
   WEB.JS — funcionament general del web
   No cal tocar aquest fitxer per afegir contingut.
   Tot el que es pot canviar és a js/configuracio.js
   ===================================================================== */
(function () {
  "use strict";

  const cos = document.body;
  const arrel = cos.dataset.arrel || "";          // camí relatiu cap a l'arrel del web
  const cursActual = cos.dataset.curs || "";      // p. ex. "1-eso"
  const unitatActual = cos.dataset.unitat || "";  // p. ex. "unitat-01.html"
  const seccio = cos.dataset.seccio || "";        // "inici", "jocs", "recursos"...

  // Evita que un text de la configuració es pugui interpretar com a codi HTML
  function net(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  const cursos = (typeof WEB !== "undefined" && WEB.cursos) ? WEB.cursos : [];
  const actius = cursos.filter(c => c.actiu);
  const trobaCurs = id => cursos.find(c => c.id === id);

  /* ------------------------------------------------ CAPÇALERA ------ */
  function capcalera() {
    const lloc = document.getElementById("capcalera");
    if (!lloc) return;

    const enllacos = [
      { text: "Inici", enllac: "index.html", actiu: seccio === "inici" },
      ...actius.map(c => ({
        text: c.nom, enllac: `cursos/${c.id}/index.html`, actiu: c.id === cursActual
      })),
      ...(WEB.menu || []).map(m => ({
        text: m.text, enllac: m.enllac, actiu: seccio && m.enllac.startsWith(seccio)
      }))
    ];

    lloc.innerHTML = `
      <div class="capcalera__interior">
        <a class="marca" href="${arrel}index.html">
          <span class="marca__indicador" aria-hidden="true">&gt;</span>
          <span class="marca__text">${net(WEB.titol)}<span class="cursor" aria-hidden="true">_</span></span>
        </a>
        <div class="capcalera__accions">
          ${selectorTema()}
          <button class="cerca-boto" type="button" aria-haspopup="dialog" aria-keyshortcuts="/ Control+K">
            <svg class="cerca-boto__icona" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
            <span class="cerca-boto__text">Cerca</span>
            <kbd class="cerca-boto__tecla" aria-hidden="true">/</kbd>
          </button>
          <button class="menu-boto" type="button" aria-expanded="false" aria-controls="menu-principal">
            <span class="menu-boto__icona" aria-hidden="true"></span>
            <span class="menu-boto__text">Menú</span>
          </button>
        </div>
        <nav id="menu-principal" class="menu" aria-label="Menú principal">
          <ul>
            ${enllacos.map(e => `
              <li><a href="${arrel}${net(e.enllac)}"${e.actiu ? ' aria-current="page"' : ""}>${net(e.text)}</a></li>
            `).join("")}
            <li class="menu__tema">${selectorTema()}</li>
          </ul>
        </nav>
      </div>`;

    activaSelectorTema(lloc);

    const boto = lloc.querySelector(".menu-boto");
    const menu = lloc.querySelector(".menu");
    boto.addEventListener("click", () => {
      const obert = boto.getAttribute("aria-expanded") === "true";
      boto.setAttribute("aria-expanded", String(!obert));
      menu.classList.toggle("menu--obert", !obert);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && menu.classList.contains("menu--obert")) {
        boto.setAttribute("aria-expanded", "false");
        menu.classList.remove("menu--obert");
        boto.focus();
      }
    });
  }

  /* ------------------------------------------- SELECTOR DE TEMA --- */
  function temaActual() {
    return document.documentElement.getAttribute("data-tema") || (window.TEMES ? window.TEMES[0].id : "verd");
  }

  function selectorTema() {
    if (!window.TEMES) return "";
    const actual = temaActual();
    return `<fieldset class="selector-tema">
      <legend>Tema de colors</legend>
      ${window.TEMES.map(t => `
        <button class="tema-boto" type="button" data-tema-valor="${net(t.id)}"
                aria-pressed="${t.id === actual}" aria-label="Tema ${net(t.nom.toLowerCase())}" title="Tema ${net(t.nom.toLowerCase())}"></button>
      `).join("")}
    </fieldset>`;
  }

  function activaSelectorTema(lloc) {
    lloc.querySelectorAll(".tema-boto").forEach(b => {
      b.addEventListener("click", () => {
        const id = window.aplicaTema(b.dataset.temaValor, true);
        lloc.querySelectorAll(".tema-boto").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.temaValor === id)));
        document.dispatchEvent(new CustomEvent("canvitema"));
      });
    });
  }

  /* ------------------------------------------------ PEU ------------ */
  function peu() {
    const lloc = document.getElementById("peu");
    if (!lloc) return;
    const any = new Date().getFullYear();
    lloc.innerHTML = `
      <div class="peu__interior">
        <p>© ${any} ${net(WEB.titol)} · ${net(WEB.assignatura)}</p>
        <p>Materials publicats amb llicència
          <a href="${net(WEB.llicencia.url)}" rel="license noopener" target="_blank">${net(WEB.llicencia.nom)}</a>,
          llevat que s'indiqui el contrari.</p>
        <p class="peu__legal">
          <a href="${arrel}avis-legal.html">Avís legal</a>
          <a href="${arrel}privacitat.html">Privacitat</a>
          <a href="${arrel}accessibilitat.html">Accessibilitat</a>
        </p>
      </div>`;
  }

  /* ------------------------------------------- INICI: CURSOS ------- */
  function llistaCursos() {
    const lloc = document.getElementById("llista-cursos");
    if (!lloc) return;
    const etapes = [...new Set(cursos.map(c => c.etapa))];
    lloc.innerHTML = etapes.map(etapa => `
      <section class="etapa" aria-labelledby="etapa-${net(etapa)}">
        <h3 id="etapa-${net(etapa)}" class="etapa__titol">${net(etapa)}</h3>
        <ul class="graella">
          ${cursos.filter(c => c.etapa === etapa).map(c => {
            const n = c.unitats.filter(u => u.publicada).length;
            return c.actiu ? `
              <li class="fitxa">
                <a class="fitxa__enllac" href="${arrel}cursos/${net(c.id)}/index.html">
                  <span class="fitxa__etiqueta">curs actiu</span>
                  <span class="fitxa__titol">${net(c.nom)}</span>
                  <span class="fitxa__text">${n} ${n === 1 ? "unitat publicada" : "unitats publicades"}</span>
                </a>
              </li>` : `
              <li class="fitxa fitxa--inactiva">
                <span class="fitxa__etiqueta">en preparació</span>
                <span class="fitxa__titol">${net(c.nom)}</span>
              </li>`;
          }).join("")}
        </ul>
      </section>`).join("");
  }

  /* -------------------------------------- CURS: LLISTA D'UNITATS --- */
  const ORDINALS = { 1: "Primera", 2: "Segona", 3: "Tercera" };
  const etiqueta = (u, i) => u.codi || String(i + 1).padStart(2, "0");

  function fitxaUnitat(u, i) {
    const prova = u.prova ? `<span class="unitat__prova">Prova: ${net(u.prova)}</span>` : "";
    return u.publicada ? `
      <li class="unitat">
        <a class="unitat__enllac" href="${net(u.fitxer)}">
          <span class="unitat__num">${net(etiqueta(u, i))}</span>
          <span class="unitat__cos">
            <span class="unitat__titol">${net(u.titol)}</span>
            <span class="unitat__text">${net(u.descripcio)}</span>
            ${prova}
          </span>
        </a>
      </li>` : `
      <li class="unitat unitat--inactiva">
        <span class="unitat__num">${net(etiqueta(u, i))}</span>
        <span class="unitat__cos">
          <span class="unitat__titol">${net(u.titol)}</span>
          <span class="unitat__text">${net(u.descripcio)}</span>
          <span class="unitat__prova">Materials properament</span>
        </span>
      </li>`;
  }

  function llistaUnitats() {
    const lloc = document.getElementById("llista-unitats");
    if (!lloc) return;
    const curs = trobaCurs(cursActual);
    if (!curs || !curs.unitats.length) {
      lloc.innerHTML = `<p class="avis">Encara no hi ha unitats en aquest curs.</p>`;
      return;
    }
    const ambIndex = curs.unitats.map((u, i) => ({ u, i }));
    const avaluacions = [...new Set(curs.unitats.map(u => u.avaluacio || 0))];
    lloc.innerHTML = avaluacions.map(a => {
      const titol = a ? `<h3 class="avaluacio__titol">${ORDINALS[a] || a + "a"} avaluació</h3>` : "";
      const items = ambIndex.filter(x => (x.u.avaluacio || 0) === a).map(x => fitxaUnitat(x.u, x.i)).join("");
      return `<div class="avaluacio">${titol}<ol class="unitats">${items}</ol></div>`;
    }).join("");
  }

  /* ------------------------------ UNITAT: MOLLES I ANTERIOR/SEGÜENT */
  function navegacioUnitat() {
    const curs = trobaCurs(cursActual);
    if (!curs || !unitatActual) return;
    const publicades = curs.unitats.filter(u => u.publicada);
    const pos = publicades.findIndex(u => u.fitxer === unitatActual);
    const unitat = publicades[pos];

    const molles = document.getElementById("molles");
    if (molles && unitat) {
      molles.innerHTML = `<ol>
        <li><a href="${arrel}index.html">Inici</a></li>
        <li><a href="index.html">${net(curs.nom)}</a></li>
        <li aria-current="page">${net(unitat.codi || unitat.titol)}</li>
      </ol>`;
    }

    const nav = document.getElementById("navegacio-unitat");
    if (nav && pos !== -1) {
      const ant = publicades[pos - 1], seg = publicades[pos + 1];
      nav.innerHTML = `
        ${ant ? `<a class="boto boto--secundari" href="${net(ant.fitxer)}" rel="prev"><span aria-hidden="true">← </span>${net(ant.codi ? ant.codi + ". " : "")}${net(ant.titol)}</a>` : "<span></span>"}
        <a class="boto boto--secundari" href="index.html">Totes les unitats</a>
        ${seg ? `<a class="boto boto--secundari" href="${net(seg.fitxer)}" rel="next">${net(seg.codi ? seg.codi + ". " : "")}${net(seg.titol)}<span aria-hidden="true"> →</span></a>` : "<span></span>"}`;
    }
  }

  /* ---------------------------------------------- VÍDEOS ----------- */
  // Els vídeos no es carreguen fins que l'alumne hi fa clic:
  // així YouTube/Vimeo no reben cap dada només per obrir la pàgina.
  function videos() {
    document.querySelectorAll(".video[data-youtube], .video[data-vimeo]").forEach(v => {
      const yt = v.dataset.youtube, vm = v.dataset.vimeo;
      const titol = v.dataset.titol || "Vídeo";
      const plataforma = yt ? "YouTube" : "Vimeo";
      const id = yt || vm;

      if (!id || id === "ID_DEL_VIDEO") {
        v.innerHTML = `<div class="video__buit">[ aquí hi anirà el vídeo: «${net(titol)}» ]</div>`;
        return;
      }

      v.innerHTML = `
        <button class="video__portada" type="button">
          <span class="video__play" aria-hidden="true">▶</span>
          <span class="video__titol">${net(titol)}</span>
          <span class="video__nota">Reprodueix el vídeo (${plataforma}). En fer clic, ${plataforma} rebrà dades de connexió.</span>
        </button>`;

      v.querySelector("button").addEventListener("click", () => {
        const src = yt
          ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt)}?autoplay=1&rel=0`
          : `https://player.vimeo.com/video/${encodeURIComponent(vm)}?autoplay=1&dnt=1`;
        v.innerHTML = `<iframe src="${src}" title="${net(titol)}"
          allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
        v.querySelector("iframe").focus();
      });
    });
  }

  /* ------------------------------------- ENLLAÇOS EXTERNS ---------- */
  // Tots els enllaços a altres webs s'obren en una pestanya nova
  // i ho anuncien als lectors de pantalla.
  function enllacosExterns() {
    document.querySelectorAll("main a[href^='http']").forEach(a => {
      if (a.host === location.host) return;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      if (!a.querySelector(".nomes-lector")) {
        a.insertAdjacentHTML("beforeend", '<span class="nomes-lector"> (s\'obre en una pestanya nova)</span>');
      }
    });
  }

  /* -------------------------------------- PLUJA DIGITAL ------------ */
  function pluja() {
    const tela = document.getElementById("pluja");
    const boto = document.getElementById("pluja-boto");
    if (!tela) return;

    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let aturada = reduit;
    try { if (localStorage.getItem("pluja") === "aturada") aturada = true; } catch (e) {}

    const ctx = tela.getContext("2d");
    const lletres = "ABCDEFGHIJKLMNOPQRSTUVWXYZÀÈÉÍÏÒÓÚÜÇ·L'0123456789";
    const mida = 16;
    let columnes = [], amplada = 0, alcada = 0, id = null, darrer = 0;
    let colors = {};
    function llegeixColors() {
      const e = getComputedStyle(document.documentElement);
      colors = {
        pluja: e.getPropertyValue("--pluja").trim() || "#1f9d4f",
        llum: e.getPropertyValue("--pluja-llum").trim() || "#d9ffe6",
        esvai: e.getPropertyValue("--pluja-esvai").trim() || "rgba(7,12,9,0.14)"
      };
    }
    llegeixColors();

    function ajusta() {
      const r = tela.getBoundingClientRect();
      amplada = tela.width = Math.floor(r.width);
      alcada = tela.height = Math.floor(r.height);
      columnes = Array.from({ length: Math.ceil(amplada / mida) }, () => Math.random() * -50);
    }

    function dibuixa(t) {
      id = requestAnimationFrame(dibuixa);
      if (t - darrer < 60) return;         // ~16 fotogrames per segon: suau i lleuger
      darrer = t;
      ctx.fillStyle = colors.esvai;
      ctx.fillRect(0, 0, amplada, alcada);
      ctx.font = `${mida}px ui-monospace, monospace`;
      columnes.forEach((y, i) => {
        const c = lletres[Math.floor(Math.random() * lletres.length)];
        ctx.fillStyle = Math.random() > 0.97 ? colors.llum : colors.pluja;
        ctx.fillText(c, i * mida, y * mida);
        columnes[i] = (y * mida > alcada && Math.random() > 0.975) ? 0 : y + 1;
      });
    }

    function estatic() {
      // Fotograma fix per a qui no vol moviment
      ctx.clearRect(0, 0, amplada, alcada);
      ctx.font = `${mida}px ui-monospace, monospace`;
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = colors.pluja;
      for (let i = 0; i < columnes.length; i++) {
        const llarg = Math.floor(Math.random() * (alcada / mida));
        for (let j = 0; j < llarg; j++) {
          ctx.fillText(lletres[Math.floor(Math.random() * lletres.length)], i * mida, j * mida);
        }
      }
      ctx.globalAlpha = 1;
    }

    function actualitzaBoto() {
      if (!boto) return;
      boto.textContent = aturada ? "▶ Activa l'animació" : "❚❚ Atura l'animació";
      boto.setAttribute("aria-pressed", String(aturada));
    }

    function engega() {
      cancelAnimationFrame(id);
      if (aturada) estatic(); else id = requestAnimationFrame(dibuixa);
      actualitzaBoto();
    }

    ajusta(); engega();
    let temps;
    window.addEventListener("resize", () => {
      clearTimeout(temps);
      temps = setTimeout(() => { ajusta(); engega(); }, 200);
    });
    document.addEventListener("canvitema", () => {
      llegeixColors();
      ctx.clearRect(0, 0, amplada, alcada);
      engega();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(id); else engega();
    });
    if (boto) {
      boto.hidden = false;
      boto.addEventListener("click", () => {
        aturada = !aturada;
        try { localStorage.setItem("pluja", aturada ? "aturada" : "activa"); } catch (e) {}
        engega();
      });
    }
  }

  /* ------------------------------------- SALT A UN APARTAT ------- */
  // Tanca el diàleg obert i porta l'usuari a l'apartat, amb el focus al títol.
  function saltaDesDeDialeg(e, dialeg) {
    const a = e.target.closest("a");
    if (!a) return;
    const desti = new URL(a.href, location.href);
    const mateixaPagina = desti.pathname === location.pathname && desti.hash;
    dialeg.close();
    if (!mateixaPagina) return;            // una altra pàgina: el navegador hi va sol
    const el = document.getElementById(decodeURIComponent(desti.hash.slice(1)));
    if (!el) return;
    e.preventDefault();
    const suau = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    history.pushState(null, "", desti.hash);
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "start", behavior: suau ? "smooth" : "auto" });
  }

  /* ------------------------------------------------ CERCADOR ------- */
  // L'índex (js/cerca-index.js) el genera eines/indexa.py en publicar.
  const DIACRITICS = /[̀-ͯ]/g;

  // Passa a minúscules i treu accents i punts volats, recordant on era cada lletra
  function normalitza(text) {
    let n = "";
    const mapa = [];
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      let r = c === "·" || c === "•" ? "" : c === "’" ? "'" : c.normalize("NFD").replace(DIACRITICS, "").toLowerCase();
      for (const ch of r) { n += ch; mapa.push(i); }
    }
    return { n, mapa };
  }

  function marca(text, paraules) {
    const { n, mapa } = normalitza(text);
    const trams = [];
    paraules.forEach(p => {
      let i = n.indexOf(p);
      while (i !== -1) { trams.push([i, i + p.length]); i = n.indexOf(p, i + p.length); }
    });
    if (!trams.length) return net(text);
    trams.sort((a, b) => a[0] - b[0]);
    const units = [];
    trams.forEach(t => {
      const darrer = units[units.length - 1];
      if (darrer && t[0] <= darrer[1]) darrer[1] = Math.max(darrer[1], t[1]); else units.push([...t]);
    });
    let html = "", pos = 0;
    units.forEach(([a, b]) => {
      const ini = mapa[a], fi = mapa[b - 1] + 1;
      html += net(text.slice(pos, ini)) + "<mark>" + net(text.slice(ini, fi)) + "</mark>";
      pos = fi;
    });
    return html + net(text.slice(pos));
  }

  let entrades = null;
  function preparaIndex() {
    if (entrades || !window.INDEX_CERCA) return;
    entrades = window.INDEX_CERCA.map(e => ({
      ...e, nt: normalitza(e.t).n, nr: normalitza(e.r).n, nx: normalitza(e.x)
    }));
  }

  function cercaEntrades(consulta) {
    const paraules = [...new Set(normalitza(consulta).n.split(/[\s,;:.!?¿¡()"«»]+/).filter(p => p.length >= 2))];
    if (!paraules.length || !entrades) return { paraules, resultats: [], total: 0 };
    const resultats = [];
    entrades.forEach(e => {
      let punts = 0, alContingut = 0;
      for (const p of paraules) {
        const aT = e.nt.includes(p), aR = e.nr.includes(p), aX = e.nx.n.includes(p);
        if (!aT && !aR && !aX) return;
        if (aT || aX) alContingut++;
        if (aT) punts += 12 + (new RegExp("(^|[^a-z0-9])" + p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(e.nt) ? 6 : 0);
        if (aR) punts += 2;
        if (aX) punts += 1 + Math.min(e.nx.n.split(p).length - 1, 6);
      }
      // La ruta (curs › unitat) només suma si alguna paraula és al títol o al text
      if (!alContingut) return;
      resultats.push({ e, punts });
    });
    resultats.sort((a, b) => b.punts - a.punts);
    return { paraules, resultats: resultats.slice(0, 25), total: resultats.length };
  }

  function fragment(e, paraules) {
    const { n, mapa } = e.nx;
    let pos = Infinity;
    paraules.forEach(p => { const i = n.indexOf(p); if (i !== -1 && i < pos) pos = i; });
    if (pos === Infinity) pos = 0;
    const iniN = Math.max(0, pos - 70), fiN = Math.min(n.length, pos + 150);
    if (!n.length) return "";
    const ini = mapa[iniN], fi = fiN >= n.length ? e.x.length : mapa[fiN];
    return (ini > 0 ? "…" : "") + marca(e.x.slice(ini, fi), paraules) + (fi < e.x.length ? "…" : "");
  }

  function cercador() {
    const boto = document.querySelector(".cerca-boto");
    if (!boto) return;
    document.body.insertAdjacentHTML("beforeend", `
      <dialog class="cerca" id="cerca" aria-label="Cerca al web">
        <form class="cerca__cap" role="search">
          <svg class="cerca__icona" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
          <label for="cerca-camp" class="nomes-lector">Cerca al web</label>
          <input id="cerca-camp" class="cerca__camp" type="search" autocomplete="off" spellcheck="false"
                 placeholder="Cerca: adjectiu, Verdaguer, diglòssia…" aria-describedby="cerca-estat" aria-controls="cerca-resultats">
          <button class="cerca__tanca" type="button">Tanca<span class="nomes-lector"> la cerca</span></button>
        </form>
        <p class="cerca__estat" id="cerca-estat" role="status" aria-live="polite">Escriu una o més paraules. No cal posar accents.</p>
        <ul class="cerca__resultats" id="cerca-resultats"></ul>
      </dialog>`);

    const dialeg = document.getElementById("cerca");
    const camp = document.getElementById("cerca-camp");
    const estat = document.getElementById("cerca-estat");
    const llista = document.getElementById("cerca-resultats");
    let carregant = false;

    function carregaIndex(despres) {
      if (window.INDEX_CERCA) { preparaIndex(); despres(); return; }
      if (carregant) return;
      carregant = true;
      estat.textContent = "Carregant el cercador…";
      const sc = document.createElement("script");
      sc.src = arrel + "js/cerca-index.js";
      sc.onload = () => { preparaIndex(); despres(); };
      sc.onerror = () => { estat.textContent = "No s'ha pogut carregar el cercador. Torna-ho a provar més tard."; };
      document.head.appendChild(sc);
    }

    function mostra() {
      const consulta = camp.value.trim();
      if (!entrades) return;
      const { paraules, resultats, total } = cercaEntrades(consulta);
      if (!paraules.length) {
        llista.innerHTML = "";
        estat.textContent = "Escriu una o més paraules. No cal posar accents.";
        return;
      }
      estat.textContent = total
        ? `${total} ${total === 1 ? "resultat" : "resultats"} per «${consulta}»` + (total > resultats.length ? ` (es mostren els ${resultats.length} més rellevants)` : "")
        : `Cap resultat per «${consulta}». Prova amb una altra paraula o amb menys paraules.`;
      llista.innerHTML = resultats.map(({ e }) => `
        <li><a class="cerca__resultat" href="${net(arrel + e.u)}">
          <span class="cerca__ruta">${marca(e.r, paraules)}</span>
          <span class="cerca__titol">${marca(e.t, paraules)}</span>
          ${e.x ? `<span class="cerca__fragment">${fragment(e, paraules)}</span>` : ""}
        </a></li>`).join("");
    }

    function obre() {
      if (!dialeg.open) dialeg.showModal();
      camp.focus();
      camp.select();
      carregaIndex(mostra);
    }
    const tanca = () => dialeg.close();

    boto.addEventListener("click", obre);
    dialeg.querySelector(".cerca__tanca").addEventListener("click", tanca);
    dialeg.addEventListener("click", e => { if (e.target === dialeg) tanca(); });
    llista.addEventListener("click", e => saltaDesDeDialeg(e, dialeg));
    // Esc tanca el cercador encara que s'estigui escrivint
    camp.addEventListener("keydown", e => { if (e.key === "Escape") { e.preventDefault(); tanca(); } });

    let espera;
    camp.addEventListener("input", () => { clearTimeout(espera); espera = setTimeout(mostra, 90); });
    dialeg.querySelector("form").addEventListener("submit", e => {
      e.preventDefault();
      const primer = llista.querySelector("a");
      if (primer) primer.click();
    });

    // Fletxes amunt i avall per moure's pels resultats
    dialeg.addEventListener("keydown", e => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const enllacos = [...llista.querySelectorAll("a")];
      if (!enllacos.length) return;
      const i = enllacos.indexOf(document.activeElement);
      e.preventDefault();
      if (e.key === "ArrowDown") (enllacos[i + 1] || enllacos[0]).focus();
      else if (i <= 0) camp.focus();
      else enllacos[i - 1].focus();
    });

    // Dreceres: «/» o Ctrl+K obren el cercador
    document.addEventListener("keydown", e => {
      const escrivint = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
      if ((e.key === "/" && !escrivint) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        obre();
      }
    });
  }

  /* ------------------------------------------- ÍNDEX DE LA PÀGINA -- */
  function slugJS(text) {
    return text.normalize("NFD").replace(DIACRITICS, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "apartat";
  }

  function indexPagina() {
    if (!cursActual) return;
    const main = document.getElementById("contingut");
    const titols = [...main.querySelectorAll("h2, h3")].filter(h => !h.closest(".caixa, details, dialog"));
    if (titols.length < 3) return;

    titols.forEach(h => {
      if (h.id) return;
      let id = slugJS(h.textContent), n = 2;
      while (document.getElementById(id)) id = `${slugJS(h.textContent)}-${n++}`;
      h.id = id;
    });

    // Llista niada: apartats (h2) i temes (h3)
    let html = "<ol>", obert = false;
    titols.forEach(h => {
      const enllac = `<a href="#${h.id}" data-desti="${h.id}">${net(h.textContent.trim())}</a>`;
      if (h.tagName === "H2") {
        if (obert) html += "</ol></li>";
        html += `<li>${enllac}<ol>`;
        obert = true;
      } else {
        if (!obert) { html += "<li><ol>"; obert = true; }
        html += `<li class="index-pagina__sub">${enllac}</li>`;
      }
    });
    if (obert) html += "</ol></li>";
    html += "</ol>";
    html = html.replace(/<ol><\/ol>/g, "");

    // Ordinador: columna lateral fixa
    const cos = document.createElement("div");
    cos.className = "pagina__cos";
    while (main.firstChild) cos.appendChild(main.firstChild);
    main.appendChild(cos);
    main.classList.add("amb-index");
    main.insertAdjacentHTML("beforeend", `
      <aside class="index-pagina" aria-labelledby="index-pagina-titol">
        <p class="index-pagina__titol" id="index-pagina-titol">En aquesta pàgina</p>
        <nav aria-label="Índex de la pàgina">${html}</nav>
        <a class="index-pagina__amunt" href="#contingut">↑ Torna a dalt</a>
      </aside>`);

    // Mòbil i tauleta: botons flotants
    document.body.insertAdjacentHTML("beforeend", `
      <div class="flotants">
        <a class="flotant flotant--amunt" href="#contingut" aria-label="Torna a dalt" hidden>↑</a>
        <button class="flotant" type="button" aria-haspopup="dialog">☰ Índex</button>
      </div>
      <dialog class="index-mobil" aria-labelledby="index-mobil-titol">
        <div class="index-mobil__cap">
          <p class="index-pagina__titol" id="index-mobil-titol">En aquesta pàgina</p>
          <button class="cerca__tanca" type="button">Tanca<span class="nomes-lector"> l'índex</span></button>
        </div>
        <nav aria-label="Índex de la pàgina">${html}</nav>
      </dialog>`);
    document.body.classList.add("te-flotants");

    const dialeg = document.querySelector(".index-mobil");
    document.querySelector(".flotants button").addEventListener("click", () => dialeg.showModal());
    dialeg.querySelector(".cerca__tanca").addEventListener("click", () => dialeg.close());
    dialeg.addEventListener("click", e => {
      if (e.target === dialeg) dialeg.close(); else saltaDesDeDialeg(e, dialeg);
    });

    const amunt = document.querySelector(".flotant--amunt");
    const actualitzaAmunt = () => { amunt.hidden = window.scrollY < 500; };
    window.addEventListener("scroll", actualitzaAmunt, { passive: true });
    actualitzaAmunt();

    // Ressalta l'apartat que s'està llegint
    const enllacos = [...document.querySelectorAll(".index-pagina a[data-desti], .index-mobil a[data-desti]")];
    const marcaActiu = id => enllacos.forEach(a => {
      if (a.dataset.desti === id) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
    // L'apartat actiu és el darrer títol que ja ha passat per davall de la capçalera
    let pendent = false;
    function actualitzaActiu() {
      pendent = false;
      let actiu = titols[0];
      for (const h of titols) {
        if (h.getBoundingClientRect().top <= 130) actiu = h; else break;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) actiu = titols[titols.length - 1];
      marcaActiu(actiu.id);
    }
    window.addEventListener("scroll", () => {
      if (!pendent) { pendent = true; requestAnimationFrame(actualitzaActiu); }
    }, { passive: true });
    actualitzaActiu();
  }

  /* ------------------------------------------------ JOCS ----------- */
  // La llista de jocs és a js/jocs.js
  function unitatDeJoc(j) {
    const curs = trobaCurs(j.curs);
    const u = curs && j.unitat ? curs.unitats.find(x => x.fitxer === j.unitat) : null;
    return { curs, u };
  }

  function llistaJocs() {
    const lloc = document.getElementById("llista-jocs");
    if (!lloc) return;
    const jocs = window.JOCS || [];
    if (!jocs.length) { lloc.innerHTML = '<p class="avis">Encara no hi ha jocs.</p>'; return; }
    const cursosAmbJocs = cursos.filter(c => jocs.some(j => j.curs === c.id));
    lloc.innerHTML = cursosAmbJocs.map(c => `
      <section class="seccio" aria-labelledby="jocs-${net(c.id)}">
        <h2 id="jocs-${net(c.id)}">${net(c.nom)}</h2>
        <div class="jocs">
          ${jocs.filter(j => j.curs === c.id).map(j => {
            const { u } = unitatDeJoc(j);
            const relacio = u
              ? (u.publicada
                  ? `<a href="${arrel}cursos/${net(c.id)}/${net(u.fitxer)}">${net(u.codi || "")}. ${net(u.titol)}</a>`
                  : `${net(u.codi || "")}. ${net(u.titol)}`)
              : "";
            return `
            <article class="joc-fitxa" aria-labelledby="joc-${net(j.carpeta)}">
              <a class="joc-fitxa__imatge" href="${net(j.carpeta)}/index.html" tabindex="-1" aria-hidden="true">
                <img src="${net(j.carpeta)}/portada.jpg" alt="" width="960" height="540" loading="lazy">
              </a>
              <div class="joc-fitxa__cos">
                <p class="joc-fitxa__part">${net(j.part || "")}</p>
                <h3 id="joc-${net(j.carpeta)}" class="joc-fitxa__titol">${net(j.titol)}</h3>
                <p>${net(j.descripcio)}</p>
                ${j.detall ? `<p class="joc-fitxa__detall">${net(j.detall)}</p>` : ""}
                ${relacio ? `<p class="joc-fitxa__detall">Forma part del temari de ${net(c.nom)} · ${relacio}</p>` : ""}
                <p><a class="boto" href="${net(j.carpeta)}/index.html">▶ Juga a «${net(j.titol)}»</a></p>
              </div>
            </article>`;
          }).join("")}
        </div>
      </section>`).join("");
    // Si s'hi arriba des del cercador (#joc-…), porta l'usuari a la fitxa ara que ja existeix
    if (location.hash) {
      const desti = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (desti) requestAnimationFrame(() => desti.scrollIntoView({ block: "start" }));
    }
  }

  // A cada unitat de programació, avisa si hi ha un joc relacionat
  function jocDeLaUnitat() {
    if (!cursActual || !unitatActual) return;
    const pinta = () => {
      const jocs = (window.JOCS || []).filter(j => j.curs === cursActual && j.unitat === unitatActual);
      const cap = document.querySelector(".capcalera-pagina");
      if (!jocs.length || !cap) return;
      cap.insertAdjacentHTML("afterend", jocs.map(j => `
        <aside class="joc-avis" aria-label="Joc d'aquesta unitat">
          <img src="${arrel}jocs/${net(j.carpeta)}/portada.jpg" alt="" width="160" height="90" loading="lazy">
          <div>
            <p class="joc-avis__etiqueta">Joc d'aquesta unitat · ${net(j.part || "")}</p>
            <p class="joc-avis__titol">${net(j.titol)}</p>
          </div>
          <a class="boto" href="${arrel}jocs/${net(j.carpeta)}/index.html">▶ Juga</a>
        </aside>`).join(""));
    };
    if (window.JOCS) { pinta(); return; }
    const sc = document.createElement("script");
    sc.src = arrel + "js/jocs.js";
    sc.onload = pinta;
    document.head.appendChild(sc);
  }

  /* --------------------------------------- TAULES AL MÒBIL --------- */
  // Les taules de 3 columnes o més es mostren com a fitxes a les pantalles estretes:
  // cada cel·la porta el nom de la seva columna.
  function taulesMobil() {
    document.querySelectorAll("main table").forEach(t => {
      const caps = [...t.querySelectorAll("thead th")].map(th => th.textContent.trim());
      if (caps.length < 3) return;
      t.classList.add("apila");
      t.querySelectorAll("tbody tr").forEach(tr => {
        let col = 0;
        [...tr.children].forEach(c => {
          c.dataset.l = caps[col] || "";
          col += c.colSpan || 1;
        });
      });
    });
  }

  /* ---------------------------------------------- INICI ------------ */
  capcalera();
  peu();
  llistaCursos();
  llistaUnitats();
  llistaJocs();
  jocDeLaUnitat();
  taulesMobil();
  navegacioUnitat();
  indexPagina();
  cercador();
  videos();
  enllacosExterns();
  pluja();
})();
