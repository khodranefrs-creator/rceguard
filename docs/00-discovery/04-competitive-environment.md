# 04 — Competitive Environment (Phase Zero)

Research method: targeted web searches on 2026-12-14 for Spanish-language services overlapping the RCE monitoring problem. Absence of a discovered competitor is **not** proof none exists; it is recorded as "not found in this sweep."

---

## 1. Direct alternatives

| Alternative | What it offers | Overlap with RCE Guard | Label |
|---|---|---|---|
| **MINVU / Proveedores Técnicos portal itself** (`proveedores-tecnicos.minvu.gob.cl`) | Free public online queries of registered suppliers, official nóminas PDF, certificate issuance and verification, online registration applications | Highest. It is the authoritative source and free. RCE Guard does not replace it; it adds continuous diffing, countdowns, and alerts | `VERIFIED` |
| **Monthly nómina PDFs** | Public, dated, downloadable | Free substitute for "check the date yourself" — the exact behaviour RCE Guard sells against | `VERIFIED` |

There is **no documented individual reminder service** from the regulator; the site says so and the reviewed public sources did not contradict it. `REPORTED (site) / not disproven`

---

## 2. Adjacent players found (not direct competitors)

| Player | Role observed | Relationship to RCE Guard |
|---|---|---|
| `proveedoresplus.com` | Consultancy/content site explaining MINVU supplier registries, vigencia and renewal requirements | Educational substitute; could become a partner or competitor if it adds monitoring |
| `revisordeestructuras.cl` | Informational site with a guide to D.S. 134 (categories, registration) | Content competitor for search intent around the regulation |
| `arquitectosrevisores.cl` | Directory/marketplace connecting clients with independent reviewers (architecture and structural) | Overlaps the forum's "find/recommend/offer a reviewer" category and the "before you hire" use case |
| `bcn.cl / leychile.cl` | Official legal texts (Ley 20.703, D.S. 134) | Authority, not competitor |
| Professional bodies (Colegio de Ingenieros, Instituto de la Construcción) | Potential delegated registry administrator per D.S. 134 art. 2 | Institutional channel; not observed as an alerting product |

**Direct competitor offering subscription-based RCE-registry monitoring with alerts: not found in this sweep.** `VERIFIED absence within scope`

---

## 3. Market sizing (`VERIFIED` inputs, `INFERRED` arithmetic)

| Metric | Value |
|---|---|
| Registered RCE entities (Dec 2026 edition) | 117 |
| Entities shown on page 1 of the site directory | ~60 (page 1 of 2) |
| Monthly Pro price, first reviewer | US$10 |
| Annual Pro price, first reviewer | US$79 |
| Theoretical MRR at 100% penetration, all paying first-seat monthly | ~US$1,170 |
| Theoretical ARR at 100% penetration, all annual first-seat | ~US$9,243 |
| Realistic revenue with declining tiers and free tier | Lower than the above |

**Interpretation:** this is a **micro-niche with a hard ceiling** defined by the registry size. Growth cannot come from penetrating the same 117 entities beyond seats; it must come from (a) more seats per firm, (b) a broader regulated-profession scope, or (c) a higher-value service layer. Options (b) and (c) change the business concept and require your explicit approval.

**Counterweight:** the low ceiling is partly offset by high urgency (loss of right to practise), low direct competition, and recurring annual July + six-year renewal cycles that make monitoring a permanent need.

---

## 4. Competitive positioning (observed, not invented)

The site already positions on:
1. **Authoritative provenance** — "every fact comes from the official public nómina", edition named on every page.
2. **Trust / anti-fraud** — explicit never-ask list, Stripe-only payment claim (with a discreet PayPal link), no government affiliation.
3. **Honesty about limits** — "not real time", "the MINVU doesn't warn you", "we never renew for you".
4. **Anonymity** — "the person you watch can never know".
5. **Retention promise** — "nothing is ever lost" after cancellation.

This is a defensible niche position. Phase One preserves it. See `../01-blueprint/10-product-strategy.md`.

---

## 5. What would change the competitive picture

| Trigger | Implication |
|---|---|
| MINVU adds its own reminder/notification system | Core value proposition weakened; pivot to proof/history/compliance evidence needed |
| A professional association bundles a similar watch | Channel conflict or partnership opportunity |
| A marketplace (e.g. reviewer directories) adds expiry badges | Directory traffic and "before you hire" funnel compressed |
| Registry expands categories or new registers get the same rules | Adjacent-market expansion, but a business-concept change requiring approval |

None of these is observed as of the research date.
