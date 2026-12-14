# 08 — API & Integration Specification (Track N — independent contract)

Tags: `[V]` observed public endpoint/payload · `[R]` independent design.
**This is a reference contract for a greenfield implementation. It does not call or modify any live system beyond the read-only observations already logged.**

---

## 1. Conventions `[R]`

- Base path: `/api/v1` (versioned). Public read endpoints may be unauthenticated.
- JSON only; `Content-Type: application/json; charset=utf-8`.
- Errors: `{ "error": { "code": "string", "message": "human-readable", "field?": "..." } }`.
- Idempotency: clients may send `Idempotency-Key` on POSTs that create billing/alert side effects.
- All prices computed server-side; client never submits amounts `[V]`.
- Dates ISO-8601 (`YYYY-MM-DD`); Spanish display formatting only in UI layer.

---

## 2. Public endpoints (observed equivalents `[V]`)

### GET /api/v1/lookup
Query: `name=<string>` or `id=<slug>` `[V]`.
Response 200:
```json
{
  "matches": [{
    "entityId": "string",
    "name": "string",
    "legalName": "string",
    "revisorType": "string",
    "revisorTypeCode": "PN|PJ",
    "licenseStatus": "VIGENTE|...",
    "expDate": "YYYY-MM-DD",
    "categoria": "PRIMERA|SEGUNDA|TERCERA",
    "region": "string",
    "debeActualizar": false,
    "clock": { "expDate": "...", "daysToExp": 283, "status": "due_12", "daysLate": null,
               "filingDate": "...", "filingDays": 365, "daysToFiling": -82 },
    "julyClock": { "year": 2027, "status": "overdue", "windowStart": "2027-07-01",
                   "windowEnd": "2027-07-31", "missedYear": 2026 },
    "flags": ["renewal_window_open"],
    "publicPage": true,
    "emailOnFile": true
  }],
  "edition": "diciembre 2026"
}
```
Forbidden in response: reviewer email, phone `[V]`. 0 matches → `{"matches":[]}` (not an error).

### GET /api/v1/entities
Paginated directory list; supports `page`, `region`, `status` filters `[V]`.

### GET /api/v1/entities/{id}
Full profile for one entity; same privacy rule.

### GET /api/v1/deadlines
Upcoming deadlines across the register (powers "nearest deadlines" view).

### GET /api/v1/changes?entityId=&since=
Change-event history; requires authorization if tied to an account `[R]`.

### GET /api/v1/demo
Public curated sample (four nearest deadlines + sample alert) `[V]`.

---

## 3. Account endpoints (independent design `[R]`; observed equivalents `[V]`)

| Method | Path | Purpose |
|---|---|---|
| POST | `/auth/register` | Email + password (min 8 chars `[V]`) |
| POST | `/auth/login` | Session cookie |
| POST | `/auth/logout` | |
| POST | `/auth/password/forgot` | Reset request `[V]` |
| POST | `/auth/email/request` / `verify` | Passwordless/verification flow `[V]` |
| GET | `/auth/{provider}/start` | Google/Facebook/Microsoft OAuth `[V]` |
| GET | `/me` | Current user `[V]` |
| PATCH | `/me/profile` | Optional org/address/phone `[V]` |
| POST | `/me/password` | Change |
| GET/POST | `/me/monitoring` | Watched entities / seats `[V]` |
| GET/POST | `/me/alerts` | Preferences and consent `[V]` |
| GET | `/me/reports` | Report list `[V]` |
| GET | `/me/reports/{id}` | Download (signed) `[V]` |
| POST | `/me/reports/email-optin` | Monthly blurred report `[V]` |
| POST | `/me/reports/free-blurred-optin` | Free opt-in `[V]` |
| POST | `/me/view-mode` | UI mode `[V]` |

---

## 4. Billing integration `[V]+[R]`

| Endpoint | Purpose |
|---|---|
| POST `/billing/checkout` | Body: `{seats, period: monthly|annual}`; server computes tiered total |
| POST `/billing/portal` | Stripe customer portal session |
| POST `/billing/claim/request` | Email verification link for paid docs without account `[V]` |
| POST `/billing/claim/confirm` | Token → access |

**Webhook contract `[R]`:** verify signature; handle `checkout.session.completed`, `customer.subscription.updated|deleted`, `invoice.payment_failed`; reconcile `plan_status` and `seats`; idempotent by event id.

**Pricing source of truth `[V]`:** monthly tiers `[[1,10],[3,6.25],[5,3.75],[null,2.50]]`; annual `[[1,79],[3,49],[5,29],[null,19]]`; server recomputes; tests lock values `[V]`. PayPal adapter sits behind the same interface; live status `[H]`.

---

## 5. Support chat `[V]+[R]`

- `POST /chat/message {visitor, body, email?}`
- `GET /chat/history?visitor=`
- `GET /chat/poll?visitor=&after=`
- Visitor id in `localStorage`; no third-party data `[V]`.
- `[R]` Rate-limit, sanitise, and never request credentials.

---

## 6. Notification contracts `[R]`

Email payload:
```json
{
  "to": "user@example",
  "subject": "RCE Guard — {name}: {event} ({edition})",
  "template": "renewal_detected|expiry_ladder|july|change|expiry_day",
  "context": {"entityId": "...", "edition": "...", "facts": [...]},
  "links": ["https://rceguard.com/..."]
}
```
Rules `[V]`: no payment link, no credential form, no unverified sender. SMS adapter only after consent record exists.

---

## 7. Ingestion adapter contract `[R]`

```
interface RegisterAdapter:
  fetch() -> RawDocument
  parse(RawDocument) -> List[EntityRecord]
  validate(List[EntityRecord]) -> ValidationReport
  edition_of(RawDocument) -> Edition
```
`[V]` RCE adapter reads the public MINVU PDF whose fields include name, type, specialty, category, region, phone, email, expiry, status. Implementation must never publish reviewer phone and must keep email server-only.

---

## 8. Error codes `[R]`

| Code | Meaning |
|---|---|
| `INVALID_QUERY` | Missing name/id |
| `NOT_FOUND` | No entity |
| `STALE_EDITION` | Data older than freshness SLO |
| `AUTH_REQUIRED` | Account endpoint |
| `RATE_LIMITED` | Too many lookups |
| `PAYMENT_ERROR` | Checkout failure |
| `CONSENT_REQUIRED` | SMS before opt-in |
| `PARSE_DRIFT` | Upstream format changed (operator alert) |

---

## 9. Security controls `[R]`

- HTTPS everywhere; HSTS.
- Session cookie `HttpOnly; Secure; SameSite=Lax` `[V]` single essential cookie.
- CSRF tokens on state-changing browser requests.
- Rate limits on lookup, auth, chat, checkout.
- Input validation and output escaping; no user HTML in emails.
- Webhook signature verification; replay protection.
- Audit log for admin actions and DSAR handling.

---

## 10. Conformance checklist `[V]+[R]`

1. Every lookup response includes the edition label.
2. No reviewer email/phone in public responses.
3. No client-submitted price accepted.
4. All emails link only to the site and carry the trust footer.
5. SMS returns `CONSENT_REQUIRED` until consent recorded.
6. Errors are machine-readable and non-leaking.
