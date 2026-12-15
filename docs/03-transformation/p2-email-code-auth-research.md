# P2 — Passwordless Email-Code Authentication Research (Phase 3 pattern)

Tags: `[V]` verified from public observation · `[R]` recommendation · `[H]` hypothesis.
**Research and specification only. No authentication is implemented and no external service is connected.**

---

## 1. Evidence

`[V]` On 2026-12-15 the original RCE Guard sign-in page publicly displayed:
- "Inicia sesión en 1 clic — sin rellenar ningún formulario"
- Sign-in with Google / Facebook / Microsoft
- "Recibir un código por correo" — 6-digit code by email, account auto-created on first code
- Legacy email + password (minimum 8 characters) sign-up still offered

`[V]` Earlier public JS analysis of that service showed endpoints for email code request/verify and OAuth start. `[H]` End-to-end behaviour of those endpoints is unverified (no account was created).

`[R]` Treat passwordless email code as the **preferred Phase 3 pattern** for our independent implementation, subject to separate authorisation and infrastructure.

---

## 2. User experience (proposed) `[R]`

1. Visitor enters email address → "Enviar código".
2. Six-digit numeric code sent to that address; single-purpose input with autocomplete `one-time-code`.
3. Code auto-submits when 6 digits entered; explicit "Verificar" button as fallback.
4. First successful code creates the account automatically (no separate sign-up form).
5. Returning user signs in with the same flow.
6. Clear states: sending, sent, invalid code, expired code, too many attempts, resend available.
7. Accessible: labelled fields, live-region status, keyboard-only completion, no timer-only pressure.

`[R]` Password option may remain as a secondary path during migration; never present a false "one-click" claim.

---

## 3. Security considerations `[R]`

| Control | Requirement |
|---|---|
| Code entropy | 6 random digits from a CSPRNG; uniform distribution |
| Transport | HTTPS only; HSTS; no code in URL/query string |
| Storage | Store only a SHA-256 hash of the code with salt, never plaintext |
| Binding | Bind code to email + purpose + session/device fingerprint; single-use |
| Replay | Mark consumed atomically on first successful verification |
| Enumeration | Same response for known and unknown email ("if the address is registered, a code has been sent") |
| Logging | Never log codes; log request metadata only |
| Email content | Code + expiry + "we will never ask for this by phone/email reply"; link only to our own site |
| CSRF | State token on request/verify endpoints |
| Session fixation | Rotate session identifier on successful verification |

`[R]` No government-portal password or RUT is ever requested — consistent with our trust positioning.

---

## 4. Expiration and retry limits `[R]`

| Parameter | Proposed value | Rationale |
|---|---|---|
| Code lifetime | 10 minutes | Balances usability and exposure window |
| Max verification attempts | 5 per code | Then invalidate code |
| Resend cooldown | 60 seconds | Prevent mailbox flooding |
| Max resends | 3 per hour per email | Abuse control |
| Failed-attempt lockout | 15 minutes after 5 failures | Slows brute force |
| Code invalidation | On success, on expiry, on resend (supersedes previous) | Single active code |

---

## 5. Rate limiting `[R]`

- Per IP: 10 code requests / hour.
- Per email: 5 code requests / hour; 3 resends / hour.
- Per device fingerprint: 20 verification attempts / hour.
- Global: adaptive cap with exponential backoff on abuse signals.
- Return generic `429` with `Retry-After`; do not disclose which limit triggered.

---

## 6. Session management `[R]`

- Session cookie: `HttpOnly`, `Secure`, `SameSite=Lax`, 30-day idle expiry.
- Rotate session ID on authentication and privilege change.
- Server-side session store with explicit revocation.
- Device list view with "sign out elsewhere" (future UI).
- Re-authentication required for email change, seat/billing changes and data export.
- No persistent "remember me" token without separate consent and expiry.

---

## 7. Account recovery `[R]`

- Primary recovery is a new email code to the verified address.
- If address is lost: manual identity review, never automatic reset from public registry data.
- Recovery requests create an auditable case with timestamp and outcome.
- Notify the old address when email is changed.
- No security questions (guessable), no SMS fallback until consent and SMS infrastructure exist.

---

## 8. Email delivery requirements `[R]`

- Transactional provider with SPF, DKIM and DMARC aligned to our domain.
- Dedicated template: plain text + accessible HTML, no tracking pixels.
- Bounce/complaint handling; suppress hard bounces; alert operator on spike.
- Delivery SLA target and retry queue with dead-letter handling.
- No registry data or personal data in the email beyond the code and recipient address.
- Provider must be disclosed in the privacy policy before launch (Ley 21.719 readiness).

---

## 9. Open items `[H]`

- Whether magic-link sign-in is preferable to codes for this audience.
- Whether enterprise customers require SSO/SAML before passwordless rollout.
- Whether Chilean professional norms require stronger identity binding for account creation.
- Provider choice and data-transfer disclosure — requires authorised infrastructure decision.

No implementation, credential, account or external integration is authorised by this document.
