# 10 — Product Strategy (Phase One — proposed, not executed)

**Governing instruction:** preserve the established RCE Guard business concept and commercial model. Anything that changes them is flagged `[APPROVAL REQUIRED]`.

---

## 1. Strategic thesis

RCE Guard sells **continuous, evidenced vigilance over a public professional registry** where the consequence of missing a date is loss of the right to practise. It does not sell the data (the data is free); it sells the *watching, the clock, the proof, and the record*. This position is verified in the current site copy and should be kept.

```
Public nómina (free)  ──►  RCE Guard (vigilance layer)  ──►  timely, dated, retained proof
      MINVU                  diff + two clocks + alerts        reviewer / client / firm
```

Three durable advantages observed:
1. **Authority by provenance** — every page names the official edition.
2. **Trust by negative promise** — what the service will never ask for.
3. **Honesty by design** — "not real time", "we never renew for you", "we are not the government".

---

## 2. Ideal customer profiles (from observed IA, not invented)

| ICP | Trigger | Job to be done | Entry point | Current monetization |
|---|---|---|---|---|
| **Registered reviewer (individual)** | Six-year renewal approaching; annual July window | Never lose registration by missing a date; prove renewal landed | "Your own registration" | Pro, 1 seat |
| **Reviewer about to renew** | `renewal_window_open` flag / `due_12` clock | Start early enough that the certificate is valid when a permit is filed | Free lookup → Pro | Pro |
| **Client / project owner hiring a reviewer** | Contracting decision | Verify the reviewer is currently registered, then keep watching for the project's duration | "Before you hire" / free lookup / directory | Free funnel → Pro |
| **Engineering firm / multi-reviewer office** | Several reviewers to manage | One account, one seat per reviewer, uniform watching | "Firms and teams" | Pro, declining tiers |
| **Forum participant** | Needs or offers a reviewer; has a registration question | Find/recommend/verify; community proof | Forum categories | Free, retention layer |

---

## 3. Value proposition to preserve verbatim in substance

- Same monitoring on Free and Pro; plans change **what you see**, not how well you are watched.
- Two clocks, both calculated from the official nómina date, not user-entered dates.
- Alerts at 12/6/3/1 months, July stages, expiry day, and on detected changes/renewals.
- Everything detected is retained; upgrading unlocks history from day one; nothing is lost after cancellation.
- 100% anonymous watching of another reviewer.
- No credential collection, no government fees, no filing, no renewal service, no remote access.
- Explicitly not affiliated with MINVU or the State.

---

## 4. Commercial model (preserve exactly)

- Freemium: 1 reviewer, current state, no email alerts, blurred monthly report on opt-in.
- Pro: US$10/month first reviewer, US$79/year annual option; declining tiers 6.25/3.75/2.50 monthly and 49/29/19 annual for additional reviewers; checkout quantity = reviewer count.
- No per-alert fees, no filing fees, USD on both rails.
- Stripe primary; PayPal presence to be settled (conflict C3).

**Pricing changes, packaging changes, or new payment rails require `[APPROVAL REQUIRED]`.**

---

## 5. Growth constraints and options

### 5.1 Hard constraint
The eligible universe is **117 registered entities**. Even 100% penetration yields ~US$1,170 MRR / ~US$9,243 ARR at first-seat prices (before declining tiers). The current model alone cannot scale to a large SaaS business.

### 5.2 Options — all `[APPROVAL REQUIRED]` because they change the concept or model

| Option | Description | Why it changes the concept |
|---|---|---|
| **A. Deepen seats within firms** | Sell more seats per engineering office | Same concept; commercial motion change — low risk, still confirm |
| **B. Extend to other MINVU registers** | Apply the watch pattern to ITO (Inspectores Técnicos de Obra) and other technical registers | New regulated profession and dataset |
| **C. Compliance evidence product** | Export a dated, auditor-ready "vigilance record" (proof of watch + detected changes) | New value layer; may imply legal/advisory positioning |
| **D. Reviewer-side practice management** | Add renewals/antecedentes workflow | Direct contradiction of "we never file or renew" — needs explicit approval |
| **E. Marketplace / lead generation** | Monetize "find a reviewer" and "offer your services" | Changes from vigilance SaaS to marketplace |
| **F. API / partner access** | Sell registry monitoring to associations, insurers, banks | New channel and data-processing posture |

### 5.3 Recommended sequence (subject to approval)
1. **Consolidate, don't expand** — make the existing 117-entity promise reliable and trustworthy first (Phase 2a–2d in `12-implementation-roadmap.md`).
2. **Measure** — establish real conversion, churn, and seat distribution before proposing new scope.
3. **Choose one adjacent register** only if owner approves option B and data access is verified.

---

## 6. Success criteria for Phase One acceptance (proposed metrics, not yet instrumented)

| Metric | Why |
|---|---|
| Ingestion freshness SLA (edition published → reflected) | Core trust promise |
| Change-detection accuracy (no missed/duplicate events) | Core product correctness |
| Alert delivery rate and bounce/complaint rate | Realised value |
| Free → Pro conversion and seat distribution | Commercial health under the 117 ceiling |
| DSAR response time and compliance artifact completeness | Ley 21.719 readiness |
| Uptime and restore-test success | Reliability for a "guardian" product |

No baseline exists yet; these are targets to establish, not claims of current performance.

---

## 7. Explicit non-goals for this phase

- No new product vertical, no cybersecurity pivot, no change to "RCE" meaning.
- No change to pricing, payment rails, or subscription terms.
- No renewal/filing service (directly contrary to the brand promise).
- No claim that untested features are complete.
