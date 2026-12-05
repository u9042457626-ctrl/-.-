# Project memory

## Product intent & audience

- Single-page React landing: psychological help after breakup/divorce; link placed in Instagram profile header, so page must work as a universal mobile-first entry point.
- Audience: Russian-speaking people seeking post-breakup support; sensitive context → privacy-focused copy.
- Pricing/positioning: online consultation, 60 minutes, $19, money-back guarantee (existing terms preserved).
- Booking form on-site (replaced direct Telegram-bot links); leads flow into the existing Telegram bot → existing Telegram channel (shared with a separate divorce site for Yandex Direct, which must not be modified).

## Brand personality & voice

- Reassuring, respectful, consent-oriented (e.g., «Мы свяжемся с вами только выбранным способом. Без вашего согласия звонить не будем»).
- Copy avoids invented facts about specialists; community block kept without fabricated details.

## Visual design & UX direction

- Preserve existing green-and-white palette, photos, and fonts; new sections styled to match.
- Section structure (per latest ТЗ, implemented): hero (headline + subtext + «Онлайн · 60 минут» + price + guarantee + CTA, existing photo kept) → «Узнаёте себя?» (6 cards + supporting line) → «Почему так трудно?» (compact text only, no cards) → «Чем поможет психолог?» (6 bullets) → «Как проходит консультация?» (4 steps + no-prep reassurance) → community block → pricing → 3-step how-to-book → final block with «Онлайн · 60 минут · 19 $».
- All CTAs: «Записаться на консультацию»; all submit buttons open the booking form modal.
- Header social icons: Telegram icon links to t.me/prostranstvo_psihologii (user's Telegram profile, not the bot); both Telegram and Instagram icons point to the same profile.
- Form fields in fixed order: contact-method radio (MAX, Telegram, WhatsApp, Телефонный звонок; none preselected), consent note, name (required), phone (required), comment (optional), submit button «Отправить заявку».
- No personal-data consent checkbox — user explicitly removed it; submission requires no extra clicks beyond required fields.
- Avoid text-heavy layout; page overload with copy is explicitly undesirable.
- Success flow redirects to dedicated `/thanks` page (exact user-supplied copy); fires Meta Pixel custom event and preserves UTM params in URL for conversion tracking.

## Decisions, constraints & rationale

- Framework: Vite + React; React Router for `/thanks`.
- Submissions via secure server-side function (Supabase edge function): lead stored in DB table, then forwarded to Telegram; bot token in server-side secrets, never exposed to browser.
- Telegram message format: source mark «Расставание / Развод», name, phone, contact method, comment, date/time, plus page URL and UTM tags when present.
- Idempotency: double-submit prevented (button disabled during send); no success indication on error.
- Full copy rewrite completed per latest ТЗ (all sections updated, old copy replaced, build verified). Telegram integration, form, thanks page, analytics, site address all intentionally unchanged.
- Constraint: changes apply only to this universal site; the separate Yandex Direct divorce site is off-limits.

## Open questions & assumptions

- Blocked on user: Telegram bot token (@BotFather) and channel ID (bot must be channel admin with post permission) — needed to finish connection and send a test lead.
- Not yet verified: end-to-end delivery of a test message to the channel after credentials arrive.
- Assumption: same bot/channel as the separate divorce site; no new bot/channel to be created.