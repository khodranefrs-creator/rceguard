# 04 — Product Experience Specification (Track N reference design)

Tags: `[V]` verified from public site · `[A]` assumption · `[H]` hypothesis · `[R]` recommendation.
This is an **independent reference design**, not a copy of the live site's interface. It preserves the verified promise and information architecture.

---

## 1. Experience principles `[V]+[R]`

| Principle | Grounded in | Design rule |
|---|---|---|
| **Proof before persuasion** | Edition named on every page `[V]` | Show source edition and last-verified state on every data surface |
| **Honesty about limits** | "not real time", "we never renew" `[V]` | Never imply instant detection or government affiliation |
| **Anonymity by default** | "the person you watch can never know" `[V]` | No social graph, no notifications to watched parties |
| **Two clocks, always visible** | Core value `[V]` | Expiry clock and July clock co-located in every reviewer view |
| **No dark patterns** | "the same monitoring for everyone" `[V]` | Upgrade changes *what you see*, never claim better watching |
| **Calm urgency** | Trust positioning `[V]` | Dates and plain language, not alarmist animation |
| **Accessible by default** | `[R]` | WCAG 2.2 AA across all states |

---

## 2. Personas and jobs `[V]` from site IA

| Persona | Job | Entry | Success state |
|---|---|---|---|
| **R1 — Registered reviewer** | "Don't lose my registration; prove my renewal landed" | Own registration / Pro | Sees both clocks, gets timely alerts, has dated proof |
| **C1 — Client about to hire** | "Is this reviewer currently registered?" | Free lookup, directory | Sees full record + edition, watches during project |
| **F1 — Firm administrator** | "Watch all our reviewers from one account" | Firms / Pro seats | Seat grid, per-seat clocks, one account |
| **X1 — Anonymous visitor** | "Check a record without signing up" | Home lookup | Free proof card, no account created |

---

## 3. Information architecture `[V]` preserved + `[R]` refinements

```
Home (ES / EN)
├── Free lookup (no account) → Proof card
├── How it works (two clocks, diff, honesty FAQ)
├── Pricing (Free / Pro / Firms)
├── Directory /revisores → Reviewer profile
├── Forum (read free; post with account)
│   ├── Before you hire / Verify a reviewer
│   ├── Reviewer horror stories / Good reviewers / Looking for a reviewer
│   ├── Registration questions / Offer your services (free)
│   └── General / Site questions
├── App (account)
│   ├── Dashboard (watched entities, both clocks, latest events)
│   ├── Watch list (add/remove, seat management)
│   ├── Alerts (email preference; SMS "coming soon" until enabled)
│   ├── Reports (blurred/free opt-in; full for Pro)
│   ├── Billing (plan, seats, portal)
│   └── Profile (data, deletion request)
└── Legal: Privacy (ES/EN), deletion channel
```

`[R]` Add a persistent **"Nómina edition: December 2026 · verified 2026-12-02"** strip in the header across all pages.

---

## 4. Core journeys

### J1 — Anonymous lookup (free) `[V]+[R]`
1. Visitor enters reviewer name or identifier.
2. System resolves 0, 1, or many matches.
3. Result states:
   - **0 matches** → plain message, offer directory search; no account prompt gate.
   - **1 match** → Proof card.
   - **Many** → disambiguation list with region/category, then Proof card.
4. Proof card shows: name, type/category, region, expiry date, `VIGENTE` / "Debe actualizar antecedentes" flag, **both clocks**, edition stamp, link to official source. Never email/phone.
5. Optional: "Watch this registration" → account creation. No forced redirect before showing the proof.

**Edge cases `[A]`:** accented names, duplicate names (observed duplicates in directory `[V]`), legal entities with accredited reviewers, lapsed records, missing expiry.

### J2 — Reviewer watches own registration `[V]+[R]`
1. Add own registration → monitoring begins instantly `[V]`.
2. Dashboard shows 6-year countdown with ladder position (12/6/3/1 months) and July clock state.
3. Alerts by email; SMS preference captured but clearly marked as not yet active `[V]`.
4. On renewal detected → event with "renovación registrada", expiry advanced, edition named.
5. Upgrade unlocks full report and history, including pre-upgrade period `[V]`.

### J3 — Firm administrator `[V]+[R]`
1. One account; add N seats; quantity in checkout = N reviewers `[V]`.
2. Grid of reviewers, each with both clocks and latest event.
3. Add/remove seats; removed seat's history remains in account `[V]` promise.
4. Billing reflects declining tiers; show total explicitly.

### J4 — Client during a project `[H]+[R]`
1. Verify reviewer free.
2. Watch for project duration.
3. Receive change alerts (status, expiry, disappearance) if Pro.
4. End watch when project ends; records retained.

---

## 5. Screen specifications (reference)

### S1 — Home / hero
- Wordmark + edition strip + 117 counter.
- Lookup input with clear label and inline validation.
- Three audience cards: "Tu propia inscripción", "Antes de contratar", "Oficinas y equipos".
- "What we watch" numbered list; "Never ask" trust block; FAQ; footer with disclaimer and official source link.
- Bilingual parity toggled by explicit ES/EN link, not automatic geo-redirect `[R]`.

### S2 — Proof card (core component)
```
┌───────────────────────────────────────────────┐
│ NAME · Revisores de Proyecto de Cálculo       │
│ Categoría primera · Metropolitana             │
│ Nómina MINVU · diciembre 2026   [Verified]    │
├──────────────────────┬────────────────────────┤
│ SIX-YEAR VALIDITY    │ JULY UPDATE            │
│ Expiry: 23-09-2027   │ Window: 01–31 jul 2027 │
│ 283 days left        │ Status: upcoming       │
│ Ladder: 12-month     │ Missed year: —         │
├──────────────────────┴────────────────────────┤
│ Status: VIGENTE · Renewal window open         │
│ Verify at proveedores-tecnicos.minvu.gob.cl → │
└───────────────────────────────────────────────┘
```
`[V]` data fields; `[R]` layout. Status must be textual, not colour-only.

### S3 — Directory
- Search by name + region + status filter.
- Rows: name, region, expiry, status label, edition in header.
- Pagination with explicit page count and deep links.
- Duplicate names distinguished by region and id suffix `[V]`.

### S4 — Dashboard (account)
- Top: watched entities count, seats used, last verified edition.
- Entity cards with both clocks and latest event.
- Empty state: "Add your registration — watching starts instantly."
- Alerts panel: email active; SMS shown as "not yet active" `[V]`.
- Reports panel: blurred preview on free opt-in; full for Pro.

### S5 — Pricing
- Preserve declining-tier table verbatim in substance `[V]`.
- Monthly/annual chosen in checkout modal, not on cards `[V]`.
- Clarify "quantity = reviewers" near the CTA.
- No savings claims on cards if that changes established presentation without approval `[R · CONCEPT-CHANGE]`.

### S6 — Alert email
- One event per email; subject names reviewer + event.
- Body: fact first, edition second, source link third.
- Single CTA to `rceguard.com`; no payment form, no credential form, no attachment needed.
- Footer restates "not affiliated with MINVU; never ask for passwords or payments by email" `[V]`.

---

## 6. State model for UI `[V]+[R]`

| Data state | Display |
|---|---|
| `VIGENTE` | "Vigente" + expiry date |
| `Debe actualizar antecedentes` | Explicit "Debe actualizar antecedentes" text, not a colour chip alone |
| `due_12 / due_6 / due_3 / due_1` | "Renewal should be started" with months remaining |
| `expired` / `daysLate` | "Expired on …" with consequence text, no alarm styling |
| `julyClock.overdue` + `missedYear` | "July update missed in {year}; registration suspended until complied" |
| `renewal_window_open` | "Renewal window open" |
| Stale edition / ingestion failure | Banner: "Last verified edition: … — data may be stale" `[R]` |

---

## 7. Accessibility & inclusion `[R]`

- WCAG 2.2 AA: contrast ≥4.5:1 for text, visible focus, keyboard navigation, labelled form fields.
- No colour-only status; every status has text.
- `prefers-reduced-motion` respected.
- Dates in unambiguous `DD-MM-YYYY` or `23 September 2027` form, never locale-ambiguous.
- ES and EN ship together; no machine-translated legal copy.
- Screen-reader order: identity → edition → clocks → status → source link.

---

## 8. Responsive behaviour `[R]`

- Mobile-first: proof card stacks clocks vertically; directory becomes cards.
- Lookup input min-height 44px; CTA thumb-reachable.
- Account grid collapses to single column; billing table horizontally scrollable with sticky first column.
- No hover-only interactions.

---

## 9. Content & tone `[V]`

- Plain, declarative Spanish; English mirrors meaning, not word-for-word.
- Never say "real time", "government fee", "we renew", or "official".
- Always say "public nómina", "December 2026 edition", "not affiliated with MINVU".
- Trust block appears on every public page and every email.

---

## 10. Definition of done for any future UX work `[R]`

1. Every data screen names its edition.
2. Both clocks present wherever a reviewer is shown.
3. No credential/payment request in any alert or public page beyond the on-site checkout.
4. ES + EN parity.
5. Accessibility check passed.
6. Owner review before implementation (design is cosmetic, but still gated).
