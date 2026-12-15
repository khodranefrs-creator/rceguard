/* RCE Guard — independent reference implementation (client-side demo).
   Public MINVU sample records, December 2026 edition.
   Clock logic follows docs/02-track-n/09-implementation-specifications.md */
(function () {
  "use strict";

  var EDITION = "diciembre 2026";
  var SOURCE = "https://proveedores-tecnicos.minvu.gob.cl";

  var ENTITIES = [
    { id: "antonio-omar-medina-guajardo-metropolitana", name: "ANTONIO OMAR MEDINA GUAJARDO", category: "primera", region: "Metropolitana", exp: "2026-12-28", status: "VIGENTE", missedYear: null },
    { id: "leopoldo-german-arturo-palma-wenzel-metropolitana", name: "LEOPOLDO GERMÁN ARTURO PALMA WENZEL", category: "primera", region: "Metropolitana", exp: "2026-12-28", status: "VIGENTE", missedYear: null },
    { id: "carlos-enrique-burgos-arellano-maule", name: "CARLOS ENRIQUE BURGOS ARELLANO", category: "segunda", region: "Maule", exp: "2027-01-29", status: "VIGENTE", missedYear: null },
    { id: "jose-manuel-gelmi-weston-valparaiso", name: "JOSÉ MANUEL GELMI WESTON", category: "primera", region: "Valparaiso", exp: "2027-02-12", status: "VIGENTE", missedYear: null },
    { id: "alfonso-larrain-vial-metropolitana", name: "ALFONSO LARRAÍN VIAL", category: "primera", region: "Metropolitana", exp: "2027-09-23", status: "VIGENTE", missedYear: 2026 },
    { id: "jaime-demetrio-concha-larrain-metropolitana", name: "JAIME DEMETRIO CONCHA LARRAÍN", category: "primera", region: "Metropolitana", exp: "2027-11-29", status: "VIGENTE", missedYear: 2026 },
    { id: "antonio-jose-skorin-pancirov-antofagasta", name: "ANTONIO JOSÉ SKORIN PANCIROV", category: "primera", region: "Antofagasta", exp: "2028-01-27", status: "VIGENTE", missedYear: null },
    { id: "claudio-javier-fernandez-risco-metropolitana", name: "CLAUDIO JAVIER FERNÁNDEZ RISCO", category: "tercera", region: "Metropolitana", exp: "2031-12-31", status: "VIGENTE", missedYear: null }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function utc(y, m, d) { return Date.UTC(y, m - 1, d); }
  function parseDate(s) { var p = s.split("-"); return utc(+p[0], +p[1], +p[2]); }
  function todayUTC() { var n = new Date(); return utc(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate()); }
  function fmt(ts) {
    var d = new Date(ts);
    return String(d.getUTCDate()).padStart(2, "0") + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + d.getUTCFullYear();
  }
  function days(toTs) { return Math.round((toTs - todayUTC()) / 86400000); }

  function expiryClock(e) {
    var left = days(parseDate(e.exp));
    var label, cls;
    if (left < 0) { label = "Inscripción vencida hace " + Math.abs(left) + " días"; cls = "bad"; }
    else if (left <= 30) { label = "Vencimiento inminente · aviso a 1 mes"; cls = "bad"; }
    else if (left <= 90) { label = "Iniciar renovación · aviso a 3 meses"; cls = "bad"; }
    else if (left <= 180) { label = "Iniciar renovación · aviso a 6 meses"; cls = "warn"; }
    else if (left <= 365) { label = "Ventana de renovación abierta · aviso a 12 meses"; cls = "warn"; }
    else { label = "Vigente · sin aviso pendiente"; cls = "ok"; }
    return { left: left, label: label, cls: cls, filing: fmt(parseDate(e.exp) - 365 * 86400000) };
  }

  function julyClock(e) {
    var n = new Date(), y = n.getUTCFullYear(), m = n.getUTCMonth() + 1;
    var start = utc(y, 7, 1), end = utc(y, 7, 31), t = todayUTC();
    var label, cls, missed = e.missedYear;
    if (t > end) { label = "Ventana de julio " + y + " cerrada · actualización pendiente"; cls = "bad"; missed = y; }
    else if (t >= start) { label = "Ventana de julio " + y + " abierta"; cls = "warn"; }
    else { label = "Próxima ventana: julio " + y; cls = "ok"; }
    return { label: label, cls: cls, missed: missed, window: "01-07-" + y + " — 31-07-" + y };
  }

  function proofCard(e) {
    var x = expiryClock(e), j = julyClock(e);
    return '<article class="card" aria-label="Ficha de ' + esc(e.name) + '">' +
      '<div class="proof-head"><div><h2>' + esc(e.name) + '</h2>' +
      '<p class="small">Revisores de Proyecto de Cálculo Estructural · categoría ' + esc(e.category) + ' · ' + esc(e.region) + '</p></div>' +
      '<span class="badge ' + x.cls + '">' + esc(x.label) + '</span></div>' +
      '<span class="edition">Nómina MINVU · ' + EDITION + '</span>' +
      '<div class="grid two">' +
      '<section class="clock"><div class="label">Vigencia seis años</div>' +
      '<div class="date">' + fmt(parseDate(e.exp)) + '</div>' +
      '<div class="days">' + x.left + ' días restantes · registro de renovación: ' + esc(x.filing) + '</div></section>' +
      '<section class="clock"><div class="label">Actualización anual de julio</div>' +
      '<div class="date">' + esc(j.window) + '</div>' +
      '<div class="days">' + esc(j.label) + (j.missed ? ' · año pendiente: ' + j.missed : '') + '</div></section>' +
      '</div><p class="small">Servicio independiente de vigilancia. No afiliado al MINVU ni al Estado de Chile. ' +
      'Verifique esta ficha en <a href="' + SOURCE + '" rel="noopener">la nómina oficial</a>.</p></article>';
  }

  function normalize(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  }
  function find(q) {
    var terms = normalize(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return ENTITIES.filter(function (e) {
      var hay = normalize(e.name + " " + e.region + " " + e.id);
      return terms.every(function (t) { return hay.indexOf(t) >= 0; });
    });
  }

  function initLookup() {
    var input = document.getElementById("lookupQ"), btn = document.getElementById("lookupBtn"), out = document.getElementById("lookupOut");
    function run() {
      var q = input.value;
      if (!q.trim()) { out.innerHTML = '<p class="msg err">Ingresa el nombre del revisor o su identificador.</p>'; return; }
      var m = find(q);
      if (!m.length) { out.innerHTML = '<p class="msg err">Ningún revisor coincide en esta muestra de la nómina pública.</p>'; return; }
      out.innerHTML = m.map(proofCard).join("");
    }
    if (btn) btn.addEventListener("click", run);
    if (input) input.addEventListener("keydown", function (ev) { if (ev.key === "Enter") { ev.preventDefault(); run(); } });
    if (out) out.innerHTML = '<p class="small">Muestra pública: ' + ENTITIES.length + ' fichas de la edición ' + EDITION + '. Prueba con “Larrain” o “Medina”.</p>';
  }

  function initDirectory() {
    var q = document.getElementById("dirQ"), tbody = document.getElementById("dirRows"), count = document.getElementById("dirCount");
    function render() {
      var list = find(q.value);
      if (!q.value.trim()) list = ENTITIES;
      tbody.innerHTML = list.map(function (e) {
        var x = expiryClock(e);
        return '<tr><td><a href="/revisor?id=' + encodeURIComponent(e.id) + '">' + esc(e.name) + '</a></td>' +
          '<td>' + esc(e.region) + '</td><td class="date">' + fmt(parseDate(e.exp)) + '</td>' +
          '<td><span class="badge ' + x.cls + '">' + esc(x.label) + '</span></td></tr>';
      }).join("");
      count.textContent = list.length + " de " + ENTITIES.length + " fichas";
    }
    if (q) q.addEventListener("input", render);
    render();
  }

  function initDetail() {
    var params = new URLSearchParams(location.search), id = params.get("id");
    var e = ENTITIES.filter(function (x) { return x.id === id; })[0];
    var out = document.getElementById("detailOut");
    if (!out) return;
    out.innerHTML = e ? proofCard(e) : '<p class="msg err">Ficha no encontrada en esta muestra. <a href="/revisores">Volver al directorio</a>.</p>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    if (page === "home") initLookup();
    if (page === "directory") initDirectory();
    if (page === "detail") initDetail();
  });
})();
