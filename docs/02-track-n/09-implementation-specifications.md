# 09 — Implementation Specifications (Track N — independent build)

Tags: `[V]` verified behaviour · `[R]` independent specification.
**Specifications only. No code was written, no system accessed, no build executed.**

---

## 1. Clock algorithms `[V]+[R]`

### 1.1 Expiry clock
Inputs: `exp_date` (from nómina `[V]`), `today`, `filing_days = 365` `[V]`.
Outputs: `days_to_exp`, `status`, `filing_date`, `days_to_filing`, `days_late`.

```
days_to_exp = (exp_date - today).days
if days_to_exp < 0: status = expired; days_late = -days_to_exp
elif days_to_exp <= 30:  status = due_1
elif days_to_exp <= 90:  status = due_3
elif days_to_exp <= 180: status = due_6
elif days_to_exp <= 365: status = due_12
else: status = active

filing_date = exp_date - 365 days
days_to_filing = (filing_date - today).days
```

`[V]` Observed: exp 2027-09-23 → `daysToExp=283`, `status=due_12`, `filingDate=2026-09-23`, `filingDays=365`, `daysToFiling=-82`, `flags=["renewal_window_open"]`. The reference implementation must reproduce this vector exactly.

### 1.2 July clock
Inputs: `today.year`, `debeActualizar` flag `[V]`, `missed_year` from events.
```
window = [Y-07-01, Y-07-31]
if today < window.start: status = upcoming
elif today <= window.end: status = window_open
else: status = overdue; missed_year = Y unless update recorded
```
`[V]` Observed: `status=overdue`, `windowStart=2027-07-01`, `windowEnd=2027-07-31`, `missedYear=2026`, `daysToWindow=199`.

### 1.3 Test vectors `[R]`

| Case | exp_date | today | expected status |
|---|---|---|---|
| Boundary 12m | 2027-09-23 | 2026-12-14 | `due_12` (observed `[V]`) |
| 6 months | 2027-06-14 | 2026-12-14 | `due_6` |
| 3 months | 2027-03-14 | 2026-12-14 | `due_3` |
| 1 month | 2027-01-14 | 2026-12-14 | `due_1` |
| Expiry day | 2026-12-14 | 2026-12-14 | `expired` / `days_late=0` |
| Leap year | 2028-02-29 | 2027-03-01 | `active` |
| July start | any | 2027-07-01 | `window_open` |
| July end | any | 2027-07-31 | `window_open` |
| Post-window | any | 2027-08-01 | `overdue`, `missed_year=2027` |

---

## 2. Ingestion pipeline `[R]`

1. **Discover**: check known public nómina URL pattern for a newer edition.
2. **Fetch**: HTTPS GET, timeout, retry with backoff, record headers and checksum.
3. **Parse**: extract rows using adapter; normalise accents and whitespace; map fields to `EntityRecord`.
4. **Validate**: required fields present; `exp_date` parseable; count > 0; edition label detected. On drift → `PARSE_DRIFT`, alert operator, keep previous snapshot.
5. **Snapshot**: write immutable `registry_snapshot` + `entity_version` rows in one transaction.
6. **Diff**: compare with previous `ok` snapshot by `entity_id`.
7. **Publish**: update `entity_current` and `clock_state` atomically.
8. **Reconcile**: log counts; compare with manual count of the PDF.

**Idempotency:** checksum + edition label as natural key; re-running a fetch is a no-op.

---

## 3. Diff engine `[R]`

| Change type | Detection |
|---|---|
| `renewed` | `exp_date` increased by ~6 years |
| `renamed` | `legal_name` changed for same `entity_id` |
| `status_changed` | `license_status` differs |
| `disappeared` | entity in previous snapshot, absent in new |
| `july_flag` | `debeActualizar` toggled |
| `category_changed` | category differs |

Each event records `before_json`, `after_json`, `edition`, `detected_at`, and an idempotency key `sha256(entity_id|change_type|edition)`.

`[V]` The live service claims exactly these change categories; this is an independent implementation of that promise.

---

## 4. Alert dispatcher `[R]`

```
for each monitoring record:
  candidates = []
  if clock.status in {due_12,due_6,due_3,due_1,expired}: add expiry ladder event
  if july.status in {upcoming,window_open,overdue}: add july stage event
  for each change_event since last_seen_edition: add change event
  for event in candidates:
    key = hash(user, entity, event.type, edition)
    if not exists(alert_event.key): create pending + enqueue
```
Delivery: retry exponential backoff (1m, 5m, 25m), then dead-letter. Record provider id and bounces. Never send credential/payment links `[V]`.

---

## 5. Report renderer `[R]`

- Full PDF: identity, category, region, expiry, both clocks, change history, edition stamp, official source link.
- Blurred preview: same layout with sensitive details blurred; monthly opt-in `[V]`.
- Store in object storage with random object key; access via signed link.
- Anonymous claim flow: purchase-email verification token → signed link `[V]`.
- Retention per `07-data-reference-model.md` §5.

---

## 6. Billing workflow `[R]`

```
total = tier_total(TIERS, seats)         # server-side, single source of truth
assert total == client_display_total     # client display from same config
POST /billing/checkout {seats, period}
webhook verified → upsert subscription → reconcile seats → emit audit
```
Tier arrays `[V]`: monthly `[[1,10],[3,6.25],[5,3.75],[null,2.50]]`, annual `[[1,79],[3,49],[5,29],[null,19]]`. Tests lock these values.

---

## 7. DSAR workflow `[R]`

1. Request received (email from account address `[V]`).
2. Create `dsar_case` with 30-day deadline `[V]` law requirement.
3. Verify identity; export or delete user data; keep registry public facts.
4. Operator approval; confirm by email; audit log entry.
`[V]` Current site handles deletions manually — the reference design formalises it.

---

## 8. Test strategy `[R]`

| Layer | Tests |
|---|---|
| Unit | Clock vectors, tier totals, diff classification, accent normalisation |
| Fixture | Parser against 6+ real public editions; schema-drift detection |
| Integration | Lookup → proof card → monitoring → alert → email sandbox |
| Contract | API schema, error codes, privacy fields absent |
| Security | Auth bypass, IDOR on reports/admin, webhook forgery, rate limits |
| Accessibility | Automated axe checks + keyboard walkthrough |
| Reconciliation | Snapshot entity count vs manual PDF count |

`[V]` Live site claims prices locked by tests; reference design extends that discipline to clocks/parser.

---

## 9. Runbooks (operator-facing, future) `[R]`

| Runbook | Trigger | Steps |
|---|---|---|
| Parse drift | `PARSE_DRIFT` alert | Freeze publishing, inspect PDF, update adapter, replay snapshot, verify counts |
| Stale edition | Freshness SLO breached | Check source, show banner, notify operator, avoid silent staleness |
| Alert backlog | Queue depth high | Scale workers, check provider status, suppress duplicates |
| Payment webhook failure | Repeated webhook errors | Verify signature config, replay events, reconcile seats manually |
| DSAR request | Email received | Create case, verify, execute within 30 days, confirm, audit |
| Breach suspected | "reasonable risk" `[V]` | Isolate, assess, notify Agency + affected within legal timeline |

---

## 10. Acceptance criteria for an independent build `[V]+[R]`

1. Reproduces the observed lookup payload fields and the exact clock vector above.
2. Never exposes reviewer email/phone publicly; no card data stored.
3. Prices computed server-side and locked by tests.
4. Emails contain only site links and trust footer.
5. New edition ingestion is idempotent and replayable.
6. DSAR case has a 30-day clock.
7. ES/EN parity; WCAG 2.2 AA on public pages.
8. All tests pass in CI; no production access used to achieve this.

---

## 11. Explicit prohibition

No implementation of any item in this document is authorised by Track N. This is a specification for a future, separately authorised build — potentially by an independent party with its own ownership and data.
