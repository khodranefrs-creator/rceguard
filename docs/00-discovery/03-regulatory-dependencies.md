# 03 — Regulatory Dependencies (Phase Zero)

Research date 2026-12-14. `VERIFIED` means confirmed against an authoritative public source; see `05-evidence-log.md`.

---

## 1. Primary regulator and source dataset

| Item | Detail | Label |
|---|---|---|
| Regulator | Ministerio de Vivienda y Urbanismo (MINVU), Chile — División Técnica de Estudio y Fomento Habitacional / DITEC | `VERIFIED` |
| Registry | Registro Nacional de Revisores de Cálculo Estructural (RCE) | `VERIFIED` |
| Legal basis | Ley 20.703 (creates/gives legal rank to the ITO and RCE registers); D.S. 134 (2002) regulation | `VERIFIED` |
| Source dataset | *Nómina de inscritos…*, published monthly as `reporte-mensual-RCE-<MONTH>-<YEAR>.pdf` on `proveedores-tecnicos.minvu.gob.cl` | `VERIFIED` |
| Current edition | December 2026 ("ACTUALIZADO AL 02-12-2026"); the site names this edition on every page | `VERIFIED` |
| Published fields | Name, type, specialty, category, accredited reviewers (for legal entities), region, phone, email, exact expiry date, status ("VIGENTE", "VIGENTE: Debe actualizar antecedentes") | `VERIFIED` |

**Dependency risk:** the entire product depends on MINVU continuing to publish a machine-readable-enough monthly PDF at the same URL pattern and with stable field semantics. A format change, paywall, or API replacement would break ingestion. `INFERRED`

---

## 2. Rules the product watches

| Rule | Source | Effect on the reviewer | Product implication |
|---|---|---|---|
| Registration valid **six years**, renewable on request | D.S. 134 art. 24 (`minvu.gob.cl/.../DS-134-02-act-24-11-04.pdf`; BCN) | Expiry ends the right to act | Expiry countdown + 12/6/3/1-month ladder + expiry-day alert |
| **Annual antecedentes update during July** | MINVU registration guide (2023); D.S. 134 art. 24 | Non-compliance → **automatic suspension** until fulfilled | July clock: pre-window, opening, mid-July, post-window stages |
| Registry status flag "VIGENTE (\*): Debe actualizar antecedentes" appears in the nómina itself | MINVU monthly nómina | Public marker of pending update | Diff engine must treat the flag as a change event |
| No individual reminder cascade documented by the regulator | Site claim, consistent with public sources reviewed | Registrant must self-manage | This is the core value proposition; must remain factually accurate |
| Current-registration certificate required when filing a building permit | MINVU guide / site | Lapsed registration blocks work | Consequence framing in copy |
| Infractions: `leve` (written reprimand), `grave` (suspension up to 1 year), `gravísima` (removal or suspension 1–3 years) | Ley 20.703 art. 14 (BCN / Microjuris PDF) | Real sanction is loss of practice, not a fine | Site correctly avoids claiming a pecuniary fine |

---

## 3. Data-protection law (Chile)

| Item | Detail | Label |
|---|---|---|
| Governing statute | Ley 21.719 — reforms Ley 19.628, creates the **Agencia de Protección de Datos Personales**, GDPR-style ARCO rights, breach reporting, fines up to 20,000 UTM | `VERIFIED` |
| Original effective date | 2024-12-13 publication + 24-month vacancy → 2026-12-01 | `VERIFIED` |
| **Current effective date** | **2027-10-15**, after Ley 21.855 published in *Diario Oficial* on 2026-11-23 postponed it; obligations unchanged | `VERIFIED` |
| Transitional grace | First 12 months: Agency may warn small businesses instead of fining (art. sexto transitorio) | `VERIFIED` (secondary source) |

### 3.1 Obligations relevant to RCE Guard
- Permanent public web disclosure of ARCO rights, right to complain to the Agency, international transfers and guarantees, retention periods, data sources, and automated decisions/profiling (art. 14 ter).
- Record of processing activities (RAT-style inventory).
- Documented DSAR procedure with a **30-day** response clock.
- Personal-data breach protocol with "reasonable risk" test and notification to Agency and affected individuals.
- Data minimisation and purpose limitation for the reviewer records scraped from the nómina.

### 3.2 Current posture of the site (`VERIFIED` / gap analysis)
| Requirement | Site status |
|---|---|
| Clear privacy page with data inventory and deletion channel | `PRESENT` (`/privacy.html`, updated 2026-12-04) |
| Names deletion right and contact | `PRESENT` |
| Manual DSAR handling | `PRESENT` but no stated SLA → gap vs 30-day clock |
| Retention periods for account, lookup log, change history, reports | `ABSENT` → gap |
| International transfer disclosure (SES region, hosting, Stripe) | `ABSENT` → gap |
| Mention of Ley 21.719 / Agency | `ABSENT` → gap (not yet in force, but readiness window is ~10 months) |
| Breach notification protocol | `UNKNOWN` |
| RAT / processing register | `UNKNOWN` |
| Automated decision disclosure | Likely not applicable (clock computation is not a decision about a person) — `INFERRED` |

**Note:** the privacy page predates the Ley 21.855 postponement by 19 days and still reflects a pre-postponement world implicitly. This must be revisited in Phase Two, not changed now.

---

## 4. Payment and processor dependencies

| Dependency | Role | Data exposed | Label |
|---|---|---|---|
| Stripe | Card processing, checkout, subscription portal | Card data goes direct to Stripe; RCE Guard stores only customer/subscription IDs and plan status | `VERIFIED` |
| PayPal | Discreet secondary link in buy modal | Details `UNKNOWN` | `INFERRED` from `buy-modal.js` |
| Amazon SES | Transactional email (alerts, account mail) | Email addresses, alert content | `VERIFIED` |
| Hosting provider | Application and database hosting | All account and registry-derived data | `VERIFIED` |
| Self-hosted analytics (`stats.stmttoqbo.com`) | Privacy-friendly traffic stats | Page views without cross-site tracking cookies | `VERIFIED` |

**Payment integrity promises on the site:** no payment by email/phone/text/letter, no "government fee", no credential requests, no remote access, no government-password requests; alert emails only link back to `rceguard.com`. These are anti-fraud differentiators and must be preserved in any redesign. `VERIFIED`

---

## 5. Regulatory risk register (for Phase Two planning)

| Risk | Likelihood / impact | Mitigation direction (not implemented) |
|---|---|---|
| MINVU changes PDF layout or publication URL | Medium / High | Adapter layer, fixture-based parser tests, edition validation, alert on parse failure |
| Monthly cadence missed (stale edition) | Medium / High | Ingestion monitoring, freshness SLA, visible edition timestamp |
| Ley 21.719 readiness gap by 2027-10-15 | High / Medium | RAT, DSAR SLA, retention schedule, transfer disclosure, breach playbook |
| Misrepresentation as government body | Low / High (legal + trust) | Keep "not affiliated" disclaimer on every template and email |
| SMS consent / opt-out non-compliance when enabled | Medium / Medium | Explicit consent capture, opt-out, audit trail before enabling |
| Scraper footprint / rate limiting by MINVU | Low / Medium | Polite scheduling, caching, documented source attribution |

No production settings, payment configuration, or legal text was modified.
