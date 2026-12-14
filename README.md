# RCE Guard — Phase Zero & Phase One Discovery Package

**Status:** DRAFT FOR OWNER REVIEW. No implementation has started. No git operations have been performed.

---

## 1. Scope of this package

| Phase | Included | Excluded |
|---|---|---|
| **Phase Zero — Discovery** | Verify what RCE Guard actually is, its live functionality, data shape, regulatory dependencies, market and competition, evidence quality | Code audit (no codebase exists), authenticated feature testing, database inspection |
| **Phase One — Blueprint** | Product strategy, target architecture, implementation roadmap, infrastructure needs, premium design direction, decision gate | Writing application code, changing schemas/settings/payments/data, building infrastructure |

**Gate:** Phase Two (implementation) begins only after you review and approve this package. Per your instruction, the established RCE Guard business concept and commercial model are preserved; any change to them requires your explicit approval.

---

## 2. Evidence policy

Every factual statement in this package is labelled:

| Label | Meaning |
|---|---|
| `VERIFIED` | Directly observed on the live site or an authoritative public source on 2026-12-14, with a source recorded in `docs/00-discovery/05-evidence-log.md` |
| `REPORTED` | Claimed by you or a third party but not independently verified |
| `INFERRED` | Deduced from public assets (HTML/JS/API responses), **not** from a code audit |
| `UNKNOWN` | No evidence available; explicitly left unresolved |

**No feature is described as "working" on the basis of code inspection.** There is no local repository and the referenced GitHub repository is empty. All technical findings are black-box observations of the running service.

---

## 3. Critical clarification — what "RCE" means

`VERIFIED` — RCE Guard is **not** a remote-code-execution / cybersecurity product. RCE = **Revisor de Cálculo Estructural** (structural calculation reviewer), a profession registered with Chile's MINVU. The product is a private monitoring/alerting service over the **public MINVU registry nómina**. The live tagline is "El guardián de la inscripción RCE en Chile."

This was verified at `https://rceguard.com` and in the official MINVU sources. Any strategy built around a security-product premise would be wrong.

---

## 4. Note on the "Master Prompt"

`VERIFIED` — `C:\Users\user\Desktop\prompt for analysis.txt` is **0 bytes**, and no other Master Prompt exists in the workspace or MCP resources. The document structure below is therefore a standard discovery/blueprint decomposition, **not** a reconstruction of a missing document. If you have the original Master Prompt, supply it and I will re-map these deliverables to its required sections before you approve.

---

## 5. Document index

### Phase Zero — `docs/00-discovery/`
- `00-executive-summary.md` — findings at a glance, blockers, decisions needed
- `01-product-verification.md` — verified product, features, pricing, audience; working / unverifiable / needs-infrastructure classification
- `02-data-and-technical-architecture.md` — observed system shape and data model (black-box)
- `03-regulatory-dependencies.md` — MINVU / D.S. 134 / Ley 20.703 / Ley 21.719 / payment and processor dependencies
- `04-competitive-environment.md` — substitutes, adjacent players, market ceiling
- `05-evidence-log.md` — sources, access dates, classification
- `06-open-questions-and-conflicts.md` — unresolved conflicts and owner decisions

### Phase One — `docs/01-blueprint/`
- `10-product-strategy.md` — positioning, ICP, value, monetization, growth constraints
- `11-target-architecture.md` — target architecture and logical data model
- `12-implementation-roadmap.md` — sequenced implementation plan with infrastructure prerequisites
- `13-premium-design-direction.md` — design language and UX direction
- `14-decision-gate.md` — approvals required before Phase Two

---

## 6. What was deliberately not done

- No application code, database schema, production setting, payment configuration, or user data was created, read from a local codebase, or modified — **none exists locally**.
- No authenticated account was created or used; no subscriber data was accessed.
- No git command was run; the push was held per your instruction.
- No feature was invented to fill gaps. Where evidence was unavailable, the field is marked `UNKNOWN`.
