# 02 — Data & Technical Architecture (observed, black-box)

**Important:** This describes the **running system as observable from the outside**, not an audited codebase. Anything not externally visible is `UNKNOWN`.

---

## 1. Delivery stack (`INFERRED` from HTTP headers and assets)

| Layer | Observation | Evidence |
|---|---|---|
| Reverse proxy | Caddy (`Via: 1.0 Caddy`) | Response header |
| Application server | `SimpleHTTP/0.6 Python/3.12.3` | `Server` header |
| Rendering | Server-rendered HTML plus progressive-enhancement JS (`account-slot.js`, `app.js`, `buy-modal.js`, `chat.js`) | HTML/JS assets |
| Static assets | `/assets/style.css?v=18`, versioned JS (`?v=11`, `?v=1`) | HTML |
| Analytics | Self-hosted Plausible-style script `https://stats.stmttoqbo.com/script.js` with `data-website-id` | HTML head |
| Mail | Amazon SES (privacy policy names it as processor) | `/privacy.html` |
| Payments | Stripe checkout + billing portal; discreet PayPal link in buy modal | `/privacy.html`, `buy-modal.js` |
| Auth | Email/password (min 8 chars), password reset, OAuth start endpoints for Google, Facebook, Microsoft | `app.html`, `app.js` |
| Branding | `logo-jumelles.svg` (twin/mirror mark); accent colour `#8C5A10` (amber-brown) in chat widget CSS | HTML, `chat.js` |

**Architectural pattern:** `INFERRED` — the code comments in `buy-modal.js` and `chat.js` describe a shared "factory"/"RBQ pattern" with pilots Consorcio, CSLB, Spitex. This suggests a **templated, multi-instance web-app factory** where RCE Guard is one configuration/data instance, rather than a bespoke application. This matters for Phase One: improvements may belong in the shared template, not in this instance, and coordination rules must be confirmed.

---

## 2. Observed API surface (`VERIFIED` — endpoints referenced by public pages/JS)

| Area | Endpoints |
|---|---|
| Session / identity | `GET /api/me`, `POST /api/login`, `POST /api/logout`, `POST /api/register`, `POST /api/auth/email/request`, `POST /api/auth/email/verify`, `POST /api/password/forgot`, `GET /api/auth/google/config`, `/api/auth/{google,facebook,microsoft}/start` |
| Registry data | `GET /api/lookup?name=…` or `?id=…`, `GET /api/entities`, `GET /api/entities/{id}`, `GET /api/demo`, `GET /api/deadlines`, `GET /api/changes` |
| Monitoring / account | `GET /api/me/monitoring`, `GET /api/me/alerts`, `GET /api/me/reports`, `GET /api/me/reports/{id}`, `POST /api/me/reports/email-optin`, `POST /api/me/reports/free-blurred-optin`, `GET /api/me/reports/facility/{…}`, `POST /api/me/profile`, `POST /api/me/password`, `POST /api/me/view-mode`, `POST /api/feedback` |
| Billing | `POST /api/billing/checkout`, `POST /api/billing/portal`, `POST /api/billing/claim/request`, `POST /api/billing/claim/confirm` |
| Support chat | `POST /api/chat/message`, `GET /api/chat/history?visitor=`, `GET /api/chat/poll?visitor=&after=` |

`GET /api/lookup?name=Larrain` returned `200` with a populated `matches[]`; `GET /api/demo` returned `200` with four entities and a sample alert. Endpoints `POST`, authenticated, or billing-completion behaviour was **not** exercised.

---

## 3. Logical data model (`INFERRED` from JSON payloads and privacy policy)

### 3.1 Registry entity (from `/api/lookup` and `/api/demo`)
```
Entity {
  entityId, name, legalName,
  revisorType, revisorTypeCode (PN/PJ), licenseStatus,
  licenseNumber, effDate, expDate, certDate,
  capacity, address, city, region/stateCode, county, parish, ward,
  administrator, telephone, hours, division,
  tipo, especialidad, categoria, acreditados, debeActualizar,
  filingDate, filingDays, daysToFiling,
  clock:      { expDate, daysToExp, status (due_12|…), daysLate, filingDate, filingDays, daysToFiling },
  julyClock:  { year, status (overdue|…), windowStart, windowEnd, expDate,
                daysToWindow, daysToWindowEnd, missedYear },
  flags:      [ renewal_window_open, … ],
  publicPage: bool, emailOnFile: bool
}
```

Notable derived fields observed: `daysToExp = 283`, `clockStatus = "due_12"` for an expiry of 2027-09-23; `julyClock.status = "overdue"`, `missedYear = 2026`. This proves the **two-clock computation is server-side**, not a UI-only countdown.

### 3.2 Account / subscription (from privacy policy + API names)
```
User {
  fullName, email, passwordHash (salted — never plaintext),
  organization?, postalAddress?, phone?,
  alertPreference: email | sms | both,
  stripeCustomerId, stripeSubscriptionId, planStatus, seats,
  monitoredEntities[], reports[], viewMode
}
```

### 3.3 Event / change history
`GET /api/changes` and the promise of "every change detected, dated and kept on our servers" imply an append-only change log keyed to an entity and an edition of the nómina. Exact schema `UNKNOWN`.

### 3.4 Public query log
Privacy policy: "Las consultas públicas en este sitio se registran — el identificador consultado y si se encontró." → a lookup audit table exists (query identifier + hit/miss). Retention period `UNKNOWN` — a Ley 21.719 gap candidate.

### 3.5 Data handling rules stated by the site (`VERIFIED`)
- Public fields read from the nómina: type, specialty, category, region, exact expiry date, status, July flag.
- Reviewer **email from the nómina**: stored **server-side only**, never shown publicly or in public queries.
- Reviewer **phone from the nómina**: never stored.
- User password: salted hash; never plaintext.
- Card data: goes directly to Stripe, never touches RCE Guard servers.
- Only one essential session cookie; no cross-site tracking cookies.
- Processors: Stripe, Amazon SES, hosting provider.
- Deletion: manual, human-handled, by request to `privacy@rceguard.com` from the account address.

---

## 4. Ingestion & freshness model (`INFERRED`)

- Source: monthly PDF nómina published by MINVU DITEC (e.g. `reporte-mensual-RCE-DICIEMBRE-2026.pdf`, "ACTUALIZADO AL 02-12-2026").
- Each page of the site names the edition ("edición de diciembre de 2026").
- Site claims every new edition is compared to the previous one and changes are dated and kept.
- Detection latency is honestly described as "not real time" — monthly-edition cadence.
- Scheduler, parser, storage engine, and failure handling are **UNKNOWN** (no code access).

---

## 5. Risks and gaps visible from the outside

| Area | Observation | Label |
|---|---|---|
| Availability / backups | No public status page or uptime commitment found | `VERIFIED absence` |
| SMS | Promised as future; no gateway visible | `VERIFIED` |
| Error handling | Chat/widget JS present; no public error-status contract | `UNKNOWN` |
| Change history durability | Claimed; not externally verifiable without account | `UNVERIFIED` |
| Data retention schedule | Not stated for lookup log, change history, or reports | `VERIFIED absence` — compliance gap candidate |
| International transfers | Hosting region, SES region, Stripe region not disclosed | `VERIFIED absence` — Ley 21.719 disclosure gap candidate |
| Security contacts / disclosure | No public security.txt or vulnerability channel found on inspected pages | `VERIFIED absence` |

No database, schema, or production setting was accessed or modified.
