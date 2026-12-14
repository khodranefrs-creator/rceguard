# Track N — Charter & Evidence Taxonomy

**Authorisation:** Owner approved Track N only — non-privileged research, strategic planning, product architecture, UX/UI exploration, design system development, and technical documentation from public information and independently created materials.

**Track P remains blocked.** Nothing in this folder authorises ownership claims, credentials, customer data, or production access.

---

## 1. Evidence taxonomy (used in every Track N document)

| Tag | Meaning | Rule |
|---|---|---|
| `[V]` | **Verified fact** | Directly observed in a public source, recorded in `12-research-log-track-n.md` with URL and access date. |
| `[A]` | **Assumption** | Working premise adopted for planning. Not verified; must be tested before reliance. |
| `[H]` | **Hypothesis** | Testable proposition. Requires validation (research, data, or experiment) before adoption. |
| `[R]` | **Recommendation** | Proposed action or design choice. Not a fact; requires owner decision where it changes scope, concept, or model. |

A statement may combine tags, e.g. `[V] + [H]`: verified input, hypothesised consequence.

---

## 2. Non-negotiables for Track N

1. **No access** to private systems, admin panels, accounts, or authenticated sessions.
2. **No account creation** on behalf of any owner.
3. **No customer data** — no personal records of users, subscribers, or reviewers beyond what the MINVU nómina publishes.
4. **No modification** of DNS, domain settings, payment settings, production infrastructure, or any live artefact.
5. **No git push** and no git initialisation aimed at a remote.
6. **Independent materials only** — designs, code sketches, schemas, and identity concepts here are original work. They must not reuse the live site's source, assets, or trade dress beyond describing publicly observable behaviour.
7. **Baseline ≠ authority** — the preserved research describes a service; it confers no ownership or authorisation.

---

## 3. Relationship to the v1 package

| Item | Status |
|---|---|
| 13 original documents | Preserved; see `../../CHANGELOG.md` |
| `docs/01-blueprint/14-decision-gate.md` | v1.1 (ownership/authority distinctions); unchanged by Track N |
| B1–B7 ownership items | **Not required** to continue Track N; still required for Track P |
| Original roadmap stages 2a–2f | Treated as a **reference plan for an authorised operator or greenfield build**, not an instruction to act on the live site |

---

## 4. Track N document index

| Doc | Title | Purpose |
|---|---|---|
| `01` | Market & commercial ceiling analysis | Quantify the ceiling; model scenarios with explicit assumptions |
| `02` | Adjacent markets exploration | Map other MINVU registers and expansion hypotheses without approving scope |
| `03` | Business model options & sustainability | Revenue, unit economics, retention, risk, recommendations |
| `04` | Product experience specification | Journeys, IA, screen specs, states, accessibility |
| `05` | Design system & visual identity | Original identity direction, tokens, components, inline SVG mark |
| `06` | Reference architecture | Complete independent technical architecture |
| `07` | Data reference model | Logical schema, state machines, events, retention |
| `08` | API & integration specification | Contracts, auth, billing, ingestion, notifications, errors |
| `09` | Implementation specifications | Algorithms, test vectors, acceptance criteria, runbooks |
| `10` | Reliability, accuracy & regulatory trust plan | SLOs, data quality, incident response, compliance readiness |
| `11` | Independent build plan | Greenfield milestones, WBS, repo structure, CI/CD, DoD |
| `12` | Research log (Track N) | New public sources, dates, classifications |
| `13` | Decision register | Hypotheses and recommendations awaiting owner decision |

---

## 5. How to read this set

- Start with `01` and `03` for the commercial question, `04` and `05` for the experience, `06`–`09` for the build specification.
- Every recommendation that would change the business concept, commercial model, or require privileged access is marked **`[R · CONCEPT-CHANGE]`** or **`[R · TRACK-P]`** and is collected in `13-decision-register.md`.
- Nothing here is an instruction to implement. Implementation starts only after separate, explicit authorisation.
