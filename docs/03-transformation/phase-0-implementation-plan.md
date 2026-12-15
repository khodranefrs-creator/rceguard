# Phase 0 — Implementation Plan (2026-12-15)

Tags: `[R]` recommendations. Phases are gated; no scope expansion is implied.

---

## Phase 0 — Audit and design strategy ✅ COMPLETE

Delivered: current-state audit, design strategy, page architecture, technical risk register, implementation plan. Original 13 documents and Track N set preserved.

## Phase 1 — Complete visual redesign (next)

1. Build `assets/system.css` token system (navy/teal, Inter, spacing, grid, breakpoints, components).
2. Replace `index.html` with product-grade homepage + embedded UI preview.
3. Add `/product`, `/dashboard`, `/records`, `/changes`, `/deadlines`, `/terms`, `/contact` with shared layout.
4. Redesign `/revisores`, `/revisor`, `/pricing`, `/docs`, `/privacy`, `404`.
5. Add original SVG assets and favicon.
6. Commit, push, deploy, verify at 360/390/768/1024/1280/1440px.

Exit: visibly transformative, no editorial serif dominance, all factual boundaries intact.

## Phase 2 — Frontend engineering

1. Reusable component styles and shared JS modules (`data.js`, `clocks.js`, `ui.js`).
2. Search, filters, sorting, result counts, tabs, dialogs, toasts, skeletons, empty/error/stale states.
3. Evidence-aware July status: `Unknown`/`Unverified` unless source evidence exists.
4. Tests: route checks, data logic checks, accessibility checks.
5. Commit, push, deploy, verify.

## Phase 3 — Core backend (requires architecture sign-off)

Database, auth, users, organizations, monitored records, immutable snapshots, change events, deadline engine, API. No claim of operation before tests. This phase introduces infrastructure and must be separately authorised.

## Phase 4 — Monitoring and automation

Source ingestion, snapshot preservation, replayable change detection, deadline processing, email notifications, reports, workers, observability. Requires credentials/accounts not currently authorised.

## Phase 5 — Commercial SaaS

Subscriptions, billing, usage, teams, onboarding, admin tools. Requires authorised payment account and credentials.

## Phase 6 — International readiness

i18n framework, ES/EN parity, locale formatting, country adapters, currency/date handling. Initial scope remains Chilean RCE.

---

## Operating rules for every phase

- Distinguish Verified / Demonstration / Planned / Hypothesis / Approved scope on every surface.
- No fake metrics, testimonials, endorsements, or government affiliation.
- No new commercial scope or adjacent registries without documented owner approval.
- After each milestone: test → commit → push → deploy → verify in real Chrome.
- Never force push; never commit secrets; preserve history; append to knowledge base and CHANGELOG.

---

## Definition of success for Phase 1–2

Premium SaaS visual identity; dashboard that looks like real software; working search and routes; honest demo labels; zero console errors; responsive 360–1440px; production Ready; pages verified in real Chrome.
