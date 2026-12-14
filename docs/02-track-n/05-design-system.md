# 05 — Design System & Visual Identity (Track N — original concept)

Tags: `[V]` observed on public site · `[R]` original recommendation.
**This is independently created design work. It is not a copy of the live site's assets and does not claim brand ownership.**

---

## 1. Identity thesis `[V]+[R]`

The existing service already communicates **calm guardianship over public facts**. `[V]` The visual system should amplify that, not add cybersecurity theatre.

Identity pillars:
1. **Guardianship** — a pair of forms watching over a record (a nod to the observed "jumelles"/twins mark, executed independently).
2. **Provenance** — the edition stamp is a first-class visual element.
3. **Clarity** — dense regulatory information made scannable.
4. **Restraint** — no fake urgency, no government-like seals.

**Original concept mark:** `../../assets/identity-mark-concept.svg` — two interlocking shield arcs with a clock tick. It is a starting point for an independent implementation, not a replacement for any existing trademark.

---

## 2. Colour tokens `[R]`

| Token | Hex | Use |
|---|---|---|
| `--accent` | `#8C5A10` | Primary accent (derived from observed public accent `[V]`), buttons, links |
| `--accent-hover` | `#74490D` | Hover/active |
| `--accent-tint` | `#F6EFE2` | Selected rows, callouts |
| `--ink` | `#1C252B` | Primary text |
| `--ink-soft` | `#53636D` | Secondary text |
| `--paper` | `#FBFAF7` | Page background (warm off-white) |
| `--surface` | `#FFFFFF` | Cards |
| `--line` | `#DFE4E7` | Borders |
| `--success` | `#2F6B4F` | `VIGENTE`, renewal detected |
| `--success-tint` | `#E8F2EC` | Success background |
| `--warning` | `#9A6700` | Renewal window, due soon |
| `--warning-tint` | `#FBF1D8` | Warning background |
| `--danger` | `#8C2F2F` | Overdue / expired only |
| `--danger-tint` | `#F8E9E9` | Overdue background |

Contrast: `--ink` on `--paper` ≈ high; `--accent` on white ≈ 5.9:1 `[R]` — verify formally in implementation.

**Rule `[V]`:** never use official-looking crests, government blue-gold seals, or colour combinations that imply state authority.

---

## 3. Typography `[R]`

| Role | Family (open, independently selectable) | Size / line-height | Weight |
|---|---|---|---|
| Display | Serif with editorial warmth (e.g. Source Serif / Lora class) | 32–44 / 1.15 | 600 |
| Heading | Same serif or humanist sans | 20–28 / 1.25 | 600 |
| Body | Humanist sans (e.g. Inter / Source Sans class) | 16 / 1.6 | 400 |
| Small / meta | Body sans | 13–14 / 1.5 | 400 |
| Date / ID | Monospace | 14 / 1.4 | 500 |

Rationale `[V]`: current copy is long-form and explanatory; a readable serif display plus humanist body supports trust without looking institutional.

---

## 4. Spacing, radius, elevation `[R]`

| Token | Value |
|---|---|
| Space scale | 4, 8, 12, 16, 24, 32, 48, 64 px |
| Card radius | 12 px |
| Badge radius | 999 px |
| Border width | 1 px (`--line`) |
| Elevation 1 | `0 1px 2px rgba(28,37,43,.06)` |
| Elevation 2 | `0 6px 18px rgba(28,37,43,.10)` |
| Focus ring | 2 px `--accent`, 2 px offset |

---

## 5. Core components `[V]+[R]`

### Button
- Primary: `--accent` fill, white text, 44 px min height.
- Secondary: transparent, `--accent` border and text.
- Disabled: `--line` with `--ink-soft`.
- Never use countdown-style "Buy now before it expires" scarcity on pricing.

### Proof card (signature component)
- Top: identity + type/category/region.
- Edition strip: "Nómina MINVU · diciembre 2026 · verified {date}".
- Two clock modules side by side (stack on mobile), each: label, date, days remaining, ladder position, textual status.
- Status row: text label + tint background.
- Footer: official-source verification link.
- No email/phone fields. Ever.

### Status badge
- Text + tint; icon optional. States: `Vigente`, `Debe actualizar antecedentes`, `Renovación registrada`, `Vencimiento próximo`, `Suspendida`, `Datos desactualizados`.
- Colour alone never carries meaning.

### Clock module
```
SIX-YEAR VALIDITY           JULY UPDATE
23 September 2027           01–31 July 2027
283 days remaining          Window not yet open
Renewal ladder: 12 months   Last checked: Dec 2026
```

### Data row (directory)
- Name (semibold) · region · expiry (mono) · status badge.
- Edition strip in header, not repeated per row.

### Alert email
- Single-column, max 600 px, system font fallback, dark-mode safe.
- Subject: `RCE Guard — {name}: {event} ({edition})`.
- Body order: fact → source edition → what to do (renew with MINVU yourself) → link to site.
- Footer: non-affiliation + never-ask statement.

### Chat widget
- Amber launcher, no auto-open, no fake agent presence.
- Visitor id in `localStorage` only; no cross-site tracking `[V]`.

---

## 6. Iconography `[R]`

Original line icons, 24 px, 1.75 px stroke, currentColor:
- **Shield-pair** (identity), **clock** (expiry), **calendar-july** (annual update), **diff/arrows** (change detected), **check-seal** (renewal proved), **eye-off** (anonymous watch), **document** (report), **link-external** (verify at source).

No national flags or government symbols beyond a neutral text reference to MINVU as data source.

---

## 7. Motion `[R]`

- Transitions 150–200 ms ease-out for card expansion and tab changes.
- No auto-advancing carousels; no pulsing countdowns.
- `prefers-reduced-motion: reduce` disables non-essential animation.

---

## 8. Do / Don't `[V]+[R]`

| Do | Don't |
|---|---|
| Name the nómina edition everywhere | Say "real time" |
| Show both clocks together | Hide the July clock behind a tab |
| Say "not affiliated with MINVU" | Use crests, seals, or official letterhead styling |
| Say "we never renew for you" | Offer to file or renew |
| Show plain status text | Rely on red/green colour alone |
| Keep ES and EN in parity | Machine-translate legal copy |
| Link to the official source | Gate the free proof behind signup |

---

## 9. Asset manifest (Track N)

| Asset | Path | Status |
|---|---|---|
| Identity mark concept | `../../assets/identity-mark-concept.svg` | Original SVG, created in Track N |
| Component specs | This document | Text specification |
| Wireframes | `04-product-experience-spec.md` §5 | Text/ASCII reference |

No raster images generated. No live-site assets copied.

---

## 10. Acceptance `[R]`

1. Identity does not imply government affiliation.
2. All states have text labels; colour is supplementary.
3. Proof card shows edition and both clocks.
4. ES/EN parity.
5. Contrast and keyboard checks passed.
6. Owner review before any implementation (Track P gate for UI work on a live system; greenfield UI work still needs owner sign-off on design direction).
