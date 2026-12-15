# RCE Guard Discovery Package — Changelog

This file records the history of the package without modifying any previously issued document.

| Version | Date | Change | Documents affected |
|---|---|---|---|
| v1.0 | 2026-12-14 | Initial Phase Zero (7 discovery documents) + Phase One (5 blueprint documents) + `README.md` created from public-source research. No privileged access used. | All 13 original files |
| v1.1 | 2026-12-14 | Decision gate revised to distinguish domain ownership, business ownership, website operational control, source-code ownership, hosting access, Stripe account ownership, and data-use authorization. Added authority disclaimer and two-track model (N / P). | `docs/01-blueprint/14-decision-gate.md` only — the other 12 documents remain byte-for-byte unchanged |
| v2.0 | 2026-12-14 | **Track N** authorised by owner. New non-privileged research and blueprint set added under `docs/02-track-n/`. Includes market ceiling analysis, adjacent-market exploration, business-model options, product experience specification, design system, reference architecture, data model, API contracts, implementation specifications, reliability/compliance plan, independent build plan, research log, and decision register. | New files only; no original document modified |
| v2.1 | 2026-12-15 | Independent static web app added to fix Vercel 404; `vercel.json`, 7 HTML pages, design CSS/JS, `DEPLOYMENT.md`. Commit `7b31031`. | New files only; no original document modified |
| v3.0 | 2026-12-15 | **Master Transformation Prompt** received. Phase 0 complete: current-state audit, design strategy, page architecture, technical risk register and implementation plan added under `docs/03-transformation/` using `[V]/[A]/[H]/[R]` classification. | New files only; all v1/v2 documents preserved |
| v3.0a | 2026-12-15 | Phase 1–2 implemented and deployed: new token-driven design system, redesigned public pages, product/dashboard/records/changes/deadlines preview routes, shared demo data/clock module, SEO files, 6 transformation commits (`5bbc2e3`, `dcacf70`, `bbdc89d` and predecessors). No original document modified. | New/updated app files + `docs/03-transformation/phase-1-2-release-notes.md`; history preserved |
| v3.1 | 2026-12-15 | Fresh intelligence review of the original `rceguard.com` in the owner's real Chrome: logo/favicon assets, CSS `v18→v20`, Dec 15 HTML refresh, passwordless sign-in UI, forum banner, pricing verified unchanged, comparison and prioritised recommendations. | New file only: `docs/03-transformation/original-rce-guard-fresh-intelligence-review.md`; no design/branding/code changes made |
| v3.2 | 2026-12-15 | Approved P1–P6 refinement: new independent brand mark with 3 explored concepts and decision record; passwordless-auth Phase 3 research; community/knowledge-centre concept (not live); pricing clarity with explicit original-source attribution; brand-independence policy; monthly competitive-intelligence procedure, template and chronological history. | New/updated: `assets/brand-mark.svg`, three concept SVGs, `assets/community-concept.svg`, all 14 HTML pages (mark reference), `pricing.html`, six new/additional transformation docs; no backend, auth, payments or infrastructure added |

## Preservation policy

- `README.md`, `docs/00-discovery/*` (7 files), and `docs/01-blueprint/10…13` (4 files) are the **immutable v1 baseline**.
- `docs/01-blueprint/14-decision-gate.md` is v1.1 as recorded above.
- All v2.0 material is additive under `docs/02-track-n/`.
- Track P (anything requiring ownership, credentials, customer data, or production access) remains **blocked** until separately authorised.
