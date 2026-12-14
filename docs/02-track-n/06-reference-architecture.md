# 06 — Reference Architecture (Track N — independent implementation blueprint)

Tags: `[V]` verified public behaviour · `[A]` assumption · `[H]` hypothesis · `[R]` recommendation.
**This is a greenfield reference design. It does not assume access to, or rights over, any live system.**

---

## 1. Design goals `[V]+[R]`

1. Reproduce the **verified public behaviour** of the service from public evidence alone.
2. Make **data accuracy and provenance** the architectural centre.
3. Be **independently buildable** with open-source components and no privileged data.
4. Keep the **register adapter boundary** so another public nómina can be added later without a rewrite `[H]`.
5. Support **regulatory trust** (Ley 21.719 readiness) from day one `[V]`.

---

## 2. System context

```
   MINVU DITEC (public monthly PDF nómina)
              │
              ▼
   ┌──────────────────────────────────────────┐
   │  RCE Watch Platform (independent build)  │
   │                                          │
   │  Visitors ──► Public Web / Lookup API    │
   │  Members   ──► Account App / Billing     │
   │  Operator  ──► Admin (no live access)    │
   └──────────────────────────────────────────┘
        │            │            │
        ▼            ▼            ▼
   Object/DB     Email/SMS     Stripe/PayPal
   storage       providers     (independent accts)
```

Trust boundary: only public nómina data crosses into the system without user authorization. Private user data requires explicit consent and lawful basis `[V]+[R]`.

---

## 3. Component map

| Component | Responsibility | Suggested independent tech `[R]` |
|---|---|---|
| **Edge** | TLS termination, static assets, rate limiting, basic WAF | Caddy or nginx `[V]` observed Caddy in public service |
| **Web** | Server-rendered public pages + progressive JS | Python (FastAPI/Flask) + Jinja-style templates + vanilla JS/HTMX |
| **API layer** | JSON endpoints for lookup, account, billing callbacks, chat | Same Python service, versioned `/api/v1/*` |
| **Ingestion worker** | Fetch/parse/validate monthly nómina, write snapshots | Scheduled job (cron/Kubernetes CronJob), PDF parser (pdfplumber/Tabula class) |
| **Diff engine** | Compare editions, emit change events | Pure Python module, fixture-tested |
| **Clock service** | Compute expiry and July states from authoritative dates | Pure functions, no I/O, heavily tested |
| **Alert dispatcher** | Evaluate triggers, dedupe, enqueue notifications | Queue (Redis/RabbitMQ or DB-backed); workers with retries |
| **Notification adapters** | Email (SES/SMTP), SMS (future, consent-gated) | Provider SDKs behind interface |
| **Report renderer** | Full PDF + blurred preview | Headless browser or PDF library, stored in object storage |
| **Billing adapter** | Checkout, portal, webhooks, seat reconciliation | Stripe SDK; PayPal adapter behind same interface |
| **Data stores** | Relational state + immutable snapshots + object files | PostgreSQL (ACID), S3-compatible object store, optional Redis |
| **Observability** | Logs, metrics, traces, uptime, error alerting | OpenTelemetry + Prometheus/Grafana or hosted equivalents |
| **Admin console** | Edition management, parse review, DSAR queue, audit | Internal-only, RBAC, no public exposure |

`[H]` The live service appears to use a shared template/factory; an independent build should **not** depend on that.

---

## 4. Data flows

### F1 — Ingestion (authoritative path)
```
schedule → fetch PDF → checksum → parse → validate schema & edition
        → write immutable snapshot → diff vs previous snapshot
        → append change events → refresh entity_current → recompute clocks
        → alert evaluation
```
Failure rule `[R]`: never overwrite a valid previous edition with a failed parse; expose a "last verified edition" banner and alert the operator.

### F2 — Public lookup
```
input (name|id) → normalise accents → query entity_current
→ compute clocks → render proof card → log {identifier, hit/miss, timestamp}
```
Privacy rule `[V]`: no reviewer email/phone in response; log identifier only.

### F3 — Alerting
```
triggers (expiry ladder | July stages | change event | expiry day)
→ for each monitoring record → idempotency key {user, entity, event, edition}
→ enqueue → deliver email → record outcome → retry/dead-letter
```
Rule `[V]`: emails link only to the site, carry no credential/payment form.

### F4 — Billing
```
quantity = seats → server computes tiered total (single source of truth)
→ checkout → webhook → plan status + seats → portal for changes
```
Rule `[V]`: prices locked by tests against config; server recomputes (never trust client totals).

---

## 5. Deployment topology `[R]`

| Environment | Purpose | Access |
|---|---|---|
| Local dev | Fixtures from public PDFs; no real user data | Developer |
| CI | Tests, lint, type checks, fixture-based parser tests | Automated |
| Staging | Full flow with synthetic accounts and sandbox payments | Team only |
| Production | Real service (only if separately authorised) | Restricted |

Containerisation recommended for reproducibility; single-node deployment is sufficient for the current 117-entity scale `[H]`. Multi-AZ is optional until SLOs demand it.

---

## 6. Non-functional architecture

### 6.1 Reliability
- Idempotent ingestion; versioned snapshots; replayable diff.
- Backups of relational store and object storage with periodic restore test `[R]`.
- Freshness SLO and stale-data banner `[R]`.

### 6.2 Accuracy
- Parser fixtures from real public editions; schema-drift detection.
- Clock functions pure and covered by boundary test vectors (July 1/31, Dec 31, leap days, 6-year anniversaries) `[R]`.
- Reconciliation: entity count per edition compared with published nómina count.

### 6.3 Security
- Secrets in a vault/env injection, never in source.
- Password hashing with salted slow KDF (Argon2id/bcrypt) `[V]` salted hash promised.
- Session cookie `HttpOnly`, `Secure`, `SameSite=Lax` `[V]` single essential cookie.
- RBAC for admin; audit log for data access and DSAR actions.
- Dependency scanning, SAST in CI, disclosed security contact `[R]`.

### 6.4 Compliance (Ley 21.719, effective 2027-10-15 `[V]`)
- Record of processing activities.
- Consent records for email/SMS.
- DSAR workflow with 30-day SLA and export/delete capability.
- Retention schedule per data class.
- Transfer disclosure (hosting/email/payment regions).
- Breach response playbook.

### 6.5 Localization & content
- ES/EN parity at template and email level `[V]`.
- Edition stamp rendered from ingestion metadata, not hard-coded text `[R]`.

---

## 7. Architecture decision records (summary) `[R]`

| ADR | Decision | Rationale |
|---|---|---|
| ADR-01 | Keep server-rendered web + progressive JS | Lightweight, accessible, matches verified behaviour |
| ADR-02 | PostgreSQL as system of record | ACID for billing/events; 117 entities needs no sharding |
| ADR-03 | Immutable snapshots + replayable diff | Accuracy and auditability are the product |
| ADR-04 | Pure clock service | Testability; no dependence on UI or user input |
| ADR-05 | Register adapter interface | Optional future expansion without rewrite |
| ADR-06 | Email first; SMS consent-gated | Matches verified promise that SMS is not yet active |
| ADR-07 | Single source of truth for pricing config | Verified server-recompute behaviour |
| ADR-08 | No client-side price calculation authority | Prevents tampering |
| ADR-09 | Object storage for reports with signed links | Supports "nothing is lost" + anonymous claim flow |
| ADR-10 | No analytics beyond self-hosted, cookie-light stats | Verified privacy posture |

---

## 8. Boundaries and non-goals `[R]`

- No real customer data, credentials, or live infrastructure in this design's execution.
- No claim of ownership over the observed product, domain, code, brand, or data.
- No renewal/filing capability (contradicts promise).
- No automatic expansion to other registers (owner-gated concept change).
- No framework rewrite for its own sake.

---

## 9. Independent-implementation note

Everything in this architecture can be built from public sources and independently created assets. The only external dependency that cannot be synthesised is the **authoritative nómina publication**, which is public. All other inputs (design, schema, algorithms, copy structure) are specified in this Track N set.
