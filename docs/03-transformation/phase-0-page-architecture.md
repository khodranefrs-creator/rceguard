# Phase 0 — Page Architecture & Inventory (2026-12-15)

Tags: `[V]` existing · `[R]` proposed.

---

## 1. Public marketing

| Route | State | Purpose |
|---|---|---|
| `/` | `[V]` exists → `[R]` redesign | Premium hero with product preview, capability narrative, how it works, trust/data source, use cases, pricing preview, FAQ, final CTA |
| `/product` | `[R]` new | Dedicated capability pages/sections: registry monitoring, deadline intelligence, change detection, history, reports, notifications, teams. Only implemented features marked Available; others Preview/Planned |
| `/pricing` | `[V]` exists → `[R]` redesign | Free / Pro / multi-record / annual / included functionality / limits / terms; reconcile with documented US$10→6.25→3.75→2.50 and annual 79/49/29/19 |
| `/docs` | `[V]` exists → `[R]` redesign | Documentation, FAQ, methodology, data sources, links to 26 versioned documents |
| `/privacy` | `[V]` exists → `[R]` redesign | Privacy posture, rights, retention, independent status |
| `/terms` | `[R]` new | Terms for the reference implementation |
| `/contact` | `[R]` new | Contact and source attribution |

## 2. Public data surfaces

| Route | State | Purpose |
|---|---|---|
| `/revisores` | `[V]` exists → `[R]` redesign | Search, filters, sorting, result count, responsive table/list, status, dates, profile links, source attribution, last-verified, empty/loading/error/stale states |
| `/revisor?id=…` | `[V]` exists → `[R]` redesign | Professional verification record: identity, classification, registration timeline, annual-update status, evidence references, source version, change history only when real |

## 3. Application preview (authenticated SaaS design, clearly labelled demo)

| Route | State | Purpose |
|---|---|---|
| `/dashboard` | `[R]` new | Sidebar + topbar; overview with monitored records, attention, upcoming deadlines, recent changes, freshness, sync status, activity, calendar, coverage — all labelled DEMO |
| `/records` | `[R]` new | Records table: name, category, status, expiry, annual update, last verified, source version, actions; search/filter/sort |
| `/changes` | `[R]` new | Change feed: what changed, record, observed date, previous/new value, source, confidence; publication vs observation dates |
| `/deadlines` | `[R]` new | Timeline and calendar with Healthy / Upcoming / Attention / Overdue (only with evidence) / Unknown / Unverified |
| `/reports`, `/notifications`, `/team`, `/settings` | `[R]` preview-only tiles | Shown as planned modules, not active routes |

No authentication is simulated. No account system is claimed.

## 4. Shared system

- Sidebar with workspace selector and user area (demo labels only).
- Topbar with search, status, environment chip (`DEMO PREVIEW`).
- Components: buttons, inputs, tables, badges, cards, tabs, dialogs, toasts, skeletons, empty/error states.
- Shared `assets/data.js` providing the single demo dataset to all pages.

## 5. Redirection / navigation map

Existing route names are preserved so no verified functionality breaks: `/`, `/revisores`, `/revisor`, `/pricing`, `/docs`, `/privacy`, `404.html`. New routes are additive with `vercel.json` rewrites.
