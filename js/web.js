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

  /* ---------------------------------------------- INICI ------------ */
  capcalera();
  peu();
  llistaCursos();
  llistaUnitats();
  navegacioUnitat();
  videos();
  enllacosExterns();
  pluja();
})();
