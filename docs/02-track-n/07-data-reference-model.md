# 07 — Data Reference Model (Track N — independent logical design)

Tags: `[V]` observed JSON fields · `[R]` independent design · `[A]` assumption.
**Logical model only. No physical schema, migration, or database was created or altered.**

---

## 1. Design rules `[V]+[R]`

1. **Snapshots are immutable.** Each edition is a versioned fact.
2. **Current state is derived**, never authored by users.
3. **Events are append-only** — they are the product's evidence asset `[V]` "every change detected, dated and kept".
4. **User-entered dates never drive clocks** `[V]`.
5. **Minimise personal data** per the published privacy policy `[V]`.

---

## 2. Entity relationship overview

```
REGISTRY_SNAPSHOT ──< ENTITY_VERSION ──> ENTITY_CURRENT
        │                   │
        └──< CHANGE_EVENT >─┘
                            │
CLOCK_STATE (derived) ──────┤
                            │
USER ──< MONITORING >── ENTITY_CURRENT
  │        │
  │        └──< ALERT_EVENT >──< NOTIFICATION_ATTEMPT
  ├──< SUBSCRIPTION >──< SEAT
  ├──< REPORT
  ├──< CONSENT
  ├──< DSAR_CASE
  └──< AUDIT_LOG
LOOKUP_LOG (anonymous)
```

---

## 3. Core tables (logical)

### registry_snapshot
| Field | Type | Note |
|---|---|---|
| snapshot_id | UUID PK | |
| edition_label | text | "diciembre 2026" `[V]` |
| edition_date | date | MINVU "actualizado al" date |
| source_url | text | Public PDF URL |
| checksum | text | Integrity |
| fetched_at | timestamp | |
| parse_status | enum | ok / failed / drift |
| entity_count | int | Reconciliation against published count |

### entity_version
| Field | Type | Note |
|---|---|---|
| version_id | UUID PK | |
| snapshot_id | FK | |
| entity_id | text | Slug from name+region `[V]` |
| legal_name | text | |
| reviewer_type / code | text | PN / PJ `[V]` |
| specialty / category | text | |
| region | text | |
| exp_date | date | From nómina `[V]` |
| license_status | text | `VIGENTE` / flag `[V]` |
| accredited | text | For legal entities |
| email_on_file | bool | Server-only flag `[V]` |
| raw_payload | jsonb | Full parsed record |

### entity_current
Denormalised read model: all fields from `entity_version` for the latest valid snapshot, plus `clock_state`. Never user-editable.

### change_event
| Field | Note |
|---|---|
| event_id, entity_id, edition, detected_at | |
| change_type | renewed / renamed / status_changed / disappeared / july_flag / category_changed |
| before_json, after_json | Dated evidence |
| idempotency_key | unique(user-independent) |

### clock_state (derived, recomputable)
| Field | Note |
|---|---|
| entity_id, as_of_date | |
| days_to_exp | `[V]` observed |
| clock_status | due_12 / due_6 / due_3 / due_1 / expired — `[V]` observed `due_12`, `due_1` |
| july_year, july_status, missed_year | `[V]` observed `overdue`, `missedYear=2026` |
| july_window_start / end, days_to_window | `[V]` |
| flags | e.g. `renewal_window_open` `[V]` |

### user
`user_id`, `full_name`, `email`, `password_hash` (salted KDF `[V]`), `organization?`, `postal_address?`, `phone?`, `alert_preference` (email/sms/both `[V]`), `view_mode`, `created_at`, `deleted_at`.

### subscription / seat
`subscription_id`, `user_id`, `stripe_customer_id`, `stripe_subscription_id` `[V]`, `plan_status`, `seats`, `period`, `renewal_at`, `quantity_source` (page/member zone `[V]`). Seats have add/remove dates; history retained `[V]`.

### monitoring
`user_id`, `entity_id`, `added_at`, `removed_at` (nullable), `seat_id`.

### alert_event / notification_attempt
`event_id`, `user_id`, `entity_id`, `trigger`, `edition`, `idempotency_key` (unique), `created_at`; attempts record channel, provider message id, status, retries, bounce/complaint.

### report
`report_id`, `user_id`, `entity_id`, `kind` (full/blurred `[V]`), `period`, `object_key`, `opt_in_source`, `created_at`, `retention_until`.

### consent
`consent_id`, `user_id`, `channel`, `granted`, `timestamp`, `source_text_version`. Required before SMS `[R]`.

### lookup_log
`id`, `identifier`, `hit`, `timestamp` — exactly the fields stated in the privacy policy `[V]`; define retention `[R]`.

### dsar_case / audit_log
DSAR: received date, 30-day deadline, type, outcome, operator. Audit: actor, action, subject, timestamp, reason.

---

## 4. State machines `[R]` (derived from verified states)

### Clock status
```
active ──► due_12 ──► due_6 ──► due_3 ──► due_1 ──► expired ──► (renewal detected) ──► active
```
Transitions computed from `exp_date` and today; no manual override.

### July status
```
upcoming ──► window_open ──► (update recorded) ──► complied
                    └──► overdue (missedYear recorded) ──► suspended_until_complied
```
Observed `overdue` with `missedYear=2026` `[V]`.

### Subscription
```
free ──► checkout_started ──► active_monthly|active_annual ──► past_due ──► canceled
                                   └──► (history retained forever) `[V]`
```

### Alert event
```
pending ──► queued ──► sent ──► delivered
                 └──► failed ──► retry ──► dead_letter
```

---

## 5. Retention schedule (proposed; requires counsel) `[R]`

| Data | Proposed retention | Basis |
|---|---|---|
| registry_snapshot / entity_version | Indefinite (public facts) | Provenance |
| change_event | Indefinite | "nothing is ever lost" `[V]` |
| clock_state | Recomputable; cache 400 days | Derived |
| user account | While active + 30-day DSAR window | Service |
| lookup_log | 12 months `[A]` | Define explicitly; currently undisclosed `[V]` |
| report | While subscription active + retained history promise `[V]` | Reconcile with law |
| consent | Duration of consent + evidence period | Compliance |
| audit_log / DSAR | 5 years `[A]` | Defence |
| notification_attempt | 12 months `[A]` | Deliverability debugging |

`[R]` Publish this schedule on the website before Ley 21.719 takes effect.

---

## 6. Data quality invariants `[R]`

1. `entity_current` must reference the latest `ok` snapshot.
2. `clock_state` must be recomputable from `exp_date` + `as_of_date` alone.
3. No clock may depend on a user-supplied date.
4. `change_event.idempotency_key` unique — prevents duplicate alerts.
5. Counts in `registry_snapshot` must match a manual count of the published nómina at least monthly.
6. No reviewer phone stored; reviewer email server-only `[V]`.
7. No card data in any table `[V]`.
