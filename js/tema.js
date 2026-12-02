/* =====================================================================
   TEMA.JS — aplica el tema de colors triat per l'usuari
   Es carrega al <head> de cada pàgina, ABANS dels estils, perquè la
   pàgina no faci un parpelleig de colors en obrir-se.
   ===================================================================== */
window.TEMES = [
  // color = color de la barra del navegador al mòbil (el de la capçalera)
  { id: "verd",    nom: "Verd fosc",     color: "#173d2d" },
  { id: "vermell", nom: "Vermell fosc",  color: "#4a161c" },
  { id: "crema",   nom: "Clar",          color: "#1f4d3a" },
];

window.aplicaTema = function (id, desa) {
  const tema = window.TEMES.find(t => t.id === id) || window.TEMES[0];
  const arrel = document.documentElement;
  arrel.setAttribute("data-tema", tema.id);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", tema.color);
  if (desa) { try { localStorage.setItem("tema", tema.id); } catch (e) {} }
  return tema.id;
};

(function () {
  let desat = null;
  try { desat = localStorage.getItem("tema"); } catch (e) {}
  // Sense preferència desada, s'aplica el primer tema de la llista
  window.aplicaTema(desat || window.TEMES[0].id, false);
})();
