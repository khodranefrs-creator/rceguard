# Phase 0 — Design Strategy (2026-12-15)

Tags: `[V]` verified · `[A]` assumption · `[H]` hypothesis · `[R]` recommendation.

---

## 1. Design problem

`[V]` The owner rejects the current editorial/article-like direction. The site must read as a serious, modern compliance-intelligence platform, not a text-heavy informational page.

`[R]` Design target: premium global B2B SaaS — professional, intelligent, reliable, precise, security-minded, commercially mature, internationally ambitious.

---

## 2. Reference study (direction, not copying) `[R]`

| Reference | Principle extracted for RCE Guard |
|---|---|
| Linear | Tight typography, precise spacing, product-first hero, restrained accent |
| Stripe | Financial-grade information hierarchy, trust through clarity |
| Vercel | Minimal engineering aesthetic, excellent navigation density |
| Ramp | Confident dashboard layouts, data-forward storytelling |
| Mercury | Polished business surfaces, calm palette |
| Notion | Structured information presentation, clear content blocks |
| Datadog | Monitoring dashboards, status visualisation, dense tables |
| Vanta | Trust/compliance framing, verification states |

No reference logo, illustration, component set or proprietary asset will be copied. All assets are original SVG/CSS.

---

## 3. Selected visual direction `[R]`

Deep navy / midnight foundation, refined neutral surfaces, clean white, subtle gray borders; sophisticated teal accent; restrained green for verified, amber for attention, red only for critical states.

Rejected from the initial palette proposal: heavy gold, cheap gradients, random colourful cards, excessive pill shapes, huge empty sections, decorative filler.

Rationale `[H]`: navy + teal signals institutional reliability and modern monitoring better than amber/brown editorial tones, while remaining distinct from generic purple-gradient SaaS templates.

### Tokens (selected)

| Token | Value | Use |
|---|---|---|
| `--navy-900` | `#0A1120` | Sidebar / dark surfaces |
| `--navy-800` | `#101C30` | Dark elevated surfaces |
| `--ink` | `#0F1B2D` | Primary text |
| `--muted` | `#5B6B7F` | Secondary text |
| `--surface` | `#FFFFFF` | Cards |
| `--canvas` | `#F5F7FA` | Page background |
| `--border` | `#E2E8F0` | Hairlines |
| `--teal-600` | `#0E9387` | Primary accent |
| `--teal-400` | `#2DBFAF` | Accent on dark |
| `--green` | `#1E9E6A` | Verified / healthy |
| `--amber` | `#C77700` | Attention |
| `--red` | `#C0362C` | Critical only |

### Typography `[R]`

Inter (Google Fonts with system fallback) as the single interface family. Compact type scale for dashboards; selective large display on marketing hero. No serif-dominant UI.

---

## 4. Visual assets `[R]`

- Original shield/clock mark (refined from `assets/identity-mark-concept.svg`).
- Product UI preview rendered in HTML/CSS — no screenshots of other products.
- Timeline / deadline visualization built from CSS + SVG.
- Custom line icon set, 1.75px stroke, currentColor.
- Subtle motion: 150–200ms transitions, reduced-motion respected.

---

## 5. Layout doctrine `[R]`

- Distinct compositions per section — no repeated three-card grids as filler.
- Marketing: strong hero with product preview, capability narrative, workflow, trust, use cases, pricing, FAQ, CTA.
- Dashboard: sidebar + topbar + dense metric strip + table + change feed + timeline.
- Directory: information retrieval first — filters, sorting, result count, table/list.
- Profile: verification record — source, edition, clocks, evidence, history (only when real).
- Pricing: clarity and conversion; exact documented prices only.
- Demo data must be visually and textually disclosed everywhere it appears.

---

## 6. Anti-patterns (explicitly avoided) `[R]`

Fake metrics, invented testimonials, government seals, fabricated affiliations, planned features shown as live, generic stock photography, gradient-heavy hero, identical card grids, excessive rounded pills, text walls.

---

## 7. Accessibility and motion `[R]`

WCAG 2.2 AA target: 4.5:1 contrast, keyboard navigation, labelled controls, no colour-only status, visible focus, `prefers-reduced-motion`. Every status includes a text label.

---

## 8. Addendum (2026-12-15) — Brand independence

The visual direction above remains in force. The brand mark has been replaced with an original navy/teal hexagonal "Trace Seal" (`assets/brand-mark.svg`), documented in `p1-brand-mark-decision.md`. All brand-asset restrictions and disclosure requirements are now governed by **`brand-independence-policy.md`**, which is additive and does not alter this strategy.
