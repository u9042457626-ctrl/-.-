# Project memory

## Product intent & audience

- Site: psychological help after breakup/divorce; single-page React landing with green-and-white design.
- Booking form on-site (replaced direct Telegram-bot links); leads flow into the existing Telegram bot → existing Telegram channel (shared with a separate divorce site, which must not be modified).
- Audience: Russian-speaking people seeking post-breakup support; sensitive context → privacy-focused copy.

## Brand personality & voice

- Reassuring, respectful, consent-oriented (e.g., «Мы свяжемся с вами только выбранным способом. Без вашего согласия звонить не будем»).

## Visual design & UX direction

- Preserve existing green-and-white palette; form styled to match.
- Form fields in fixed order: contact-method radio (MAX, Telegram, WhatsApp, Телефонный звонок; none preselected), consent note, name (required), phone (required), comment (optional), submit button «Отправить заявку».
- No personal-data consent checkbox in the form — user explicitly removed it (2025 update); submission requires no extra clicks beyond required fields.
- Mobile-first adaptation required.
- Success flow redirects to dedicated `/thanks` thank-you page (exact copy supplied by user); page fires ad-conversion events (Meta Pixel custom event) and preserves UTM params in URL for conversion tracking.

## Decisions, constraints & rationale

- Framework: Vite + React; React Router added for `/thanks` route.
- All submit buttons open the booking form modal.
- Submissions handled via secure server-side function (Supabase edge function): lead stored in DB table, then forwarded to Telegram; bot token kept in server-side secrets, never exposed to browser.
- Telegram message uses exact user-specified format: source mark «Расставание / Развод», name, phone, contact method, comment, date/time, plus page URL and UTM tags when present.
- Idempotency: double-submit prevented (button disabled during send); no success indication on error.
- Consent checkbox removed per user request; everything else (fields, design, Telegram sending, thanks page) unchanged.

## Open questions & assumptions

- Blocked on user: existing Telegram bot token (from @BotFather) and channel ID (bot must be channel admin with post permission) — needed to finish connection and send a test lead.
- Not yet verified: end-to-end delivery of a test message to the channel after credentials arrive.
- Assumption: same bot/channel as the separate divorce site; no new bot/channel to be created.