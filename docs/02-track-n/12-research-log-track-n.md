# 12 — Research Log (Track N, public sources only)

All sources accessed **2026-12-14** using public web search/fetch. No authenticated or private source was used. Tags follow `00-track-n-charter.md`.

---

## A. Adjacent registers

| Ref | Source | Finding | Tag |
|---|---|---|---|
| N1 | `https://territoriociudadano.minvu.gob.cl/sites/default/files/2026-07/ds_rto_ito_consulta_publica_vf.pdf` | Draft ITO reglamento; ITO register created by Ley 20.703 art. 1, national/public/permanent; registry duties assigned to MINVU | `[V]` |
| N2 | `https://territoriociudadano.minvu.gob.cl/consulta-ciudadana/propuesta-de-reglamento-del-registro-nacional-de-inspectores-tecnicos-de-obra` | ITO reglamento in **public consultation**, deadline 2025-07-15; register not fully operational | `[V]` |
| N3 | `https://mundodelaconstruccion.cl/2025/07/07/reglamento-del-registro-nacional-de-ito` | Trade press on ITO consultation; buildings of public use must have registered ITO | `[V]` |
| N4 | `https://www.bcn.cl/obtienearchivo?id=repositorio/10221/32685/1/BCN__Inspectores_Tecnicos_de_Obra__DEFINITIVO.pdf` | BCN background on ITO obligation under LGUC art. 143 | `[V]` |
| N5 | `https://proveedores-tecnicos.minvu.cl/mapa-del-sitio` | Full list of technical registers: Contratistas, Constructores, Consultores, Ascensores, Laboratorios, Revisores Independientes, RCE, Agentes Habitacionales, ITO, Entidades de Asistencia Técnica | `[V]` |
| N6 | `https://proveedores-tecnicos.minvu.gob.cl/registro-de-contratistas-2` and `/registro-de-contratistas` | Contratistas register under D.S. 127/77; four rubros and categories; **"La inscripción dura 6 años, pero anualmente deben actualizar los antecedentes económicos"** | `[V]` |
| N7 | `https://proveedorestecnicos.minvu.gob.cl/wp-content/uploads/2024/07/GUIA-DE-INSCRIPCION-EN-EL-REGISTRO-DE-CONTRATISTAS-ENBAJA.pdf` | Contratistas guide; A1/A2/B1/B2/B3/C1/C2/C3 registers, category/capital tables | `[V]` |
| N8 | `https://proveedores-tecnicos.minvu.gob.cl/wp-content/uploads/2017/05/Nomina-de-entidades-habilitadas-a-operar-por-region-Julio-2026-2.pdf` | Regional nómina of Entidades de Asistencia Técnica, updated 2026-07-13; resolution numbers observed 701, 1722, 1834, suggesting a large registry | `[V]` for content; `[H]` for population estimate |
| N9 | `https://proveedoresplus.com/proveedores-tecnicos-minvu-gob-cl-consulta-estado-vigencia` | Other registers listed with legal bases: Contratistas D.S. 127, Consultores D.S. 135, Constructores D.S. 63, RCE, Agentes, Patrocinantes; notes 6-year cadence and annual updates across registers | `[V]` |
| N10 | `https://proveedores-tecnicos.minvu.gob.cl/consultas-en-linea` | Online consultation module; ascensores module "in construction" | `[V]` |

---

## B. Baseline sources reused (from v1, not re-fetched)

| Ref | Source | Use |
|---|---|---|
| B1 | `https://rceguard.com/` and subpages (v1 log P1–P15) | Verified product behaviour, pricing, API payloads |
| B2 | MINVU D.S. 134, registration guide, monthly nóminas (v1 log R1–R5) | Verified six-year and July rules |
| B3 | Ley 20.703 art. 14 (v1 log R6) | Verified sanctions |
| B4 | Ley 21.719 / Ley 21.855 sources (v1 log R7) | Verified data-protection timeline |

---

## C. New facts vs open unknowns

| Item | Status |
|---|---|
| RCE population = 117 | `[V]` |
| Other registers exist with similar rules | `[V]` |
| Contratistas has 6-year + annual update | `[V]` |
| Exact populations of other registers | `[H]` — countable from public nóminas, not yet done |
| ITO operational maturity | `[V]` not mature (consultation 2025) |
| Direct competitor for alerting | `[H]` none found in earlier sweep |
| PayPal live status | `[H]` |
| Real conversion/churn/seat distribution | `[H]` — requires owner/operator data; **Track P only** |
| Current SLO performance | `[H]` — unobservable publicly |

---

## D. Permitted next research (Track N)

1. Count entities in public Contratistas and Patrocinantes nóminas → convert `[H]` to `[V]`.
2. Verify publication regularity of monthly nóminas over 12 months.
3. Re-run direct-competitor search quarterly.
4. Compare public pricing of generic compliance/alerting SaaS for price-point hypothesis H5.

**Prohibited:** account creation, authenticated pages, customer data, private endpoints, DNS/payment/infrastructure changes.
