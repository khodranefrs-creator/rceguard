# P1 — Brand Mark Decision (2026-12-15)

Tags: `[V]` verified · `[R]` decision/recommendation.

---

## 1. Constraint

`[V]` Our former concept mark used twin shields plus a clock, structurally close to the original service's official `/logo-jumelles.svg`. `[R]` Retire it. No twin shields, clock arcs, shield silhouettes, red dots or close variations. New mark must be geometric, memorable at 16px, and compatible with navy `#0A1120` / teal `#0E9387`.

---

## 2. Concepts explored

| Concept | File | Construction | Strengths | Weaknesses |
|---|---|---|---|---|
| **A — Verification Matrix** | `assets/brand-concept-a-matrix.svg` | 2×2 tile grid, three navy tiles, one teal tile with a white check | Clear "verified" semantic; simple geometry | Check glyph degrades at favicon size; resembles generic checklist apps |
| **B — Monitoring Signal** | `assets/brand-concept-b-signal.svg` | Three ascending bars, teal latest bar, dotted trend line | Strong "monitoring / timeline" story; very simple | Reads as a generic analytics chart; less ownable |
| **C — Trace Seal** | `assets/brand-concept-c-trace-seal.svg` | Navy hexagon, teal diamond, white centre square | Distinct silhouette; precise, instrument-like; excellent small-size legibility; no shield/clock | Needs refinement for final contrast |

---

## 3. Selected direction

`[R]` **Concept C — Trace Seal**, refined as `assets/brand-mark.svg`: navy hexagonal frame, white inner field, teal diamond, white centre square.

Rationale:
1. Distinct from the original twin-shield/clock composition at both silhouette and semantic level `[V]`.
2. Reads clearly at 16px favicon size and at 30px navigation size `[R]` — verified in browser after implementation.
3. Communicates structured verification and precision without claiming official or government status `[R]`.
4. Uses only our existing navy/teal tokens; no new palette `[V]`.
5. Works as favicon, wordmark companion, dashboard icon and future app icon without modification `[R]`.

Concepts A and B are retained as historical exploration files, not deployed. The retired `assets/identity-mark-concept.svg` remains in the repository for history but is no longer referenced by any page.

---

## 4. Implementation

- All 13 HTML pages now reference `/assets/brand-mark.svg` for both `<link rel="icon">` and the header/footer wordmark.
- No CSS changes required; the existing `.brand img` sizing (30px header, 42px footer preview) applies.
- No proprietary asset from the original service was copied.

---

## 5. Verification

Browser checks at favicon, desktop and mobile sizes; console errors; navigation smoke test; screenshots recorded in the final P1–P6 report.
