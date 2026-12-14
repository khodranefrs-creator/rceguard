# 13 — Premium Design Direction (Phase One proposal, not implemented)

Goal: raise the perceived quality of an already credible, trust-led product **without changing its concept, promises, or commercial model**. No images were generated; this is written direction only.

---

## 1. Existing design language to preserve

| Element | Observed | Direction |
|---|---|---|
| Wordmark | `logo-jumelles.svg` — twin/mirror mark, "RCE Guard" with dotted accent | Keep; it is already distinctive and means "guardian pair" |
| Accent colour | Amber-brown `#8C5A10` in chat widget CSS | Keep as primary accent; build a restrained palette around it |
| Typography | Editorial, dense Spanish copy, clear hierarchy | Refine with a single readable type scale; keep long-form honesty copy |
| Structure | Card-based hero, numbered "how it works", FAQ, counter "117" | Retain information architecture; improve rhythm and spacing |
| Voice | Plain, explicit, anti-fraud, no hype | Preserve exactly — it is the brand's trust asset |
| Localization | ES and EN parity | Maintain parity in every new component |

---

## 2. Design principles

1. **Evidence before ornament.** Every screen that shows a reviewer must show the *edition* it came from. The edition stamp is a trust element, not metadata.
2. **Two clocks, one glance.** The expiry clock and July clock are the product's core visual. They deserve a distinct, consistent component, not buried in prose.
3. **Calm authority.** No countdown red-alarm theatrics. Urgency is conveyed by accurate dates and plain language, matching the honest "not real time" stance.
4. **Restraint in colour.** Amber-brown, warm neutrals, ink text, generous whitespace. Reserve a single alert colour for genuine deadlines and overdue states.
5. **Mobile-first readability.** Both public lookup and account use on phones during a workday; design for thumbs and small screens.
6. **Accessibility as quality.** WCAG 2.2 AA: contrast, focus states, labelled inputs, no colour-only status, reduced-motion support.
7. **Fast by default.** Keep the lightweight server-rendered approach; no heavy client framework without measured need.
8. **No dark patterns.** The upgrade moment should state exactly what changes ("what you see"), never imply the watch itself improves — that promise is already honest and must stay.

---

## 3. Key component directions

### 3.1 Proof card (reviewer lookup result — free, no account)
- Header: reviewer name, type/category, region, **edition stamp** ("Nómina MINVU · diciembre 2026").
- Status chip: `VIGENTE` / `Debe actualizar antecedentes` / renewal-window flag — with text, not colour alone.
- Two parallel clock modules:
  - *Six-year validity* — expiry date, days remaining, 12/6/3/1 ladder position.
  - *July update* — this year's window state, `missedYear` if applicable.
- Footer: "Verify this at proveedores-tecnicos.minvu.gob.cl" — provenance link, no gate.
- Never show reviewer email or phone.

### 3.2 Directory (`/revisores`)
- Search/filter by name and region; status filters (`Vencimiento próximo`, `Empezar la renovación este año`, `Vigente`).
- Row shows name, region, expiry, status label, edition stamp in header.
- Preserve pagination; add clear "page X of Y" and deep-linkable profiles.

### 3.3 Account dashboard
- Primary: watched reviewers as cards with both clocks and latest detected event.
- Secondary: alert preferences (email; SMS shown as "coming soon" until enabled), plan/seats, reports, profile.
- Plain state messages: "last verified edition", "no change detected since…", "we never renew this for you".

### 3.4 Alert email
- One event per email, subject naming reviewer and event, body leading with the fact and its source edition.
- Single CTA back to `rceguard.com`; no payment link, no credential form, no attachment requiring download.
- Consistent footer restating "not affiliated with MINVU; we never ask for passwords or payments by email".
- Accessible HTML email, dark-mode safe, minimal tracking.

### 3.5 Pricing page
- Keep the declining-tier table as the centrepiece — it is distinctive and already clear.
- Clarify that quantity = reviewers, and monthly vs annual is chosen in the checkout.
- Keep "the same monitoring for everyone — plans change what you see" verbatim in substance.
- Show the annual option without hiding savings, but never move savings onto the cards if that changes established presentation without approval.

### 3.6 Forum
- Keep categories and anonymity norms; improve thread readability and "verified against nómina" badge on service offers.
- Do not introduce paid placement without owner approval (marketplace change).

---

## 4. Palette and type direction (proposed)

| Token | Direction |
|---|---|
| `--ink` | Deep neutral for primary text |
| `--accent` | `#8C5A10` amber-brown (existing) |
| `--accent-soft` | Warm tint for selected states |
| `--surface` | Off-white paper tone, not pure white, to soften dense copy |
| `--alert` | Single reserved red/amber for overdue and expiry-day only |
| `--success` | Muted green for `VIGENTE` and renewal detected |
| Type scale | 6 steps, generous line-height for Spanish long copy; monospaced dates for scanning |
| Spacing | 4/8px rhythm; cards with 16–24px padding; clear section separation |

---

## 5. Motion and interaction

- Subtle transitions only (150–200ms) for card expansion and tab switches.
- Respect `prefers-reduced-motion`.
- No auto-advancing carousels, no fake scarcity, no countdown animation that implies real-time detection.

---

## 6. Acceptance rules for the design refresh

1. Every changed screen must still name the nómina edition.
2. Every public page must retain the "not affiliated / never ask" trust block.
3. ES and EN must ship together.
4. No pricing, tier, payment, or subscription copy may change.
5. Accessibility check passed (contrast, keyboard, labels, screen-reader order).
6. Owner review and sign-off before any implementation.

---

## 7. Explicitly not in this direction

- A cybersecurity/dark-tech visual identity (would misrepresent the product).
- Government-like seals, crests, or official-looking branding (legal and trust risk).
- New logos or brand names without approval.
- Generated imagery; this document intentionally contains no image assets.
