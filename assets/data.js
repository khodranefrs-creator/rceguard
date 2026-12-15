/* RCE Guard — shared demonstration dataset and deterministic clock logic.
   Public MINVU sample records, December 2026 edition.
   All statuses are derived from this sample only. No live monitoring is claimed. */
(function () {
  "use strict";
  var EDITION = "diciembre 2026";
  var SOURCE = "https://proveedores-tecnicos.minvu.gob.cl";

  /* missedEvidence: published source evidence of a missed annual update.
     null means no evidence — the July state must be Unknown, never Overdue. */
  var ENTITIES = [
    { id: "antonio-omar-medina-guajardo-metropolitana", name: "ANTONIO OMAR MEDINA GUAJARDO", category: "primera", region: "Metropolitana", exp: "2026-12-28", status: "VIGENTE", missedEvidence: null },
    { id: "leopoldo-german-arturo-palma-wenzel-metropolitana", name: "LEOPOLDO GERMÁN ARTURO PALMA WENZEL", category: "primera", region: "Metropolitana", exp: "2026-12-28", status: "VIGENTE", missedEvidence: null },
    { id: "carlos-enrique-burgos-arellano-maule", name: "CARLOS ENRIQUE BURGOS ARELLANO", category: "segunda", region: "Maule", exp: "2027-01-29", status: "VIGENTE", missedEvidence: null },
    { id: "jose-manuel-gelmi-weston-valparaiso", name: "JOSÉ MANUEL GELMI WESTON", category: "primera", region: "Valparaiso", exp: "2027-02-12", status: "VIGENTE", missedEvidence: null },
    { id: "alfonso-larrain-vial-metropolitana", name: "ALFONSO LARRAÍN VIAL", category: "primera", region: "Metropolitana", exp: "2027-09-23", status: "VIGENTE", missedEvidence: null },
    { id: "jaime-demetrio-concha-larrain-metropolitana", name: "JAIME DEMETRIO CONCHA LARRAÍN", category: "primera", region: "Metropolitana", exp: "2027-11-29", status: "VIGENTE", missedEvidence: null },
    { id: "antonio-jose-skorin-pancirov-antofagasta", name: "ANTONIO JOSÉ SKORIN PANCIROV", category: "primera", region: "Antofagasta", exp: "2028-01-27", status: "VIGENTE", missedEvidence: null },
    { id: "claudio-javier-fernandez-risco-metropolitana", name: "CLAUDIO JAVIER FERNÁNDEZ RISCO", category: "tercera", region: "Metropolitana", exp: "2031-12-31", status: "VIGENTE", missedEvidence: null }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function utc(y, m, d) { return Date.UTC(y, m - 1, d); }
  function parseDate(s) { var p = String(s).split("-"); return utc(+p[0], +p[1], +p[2]); }
  function todayUTC() { var n = new Date(); return utc(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate()); }
  function fmt(ts) { var d = new Date(ts); return String(d.getUTCDate()).padStart(2, "0") + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + d.getUTCFullYear(); }
  function days(toTs) { return Math.round((toTs - todayUTC()) / 86400000); }

  function expiryClock(e) {
    var left = days(parseDate(e.exp));
    var label, cls;
    if (left < 0) { label = "Vencida hace " + Math.abs(left) + " días"; cls = "bad"; }
    else if (left <= 30) { label = "Atención · vence en " + left + " días"; cls = "bad"; }
    else if (left <= 90) { label = "Renovación · 3 meses"; cls = "bad"; }
    else if (left <= 180) { label = "Renovación · 6 meses"; cls = "warn"; }
    else if (left <= 365) { label = "Ventana de renovación · 12 meses"; cls = "warn"; }
    else { label = "Vigente"; cls = "ok"; }
    return { left: left, label: label, cls: cls, filing: fmt(parseDate(e.exp) - 365 * 86400000), date: fmt(parseDate(e.exp)) };
  }

  function julyClock(e) {
    var n = new Date(), y = n.getUTCFullYear(), t = todayUTC();
    var start = utc(y, 7, 1), end = utc(y, 7, 31);
    if (e.missedEvidence) return { key: "overdue", cls: "bad", label: "Actualización pendiente · evidencia " + e.missedEvidence, window: "01-07-" + e.missedEvidence + " — 31-07-" + e.missedEvidence };
    if (t >= start && t <= end) return { key: "window_open", cls: "warn", label: "Ventana de julio abierta", window: "01-07-" + y + " — 31-07-" + y };
    /* No evidence: do not classify as overdue. */
    return { key: "unknown", cls: "unknown", label: "Sin evidencia en la muestra · no clasificada", window: "01-07-" + y + " — 31-07-" + y };
  }

  function normalize(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim(); }
  function find(q) {
    var terms = normalize(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return ENTITIES.filter(function (e) {
      var hay = normalize(e.name + " " + e.region + " " + e.id);
      return terms.every(function (t) { return hay.indexOf(t) >= 0; });
    });
  }

  window.RCEData = {
    EDITION: EDITION, SOURCE: SOURCE, ENTITIES: ENTITIES,
    esc: esc, fmt: fmt, days: days, parseDate: parseDate,
    expiryClock: expiryClock, julyClock: julyClock, find: find
  };
})();
