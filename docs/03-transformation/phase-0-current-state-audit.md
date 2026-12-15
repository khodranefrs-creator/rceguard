# Phase 0 — Current-State Audit (2026-12-15)

Tags: `[V]` verified · `[A]` assumption · `[H]` hypothesis · `[R]` recommendation.
Browser evidence from the owner's real Chrome via the `browse` integration.

---

## 1. Live production

| Route | Status [V] | Title / purpose |
|---|---|---|
| `/` | 200 | Homepage — editorial hero, lookup card, long-form sections |
| `/revisores` | 200 | Directory — 8 sample rows, client search |
| `/revisor?id=…` | 200 | Reviewer proof card |
| `/pricing` | 200 | Freemium + declining per-seat model |
| `/docs` | 200 | Links to 26 versioned documents |
| `/privacy` | 200 | Browser-only privacy statement |
| `/assets/style.css`, `/assets/app.js` | 200 | Both assets load |

Vercel: Git connected to `khodranefrs-creator/rceguard`, branch `main`, production deployment Ready; latest commit `7b31031` `[V]`.

---

## 2. Code and data inventory `[V]`

| Item | Finding |
|---|---|
| Framework | None. Static HTML/CSS/vanilla JS; `vercel.json` sets `framework: null` |
| Entry point | `index.html` at root (added to fix the original 404) |
| CSS | `assets/style.css` — amber/brown editorial tokens (`--accent:#8C5A10`, serif display), card grid |
| JS | `assets/app.js` — 8 public MINVU sample records, expiry + July clock functions, lookup/directory/detail rendering |
| Data | Hard-coded `ENTITIES` array; no API, no database, no persistence |
| Pages | 5 content pages + detail + 404. No dashboard, no auth, no product page |
| Git | `main`, 2 commits (`67a2557`, `7b31031`), clean working tree |
| Docs | 13 original + 14 Track N + CHANGELOG + DEPLOYMENT, all preserved |

---

## 3. Functional state `[V]`

**Working:** static routing, no-account lookup against sample data, two-clock computation, directory search, responsive layout, zero console errors, mobile 390px without overflow.

**Demonstration only:** the 8-record public sample; clock states derived from sample dates.

**Not implemented:** accounts, persistent monitoring, change history, email/SMS notifications, reports, billing, source ingestion, admin tooling. These are explicitly labelled "Planificado" on the live site and in `DEPLOYMENT.md`.

---

## 4. Contradictions and technical debt

| ID | Finding | Class |
|---|---|---|
| D1 | Visual language is editorial/article-like; owner explicitly rejects it. Serif-dominant, long paragraphs, repeated 3-card grids. | `[V]` |
| D2 | `README.md` still states "No git operations have been performed" — historically preserved, now stale. `DEPLOYMENT.md` supersedes it. | `[V]` |
| D3 | No design-system component layer: styles are page-scoped utilities; changing one pattern requires editing every page. | `[V]` |
| D4 | Data and clock logic embedded in one IIFE; no tests, no modules, no type safety. | `[V]` |
| D5 | `julyClock` marks a missed July as overdue purely from the calendar year; Track N spec requires evidence before classifying overdue. `[V]` current behaviour; `[R]` fix. | `[V]+[R]` |
| D6 | Demo dataset is 8 records while the site displays "117 inscripciones seguidas en el registro" — must stay clearly labelled as a sample. | `[V]` |
| D7 | No i18n framework; only Spanish pages, despite documented English parity requirement. | `[V]` |
| D8 | No metadata/Open Graph/sitemap/robots/canonical URLs. | `[V]` |
| D9 | No loading/empty/error/stale states in the UI beyond a basic search message. | `[V]` |

---

## 5. Regulatory accuracy constraints `[V]` from the knowledge base

- D.S. 134 art. 24 — six-year validity; annual July antecedentes update; automatic suspension documented by MINVU.
- Ley 20.703 art. 14 — infractions and sanctions; no pecuniary fine claimed.
- Ley 21.719 effective 2027-10-15 (Ley 21.855) — privacy obligations ahead.
- Never imply MINVU affiliation; keep data-source attribution and "independent" disclaimer.

---

## 6. Decision-gate constraints carried forward `[V]`

`14-decision-gate.md` distinguishes domain ownership, business ownership, operational control, source-code ownership, hosting access, Stripe ownership and data-use authorization. The current owner authorization covers this local repo, the GitHub repo and the Vercel project only. No customer data, external domain, DNS or payment account was accessed. Adjacent registers and new commercial scope remain unapproved.

---

## 7. Conclusion

The product foundation is technically sound for a static demo but visually and structurally far from a B2B SaaS platform. Phase 1 must replace the editorial shell with a coherent design system and product-grade interfaces, while keeping every factual claim, the sample-data disclosure, and the original documents intact.
