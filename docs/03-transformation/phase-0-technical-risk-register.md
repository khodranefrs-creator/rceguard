# Phase 0 — Technical Risk Register (2026-12-15)

Tags: `[V]` verified · `[H]` hypothesis · `[R]` mitigation.

| ID | Risk | Class | Severity | Mitigation `[R]` |
|---|---|---|---|---|
| R1 | Editorial design rejected by owner; transformation must be structural, not cosmetic | `[V]` | High | Replace design system and all page layouts in Phase 1; visual QA at 360–1440px |
| R2 | No component layer — one-off CSS per page | `[V]` | High | Build token-driven `system.css` with reusable components; every page consumes it |
| R3 | Demo data embedded in app logic; no API boundary | `[V]` | Medium | Extract `assets/data.js` as the single source; adapters can replace it later |
| R4 | July overdue state derived from calendar only, not evidence | `[V]+[R]` | High | Introduce explicit `evidence` field; render `Unverified`/`Unknown` when absent; never display Overdue without evidence |
| R5 | Fake live metrics risk in dashboard | `[H]` | High | All dashboard numbers derived from the 8-record demo dataset and labelled DEMO PREVIEW |
| R6 | Planned features advertised as operational | `[V]` | High | Available / Preview / Planned labels on every capability; dashboard planned modules non-navigable |
| R7 | Registry count 117 vs 8 sample records | `[V]` | Medium | Persistent "sample of public records" notice; 117 shown as registry size, not dataset size |
| R8 | No i18n despite ES/EN requirement | `[V]` | Medium | Phase 6 localization framework; Phase 1–2 keep Spanish only, no false English claims |
| R9 | No SEO metadata, OG, sitemap, robots, canonical | `[V]` | Medium | Add metadata to every page; `sitemap.xml`, `robots.txt`, `og.svg` |
| R10 | Vercel static deploy has no build/test gate | `[V]` | Medium | Keep static architecture; add local verification script and pre-commit checks; no framework migration without justification |
| R11 | Accessibility regressions in dense dashboard | `[H]` | Medium | Semantic HTML, labelled controls, keyboard tests, contrast checks, reduced motion |
| R12 | Scope creep into adjacent registries or billing | `[V]` decision gate | High | Document as recommendations only; no code or commerce changes without approval |
| R13 | Legal claims beyond evidence (affiliation, compliance certifications) | `[V]` | High | Keep "independent, not affiliated with MINVU"; no certification claims; privacy law dates from official sources |
| R14 | Time-zone handling in deadline engine | `[H]` | Medium | Use `America/Santiago` explicitly in calculation functions; document UTC vs local |
| R15 | Existing documents could be altered | `[V]` | High | Additive-only changes in `docs/03-transformation/`; append CHANGELOG; never rewrite v1/v2 files |

No production, DNS, domain, Stripe, customer-data or third-party private-system access is involved in these mitigations.
