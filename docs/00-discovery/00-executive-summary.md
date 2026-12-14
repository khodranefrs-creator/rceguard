# 00 — Executive Summary (Phase Zero)

**Date of research:** 2026-12-14 · **Classification:** `VERIFIED` unless noted.

---

## 1. What RCE Guard is

RCE Guard (`https://rceguard.com`) is a **live, publicly accessible, actively maintained, bilingual (Spanish/English) web service** that monitors Chile's official public registry of **Revisores de Cálculo Estructural (RCE)** — structural calculation reviewers — maintained by MINVU (Ministerio de Vivienda y Urbanismo), and alerts subscribers to:

1. The **six-year registration expiry** (D.S. 134, art. 24).
2. The **annual July antecedentes update** window; missing it causes **automatic suspension** until compliance.
3. **Changes detected between monthly editions of the nómina**: renewal recorded (expiry date advances), renaming, status change, disappearance.
4. The **expiry day itself**, plus a warning ladder at 12 / 6 / 3 / 1 months before expiry.

It is explicitly **not affiliated with MINVU or the Chilean State**, files nothing, renews nothing, and never asks for government-portal credentials. Its positioning is a trust/anti-fraud service over public data.

---

## 2. Top findings

| # | Finding | Label |
|---|---|---|
| F1 | The live site exists, is indexed, and was modified on the research date (Last-Modified 2026-12-14 05:50 GMT). It is not a stub or parked domain. | `VERIFIED` |
| F2 | "RCE" means *Revisor de Cálculo Estructural*, not *Remote Code Execution*. The entire product premise is Chilean professional-registry monitoring. | `VERIFIED` |
| F3 | The registry has **117 registered entities** in the December 2026 edition; the site exposes a public directory and individual profile pages for all 117. | `VERIFIED` |
| F4 | Commercial model is **freemium + per-seat Pro subscription**: Free = 1 reviewer, current state, no alerts, blurred PDF on opt-in; Pro = US$10/month first reviewer, US$79/year annual option, declining tier: 6.25/3.75/2.50 monthly and 49/29/19 annual for additional reviewers. Quantity in checkout = number of reviewers. | `VERIFIED` |
| F5 | Core "two clocks" logic is visibly implemented server-side: the public lookup API returns `clock` and `julyClock` objects with computed statuses (`due_12`, `overdue`, `missedYear`, `daysToExp`, etc.). | `VERIFIED` |
| F6 | Technical shape (black-box): Python 3.12 HTTP service behind Caddy, server-rendered HTML + vanilla JS, JSON API under `/api/`, Stripe checkout + portal (plus a discreet PayPal link), Amazon SES for mail, self-hosted analytics. | `INFERRED` from public response headers and JS assets |
| F7 | The application is a **templated "factory" product**: JS comments reference a shared "RBQ pattern" frozen 2026-12-10 and pilots "Consorcio + CSLB + ... + Spitex". RCE Guard is one instance of a reusable site family, not bespoke code. | `INFERRED` from `buy-modal.js`, `chat.js` comments |
| F8 | Regulatory dependency stack: D.S. 134, Ley 20.703 art. 14, MINVU's monthly nómina, Chilean data-protection law Ley 21.719 (effective date moved to **2027-10-15** by Ley 21.855, published 2026-11-23), Stripe/PayPal, Amazon SES. | `VERIFIED` |
| F9 | **Market ceiling is small:** 117 registered entities total. At US$10/seat/month the theoretical 100%-penetration ceiling is ~US$1,170 MRR (lower with declining tiers); annual ~US$9,243 at US$79/seat. This is a micro-niche, not a scalable SaaS TAM by itself. | `VERIFIED` inputs / `INFERRED` arithmetic |
| F10 | **Conflict requiring owner decision:** your domain-portfolio records state `rceguard.com` was sold for **US$99 via Afternic** with payment/transfer around 2026-12-05, while the domain currently serves a fully built product. These facts are unreconciled. | `REPORTED` vs `VERIFIED` |
| F11 | No local codebase and no remote code exist to audit: the workspace folder is empty, `github.com/khodranefrs-creator/rceguard` states "This repository is empty", and the Master Prompt file is 0 bytes. | `VERIFIED` |

---

## 3. Feature-status summary (black-box only)

| Status | Examples |
|---|---|
| **Observed working (public)** | ES/EN marketing pages, pricing page, privacy page, 117-reviewer directory with pagination, reviewer profile pages, no-account lookup (`/api/lookup?name=` or `?id=`), demo endpoint (`/api/demo`), forum read access, in-house chat widget, signup/login UI, OAuth start endpoints, buy modal with tiered totals |
| **Promised but not verifiable without an account** | Email alert delivery and ladder, SMS alerts (explicitly described as future), full PDF reports, blurred monthly report, historical change journal, renewal detection, multi-seat office management, Stripe checkout completion and billing portal, anonymous "claim" flow for paid documents |
| **Requires new infrastructure for proposed improvements** | Scheduled monthly nómina ingestion + versioned snapshot store, diff/change engine, background job queue, SMS gateway, PDF generation + object storage with signed links, secrets management, backups, monitoring/observability, audit log, DSAR/RAT/breach-response tooling for Ley 21.719 readiness |

See `01-product-verification.md` for the full table.

---

## 4. Decisions needed from you before Phase Two

1. **Reconcile F10** — who owns/operates the live site, and is the US$99 sale report accurate, reversed, or unrelated?
2. **Confirm preservation boundary** — the current concept and pricing are to be preserved. Confirm that growth ideas which expand the audience (e.g., other MINVU registries such as ITO, or adjacent professional registers) count as a *change to the business concept* requiring your explicit approval.
3. **Supply the Master Prompt** if its section structure is mandatory, so I can re-map these deliverables.
4. **Authorise any authenticated testing** before Phase Two if you want promised features verified rather than assumed.

No implementation begins until these are answered.
