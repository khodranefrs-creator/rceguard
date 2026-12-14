# 11 — Target Architecture (Phase One — design only, nothing built)

This is a **target-state design** consistent with what is observable today. It is not a description of audited code and it changes no configuration. Where the current implementation is unknown, the target is marked "new/infrastructure".

---

## 1. Architectural principles

1. **Preserve the running stack** where it is not the bottleneck: Caddy → Python 3.12 HTTP app → server-rendered HTML + progressive JS, Stripe, Amazon SES, self-hosted analytics. A rewrite is not justified by the evidence.
2. **Make the authoritative dataset the centre.** Everything derives from a versioned snapshot of the MINVU nómina; no user-entered expiry date ever drives a clock.
3. **Pure clock functions.** Expiry clock and July clock are deterministic functions of `expDate`, today's date, and the registry's status flag — independently testable with fixtures.
4. **Append-only evidence.** Every detected change is an immutable, dated event tied to an edition. This is the product's actual asset.
5. **Degrade honestly.** If ingestion fails or an edition is stale, show that state rather than silently serving stale data — consistent with the site's honesty positioning.
6. **Minimal data, maximum proof.** Store only what the privacy policy says; never show reviewer email/phone publicly; never store government credentials.

---

## 2. Component map

```
                    ┌──────────────────────────────┐
                    │  MINVU DITEC monthly nómina  │
                    │  (PDF, public, dated edition)│
                    └──────────────┬───────────────┘
                                   │ scheduled fetch (new/reliability)
                          ┌────────▼────────┐
                          │ Ingestion adapter│  parse → normalise → validate edition
                          └────────┬────────┘
                          ┌────────▼────────┐
                          │ Snapshot store  │  immutable per edition  [NEW INFRA]
                          └────────┬────────┘
                    ┌──────────────▼────────────────┐
                    │  Diff / change engine         │  edition N vs N-1 → events [NEW INFRA]
                    └──────────────┬────────────────┘
                                   │
        ┌──────────────────────────┼────────────────────────────┐
        │                          │                            │
┌───────▼────────┐        ┌────────▼────────┐         ┌─────────▼────────┐
│ Current entity │        │ Event / proof   │         │ Clock service    │
│ store (117)    │        │ log (append      │         │ expiry + July    │
│                │        │ only)           │         │ pure functions   │
└───────┬────────┘        └────────┬────────┘         └─────────┬────────┘
        │                          │                            │
        └──────────────┬───────────┴────────────────────────────┘
                       │
        ┌──────────────▼───────────────┐
        │ Read/API layer               │
        │ /api/lookup, /entities,      │
        │ /changes, /deadlines, /demo  │
        └──────────────┬───────────────┘
                       │
   ┌───────────────────┼───────────────────────┐
   │                   │                       │
┌──▼───────┐   ┌───────▼────────┐    ┌─────────▼────────┐
│ Public   │   │ Account app    │    │ Alert dispatcher │
│ pages +  │   │ auth, monitor, │    │ queue + workers  │
│ directory│   │ seats, reports │    │ [NEW INFRA]      │
└──────────┘   └───────┬────────┘    └────┬──────┬───────┘
                       │                  │      │
              ┌────────▼───────┐    ┌─────▼──┐ ┌─▼────────┐
              │ Stripe / PayPal│    │ SES    │ │ SMS (later)│
              │ billing portal │    │ email  │ │ [NEW INFRA]│
              └────────────────┘    └────────┘ └──────────┘
                       │
              ┌────────▼──────────────────────────────┐
              │ Report renderer + object storage      │
              │ full PDF / blurred preview, signed    │
              │ verification links      [NEW INFRA]   │
              └───────────────────────────────────────┘

Cross-cutting [NEW INFRA]: secrets management, backups + restore tests,
structured logs, metrics, uptime checks, audit log, DSAR/RAT tooling.
```

---

## 3. Logical data model (target)

| Store | Contents | Notes |
|---|---|---|
| `registry_snapshot` | Full parsed nómina per edition + checksum + publication date + parse status | Immutable; source of truth for diffs |
| `entity_current` | Latest normalised reviewer record (fields from `/api/lookup`) | Denormalised read model for public pages |
| `entity_event` | `entityId`, `edition`, `changeType` (renewed/renamed/status/disappeared/flag), `detectedAt`, `before`, `after` | Append-only; powers history and alerts |
| `clock_state` | Derived per entity per day: `daysToExp`, `clockStatus`, `julyStatus`, `missedYear`, `flags` | Cache of pure computation; recomputable |
| `user` | `fullName`, `email`, salted password hash, org/address/phone (optional), alert preference, `stripeCustomerId`, `stripeSubscriptionId`, plan status, seats, `viewMode` | Per privacy policy |
| `monitoring` | User ↔ entity seats, added/removed dates | History retained even when a seat is removed |
| `report` | Generated documents, blurred/full flag, delivery channel, retention | "Nothing is ever lost" |
| `lookup_log` | Query identifier, hit/miss, timestamp | Already stated to exist; define retention |
| `audit_log` | Account/billing/data-access events | New; supports compliance and dispute handling |
| `consent` | Email/SMS opt-in, opt-out, timestamp, source | Required before SMS |
| `dsar_case` | Request, received date, 30-day deadline, outcome | New; Ley 21.719 |

**Never stored:** government-portal passwords, card data, reviewer phone from the nómina. Reviewer email from the nómina: server-side only, never public. `VERIFIED` policy constraints from `/privacy.html`.

---

## 4. Key flows

### 4.1 Ingestion (new/reliability)
1. Scheduler checks the MINVU publication pattern for a new monthly PDF.
2. Fetch with polite backoff; verify checksum and edition label.
3. Parse → normalise → validate required fields; fail loudly on schema drift.
4. Write immutable snapshot; compute diff vs previous edition; append events.
5. Refresh `entity_current` and `clock_state`; trigger alert evaluation.

### 4.2 Alerting (new/reliability)
1. Evaluate three independent triggers: expiry ladder (12/6/3/1 months + expiry day), July clock stages, and detected change events.
2. Deduplicate per user+entity+event with an idempotency key.
3. Enqueue email (SES) and, only with recorded consent, SMS.
4. Retry with backoff; dead-letter on permanent failure; log delivery outcome.
5. All emails link only to `rceguard.com` and carry no credential/payment forms.

### 4.3 Billing (preserve)
1. Quantity = number of reviewers, passed from page/member selector into the buy modal.
2. Server recomputes tiered total from `config.py` (price lock via tests).
3. Stripe checkout → webhook → plan status and seats; portal for self-service.
4. Anonymous paid access via claim request/confirm to purchase email — keep if live.

### 4.4 Public lookup (preserve)
`/api/lookup?name=` / `?id=` returns proof card data including both clocks; no account; log query identifier and hit/miss only; never expose reviewer email or phone.

---

## 5. Non-functional targets (to set baselines first)

| Property | Target direction |
|---|---|
| Freshness | New edition reflected within a defined SLA; stale edition shown explicitly if exceeded |
| Correctness | Clock and diff logic covered by fixture tests across leap years, July boundaries, and renaming |
| Availability | Uptime monitoring; documented restore procedure with periodic restore test |
| Privacy | Data inventory, retention schedule, DSAR SLA, transfer disclosure before 2027-10-15 |
| Security | Secret rotation, least privilege, dependency updates, security disclosure contact |
| Performance | Keep the lightweight static+Python approach; avoid heavy frameworks without reason |
| Accessibility | WCAG 2.2 AA target for public pages and account UI |

---

## 6. Explicitly out of scope in this architecture

- Any change to what "RCE" means, to the commercial model, or to the "we never renew" promise.
- A new cybersecurity product, new database engine migration, or framework rewrite without measured justification.
- SMS until consent, opt-out, and cost controls exist.
- Marketplace monetisation pending owner approval (option E in `10-product-strategy.md`).
