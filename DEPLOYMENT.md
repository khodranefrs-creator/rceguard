# Deployment notes — RCE Guard reference implementation

## Why the original deployment returned 404

The repository initially contained **documentation only** — no `index.html`, no `package.json`, no build script and no application code. Vercel correctly cloned the repository and completed a "Ready" deployment in ~3 seconds, but a static deployment without a root `index.html` has nothing to serve at `/`, so the platform returned its `404: NOT_FOUND` page.

Evidence: Vercel deployment `CzbVm98poGMAeHuAzAxWTtuj2TMd` — Deploy Logs showed only **Clone (2s)** and **Deploy (1s)**; no framework was detected and no install/build step ran. The live domain `rceguard.vercel.app` returned HTTP 404.

## What was added

| File | Purpose |
|---|---|
| `index.html` | Root route: hero, free no-account lookup, watch description, anti-fraud pledge, honest status section |
| `revisores.html` | Public directory with client-side search and status labels |
| `revisor.html` | Reviewer proof card via `?id=` |
| `pricing.html` | Published freemium + declining per-seat pricing, documented (no checkout active) |
| `privacy.html` | Privacy posture for this browser-only demo |
| `docs.html` | Index of the 26 versioned research/blueprint documents |
| `404.html` | Useful fallback page |
| `assets/style.css` | Design system tokens from `docs/02-track-n/05-design-system.md` |
| `assets/app.js` | Sample public dataset, two-clock computation, lookup, directory and detail rendering |
| `vercel.json` | Clean route rewrites; `framework: null` (static site, no build step) |

No existing document was deleted or rewritten.

## Working functionality

- `/` serves a valid, responsive, accessible Spanish page.
- Lookup by name/region against a public sample of the December 2026 nómina, rendered locally in the browser.
- Both clocks computed from authoritative `expDate` values: six-year expiry ladder and July update window.
- `/revisores` searchable directory; `/revisor?id=…` detail view.
- Static assets load; all internal navigation links resolve.

## Not implemented (explicitly not advertised as working)

- Automatic ingestion of all monthly nómina editions and persistent change history.
- Email/SMS alerts, user accounts, seat management, PDF reports, checkout and billing portal.
- These require infrastructure and separate authorization; see `docs/02-track-n/09-implementation-specifications.md` and `docs/02-track-n/11-independent-build-plan.md`.

## Boundaries

This is an independent reference implementation built from public sources. It is not affiliated with MINVU or the Chilean State, does not operate the commercial service, does not use customer data, and does not touch domain, DNS, Stripe or hosting outside this Vercel project.
