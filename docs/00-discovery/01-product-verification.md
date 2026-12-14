# 01 — Product Verification (Phase Zero)

All items below are black-box observations of the live service on 2026-12-14. Nothing here is based on a code audit. See `05-evidence-log.md` for sources.

---

## 1. Identity and positioning

| Field | Value | Label |
|---|---|---|
| Product name | RCE Guard | `VERIFIED` |
| Domain | `rceguard.com` | `VERIFIED` |
| Tagline | "El guardián de la inscripción RCE en Chile" / "The guardian of the RCE registration in Chile" | `VERIFIED` |
| Domain meaning | Revisor de Cálculo Estructural — structural calculation reviewer | `VERIFIED` |
| Data source | MINVU — DITEC, *Nómina de inscritos en el Registro Nacional de Revisores de Cálculo Estructural*, monthly (current edition: December 2026) | `VERIFIED` |
| Official source cited by site | `proveedores-tecnicos.minvu.gob.cl` | `VERIFIED` |
| Affiliation | Explicitly **not** affiliated with MINVU or the Chilean State | `VERIFIED` |
| Languages | Spanish (`/`) and English (`/index-en.html`, `/pricing-en.html`, `/privacy-en.html`) | `VERIFIED` |
| Site freshness | `Last-Modified: Mon, 14 Dec 2026 05:50:47 GMT` on the home page | `VERIFIED` |

---

## 2. Target audience (`VERIFIED` from site copy and IA)

| Segment | Site language / entry point |
|---|---|
| **The reviewer themselves** ("Your own registration") | Watch the six-year validity and the July update ahead of MINVU publication → Pro |
| **The client hiring a reviewer** ("Before you hire") | Free record lookup and ongoing watch for the length of the project → Start free |
| **Engineering firms / teams** ("Firms and teams") | One seat per reviewer, all under the same watch, single account → "See it for firms" |
| **Community / marketplace participants** | Forum categories: verify a reviewer, find/recommend reviewers, offer your services free (inscription verified against the nómina), registration Q&A, horror stories |

The site also serves **non-account visitors** through a free public lookup and a public directory.

**Observed scale:** 117 registered entities (December 2026 edition), ~117 individual profile pages, directory paginated (page 1 of 2). `VERIFIED`

---

## 3. Verified functionality — public surface

| Feature | Evidence | Status |
|---|---|---|
| Home page with hero, free lookup box, value proposition, anti-fraud pledge | `GET /` | `VERIFIED — working` |
| No-account reviewer lookup by name or id | `GET /api/lookup?name=Larrain` → `200`, `matches[]` with full record and clocks | `VERIFIED — working` |
| Demo dataset (4 nearest deadlines + sample alert email) | `GET /api/demo` → `200`, JSON | `VERIFIED — working` |
| Public directory of 117 reviewers with expiry and status labels | `GET /revisores`, `/revisores?page=2` | `VERIFIED — working` |
| Individual reviewer profile pages | e.g. `/revisor/antonio-omar-medina-guajardo-metropolitana` | `VERIFIED — present` |
| Pricing page with full tier table (1–50 reviewers) and annual option | `GET /pricing.html` | `VERIFIED — working` |
| Signup / login UI, password reset, OAuth start endpoints (Google, Facebook, Microsoft) | `GET /app.html` HTML references `/api/auth/{google,facebook,microsoft}/start`; `app.js` references `/api/auth/email/request`, `/api/auth/email/verify`, `/api/login`, `/api/register`, `/api/password/forgot` | `VERIFIED — endpoints present`; success not tested |
| Account header slot reflecting login state | `/assets/account-slot.js` calls `GET /api/me` | `VERIFIED — present` |
| In-house chat widget with visitor id in `localStorage` | `/assets/chat.js`: `POST /api/chat/message`, `GET /api/chat/history`, `GET /api/chat/poll` | `VERIFIED — present`; agent responsiveness not tested |
| Forum with 9 categories, read access without account | `GET /forum` | `VERIFIED — working`; posting requires account (not tested) |
| Buy modal with monthly/annual toggle, server-recomputed tiered totals, Stripe + discreet PayPal link | `/assets/buy-modal.js?v=1` | `VERIFIED — UI/logic present`; payment completion not tested |
| Privacy policy with data inventory and deletion request channel (`privacy@rceguard.com`) | `GET /privacy.html` (last updated 2026-12-04) | `VERIFIED — present` |

---

## 4. Promised functionality — not verifiable without an account

These are **documented commitments on the site**, not audited features. They must be verified with a test account before Phase Two treats them as existing.

| Promise | Source | Verification status |
|---|---|---|
| Alert ladder: 12 / 6 / 3 / 1 months before expiry | Home, pricing, English copy | `UNVERIFIED — no account` |
| Expiry-day warning and late-stage warnings | Home | `UNVERIFIED — no account` |
| July clock: one month before, at opening, mid-July, and from Aug 1 if missed | Home | `UNVERIFIED — no account` |
| Renewal detection ("expiry date advances on next re-read") + alert | Home + `/api/demo` sample alert | `UNVERIFIED — sample only` |
| Change detection: status/category/rename/disappearance between editions | Home | `UNVERIFIED — no account` |
| Full PDF report, blurred monthly report for free opt-in | Pricing, home | `UNVERIFIED — no account` |
| Perpetual retention of collected documents after cancellation | Pricing | `UNVERIFIED — no account` |
| SMS alerts ("the day text alerts are switched on, yours will already be set up") | Home, pricing, privacy | `UNVERIFIED — explicitly future` |
| Multi-seat office management (add/remove seats, single account) | Pricing "Para oficinas" | `UNVERIFIED — no account` |
| Anonymous paid access via verification link sent to purchase email | Home | `UNVERIFIED — no account` |
| Stripe customer/subscription IDs and subscription portal | Privacy + `app.js` `/api/billing/portal` | `UNVERIFIED — no account` |

---

## 5. Pricing model (`VERIFIED`)

**Currency: USD on both rails.** Quantity passed to checkout = number of reviewers covered (not a plan tier).

| Reviewers | Monthly per reviewer | Monthly total | Annual per reviewer | Annual total (derived) |
|---|---|---|---|---|
| 1 | 10.00 | 10.00 | 79 | 79 |
| 2 | 8.125 | 16.25 | 64 | 128 |
| 3 | 7.50 | 22.50 | 49 | 147 |
| 4 | 7.1875 | 28.75 | 44.5 | 178 |
| 5 | 6.50 | 32.50 | 29 | 145 |
| 10 | 5.00 | 50.00 | 24.5 | 245 |
| 20 | 3.75 | 75.00 | 22 | 440 |
| 50 | 3.00 | 150.00 | 19 | 950 |

Sourcing: published tier table on `/pricing.html`; JS `TIERS_M = [[1,10],[3,6.25],[5,3.75],[null,2.5]]`, `TIERS_A = [[1,79],[3,49],[5,29],[null,19]]` in `buy-modal.js`. The JS comment states prices are locked by tests against `config.py` and recomputed server-side. **No payment configuration was modified.**

No per-alert charges, no filing/government fees — explicit positioning.

---

## 6. Feature classification for the blueprint

### 6.1 Implemented/observable now (preserve)
Public marketing and pricing content, ES/EN localization, free lookup API, demo API, public directory and profiles, forum (read), chat widget, auth UI and endpoint surface, buy modal with tiered pricing, privacy/deletion channel.

### 6.2 Incomplete or unverified (needs test-account validation before being called complete)
All alert delivery paths, SMS (not yet enabled), PDF generation and retention, change journal, multi-seat management, checkout completion, anonymous claim flow.

### 6.3 Proposed improvements that require NEW infrastructure
| Improvement | Infrastructure required |
|---|---|
| Reliable monthly nómina ingestion + edition history | Scheduler/cron, PDF fetcher/parser, immutable snapshot store, versioned entity table |
| Deterministic change/diff detection | Diff engine + event log (currently only inferred from API) |
| Alert delivery at scale | Job queue + workers, retry/dead-letter, SES templates, suppression list |
| SMS alerts | SMS provider account (e.g. Twilio), consent capture, opt-out handling, cost controls |
| Full PDF + blurred preview | PDF renderer, object storage, signed/verification links |
| Observability and reliability | Structured logs, metrics, uptime checks, error alerting, backups |
| Data-protection readiness (Ley 21.719) | Record of processing activities, DSAR workflow with 30-day clock, breach protocol, retention schedule |
| Automated quality assurance | Test suite around pricing and clock logic, CI pipeline |

---

## 7. Boundaries of this verification

- No account was created; no subscriber data accessed; no admin panel inspected.
- No source code was available locally or remotely; all "implementation" claims above are inferred from public HTTP responses and static assets.
- The existence of server-side features (scheduler, storage, queue) is **unknown**, not assumed absent.
