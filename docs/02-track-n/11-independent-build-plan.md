# 11 — Independent Build Plan (Track N — greenfield, no privileged access)

Tags: `[R]` recommendation · `[H]` hypothesis · `[A]` assumption.
**This plan assumes a new, independent implementation by a party with its own authority and data. It is not a plan to modify the observed live service.**

---

## 1. Legal & ethical boundary `[V]+[R]`

1. Do **not** copy source code, configuration, templates, assets, or trade dress from the observed service.
2. Do **not** reuse customer data, credentials, accounts, payment objects, or domain control.
3. Do **not** claim affiliation with the observed product, MINVU, or the Chilean State.
4. Use only **public** nómina publications and independently created design/content.
5. Treat the v1 discovery package as a **behavioural specification**, not an implementation source.

---

## 2. Repository structure `[R]`

```
rce-watch-reference/
├── README.md
├── docs/                (this Track N set, adapted)
├── src/
│   ├── web/             templates + static assets
│   ├── api/             versioned endpoints
│   ├── domain/          clock, diff, edition (pure modules)
│   ├── adapters/
│   │   ├── registers/rce/   fetch + parse + validate
│   │   ├── mail/            SES/SMTP
│   │   ├── sms/             consent-gated
│   │   └── billing/         stripe + paypal interface
│   ├── jobs/            ingestion, alert dispatcher, reports
│   └── infra/           migrations, deploy manifests
├── tests/
│   ├── fixtures/        public nómina PDFs + expected JSON
│   ├── unit/            clock vectors, tiers, diff
│   ├── integration/     flows
│   └── e2e/             browser + a11y
├── ops/                 runbooks, SLOs, DSAR SOP
└── .github/workflows/   CI
```

---

## 3. Work breakdown `[R]`

| WP | Workstream | Deliverable | Depends on |
|---|---|---|---|
| WP0 | Legal/IP review, naming, independent identity | Written clearance + identity mark | — |
| WP1 | Domain model + migrations | `07-data-reference-model.md` implemented | WP0 |
| WP2 | Pure clock + tier + diff modules | Unit-tested library | WP1 |
| WP3 | RCE ingestion adapter + fixtures | Parser with drift detection | WP2 |
| WP4 | Public web + lookup API | ES/EN pages, proof card, directory | WP2, WP3 |
| WP5 | Auth + account + monitoring | Sessions, seats, preferences | WP1, WP4 |
| WP6 | Billing adapter + webhooks | Checkout, portal, claim flow | WP5 |
| WP7 | Alert dispatcher + email | Idempotent alerts, templates | WP3, WP5 |
| WP8 | Reports + object storage | Full/blurred PDF, signed links | WP5 |
| WP9 | Observability, backups, DSAR, compliance docs | Runbooks, SLO dashboards, RAT | WP1–WP8 |
| WP10 | Accessibility + i18n + final QA | WCAG 2.2 AA, ES/EN parity | WP4–WP9 |
| WP11 | Controlled launch (only if authorised) | Production deployment | Owner authorisation |

---

## 4. Milestones `[H]` (effort estimates are hypotheses, not commitments)

| Milestone | Scope | Indicative effort `[H]` |
|---|---|---|
| M1 | WP0–WP3 — core domain + ingestion | 3–5 weeks, 1–2 engineers |
| M2 | WP4–WP5 — public experience + accounts | 3–4 weeks |
| M3 | WP6–WP8 — billing, alerts, reports | 4–5 weeks |
| M4 | WP9–WP10 — reliability, compliance, QA | 3–4 weeks |
| M5 | WP11 — launch (gated) | Only after authorisation |

Effort depends on team familiarity, PDF complexity, and provider onboarding `[A]`.

---

## 5. CI/CD `[R]`

- On every PR: lint, type-check, unit tests (clock vectors + tiers), fixture parser tests, SAST, dependency scan.
- Nightly: fetch public nómina, run parser in dry-run, reconcile counts, alert on drift.
- Staging deploy automatic; production deploy manual and gated.
- Secrets injected from a vault; never in repo.
- Signed releases and SBOM `[R]`.

---

## 6. Definition of done `[V]+[R]`

A work package is done when:
1. Acceptance criteria from `09-implementation-specifications.md` pass.
2. No live-system access was used.
3. No customer data or credentials were used.
4. ES/EN parity and accessibility checks pass.
5. Runbook and SLO entry exist.
6. Owner/tech-lead review recorded.

---

## 7. Roles `[R]`

| Role | Responsibility |
|---|---|
| Product owner | Scope, concept-change decisions, sign-off |
| Backend engineer | Domain, ingestion, API, jobs |
| Frontend/UX engineer | Templates, proof card, a11y, i18n |
| Data/ops engineer | Stores, queues, observability, backups |
| Compliance counsel | Ley 21.719 controls, dates, disclosures |
| QA | Fixtures, e2e, accessibility |

---

## 8. Risks `[H]`

| Risk | Mitigation |
|---|---|
| MINVU PDF changes | Adapter isolation + fixture tests + drift alerts |
| Small market makes investment hard to justify | Keep build modular; WP0–WP4 are reusable across registers |
| Legal identity confusion | Independent branding + explicit non-affiliation |
| Duplicate functionality perception | Position as independent reference implementation, not the observed service |
| Provider onboarding delays | Sandbox-first integration |

---

## 9. Handoff package `[R]`

At M4, deliver: this document set, runbooks, fixture corpus, design system, data model, API contract, test suite, compliance artifacts, and a decision register of remaining owner choices. The new owner can then decide whether to launch, rebrand, or extend to adjacent registers — each a separate decision.
