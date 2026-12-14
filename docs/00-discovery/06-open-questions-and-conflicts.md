# 06 — Open Questions & Conflicts (Phase Zero)

Nothing here is resolved by assumption. Each item needs your decision or authenticated access before Phase Two.

---

## 1. Conflicts

### C1 — Domain sale vs live product (highest priority)
- `REPORTED`: Your DOMAIN ALPHA records (`CASE_STUDIES/RCEGUARD_COM.md`) state `rceguard.com` sold for **US$99 via Afternic**, payment/transfer confirmed 2026-12-05 by you, with a conflicting 2026-05-12 date; payout, buyer, and cost `UNKNOWN`. Ownership was flagged `UNKNOWN` due to the conflict.
- `VERIFIED`: On 2026-12-14, `rceguard.com` serves a fully built, actively maintained product with accounts, billing, forum, and a 117-entity dataset.
- **Unresolved:** Did the buyer build this product? Was the sale reversed or never completed? Do you still control the domain, the code, or the Stripe account? Who is the current operator?
- **Why it matters:** Phase One assumes you can direct the product's future. If you cannot, the blueprint is an acquisition/rebuild plan instead of an improvement plan.

### C2 — Master Prompt missing
- `VERIFIED`: the prompt file is empty; no Master Prompt found anywhere.
- **Unresolved:** Is there a required document taxonomy or phase definition I must follow?
- **Action:** supply the Master Prompt; I will re-map deliverables before approval.

### C3 — Payment channel wording
- Site says plans are paid "only on this site, through Stripe checkout", while `buy-modal.js` also includes a "discreet PayPal link".
- **Unresolved:** Is PayPal live, a legacy artifact, or a test? No payment configuration was changed.
- **Why it matters:** the anti-fraud copy is a core trust asset; any inconsistency should be settled deliberately.

### C4 — "Factory" architecture ownership
- `INFERRED`: JS comments indicate a shared template/pattern used by other pilot sites (Consorcio, CSLB, Spitex).
- **Unresolved:** Is RCE Guard's code in a shared repository you control? Are improvements made in the template (affecting other sites) or in an instance-specific layer?
- **Why it matters:** determines where Phase Two changes belong and who else must approve them.

### C5 — Data-protection date confusion
- Older web sources still say Ley 21.719 takes effect 2026-12-01; later sources say Ley 21.855 (DO 2026-11-23) moved it to 2027-10-15.
- **Unresolved:** formal legal confirmation for the operating entity.
- **Action:** confirm with Chilean counsel before publishing compliance dates.

---

## 2. Open questions for you

| # | Question | Why needed |
|---|---|---|
| Q1 | Who currently owns/operates `rceguard.com`, its hosting, and its Stripe account? | Determines authority to implement (C1) |
| Q2 | Is the US$99 Afternic sale report accurate, reversed, or unrelated to the current site? | Reconciles portfolio records with reality |
| Q3 | Do you want Phase Two to **preserve** current pricing and positioning exactly, or may we propose changes for your approval? | You said preserve unless explicitly approved; confirm the boundary |
| Q4 | Are changes to other MINVU registers (e.g. ITO) or other professions within scope, or a concept change requiring approval? | Determines growth path given the 117-entity ceiling |
| Q5 | Will you authorise a **test account** so promised features can be verified before they are treated as existing? | Resolves §4 of `01-product-verification.md` |
| Q6 | Where is the actual source code (local path, private repo, or supplier)? | No code exists in this workspace |
| Q7 | Can you supply the Master Prompt? | Resolves C2 |
| Q8 | Who is the data controller of record for Ley 21.719 purposes, and what is the hosting/SES/Stripe data-location posture? | Needed for compliance blueprint |
| Q9 | Is there an existing backup, monitoring, status page, or incident process? | All externally unobservable |
| Q10 | Should the forum/marketplace direction be expanded, contained, or left as-is? | It overlaps with "before you hire" and adjacent competitors |

---

## 3. Explicitly unknown (not assumed either way)

- Whether monthly nómina ingestion is automated or manual.
- Whether change history and reports are durably stored as promised.
- Whether email alerts are actually delivered and whether any subscribers exist.
- Whether SMS is wired to a provider or purely a UI preference capture.
- Whether Stripe subscriptions are live and reconciled with seats.
- Whether the chat widget has human agents or automated replies.
- Whether any tests/CI exist beyond the pricing-lock claim in `buy-modal.js`.
- Whether the site has a backup/restore procedure.
- Whether the 117 figure includes legal entities with multiple accredited reviewers (it likely does, but exact counting semantics are `UNKNOWN`).

No question above was answered by invention. All remain open until you respond or access is provided.
