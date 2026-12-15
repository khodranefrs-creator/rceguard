/* RCE Guard — UI behaviours for the reference implementation.
   Consumes window.RCEData; all numbers shown are derived from the demo sample. */
(function () {
  "use strict";
  var D = window.RCEData;
  if (!D) return;
  var esc = D.esc, fmt = D.fmt, expiry = D.expiryClock, july = D.julyClock;

  function badge(cls, text) { return '<span class="badge ' + cls + '"><span class="dotmark"></span>' + esc(text) + '</span>'; }
  function stateLabel(x) { return badge(x.cls, x.label); }

  function proofCard(e) {
    var x = expiry(e), j = july(e);
    return '<article class="panel">' +
      '<div class="panel-head"><div><h3>' + esc(e.name) + '</h3>' +
      '<p class="muted" style="font-size:13px;margin-top:4px">Revisores de Proyecto de Cálculo Estructural · categoría ' + esc(e.category) + ' · ' + esc(e.region) + '</p></div>' +
      stateLabel(x) + '</div>' +
      '<div class="panel-body">' +
      '<p class="mono muted" style="margin-bottom:14px">Nómina MINVU · ' + D.EDITION + ' · registro ' + esc(e.id) + '</p>' +
      '<div class="grid g2">' +
      '<div class="metric"><div class="k">Vigencia — seis años</div><div class="v" style="font-size:22px">' + x.date + '</div><div class="s">' + x.left + ' días restantes · registro de renovación ' + x.filing + '</div></div>' +
      '<div class="metric"><div class="k">Actualización anual de julio</div><div class="v" style="font-size:22px">' + esc(j.window) + '</div><div class="s">' + esc(j.label) + '</div></div>' +
      '</div><div style="margin-top:16px">' + badge("info", "DEMO · dato público de muestra") + ' ' + badge(j.cls, j.key === "unknown" ? "No verificado" : j.label) + '</div>' +
      '<p class="muted" style="font-size:12px;margin-top:14px">Servicio independiente, no afiliado al MINVU ni al Estado de Chile. Verifique en <a href="' + D.SOURCE + '" rel="noopener">la nómina oficial</a>. ' +
      'Los estados se calculan sobre una muestra; no constituyen un dictamen legal.</p>' +
      '</div></article>';
  }

  function initLookup() {
    var input = document.getElementById("lookupQ"), btn = document.getElementById("lookupBtn"), out = document.getElementById("lookupOut");
    if (!out) return;
    function run() {
      var q = input.value;
      if (!q.trim()) { out.innerHTML = '<p class="muted">Ingresa un nombre para consultar la muestra pública.</p>'; return; }
      var m = D.find(q);
      out.innerHTML = m.length ? '<p class="muted" style="margin-bottom:12px">' + m.length + ' resultado(s) en la muestra · edición ' + D.EDITION + '</p>' + m.map(proofCard).join("")
        : '<div class="empty"><b>Sin coincidencias</b><span>Ningún registro de la muestra coincide. Prueba con “Larrain”, “Medina” o una región.</span></div>';
    }
    if (btn) btn.addEventListener("click", run);
    if (input) input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); run(); } });
    out.innerHTML = '<p class="muted">Muestra pública: ' + D.ENTITIES.length + ' fichas de la edición ' + D.EDITION + '. Prueba con “Larrain” o “Medina”.</p>';
  }

  function rowsFor(list) {
    return list.map(function (e) {
      var x = expiry(e), j = july(e);
      return '<tr><td><a class="row-title" href="/revisor?id=' + encodeURIComponent(e.id) + '">' + esc(e.name) + '</a><div class="row-sub">' + esc(e.id) + '</div></td>' +
        '<td>' + esc(e.category) + '</td><td>' + stateLabel(x) + '</td><td class="num">' + x.date + '</td>' +
        '<td>' + badge(j.cls, j.key === "unknown" ? "No verificado" : "Julio " + j.key.replace("_", " ")) + '</td>' +
        '<td class="mono muted">' + D.EDITION + '</td></tr>';
    }).join("");
  }

  function initDirectory() {
    var q = document.getElementById("dirQ"), body = document.getElementById("dirRows"), count = document.getElementById("dirCount");
    if (!body) return;
    var status = "all", sort = "exp";
    function render() {
      var list = q.value.trim() ? D.find(q.value) : D.ENTITIES.slice();
      if (status === "attention") list = list.filter(function (e) { return expiry(e).left <= 180; });
      if (status === "healthy") list = list.filter(function (e) { return expiry(e).left > 180; });
      list.sort(function (a, b) { return sort === "name" ? a.name.localeCompare(b.name) : D.parseDate(a.exp) - D.parseDate(b.exp); });
      body.innerHTML = list.length ? rowsFor(list) : '<tr><td colspan="6"><div class="empty"><b>Sin resultados</b><span>Ajusta la búsqueda o los filtros.</span></div></td></tr>';
      count.textContent = list.length + " de " + D.ENTITIES.length + " registros de muestra";
    }
    if (q) q.addEventListener("input", render);
    document.querySelectorAll("[data-status]").forEach(function (c) { c.addEventListener("click", function () {
      status = c.getAttribute("data-status");
      document.querySelectorAll("[data-status]").forEach(function (x) { x.classList.toggle("active", x === c); });
      render();
    }); });
    document.querySelectorAll("[data-sort]").forEach(function (c) { c.addEventListener("click", function () {
      sort = c.getAttribute("data-sort");
      document.querySelectorAll("[data-sort]").forEach(function (x) { x.classList.toggle("active", x === c); });
      render();
    }); });
    render();
  }

  function initDetail() {
    var out = document.getElementById("detailOut");
    if (!out) return;
    var id = new URLSearchParams(location.search).get("id");
    var e = D.ENTITIES.filter(function (x) { return x.id === id; })[0];
    out.innerHTML = e ? proofCard(e) : '<div class="empty"><b>Ficha no encontrada</b><span><a href="/revisores">Volver al directorio</a></span></div>';
  }

  function initRecords() {
    var body = document.getElementById("recordsRows"), q = document.getElementById("recordsQ");
    if (!body) return;
    function render() { var l = q.value.trim() ? D.find(q.value) : D.ENTITIES; body.innerHTML = rowsFor(l); }
    if (q) q.addEventListener("input", render);
    render();
  }

  function initDashboard() {
    var attention = D.ENTITIES.filter(function (e) { return expiry(e).left <= 180; }).length;
    var healthy = D.ENTITIES.length - attention;
    var soon = D.ENTITIES.filter(function (e) { return expiry(e).left <= 365; }).length;
    function set(id, v) { var el = document.getElementById(id); if (el) el.textContent = v; }
    set("mRecords", D.ENTITIES.length); set("mAttention", attention); set("mHealthy", healthy); set("mSoon", soon);
    set("freshness", D.EDITION);
    var tbody = document.getElementById("dashRows");
    if (tbody) {
      var sorted = D.ENTITIES.slice().sort(function (a, b) { return D.parseDate(a.exp) - D.parseDate(b.exp); }).slice(0, 5);
      tbody.innerHTML = rowsFor(sorted);
    }
    var tl = document.getElementById("dashTimeline");
    if (tl) {
      var next = D.ENTITIES.slice().sort(function (a, b) { return D.parseDate(a.exp) - D.parseDate(b.exp); }).slice(0, 4);
      tl.innerHTML = next.map(function (e) {
        var x = expiry(e);
        return '<div class="tl-item ' + (x.cls === "bad" ? "bad" : x.cls === "warn" ? "warn" : "") + '"><div class="tl-date">' + x.date + '</div>' +
          '<div style="font-weight:600;margin-top:3px">' + esc(e.name) + '</div><div class="muted" style="font-size:12px">' + esc(x.label) + '</div></div>';
      }).join("");
    }
    var bar = document.getElementById("coverageBar");
    if (bar) bar.style.width = Math.round(healthy / D.ENTITIES.length * 100) + "%";
  }

  function initChanges() {
    var out = document.getElementById("changeFeed");
    if (!out) return;
    out.innerHTML = '<div class="empty"><b>Sin eventos de cambio observados</b>' +
      '<span>Esta demostración no ingiere ediciones de la nómina, por lo que no hay cambios detectados reales. ' +
      'El historial y la detección de cambios son funcionalidad planificada, no operativa.</span></div>';
  }

  function initDeadlines() {
    var out = document.getElementById("deadlineList");
    if (!out) return;
    var sorted = D.ENTITIES.slice().sort(function (a, b) { return D.parseDate(a.exp) - D.parseDate(b.exp); });
    out.innerHTML = sorted.map(function (e) {
      var x = expiry(e);
      return '<div class="feed-item"><div class="feed-when">' + x.date + '</div>' +
        '<div><div class="feed-title">' + esc(e.name) + '</div><div class="feed-sub">Vigencia de seis años · ' + esc(e.region) + '</div></div>' + stateLabel(x) + '</div>';
    }).join("");
  }

  function initNav() {
    var b = document.querySelector(".mobile-toggle"), n = document.querySelector(".site-nav");
    if (b && n) b.addEventListener("click", function () { n.classList.toggle("open"); });
    document.querySelectorAll(".tab").forEach(function (t) { t.addEventListener("click", function () {
      document.querySelectorAll(".tab").forEach(function (x) { x.classList.toggle("active", x === t); });
      var target = t.getAttribute("data-tab");
      document.querySelectorAll("[data-panel]").forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== target; });
    }); });
    document.querySelectorAll("[data-toast]").forEach(function (b) { b.addEventListener("click", function () {
      var old = document.querySelector(".toast"); if (old) old.remove();
      var el = document.createElement("div"); el.className = "toast"; el.textContent = b.getAttribute("data-toast");
      document.body.appendChild(el); setTimeout(function () { el.remove(); }, 2600);
    }); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var p = document.body.getAttribute("data-page") || "";
    initNav();
    if (p === "home") initLookup();
    if (p === "directory") initDirectory();
    if (p === "detail") initDetail();
    if (p === "records") initRecords();
    if (p === "dashboard") initDashboard();
    if (p === "changes") initChanges();
    if (p === "deadlines") initDeadlines();
  });
})();
