# P6 — Monthly Competitive Intelligence Procedure (2026-12-15)

Tags: `[V]` verified · `[R]` procedure.

---

## 1. Purpose `[R]`

Create a repeatable, evidence-based monthly review of the original RCE Guard public presence that never overwrites history and never reports unchanged information as new.

---

## 2. Cadence and identity `[R]`

- Run once per calendar month, on a fixed date (recommended: the 15th).
- Record the **exact research date in UTC** at the top of every report.
- Give each report a unique filename: `original-rce-guard-review-YYYY-MM.md`.
- Register every report in `competitive-intelligence-history.md` — append only, never replace an older entry.

---

## 3. Step-by-step procedure `[R]`

1. **Read the previous report** and the history index. Extract its checklist of known pages, assets, pricing and counts.
2. **Open the owner's real Chrome** via the `browse` integration. Do not use an isolated browser.
3. **Inspect the baseline set of URLs** (home, pricing ES/EN, privacy ES/EN, app, directory, forum, at least one reviewer profile ES/EN) and record HTTP status.
4. **Capture evidence**:
   - Exact source URLs for every page and asset.
   - HTTP `Last-Modified`, `Content-Length`, asset version query strings.
   - Screenshots of home and any changed page (stored as evidence files where practical).
   - Raw content of logo/favicon and key JS/CSS files, with byte sizes.
5. **Run public web searches** for new announcements, listings, social or industry mentions. Record result URLs and publication dates; discard undated or old results as "not new".
6. **Diff against the previous report** using this checklist:
   - New or removed pages/routes.
   - New or changed logo/favicon/brand assets.
   - CSS/JS version or content changes.
   - New features or UI flows (note whether visible copy or only inferred from JS).
   - Pricing, plans, currency, billing terms.
   - Registry record count and edition label.
   - New announcements, articles, FAQ, documentation, contact/company details.
   - Testimonials, integrations, partners, trust signals, legal pages.
7. **Classify each finding** as `[V]` Verified change, `[A]` Attributed/reported, `[H]` Hypothesis, or `[R]` Recommendation. Explicitly list **"unchanged"** items so they are not mistaken for news.
8. **Write the report** using `competitive-intelligence-template.md`.
9. **Append to the history index** and to `CHANGELOG.md`. Never edit an older report.
10. **Present a prioritised recommendation list** and wait for owner approval before implementing anything.

---

## 4. Rules `[R]`

| Rule | Why |
|---|---|
| Exact date in UTC | Prevent "recent" claims from stale results |
| Compare to previous review | Avoid reporting unchanged data as new |
| Exact URLs for every claim | Reproducibility |
| Screenshots where practical | Preserve visual evidence |
| Separate Verified from Assumption | Evidence standard of this project |
| Chronological history, append-only | Preserve project history |
| No authentication or private access | Execution boundary |
| No copying proprietary assets | Brand-independence policy |
| No implementation from a research report | Separate research from change approval |

---

## 5. Current history

See `competitive-intelligence-history.md`. Baseline: 2026-12-14; first monthly review: 2026-12-15.
