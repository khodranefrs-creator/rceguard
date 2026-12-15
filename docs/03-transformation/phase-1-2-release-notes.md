# Phase 1–2 Release Notes (2026-12-15)

Tags: `[V]` verified · `[R]` design/engineering decision.

---

## What changed `[V]`

- Added `assets/system.css`: token-driven navy/teal design system with Inter typography, reusable components (buttons, badges, tables, panels, metrics, sidebar, tabs, timelines, skeletons, empty states), responsive at 360–1440px and reduced-motion support.
- Added `assets/data.js`: single shared demo dataset (8 public MINVU records) and deterministic clock functions. July status now returns `unknown` when no source evidence exists — never `overdue` by calendar alone.
- Rewrote `assets/app.js` to consume the shared data module and drive lookup, directory, detail, dashboard, records, changes and deadlines.
- Rebuilt `index.html` as a product-grade landing page: dark hero with an in-page platform preview, capability narrative, workflow, trust section, pricing preview, FAQ and final CTA — replacing the editorial/article layout.
- Added product routes: `/product`, `/dashboard`, `/records`, `/changes`, `/deadlines`, `/terms`, `/contact`.
- Redesigned `/revisores`, `/revisor`, `/pricing`, `/docs`, `/privacy` and `404.html` to use the shared system.
- Added `sitemap.xml`, `robots.txt` and expanded `vercel.json` rewrites for all clean routes.

## Honesty controls `[R]`

- Every page carries an independent-reference / demo notice where appropriate.
- Dashboard metrics are computed from the 8-record sample and labelled `DEMO PREVIEW`; no invented live statistics.
- `Available` / `Planned` / `No data` labels distinguish real behaviour from roadmap.
- Planned sidebar modules are non-navigable and tagged `PLAN`.
- Change feed shows a real empty state rather than fabricated events.
- No testimonials, endorsements, government seals or certification claims.

## Architecture decisions `[R]`

- Kept the static Vercel deployment: no framework migration was justified for the current scope.
- Centralised data and clock logic so a future adapter can replace the sample without touching UI code.
- Kept all existing route names so verified functionality is not broken.

## Verification

After deployment: every route tested in the owner's real Chrome at desktop and mobile widths; console errors checked; screenshots captured; GitHub commit and Vercel deployment confirmed.

## Unchanged

Original 13 documents, Track N set, CHANGELOG history, Vercel project settings, Git history. No secrets, customer data, DNS, domain or payment configuration touched.
