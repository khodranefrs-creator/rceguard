# 02 — Adjacent Markets Exploration (Track N — not approved scope)

Tags: `[V]` verified · `[A]` assumption · `[H]` hypothesis · `[R]` recommendation.
**All expansion options here are `[R · CONCEPT-CHANGE]` and require explicit owner approval before any Track P work.**

---

## 1. The verified fact that opens the door

`[V]` MINVU's Proveedores Técnicos portal lists multiple technical registers, each with its own nómina:
Contratistas, Constructores, Consultores, Ascensores, Laboratorios, Revisores Independientes de Obras de Construcción, Revisores de Cálculo Estructural, Agentes de Servicios Habitacionales, ITO, Entidades de Asistencia Técnica (Patrocinantes).

`[V]` The **Contratistas** register (D.S. 127/77) has **the same structural rule** as RCE: *"La inscripción dura 6 años, pero anualmente deben actualizar los antecedentes económicos."*

`[V]` Entidades Patrocinantes publish regional nóminas with resolution numbers in the hundreds-to-thousands (e.g. 701, 1722, 1834 observed), indicating a much larger registry than RCE's 117. Exact population **not counted** → `[H]`.

`[V]` The **ITO** register was created by Ley 20.703 (2013), but its reglamento was still in public consultation in July 2025 and trade press describes implementation disputes. ITO is **not a mature, verified dataset** → high uncertainty.

---

## 2. Adjacent register map (public evidence only)

| Register | Legal basis | Validity / annual rule | Publication | Maturity | Fit with existing watch pattern | Population signal |
|---|---|---|---|---|---|---|
| **Revisores de Cálculo Estructural** (current) | Ley 20.703 / D.S. 134 | 6 years + July update | Monthly PDF | `[V]` Mature | Exact | `[V]` 117 |
| **Contratistas** | D.S. 127/77 | 6 years + annual economic antecedentes | Nóminas on portal | `[V]` Mature | High — same clocks, different field set | `[H]` Likely thousands |
| **Consultores** | D.S. 135 | Reglamento; detail to verify | Nóminas on portal | `[V]` Exists | Medium — need rule verification | `[H]` Unknown |
| **Constructores (viviendas sociales)** | D.S. 63/75 | To verify | Nóminas on portal | `[V]` Exists | Medium | `[H]` Unknown |
| **Entidades de Asistencia Técnica / Patrocinantes** | MINVU reglamento | Regional habilitación, resolution dates | Regional nóminas (July 2026 seen) | `[V]` Active | Medium — different rule shape | `[H]` Large (resolution numbers in thousands) |
| **Agentes de Servicios Habitacionales** | MINVU reglamento | To verify | Nómina on portal | `[V]` Exists | Low–Medium | `[H]` Unknown |
| **Revisores Independientes de Obras** | MINVU reglamento | To verify | Nómina on portal | `[V]` Exists | Medium | `[H]` Unknown |
| **Ascensores / Laboratorios** | MINVU reglamento | To verify | Nómina; module "in construction" for ascensores | `[V]` Partial | Low — unstable data source | `[H]` Unknown |
| **ITO** | Ley 20.703 | Reglamento in consultation 2025 | Not yet a stable nómina | `[V]` Immature | High conceptually, low operationally | `[H]` Unknown |

---

## 3. Opportunity scoring `[H]` — analytical judgement, not verified data

Criteria scored 1–5: population size, data stability, rule fit, urgency, reuse of current engine, concept distance (5 = close).

| Register | Pop. | Stability | Rule fit | Urgency | Reuse | Concept proximity | Total /30 |
|---|---|---|---|---|---|---|---|
| Contratistas | 5 | 4 | 5 | 4 | 5 | 3 | **26** |
| Patrocinantes | 4 | 4 | 3 | 4 | 4 | 3 | **22** |
| Revisores Independientes | 3 | 4 | 4 | 3 | 5 | 4 | **23** |
| Consultores | 3 | 4 | 3 | 3 | 4 | 3 | **20** |
| Constructores | 3 | 4 | 3 | 3 | 4 | 3 | **20** |
| Agentes Habitacionales | 2 | 4 | 2 | 2 | 3 | 3 | **16** |
| ITO | 4 | 1 | 5 | 5 | 5 | 3 | **23** (high risk) |
| Ascensores/Laboratorios | 2 | 2 | 2 | 2 | 2 | 2 | **12** |

**Interpretation `[R]`:** Contratistas is the strongest *hypothetical* adjacent candidate on data and rule fit; ITO has conceptual appeal but is operationally immature. Scores are explicit hypotheses and must be re-scored after counting actual nóminas — a public-source task that can be done in Track N.

---

## 4. Expansion paths (each requires approval)

| Path | Description | Approval flag |
|---|---|---|
| **P1 — Multi-register watch** | Same product, additional register adapter; separate branding or sub-brand | `[R · CONCEPT-CHANGE]` |
| **P2 — Professional association channel** | White-label/partner distribution to colegios or institutes | `[R · CONCEPT-CHANGE]` |
| **P3 — Buyer-side verification** | Let contractors/clients verify any supplier across registers | `[R · CONCEPT-CHANGE]` |
| **P4 — Compliance evidence layer** | Dated proof of watch for audits/disputes, within "everything is kept" | `[R · CONCEPT-CHANGE]` if monetised |
| **P5 — Adjacent jurisdictions** | Other countries' professional registers with similar rules | `[R · CONCEPT-CHANGE]` |

**Not proposed here:** renewal/filing services (contradicts the published promise), cybersecurity pivot (wrong domain), marketplace monetisation (different business).

---

## 5. Risks of expansion `[H]`

1. **Dilution of trust** — a single brand known for RCE accuracy becomes a generic registry watcher; errors in a second register could taint the first.
2. **Data heterogeneity** — each register has different fields, rules, and PDF layouts; the ingestion advantage does not transfer automatically.
3. **Regulatory identity** — "not affiliated with MINVU" remains true, but breadth increases perceived institutional authority and thus scrutiny.
4. **Concept drift** — owner-gated by design; Track N documents it but does not enact it.

---

## 6. Recommendation `[R]`

- **Do not expand yet.** Complete Track N specifications, then validate the current model's real metrics (owned by an authorised operator) before proposing scope change.
- **Prepare, don't commit:** the reference architecture in `06-reference-architecture.md` uses a **register adapter boundary**, so adding a second register later is a configuration/adapter task rather than a rewrite. This is a no-approval design hedge.
- **Track N next step:** count public nóminas for Contratistas and Patrocinantes from published PDFs to convert `[H]` population signals into `[V]` counts. This is public and permitted.
