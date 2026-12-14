# 05 — Evidence Log (Phase Zero)

All sources accessed **2026-12-14** (UTC). Labels follow `../README.md` §2.

---

## A. Live product — RCE Guard

| Ref | Source | What it established | Label |
|---|---|---|---|
| P1 | `https://rceguard.com/` (home, markdown + raw HTML) | Product identity, tagline, 117 counter, value props, anti-fraud pledge, two clocks, FAQ, edition December 2026, ES navigation, analytics script, assets | `VERIFIED` |
| P2 | `https://rceguard.com/pricing.html` | Free/Pro plans, full tier table 1–50, "nothing is ever lost", office seats, pricing copy | `VERIFIED` |
| P3 | `https://rceguard.com/app.html` | Signup/login UI, password min 8 chars, OAuth start endpoints (Google/Facebook/Microsoft), app.js/buy-modal.js/owner-space.js/chat.js | `VERIFIED` |
| P4 | `https://rceguard.com/privacy.html` (updated 2026-12-04) | Data inventory, processors (Stripe, SES, hosting), password hashing, session cookie, public query logging, deletion channel, no email/phone storage of reviewer | `VERIFIED` |
| P5 | `https://rceguard.com/index-en.html`, `/pricing-en.html`, `/privacy-en.html` | English localization exists | `VERIFIED` |
| P6 | `https://rceguard.com/revisores`, `/revisores?page=2` | 117 reviewers, names, regions, expiry dates, status labels, profile URLs, pagination | `VERIFIED` |
| P7 | `https://rceguard.com/forum` | 9 forum categories, read access without account, 1 thread each, last activity 2026-12-10, posting requires account | `VERIFIED` |
| P8 | `GET https://rceguard.com/api/lookup?name=Larrain` → 200, 3,780 bytes | `matches[]`, full entity shape, `clock`, `julyClock`, `flags`, `emailOnFile`, `publicPage`; server-side two-clock computation | `VERIFIED` |
| P9 | `GET https://rceguard.com/api/demo` → 200, 2,262 bytes | Four nearest-deadline entities, `clockStatus`, sample renewal alert email | `VERIFIED` |
| P10 | `GET https://rceguard.com/assets/account-slot.js?v=1` | `GET /api/me` session-dependent header state | `VERIFIED` |
| P11 | `GET https://rceguard.com/assets/chat.js` (16,126 bytes) | In-house chat contract, `localStorage` visitor id, "same contract as other factory sites" comment | `VERIFIED` content / `INFERRED` factory pattern |
| P12 | `GET https://rceguard.com/assets/app.js?v=11` (57,996 bytes) | Full API endpoint inventory (auth, billing, monitoring, reports, profile) | `VERIFIED` |
| P13 | `GET https://rceguard.com/assets/buy-modal.js?v=1` (9,984 bytes) | Monthly tiers 10/6.25/3.75/2.50, annual 79/49/29/19, "frozen RBQ pattern 2026-12-10", pilots Consorcio/CSLB/Spitex, prices locked by tests against `config.py`, PayPal link | `VERIFIED` content / `INFERRED` architecture |
| P14 | Response headers from `GET /` | `Server: SimpleHTTP/0.6 Python/3.12.3`, `Via: 1.0 Caddy`, `Last-Modified: 2026-12-14 05:50:47 GMT`, `Content-Length: 21302` | `VERIFIED` |
| P15 | Raw HTML regex of `/` | `/api/demo`, `/api/lookup?` usage; lookup builds `?name=` or `?id=`; page source | `VERIFIED` |

---

## B. Regulator / legal sources

| Ref | Source | What it established | Label |
|---|---|---|---|
| R1 | `https://www.minvu.gob.cl/wp-content/uploads/2019/05/DS-134-02-act-24-11-04.pdf` | D.S. 134; art. 24 — six-year validity, renewable at interested party's request | `VERIFIED` |
| R2 | `https://www.minvu.gob.cl/wp-content/uploads/2023/01/folleto-GUIA-DE-INSCRIPCION-REGISTRO-NACIONAL-DE-REVISORES-DE-PROYECTOS-DE-CALCULO-ESTRUCTURAL-2023.pdf` | Annual antecedentes update during July; automatic suspension until compliance; six-year cadence; certificate required for building permit; categories/experience | `VERIFIED` |
| R3 | `https://proveedores-tecnicos.minvu.gob.cl/registro-nacional-de-revisores-de-calculo-estructural` | Registry administered by MINVU DITEC; categories A (structural) and B (geotechnics/soil mechanics); links to regulation, formats, guides, Ley 20.703 | `VERIFIED` |
| R4 | `https://proveedores-tecnicos.minvu.gob.cl/` | Online queries, certificates, verification of issued certificates, online applications; other technical registers exist | `VERIFIED` |
| R5 | Monthly nómina PDFs, e.g. `.../reporte-mensual-RCE-DICIEMBRE-2026.pdf`, `...OCTUBRE-2026.pdf`, `...NOVIEMBRE-2026.pdf` | Monthly publication pattern, "ACTUALIZADO AL 02-12-2026", field names, `VIGENTE` / `VIGENTE: Debe actualizar antecedentes` statuses | `VERIFIED` |
| R6 | `https://nuevo.leychile.cl/...` (Ley 20.703, BCN) and `https://aldiachile.microjuris.com/.../ley-n-20-703.pdf` | Art. 14 infractions: leve = written reprimand; grave = suspension up to 1 year; gravísima = removal or suspension 1–3 years | `VERIFIED` |
| R7 | `https://www.piranirisk.com/es/hub-regulatorio/ley-21719-proteccion-datos-chile-checklist-vigencia`, `https://www.leydedatos.com/ley-21-719`, `https://imaigestion.cl/blog/ley-21855-posterga-ley-datos-personales` | Ley 21.719 published 2024-12-13, original effect 2026-12-01, postponed by Ley 21.855 (DO 2026-11-23) to **2027-10-15**; ARCO rights, RAT-like inventory, 30-day DSAR, breach protocol, fines up to 20,000 UTM | `VERIFIED` (secondary sources; legal counsel should confirm before relying) |
| R8 | `https://proveedoresplus.com/proveedores-tecnicos-minvu-gob-cl-consulta-estado-vigencia`, `https://revisordeestructuras.cl/ds-134-minvu-revisor-estructural`, `https://arquitectosrevisores.cl/revisor-de-calculo` | Adjacent informational/marketplace players | `VERIFIED` |

---

## C. Workspace / repository evidence

| Ref | Source | What it established | Label |
|---|---|---|---|
| W1 | Filesystem listing of `C:\Users\user\Desktop\RCE GUARD` | 0 entries; directory exists but is empty | `VERIFIED` |
| W2 | `git` status from environment | Directory is not a git repository | `VERIFIED` |
| W3 | `C:\Users\user\Desktop\prompt for analysis.txt` | File length 0 bytes | `VERIFIED` |
| W4 | `https://github.com/khodranefrs-creator/rceguard` | Page states "This repository is empty" | `VERIFIED` |
| W5 | Recursive search of `C:\Users\user` for `rceguard`/`rce.guard` names and content | Only `RCE GUARD` folder and DOMAIN ALPHA domain-investing documents | `VERIFIED` |
| W6 | `C:\Users\user\Desktop\DOMAIN ALPHA\CASE_STUDIES\RCEGUARD_COM.md` | `rceguard.com` owned domain; reported US$99 Afternic sale; payment/transfer date 2026-12-05 as user-supplied; conflicting 2026-05-12 date; payout/buyer/cost `UNKNOWN`; ask fields 1,788 / 700 and Atom 639; classified low-price lesson | `REPORTED` for sale facts, `VERIFIED` for file content |
| W7 | MCP resource listing | No resources or templates available | `VERIFIED` |

---

## D. Evidence-quality notes

1. **No code evidence exists.** Every "implementation" statement is inferred from runtime behaviour or static assets.
2. **The US$99 sale and the live product are unreconciled** (W6 vs P1–P15). Neither is discarded.
3. **Ley 21.719 effective-date sources conflict** across older articles still saying 2026-12-01; the more specific, later sources (Ley 21.855, DO 2026-11-23) prevail, but legal confirmation is advised.
4. **Market ceiling arithmetic** uses the site's own 117 figure and published prices; it is an upper bound, not a forecast.
