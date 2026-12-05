# Project memory

## Product intent & audience

- Site: psychological help after breakup/divorce; single-page React landing with green-and-white design.
- Goal of current iteration: replace direct-to-Telegram-bot links on all «Записаться на консультацию» buttons with an on-site booking form; leads flow into the existing Telegram bot → existing Telegram channel (shared with a separate divorce site, which must not be modified).
- Audience: Russian-speaking people seeking post-breakup support; sensitive context → privacy-focused copy.

## Brand personality & voice

- Reassuring, respectful, consent-oriented (e.g., «Мы свяжемся с вами только выбранным способом. Без вашего согласия звонить не будем»).

## Visual design & UX direction

- Preserve existing green-and-white palette; form styled to match.
- Form fields in fixed order: contact-method radio (MAX, Telegram, WhatsApp, Телефонный звонок; none preselected; client selects one), consent note, name (required), phone (required), comment (optional), personal-data consent checkbox, submit button «Отправить заявку».
- Mobile-first adaptation required.
- Success flow redirects to dedicated `/thanks` thank-you page (exact copy supplied by user); page fires ad-conversion events (Meta Pixel custom event) and preserves UTM params in URL for conversion tracking.

## Decisions, constraints & rationale

- Framework: Vite + React; React Router added for `/thanks` route.
- All submit buttons changed from Telegram bot links to opening the booking form modal.
- Submissions handled via secure server-side function (Supabase edge function): lead stored in DB table, then forwarded to Telegram; bot token kept in server-side secrets, never exposed to browser.
- Telegram message uses exact user-specified format: source mark «Расставание / Развод», name, phone, contact method, comment, date/time, plus page URL and UTM tags when present.
- Idempotency: double-submit prevented (button disabled during send); no success indication on error.
- Only the booking form/thank-you flow was changed; rest of the landing untouched.

## Open questions & assumptions

- Blocked on user: existing Telegram bot token (from @BotFather) and channel ID (bot must be channel admin with post permission) — needed to finish connection and send a test lead.
- Not yet verified: end-to-end delivery of a test message to the channel after credentials arrive.
- Assumption: same bot/channel as the separate divorce site; no new bot/channel to be created.