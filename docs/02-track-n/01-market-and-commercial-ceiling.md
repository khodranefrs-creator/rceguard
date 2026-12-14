# 01 — Market & Commercial Ceiling Analysis (Track N)

Tags: `[V]` verified · `[A]` assumption · `[H]` hypothesis · `[R]` recommendation. Sources in `12-research-log-track-n.md`.

---

## 1. Verified inputs

| Input | Value | Tag |
|---|---|---|
| Registered RCE entities, December 2026 nómina | 117 | `[V]` |
| Site's public counter | "117 inscripciones seguidas en el registro" | `[V]` |
| Free tier | 1 reviewer, current state, no email alerts, blurred report on opt-in | `[V]` |
| Pro monthly tiers (USD) | 1st 10.00; 2–4 6.25; 5–9 3.75; 10+ 2.50 per reviewer | `[V]` |
| Pro annual tiers (USD) | 1st 79; 2–4 49; 5–9 29; 10+ 19 per reviewer | `[V]` |
| Checkout quantity | Number of reviewers covered | `[V]` |
| Payment rails | Stripe primary; discreet PayPal link in buy modal | `[V]` / `[H]` live status of PayPal |
| Billing currency | USD on both rails | `[V]` |
| Publication cadence | Monthly nómina; changes detectable per edition | `[V]` |
| Recurrence drivers | Annual July update + six-year renewal | `[V]` |

---

## 2. Theoretical ceiling (arithmetic on verified inputs)

### 2.1 100% penetration, individual subscribers (1 seat each)

| Scenario | Calculation | Result |
|---|---|---|
| All 117 monthly, 1 seat | 117 × $10 | **$1,170 MRR / $14,040 ARR** |
| All 117 annual, 1 seat | 117 × $79 | **$9,243 ARR** (21.8% lower than monthly-annualised) |
| Blended (assume 50/50 monthly/annual) `[A]` | (58.5×120)+(58.5×79) | **~$11,642 ARR** |

### 2.2 100% coverage, aggregated into firms (declining tiers)

| Structure | Calculation | Result |
|---|---|---|
| All 117 in one seat-holder | 10 + (3×6.25) + (5×3.75) + (108×2.5) | **$317.50/mo = $3,810/yr** |
| 10 firms × ~12 seats | 10 × $55/mo (published 12-seat total) | **$550/mo = $6,600/yr** |
| 117 individual 1-seat payers | as above | **$1,170/mo = $14,040/yr** |

**Key structural finding `[V]+[H]`:** the declining-tier design means **aggregation reduces revenue**. The model rewards many individual payers and penalises firm consolidation — the opposite of typical B2B SaaS land-and-expand. This is a deliberate, published commercial choice and must be preserved unless changed by the owner, but it is a material sustainability constraint.

### 2.3 Illustrative penetration scenarios `[A]`

Assumptions: uniform 1-seat monthly subscribers; no churn; no free-to-paid mix shift. These are **illustrations, not forecasts**.

| Penetration | Entities | MRR | ARR |
|---|---|---|---|
| 5% | 6 | $60 | $720 |
| 10% | 12 | $120 | $1,440 |
| 25% | 29 | $290 | $3,480 |
| 50% | 59 | $590 | $7,080 |
| 100% | 117 | $1,170 | $14,040 |

At even 100% penetration this is a **micro-revenue business**. `[V] inputs` + `[H] interpretation`.

---

## 3. Unit economics sketch `[A] / [H]`

| Line | Assumption | Note |
|---|---|---|
| Gross revenue per monthly 1-seat subscriber | $10 | `[V]` |
| Payment processing fee | ~2.9% + $0.30 per successful charge `[A]` | Must be verified against actual Stripe Chile terms |
| Transactional email cost | ~$0.10 per 1,000 emails `[A]` | Amazon SES order-of-magnitude assumption |
| Hosting / domain / analytics | Low, fixed `[A]` | Lightweight stack observed `[V]` |
| Support load | Unknown `[H]` | Could be high given trust-sensitive, regulated users |
| Gross margin before support | Likely >90% `[H]` | Digital good with low marginal cost |

**Caution `[R]`:** do not present margin figures externally until verified. The numbers above are planning placeholders.

---

## 4. Why the ceiling is hard

1. **Finite registry** `[V]`: 117 entities. No new entities are created by product activity.
2. **Attrition in the registry itself** `[H]`: removals/expiries could shrink the denominator; renewal events partially offset it. Net trend unknown.
3. **One-seat natural demand** `[A]`: an individual reviewer needs their own watch; the "before you hire" audience watches temporally, not perpetually.
4. **Declining tiers** `[V]`: larger offices cost less per head, lowering ARPU as accounts consolidate.
5. **Monthly cadence** `[V]`: value is event-driven; perceived necessity may spike only near July and renewals, creating churn risk between events. `[H]`

---

## 5. What makes it more valuable *without changing the concept* `[R]`

These stay inside the published promise and pricing; they do not require owner approval to *propose*, but no implementation is authorised.

| Lever | Mechanism | Evidence basis |
|---|---|---|
| **Annual prepay migration** | Move monthly → annual (79 vs 120) to lock retention; revenue lower but cash certainty higher | `[V]` prices; `[R]` |
| **Seat retention within firms** | Preserve seats even when a reviewer leaves; seat history is already promised as retained | `[V]` tier table + `[H]` |
| **Trust-as-moat** | Make correctness and provenance visibly superior; a single missed alert can destroy the entire niche | `[V]` copy; `[R]` |
| **Reduce cost to serve** | Automate ingestion and alerts; reliability is the product | `[V]`; `[R]` |
| **Evidence exports within existing promise** | A dated record of what was watched and when is an extension of "everything detected is kept" — but must be checked against concept boundary | `[V]` + `[R · CONCEPT-CHANGE]` if monetised |

---

## 6. What would change the ceiling `[H] / [R · CONCEPT-CHANGE]`

| Move | New addressable base | Concept impact |
|---|---|---|
| Apply watch pattern to other MINVU registers | Likely one to two orders of magnitude larger `[H]` | New regulated profession → **concept change; needs approval** |
| Sell data/proof to third parties (insurers, lenders, associations) | New buyer type | New channel and data posture → **concept change** |
| Add renewal/filing workflow | Higher ARPU | Directly contradicts "we never renew" → **explicit approval essential** |
| Marketplace monetisation | Two-sided revenue | Changes from vigilance SaaS → **concept change** |

See `02-adjacent-markets.md` for the register map and `03-business-model-options.md` for options.

---

## 7. Bottom line `[R]`

- The current model is **sustainable as a focused, low-overhead niche service**, not as a high-growth SaaS: ceiling ≈ **$9k–$14k ARR** at full penetration `[V]+[H]`.
- The most valuable near-term work is **reliability, accuracy, and trust**, which protect the existing ceiling, not expand it.
- Any material expansion requires either adjacent registers or a new value layer — both are **owner-gated concept changes** and are documented, not assumed.
