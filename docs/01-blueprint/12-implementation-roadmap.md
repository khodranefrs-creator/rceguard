# 12 — Implementation Roadmap (Phase One proposal; Phase Two not started)

Sequencing principle: **verify before changing; stabilise before expanding; nothing touches code, schema, settings, payments, or data until you approve.**

---

## 0. Preconditions (blocking — must be answered first)

From `../00-discovery/06-open-questions-and-conflicts.md`: C1 (ownership/sale conflict), C2 (Master Prompt), C3 (PayPal), C4 (template/factory ownership), C5 (legal date confirmation), and Q1–Q10. Until C1/Q1/Q6 are answered, there is no authorised codebase to change.

---

## Stage 2a — Verification & safety (no product changes)

| Work item | Why | Infrastructure need | Approval |
|---|---|---|---|
| Resolve C1–C5; obtain repo access and a test account | Establish authority and truth | — | Owner decisions |
| Inventory actual implementation against `01-product-verification.md` §3–§4 | Convert `UNVERIFIED` to known | Read access only | Access grant |
| Verify alert delivery, PDF retention, multi-seat, checkout, claim flow end-to-end with test account | Promises currently untested | Test Stripe mode, test SES recipient | Owner authorisation |
| Establish backups, restore test, monitoring, error alerting | A "guardian" must not lose state | Backup store, uptime/metrics | Standard ops |
| Draft RAT, retention schedule, DSAR 30-day SOP, transfer disclosure, breach playbook | Ley 21.719 due 2027-10-15 | Document store, consent/audit fields | Owner + counsel |
| Measure current conversion/churn/seat distribution | Needed before growth decisions | Analytics already present | Owner |

**Exit criterion:** every feature in §4 of `01-product-verification.md` is labelled verified or not; no unresolved trust conflicts.

---

## Stage 2b — Ingestion & evidence reliability

| Work item | Infrastructure need | Notes |
|---|---|---|
| Scheduled nómina fetch with checksum + edition validation | Scheduler, fetch job | Preserve monthly cadence and honesty about latency |
| Immutable snapshot store per edition | Object/DB storage | New infrastructure |
| Parser adapter with fixture tests and schema-drift alerts | Test fixtures from real editions | Guards against MINVU format changes |
| Diff engine + append-only event log | Event store | Powers change alerts and "proof" |
| Freshness indicator on public pages | Small UI change | "Not real time" stays true; add "last verified edition" |

**Exit criterion:** a new edition can be ingested, diffed, and reflected within a defined SLA without manual intervention.

---

## Stage 2c — Alert delivery hardening

| Work item | Infrastructure need | Notes |
|---|---|---|
| Central clock service with fixture tests (expiry, July, leap years) | Pure functions + tests | Server-side logic already observable; formalise |
| Idempotent alert evaluation (12/6/3/1, July stages, expiry day, change/renewal) | Job queue + workers | New infrastructure |
| Email delivery tracking, retries, bounce/complaint handling | SES configuration, suppression list | Preserve link-only-to-rceguard.com rule |
| SMS **design only** (consent capture, opt-out, cost controls) | SMS provider | Do not enable until consent + opt-out exist |
| Per-user alert preferences and audit trail | Consent/audit store | Privacy compliance |

**Exit criterion:** alerts are demonstrably delivered, deduplicated, and auditable; SMS still disabled unless explicitly approved.

---

## Stage 2d — Reports & retention

| Work item | Infrastructure need | Notes |
|---|---|---|
| Full PDF report generation and blurred preview | Renderer + object storage | Replaces "unverified" with real capability |
| Signed verification links for anonymous paid access | Token service | Preserve claim flow if live |
| Retention policy enforcement for reports, lookup log, events | Retention job | "Nothing is ever lost" must be reconciled with law |
| DSAR automation (export/delete) with 30-day clock | DSAR workflow | Manual process today; formalise |

---

## Stage 2e — Premium design refresh (cosmetic only)

Apply `13-premium-design-direction.md` to public pages, account area, and alert emails. **No pricing, packaging, or commercial-model changes.** Requires owner review of the design direction before implementation.

---

## Stage 2f — Growth experiments (each `[APPROVAL REQUIRED]`)

Only after 2a–2e and only if you approve one of the options in `10-product-strategy.md` §5.2:
- A: deepen seats within firms
- B: adjacent registers (e.g. ITO)
- C: compliance-evidence exports
- D: renewal/filing workflow (contradicts brand — explicit approval essential)
- E: marketplace monetisation
- F: API / partner channel

---

## 1. Dependency map

```
C1/Q1/Q6 (ownership + access)
        └─► 2a verification ─► 2b ingestion ─► 2c alerts ─► 2d reports
                                     │              │            │
                                     └──► observability / backups / compliance (cross-cutting)
                                                                  │
                                                      2e design refresh (after features verified)
                                                                  │
                                            owner-approved growth option ─► 2f
```

---

## 2. Risk controls per stage

| Stage | Main risk | Control |
|---|---|---|
| 2a | Discovering promises were never implemented | Record as gap; do not hide; re-scope with owner |
| 2b | MINVU format drift / stale data | Fixtures, checksums, explicit freshness UI |
| 2c | Alert fatigue / wrong clocks | Idempotency, fixture tests, staged rollout |
| 2d | Retention vs privacy conflict | Define retention schedule with counsel before enforcement |
| 2e | Design changes perceived as commercial changes | Keep pricing and copy promises unchanged |
| 2f | Concept drift | Written owner approval per option |

---

## 3. What will NOT happen without approval

- No commit, push, deploy, schema migration, payment-rail change, or data mutation.
- No git operation (currently held).
- No addition of a new regulated profession or new product positioning.
- No change to "never renew / never file / not affiliated with MINVU" promises.
