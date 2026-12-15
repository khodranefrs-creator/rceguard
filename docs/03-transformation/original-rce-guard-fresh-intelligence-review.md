# Original RCE Guard — Fresh Intelligence Review (2026-12-15)

Tags: `[V]` Verified · `[A]` Attributed/reported · `[H]` Hypothesis · `[R]` Recommendation.
Research performed in the owner's **real desktop Chrome** via the `browse` integration, plus public web search and public HTTP header/asset inspection. No authentication, private account or customer data was accessed.

---

## 1. Executive summary

- `[V]` The original site is still live and was **modified one day after our previous research**: home, pricing and app pages now carry `Last-Modified: Tue, 15 Dec 2026 05:12:14 GMT` (previous snapshot: 14 Dec 05:50:47 GMT). `assets/style.css` moved from `?v=18` to **`?v=20`**.
- `[V]` **Official logo assets exist and are publicly served**: `/logo-jumelles.svg` and `/favicon.svg`. They are the same "twin shields" mark already referenced in our earlier research — not newly introduced, but now documented exactly.
- `[V]` **Newly visible product capability**: the sign-in page now presents passwordless **6-digit email-code sign-in** and explicit one-click Google / Facebook / Microsoft options. The underlying API endpoints were inferred in our earlier research; the user-facing flow is new to the public HTML.
- `[V]` The forum now displays a "🆕 ¡Nuevo! Este foro acaba de abrir" banner and emoji-decorated categories; our 14 Dec snapshot did not contain it.
- `[V]` **Pricing is unchanged**: US$10/month first reviewer, US$79/year, declining 6.25 / 3.75 / 2.50 monthly; annual curve 79 / 49 / 29 / 19 still in `buy-modal.js?v=1` (unchanged since 13 Dec). No new plans or conditions.
- `[V]` Registry count remains **117**, edition still **December 2026**. Privacy policy still says "Last updated: 4 December 2026". No new terms page, company disclosure, testimonials, integrations, partnerships or official social accounts found.
- `[H]` `/logo-jumelles.svg` + our independent shield/clock concept may create **moderate brand-confusion risk** if left as-is.
- `[R]` Keep our project independent: do not copy their assets, and make our mark more distinct. Adopt the passwordless pattern as a *reference* for a future authorised auth phase, not as an implemented claim.

---

## 2. Date and scope

| Item | Detail |
|---|---|
| Research date | 2026-12-15 (UTC) |
| Prior comparison baseline | 2026-12-14 discovery/Track N research |
| Browser | Owner's real Chrome ("Chrome on this computer"), `browse` integration |
| Access level | Public pages and public static assets only |
| Excluded | Accounts, authenticated app, private systems, customer data, DNS/domain/payment configuration |

---

## 3. All inspected URLs

| URL | Purpose | Status |
|---|---|---|
| `https://rceguard.com/` | Homepage, current copy, brand, navigation | `[V]` 200 |
| `https://rceguard.com/pricing.html` | Pricing and plan conditions | `[V]` 200 |
| `https://rceguard.com/pricing-en.html` | English pricing | `[V]` 200 |
| `https://rceguard.com/index-en.html` | English homepage | `[V]` 200 |
| `https://rceguard.com/privacy.html` | Spanish privacy policy | `[V]` 200 |
| `https://rceguard.com/privacy-en.html` | English privacy policy | `[V]` 200 |
| `https://rceguard.com/app.html` | Sign-in / sign-up UI | `[V]` 200 |
| `https://rceguard.com/revisores` | Public directory | `[V]` 200 |
| `https://rceguard.com/revisor/antonio-omar-medina-guajardo-metropolitana` | Spanish reviewer profile | `[V]` 200 |
| `https://rceguard.com/revisor-en/ingenieros-ruiz-saavedra-y-compania-limitada-metropolitana` | English reviewer profile | `[V]` 200 |
| `https://rceguard.com/forum` | Forum index | `[V]` 200 |
| `https://rceguard.com/forum/preguntas-sobre-rce-guard` | FAQ category | `[V]` 200 |
| `https://rceguard.com/forum/preguntas-sobre-rce-guard/preguntas-frecuentes-sobre-rce-guard-9` | Pinned FAQ thread | `[V]` 200, dated 10 Dec 2026 |
| `https://rceguard.com/logo-jumelles.svg` | Official logo | `[V]` 200, 739 bytes |
| `https://rceguard.com/favicon.svg` | Official favicon | `[V]` 200, 780 bytes |
| `https://rceguard.com/assets/style.css?v=20` | Current stylesheet | `[V]` 200, 48,101 bytes |
| `https://rceguard.com/assets/app.js?v=11`, `buy-modal.js?v=1`, `chat.js`, `account-slot.js?v=1`, `owner-space.js?v=1` | Unchanged public JS assets | `[V]` Last-Modified 9–13 Dec 2026 |
| `https://github.com/studiomeyer-io/mcp-rce-guard` | Unrelated same-name GitHub project found in search | `[V]` search result; not investigated further |

---

## 4. Logo and brand-asset findings

### 4.1 Official assets `[V]`

| Asset | Exact source URL | Where it appears |
|---|---|---|
| Logo | `https://rceguard.com/logo-jumelles.svg` | Header wordmark on every public page inspected |
| Favicon | `https://rceguard.com/favicon.svg` | HTML `<link rel="icon">` on public pages |

`[V]` The two SVGs contain the **same mark**: a pair of rounded shield/silhouette forms in slate blue `#37474F`; the left shield contains a white clock face with a dark arc-and-pointer; the right contains a white circle with a **red** fill `#F5222E`. The favicon reuses the mark with a square `viewBox` and vertical offset.

`[V]` The wordmark is bold sans-serif "RCE Guard" beside the mark. Current CSS tokens include `--blue: #37474F`, `--blue-dark: #263238`, `--ink: #101418`, `--muted: #5a6672`, `--line: #D8D2C4`, `--panel: #F2F0EB`, `--line-strong: #C08CA0`, plus status colours `--bad`, `--warn`, `--ok`. Font stacks are system sans / "Google Sans". The amber chat launcher (`chat.js`, `#8C5A10`) is a separate widget accent, not the primary brand colour.

`[V]` These assets are clearly official: served from the product domain and used consistently as wordmark and favicon across all inspected pages. Our earlier research already recorded `/logo-jumelles.svg`; the favicon and exact colour construction are newly documented here.

### 4.2 Assessment and recommendation

- `[A]` Owner suspected a newly developed official identity. Evidence shows the **mark existed previously**; what changed is CSS version `v18 → v20`, not the logo asset itself.
- `[H]` Our independent concept mark (two shields + central clock) is conceptually close to theirs. Even with a different palette (navy/teal vs slate/red) this creates moderate brand-confusion risk.
- `[R]` **Do not copy or reuse** their SVG, colours or wordmark treatment. `[R]` Differentiate our mark structurally — e.g. move away from the twin-shield-plus-clock composition toward a single distinct instrument/verification motif — while keeping our navy/teal system. No design change is made in this task.

---

## 5. Newly discovered product information

| Finding | Classification | Detail |
|---|---|---|
| Passwordless email-code sign-in is now user-visible | `[V]` new vs our 14 Dec snapshot | "Inicia sesión en 1 clic — sin rellenar ningún formulario"; "Recibir un código por correo"; 6-digit code; account auto-created on first code |
| OAuth options explicitly labelled | `[V]` new vs prior snapshot | "Iniciar sesión con Google", "Continuar con Facebook", "Iniciar sesión con Microsoft" |
| Forum "just opened" banner and category emojis | `[V]` observed; `[H]` added after 14 Dec | "🆕 ¡Nuevo! Este foro acaba de abrir…"; 😱 / 🛡️ icons in categories |
| Page HTML refreshed | `[V]` | Last-Modified 2026-12-15 05:12:14 GMT on `/`, `/pricing.html`, `/app.html` |
| Stylesheet updated | `[V]` | `style.css?v=20` (was `?v=18`) |
| Pinned FAQ thread | `[V]` but dated 10 Dec 2026 — **not new** | "Preguntas frecuentes sobre RCE Guard" by Jean-Marc — RCE Guard |
| Unrelated same-name GitHub project | `[V]` | `studiomeyer-io/mcp-rce-guard` — no evidence of affiliation with the Chilean product |

No newly published announcements, articles, documentation pages, contact/company disclosures, integrations, partnerships, testimonials or trust badges were found beyond the existing "source: MINVU nómina" attribution and anti-fraud pledge. `[V]` within the scope searched.

---

## 6. Pricing and feature changes

`[V]` **No pricing changes.** Verified values match previous research exactly:

- Free: 1 reviewer, current state, no alerts, blurred PDF on request.
- Pro: US$10/month first reviewer, US$79/year annual option.
- Declining tiers: 2–4 = 6.25; 5–9 = 3.75; 10+ = 2.50 per reviewer/month.
- Annual tier values in `buy-modal.js?v=1`: 79 / 49 / 29 / 19 (file Last-Modified 13 Dec — unchanged).
- 10 reviewers = US$50/month total, explicitly documented.
- No per-alert charges, no government fees; Stripe checkout only on public pages (PayPal link remains a JS-level artifact from earlier research, not visible in page copy).
- SMS alerts still described as future: "el día que las alertas por texto se activen…".

`[V]` **No feature/plan changes** in directory, profiles, clocks, forum categories or pricing tables. Registry count 117 and December 2026 edition unchanged. Privacy policy last-updated date unchanged (4 Dec 2026), still `privacy@rceguard.com`, Stripe + Amazon SES + hosting as processors.

---

## 7. Evidence-backed comparison

| Area | Original RCE Guard | Our Independent Project | Implications `[R]` |
|---|---|---|---|
| Brand identity `[V]` | Slate blue `#37474F` + warm panel `#F2F0EB`, pinkish line accent, system/Google Sans, anti-fraud trust voice | Navy `#0A1120` + teal `#0E9387`, Inter, product-grade B2B SaaS voice | Palettes are clearly distinct; good. Keep separate. |
| Logo `[V]` | Official `/logo-jumelles.svg`: twin shields, clock + red dot; favicon matches | Original concept mark: twin shields + central clock, amber/ink | `[H]` Concept too close. Differentiate our mark; do not reuse theirs. |
| Visual design `[V]` | Editorial, text-heavy, card sections, white pills, compact header | Dark hero, in-page product preview, dense tables, sidebar app shell | Our direction is intentionally different; owner approved. |
| Product positioning `[V]` | "Guardián de la inscripción RCE en Chile"; private watching, no filings | "Compliance intelligence para registros profesionales"; same core promise, broader framing | Keep Chile RCE as initial scope; broader framing is ours, not theirs. |
| Features `[V]` | Lookup, directory, profiles, two clocks, forum, auth (now passwordless visible), alerts/PDF/SMS described | Lookup, directory, profiles, two clocks, dashboard/records/changes/deadlines previews; no auth/alerts | Ours is a demo; must keep Available/Planned labels. |
| Pricing `[V]` | Free / Pro 10 monthly, 79 annual, declining tiers | Same published figures, clearly marked informational, no checkout | Aligned to verified model; do not advertise checkout. |
| Public directory `[V]` | 117 records, 2 pages, status labels | 8-record public sample, filters/sorting, status labels | Ours must keep "sample" disclosure. |
| Monitoring capabilities `[V]` | Claims monthly re-read, change detection, email alerts, retained history | Only client-side clock computation; no ingestion | Never claim live monitoring in our project. |
| Data sources `[V]` | MINVU DITEC nómina, December 2026 edition | Same public source, 8-record sample | Attribution preserved on both. |
| Legal positioning `[V]` | Not affiliated with MINVU/State; privacy@rceguard.com; no terms page | Same disclaimer; privacy/terms/contact pages; independent-reference notice | Ours is more explicit about non-operation; keep. |
| Newly discovered `[V]/[H]` | CSS v20, Dec 15 HTML refresh, passwordless UI, forum banner | Updated 5bbc2e3/dcacf70/bbdc89d same period | No functional convergence; watch for further changes. |

---

## 8. Implications for our product

1. `[R]` **Brand confusion is the main new risk.** Our twin-shield/clock concept mirrors their official mark. Differentiate before any branded launch.
2. `[R]` **Passwordless email codes are now a validated pattern** in this niche; adopt as the reference design for a future authorised authentication phase (Phase 3), not as a current feature.
3. `[R]` **Forum/community is a trust mechanism** they use. Our docs/FAQ cover part of this; a community layer would be a product-scope change requiring approval.
4. `[R]` Their refreshed HTML but unchanged JS suggests **iterative copy/visual refinement**, not a new platform. Our strategy of visual transformation ahead of backend is consistent.
5. `[R]` Our documentation item "no passwordless sign-in visible" (from 14 Dec) is now outdated; supersede with this report, do not rewrite history.
6. `[R]` Our earlier inference that their accent was amber came from the chat widget; the primary brand tokens are slate blue. Our decision to reject amber and use navy/teal remains justified and now better evidenced.
7. `[R]` Same-name third-party repo is a search-discoverability risk; keep our project clearly labelled independent.

---

## 9. Recommended changes (prioritised — NOT implemented)

| Priority | Recommendation | Type | Approval needed |
|---|---|---|---|
| P1 | Redesign our SVG mark away from twin-shield-plus-clock to a distinct verification instrument motif | Brand/design | Yes (design change) |
| P2 | Add an implementation note for future passwordless email-code auth in Phase 3 specs | Documentation | No (doc only, can be done next) |
| P3 | Consider a community/FAQ module as a future product-scope proposal | Product | **Yes — concept change** |
| P4 | Clarify on our pricing page that annual tiers exist in their checkout, mirroring their modal disclosure | Copy | Yes (UI copy) |
| P5 | Add a "brand-asset non-reuse" note to our design-system doc | Documentation | No |
| P6 | Re-run this freshness check monthly; record date-stamped deltas | Research process | No |

No logo, branding, application design, feature, GitHub or Vercel configuration has been changed in this task.

---

## 10. Unverified findings and remaining questions

- `[H]` Exact date the forum banner was added (no Last-Modified header on `/forum`).
- `[H]` Whether `style.css v20` changed colours or only layout; we have no v18 file copy for byte comparison.
- `[H]` Whether passwordless sign-in is fully operational end-to-end (no account created, by instruction).
- `[H]` Whether SMS alerts were enabled after the Dec 15 refresh — copy still says future.
- `[H]` Whether the official identity is documented anywhere beyond the site (no social/company page found).
- `[H]` Whether `studiomeyer-io/mcp-rce-guard` has any relationship to the Chilean product (none evidenced).
- `[A]` Owner's suspicion of a "new official logo" is not supported: the mark existed in our 14 Dec snapshot.

---

## 11. Sources and evidence classification

| Source | Classification |
|---|---|
| Live page text/screenshots from `rceguard.com/*` via real Chrome | `[V]` |
| HTTP `Last-Modified`, `Content-Length`, asset URLs | `[V]` |
| `/logo-jumelles.svg`, `/favicon.svg`, `style.css?v=20` raw content | `[V]` |
| `buy-modal.js?v=1`, `app.js?v=11`, `chat.js`, `account-slot.js?v=1` | `[V]` (unchanged since 9–13 Dec) |
| Web search results, 2026-12-15 | `[V]` for result existence; `[H]` for recency claims |
| Owner's suspicion of newly developed logo | `[A]` |
| Brand-confusion assessment | `[H]` |
| All recommendations | `[R]` |

Preservation: all prior documents unchanged; this report is additive. CHANGELOG appended with v3.1. No proprietary asset was copied into our project.
