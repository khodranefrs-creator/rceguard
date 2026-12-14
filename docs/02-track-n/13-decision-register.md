# 13 — Decision Register (Track N)

Every item is **pending owner decision**. Nothing here is authorised implementation. Tags: `[H]` hypothesis · `[R]` recommendation · `[V]` verified input.
`[R · CONCEPT-CHANGE]` = changes established business concept/model. `[R · TRACK-P]` = requires ownership, credentials, customer data, or production access.

---

## 1. Ownership & authority (from v1.1 gate; still blocking Track P)

| ID | Item | Status | Gate |
|---|---|---|---|
| D01 | Domain ownership / reported $99 sale reconciliation | Open | Track P |
| D02 | Business ownership | Open | Track P |
| D03 | Website operational control | Open | Track P |
| D04 | Source-code ownership / location | Open | Track P |
| D05 | Hosting access | Open | Track P |
| D06 | Stripe account ownership | Open | Track P |
| D07 | Authorization to use customer and registry data | Open | Track P |
| D08 | Master Prompt structure (waive or supply) | Open | Documentation |

---

## 2. Hypotheses to validate in Track N (permitted)

| ID | Hypothesis | Validation | Status |
|---|---|---|---|
| H1 | 117 count stable or growing | Compare 12 monthly public nóminas | Open |
| H2 | Other registers materially larger | Count rows in public nómina PDFs | Open |
| H3 | Edition publication regular | Check publication dates | Open |
| H4 | No direct alerting competitor | Periodic public web search | Open |
| H5 | Price under-market for value | Compare public SaaS pricing | Open |
| H6 | English pages serve real audience | Cannot measure without analytics → `[R · TRACK-P]` | Deferred |

---

## 3. Recommendations — no concept change `[R]`

| ID | Recommendation | Owner action | Track |
|---|---|---|---|
| R01 | Prioritise reliability, accuracy, provenance over growth | Acknowledge | N (design) / P (build) |
| R02 | Publish retention schedule, transfer disclosure, DSAR SLA before 2027-10-15 | Counsel review | N (draft) / P (publish) |
| R03 | Adopt immutable snapshots + replayable diff in any independent build | Approve architecture | N |
| R04 | Keep email-first; SMS consent-gated | Acknowledge | N |
| R05 | Use register-adapter boundary as no-cost expansion hedge | Approve architecture | N |
| R06 | Preserve declining-tier pricing and "same monitoring for all" copy | Acknowledge | N |

---

## 4. Recommendations — concept change `[R · CONCEPT-CHANGE]`

| ID | Recommendation | Why gated | Status |
|---|---|---|---|
| C01 | Extend watch to Contratistas register | New regulated profession | Open |
| C02 | Extend to Patrocinantes / other registers | New dataset and brand scope | Open |
| C03 | Compliance-evidence export product | New assurance positioning | Open |
| C04 | Buyer-side verification / marketplace | Two-sided business | Open |
| C05 | API / partner channel | New data posture | Open |
| C06 | CLP/local pricing | Changes published commercial model | Open |
| C07 | Renewal/filing concierge | Contradicts core promise — highest bar | Open |

**No recommendation in this register is enacted.** Expansion is documented as an option, not an approved scope.

---

## 5. Recommendations — require privileged access `[R · TRACK-P]`

| ID | Recommendation | Required gate |
|---|---|---|
| P01 | Test-account verification of promised features | D03 + D07 |
| P02 | Production ingestion/alert/report implementation | D04 + D05 + D07 |
| P03 | Stripe/PayPal configuration changes | D06 |
| P04 | DNS/domain/infrastructure work | D01 |
| P05 | Customer-data processing | D07 + lawful basis |
| P06 | Git initialisation/push | Explicit authorisation |

All remain **blocked** until separately authorised.

---

## 6. Decision rules `[R]`

1. Track N may proceed on items marked "N" without B1–B7.
2. Track P items require the specific D-gate listed, plus explicit written approval.
3. Concept-change items require an owner decision independent of technical readiness.
4. If a recommendation conflicts with the preserved concept, the concept wins until changed.
5. Every decision is recorded here with date and outcome before work begins.

---

## 7. Current status summary

| Category | Count | Enacted |
|---|---|---|
| Ownership/authority gates | 8 | 0 |
| Track N hypotheses | 6 | 0 validated |
| No-concept-change recommendations | 6 | Documented only |
| Concept-change recommendations | 7 | 0 approved |
| Track P recommendations | 6 | 0 authorised |

**Track P remains blocked. Track N continues under the owner's 2026-12-14 authorisation.**
