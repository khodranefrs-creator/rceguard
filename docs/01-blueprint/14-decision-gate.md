# 14 — Decision Gate (end of Phase Zero + Phase One)

**Status:** Discovery package **approved** by the owner. Decision gate **awaiting owner decisions**. No Phase Two implementation has started.

**Scope of work performed to date:** non-privileged only — public-source research and documentation. No live-production access, no accounts created, no customer data accessed, no DNS/domain/payment/infrastructure changes, no git pushes.

---

## 0. Authority disclaimer (critical)

The business model, product concept, pricing, feature descriptions, and architecture in this package are a **research baseline** derived entirely from public sources. They describe a service that exists; they are **not evidence that you own, control, or are authorized to act on it**. No ownership, credential, or data-use authorization is assumed anywhere in this package. Every privileged dimension in §3 remains `NOT ASSUMED` until you supply proof or explicit written authorization.

---

## 1. What was delivered

| Phase | Deliverable | Location |
|---|---|---|
| Zero | Discovery package (7 documents) | `docs/00-discovery/` |
| One | Strategy, target architecture, roadmap, design direction, decision gate (5 documents) | `docs/01-blueprint/` |
| — | Package index and evidence policy | `README.md` |

**Revision note:** the 12 other documents are preserved unchanged. Only this decision gate was updated, to distinguish ownership and authority dimensions and to constrain work to the non-privileged lane.

---

## 2. What the research established

1. RCE Guard is a **live Chilean professional-registry monitoring product**, not a cybersecurity tool (`VERIFIED`).
2. Its business concept and commercial model are real, public, and already well articulated — preserved here as a **research baseline only**, not as proof of ownership (`VERIFIED` as public fact).
3. The core two-clock computation is visibly implemented; alert delivery, PDF reports, SMS, seat management, and checkout completion remain **unverified without an account** (`UNVERIFIED`).
4. Regulatory dependencies are concrete: MINVU / D.S. 134 / Ley 20.703, and data-protection law Ley 21.719 (effective 2027-10-15 after Ley 21.855) (`VERIFIED`; counsel confirmation advised).
5. The addressable universe is **117 registered entities** — a hard ceiling for the current model (`VERIFIED` input).
6. **No codebase exists** in the workspace or the provided GitHub repo, and the Master Prompt file is empty (`VERIFIED`).
7. A material conflict exists between the reported US$99 Afternic sale and the live product (`REPORTED` vs `VERIFIED`). It is **unreconciled**; no ownership conclusion is drawn from either fact.
8. **No privileged access was used or attempted** — no account, no customer data, no private endpoint, no production interaction beyond public read-only HTTP requests.

---

## 3. Ownership & authority matrix (explicit distinctions)

Each dimension below is treated separately. A finding on one row does **not** imply authority on another.

| # | Dimension | What public evidence shows | Current determination | Proof/authorization required to treat as authorized |
|---|---|---|---|---|
| 1 | **Domain ownership** (`rceguard.com`) | `REPORTED`: Afternic sale US$99, payment/transfer reportedly completed 2026-12-05 (DOMAIN ALPHA case study). `VERIFIED`: domain actively serves the live SaaS on 2026-12-14. Registrant record not independently verified. | `UNKNOWN — NOT ASSUMED` | Registrar/registrant record or transfer confirmation; explicit owner statement |
| 2 | **Business ownership** (the RCE Guard venture / brand) | Live site presents a coherent business (pricing, billing, forum), but no owner or legal entity was identified in inspected public pages. | `UNKNOWN — NOT ASSUMED` | Legal-entity or beneficial-ownership documentation, or owner attestation |
| 3 | **Website operational control** | Public HTTP surface only. No admin login, no account, no authenticated session used. | `NONE — NOT ASSUMED` | Authorized admin session/credentials from the actual operator, or explicit written authorization |
| 4 | **Source-code ownership** | Workspace empty; provided GitHub repo empty. JS comments imply a shared template/"factory" with other pilots, but repository and rights are unknown. | `UNKNOWN — NOT ASSUMED` | Repository access plus confirmation of the right to modify |
| 5 | **Hosting access** | Response headers only (`Caddy`, `SimpleHTTP/0.6 Python/3.12.3`). No SSH, console, or control-panel access. | `NONE — NOT ASSUMED` | Hosting credentials or an authorized deployment path |
| 6 | **Stripe account ownership** | Public checkout/portal endpoints and privacy policy name Stripe. No dashboard access. | `UNKNOWN — NOT ASSUMED` | Stripe account access or written authorization from the account owner |
| 7 | **Authorization to use customer and registry data** | Registry nómina is public and was used for research only. Customer/user data is private and was **not** accessed. The privacy policy states public lookup queries are logged, but no log was queried. | `REGISTRY DATA — public research use only`; `CUSTOMER DATA — NO AUTHORIZATION, NOT ACCESSED` | Explicit authorization from the data controller/owner plus a lawful basis before any customer-data use |

**Note:** the sale/live-site conflict (row 1) is **not resolved** by the fact that a product is running. Running software proves operation by someone, not ownership by you.

---

## 4. Permitted work now (non-privileged lane)

**May continue now:**
- Preserve and maintain the documentation package (12 documents unchanged; this gate updated).
- Public-source research: MINVU publications, legal texts, market and competitive landscape.
- Read-only, public observation of the live site — no accounts, no private data, no interference.
- A **proposed implementation architecture that does not require privileged access** (a reference/greenfield design usable by an authorized operator later).

**Explicitly prohibited now:**
1. Accessing, modifying, or interfering with the live production environment.
2. Creating accounts on behalf of another owner.
3. Attempting to access private customer information.
4. Changing DNS, domain settings, payment settings, or production infrastructure.
5. Performing Git pushes.
6. Treating the research baseline as proof of ownership or authorization.
7. Any implementation requiring ownership, credentials, customer data, or production access without your explicit approval.

---

## 5. Approvals / inputs required

| # | Approval / input | Blocking? | Maps to §3 |
|---|---|---|---|
| B1 | Domain ownership proof / owner statement | Yes, for anything domain-related | 1 |
| B2 | Business ownership proof | Yes, for anything business-related | 2 |
| B3 | Written authorization for website operational control | Yes, for any account or admin access | 3 |
| B4 | Source-code location + right to modify | Yes, for any code work | 4 |
| B5 | Hosting access authorization | Yes, for any deployment | 5 |
| B6 | Stripe account ownership / authorization | Yes, for any payment work | 6 |
| B7 | Data-use authorization + lawful basis | Yes, for any customer data | 7 |
| B8 | Provide or waive the Master Prompt's required document structure | Yes if mandatory | — |
| B9 | Confirm "preserve concept and commercial model" boundary, incl. whether adjacent registers count as a concept change | Yes for scope | — |
| B10 | Legal posture: controller identity, hosting/SES/Stripe data locations, counsel sign-off on dates | Yes for compliance stage | 2, 6, 7 |
| B11 | Resolve PayPal presence and template/factory ownership | No, but resolve early | 4, 6 |

**Withdrawn from the active lane:** the earlier "test-account verification" item now requires B3 and B7 and authorization from the actual operator. No account will be created on behalf of another owner.

---

## 6. Two-track implementation sequence

### Track N — non-privileged (may continue now)
- **N1** Keep the documentation package current using public sources only.
- **N2** Refine the reference/greenfield architecture in `11-target-architecture.md` without requiring access to any live system.
- **N3** Produce specifications and design documentation only (no deployment, no configuration).

### Track P — privileged (blocked until the relevant B-items are satisfied)
- **P0** Ownership and authorization proof (B1–B7 as applicable to the task).
- **P2a** Verify & safety — inventory, authorised test access, backups, monitoring, compliance artifacts.
- **P2b** Ingestion & evidence — snapshots, diff engine, freshness SLA.
- **P2c** Alert hardening — clocks, idempotent alerts, email tracking; SMS design only.
- **P2d** Reports & retention — PDF/blurred, signed links, DSAR automation.
- **P2e** Design refresh — cosmetic only, sign-off required.
- **P2f** Growth option — only after explicit per-option approval.

Because ownership is not assumed, `12-implementation-roadmap.md` is a **reference plan for an authorized operator or a greenfield rebuild**, not an instruction to act on the live site.

---

## 7. What I will not do without explicit approval

- Access, modify, or interfere with the live production environment.
- Create accounts on behalf of another owner, or attempt to access private customer information.
- Change DNS, domain settings, payment settings, or production infrastructure.
- Push to GitHub (commands remain unexecuted).
- Implement any code, migration, deployment, or configuration change.
- Change pricing, tiers, payment rails, or subscription terms.
- Add a new regulated profession, a cybersecurity pivot, or a marketplace model.
- Enable SMS, add a renewal/filing service, or alter the "not affiliated with MINVU" promise.
- Claim any untested feature is complete or that the research baseline confers ownership.

---

**Please answer the ownership/authority items B1–B7 (or tell me to proceed with the non-privileged Track N only). I will wait for your explicit approval before any implementation that requires ownership, credentials, customer data, or production access.**
