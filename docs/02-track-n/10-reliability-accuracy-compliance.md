# 10 — Reliability, Accuracy & Regulatory Trust Plan (Track N)

Tags: `[V]` verified · `[R]` recommendation · `[H]` hypothesis.

---

## 1. Trust is the product `[V]`

The site's entire positioning rests on public-data provenance, non-affiliation, and honest limits. A wrong expiry, a missed change, or an impersonating email would damage the service more than a feature gap. Reliability and accuracy are therefore first-order product requirements, not infrastructure hygiene.

---

## 2. Proposed SLOs `[R]` (to be baselined, not claimed as current)

| Objective | Target | Measurement |
|---|---|---|
| Ingestion freshness | New edition reflected within 24h of publication `[A]` | Timestamp diff |
| Clock correctness | 100% on fixture vectors | CI |
| Change-detection recall | ≥99% on fixture editions `[H]` | Manual audit |
| Alert delivery | ≥99% attempted within 5 min; bounces logged | Provider events |
| Public availability | 99.5% monthly `[A]` | Uptime probe |
| DSAR response | ≤30 days `[V]` legal | Case timestamps |
| Restore capability | Successful restore test quarterly `[R]` | Drill log |

`[V]` Live site honestly says detection is monthly, not real time — SLOs must not contradict this.

---

## 3. Data accuracy controls `[R]`

1. **Immutable snapshots** with checksum and edition label.
2. **Parser fixtures** from multiple real public editions; schema-drift alerts.
3. **Count reconciliation**: parsed entity count vs manual count of the published nómina.
4. **Derived clocks only** — recomputable from `exp_date` + date, never cached as truth.
5. **Diff idempotency** — unique keys prevent duplicates.
6. **Visible freshness** — edition and last-verified date shown to users; stale banner on SLO breach.
7. **Human review queue** for ambiguous parses (e.g. duplicate names, legal entities) `[V]` duplicates observed in directory.

---

## 4. Regulatory trust controls `[V]+[R]`

| Control | Requirement | Status |
|---|---|---|
| Non-affiliation disclaimer | Every public page and email | `[V]` already present; preserve |
| No credential/payment-by-email promise | Explicit never-ask list | `[V]` already present; preserve |
| Official source link | `proveedores-tecnicos.minvu.gob.cl` | `[V]` present; preserve |
| Edition provenance | Named on every page | `[V]` present; automate `[R]` |
| Privacy policy | Data inventory + deletion channel | `[V]` present |
| Retention schedule | Not currently stated | `[R]` publish before 2027-10-15 |
| Transfer disclosure | Hosting/SES/Stripe regions not stated | `[R]` publish |
| DSAR SLA | Manual process today | `[R]` formalise 30 days |
| RAT / processing register | Unknown | `[R]` create |
| Breach playbook | Unknown | `[R]` create |
| Consent records | Email/SMS preference captured | `[V]` preferences exist; formalise `[R]` |

---

## 5. Ley 21.719 readiness timeline `[V]+[R]`

| Date | Milestone |
|---|---|
| 2026-12-14 | Research date; law not yet in force (moved to 2027-10-15 by Ley 21.855 `[V]`) |
| Before 2027-06 | Complete RAT, retention schedule, DSAR SOP, transfer disclosure `[R]` |
| Before 2027-09 | Breach drill, consent audit, privacy page update with Agency reference `[R]` |
| 2027-10-15 | Law effective; controls operational `[V]` |

Counsel confirmation of dates is advised `[R]` (conflicting secondary sources noted in v1 evidence log).

---

## 6. Incident response `[R]`

| Severity | Example | Response |
|---|---|---|
| P1 | Wrong expiry published to users | Freeze alerts, correct snapshot, notify affected users, publish correction, post-mortem |
| P1 | Impersonation email using brand | Public notice, registrar/provider action, reinforce never-ask block |
| P2 | Parse drift | Freeze publishing, fix adapter, replay, re-verify counts |
| P2 | Email backlog | Scale workers, dedupe, provider escalation |
| P3 | Single lookup error | Log, fix, no broad notice |

Post-mortems are blameless and feed fixture tests `[R]`.

---

## 7. Customer value protection `[V]+[R]`

- **Same monitoring for all** — do not degrade free watch quality `[V]`.
- **Nothing is lost** — retain history even after cancellation `[V]`, reconciled with law.
- **Anonymity** — no notification to watched reviewers `[V]`.
- **Honest limits** — keep "not real time" language `[V]`.
- **Fair pricing** — no hidden per-alert charges or "government fees" `[V]`.

---

## 8. What this plan does not do `[R]`

- Does not assert current SLO performance (no baseline available without privileged access).
- Does not contact users, operators, or regulators.
- Does not modify any production control or privacy text.
- Does not create accounts or process personal data.

All items are recommendations for a separately authorised implementation.
