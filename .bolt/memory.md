# Project memory

## Product intent & audience

- Single-page React landing: психолог после расставания; link placed in Instagram profile header, so page must work as a universal mobile-first entry point.
- Positioning updated: page is now exclusively about breakups («расставание») — **all divorce/развод mentions removed** (H1, SEO/meta, final block). Do not reintroduce «развод» on this page.
- Audience: Russian-speaking people seeking post-breakup support; sensitive context → privacy-focused copy.
- Pricing/positioning: online consultation, 60 minutes, **50 белорусских рублей (BYN)**, money-back guarantee preserved.
- Booking form on-site; leads flow into the existing Telegram bot → existing Telegram channel (shared with a separate divorce site for Yandex Direct, which must not be modified).

## Brand personality & voice

- Reassuring, respectful, consent-oriented (e.g., «Мы свяжемся с вами только выбранным способом. Без вашего согласия звонить не будем»).
- Copy avoids invented facts about specialists; community block kept without fabricated details.

## Visual design & UX direction

- Preserve existing green-and-white palette, photos, and fonts; new sections styled to match.
- Brand name «Пространство психологии» + tagline «Психологическое сообщество» shown next to the logo in the sticky top menu; deliberately absent from the hero/first screen.
- Section structure: hero (headline + subtext + «Онлайн · 60 минут» + price + guarantee + CTA) → «Узнаёте себя?» (6 cards) → «Почему так трудно?» → «Чем поможет психолог?» (6 bullets) → «Как проходит консультация?» (4 steps) → community block → pricing → 3-step how-to-book → final block with «Онлайн · 60 минут · 50 белорусских рублей».
- Price shown in: hero, pricing block, final block, footer, and meta/OG description — keep all in sync on any price change.
- All CTAs: «Записаться на консультацию»; all submit buttons open the booking form modal.
- Header social icons: Telegram and Instagram both link to t.me/prostranstvo_psihologii (user's profile, not the bot).
- Hero benefit icons: on **mobile** replaced with simple checkmarks; original icons kept on tablet/desktop.
- Form fields in fixed order: contact-method radio — messenger group first (**Telegram, WhatsApp, MAX**), then **Телефонный звонок** last; **Telegram preselected by default on every form open**; then consent note, name (required), phone (required), comment (optional), submit «Отправить заявку».
- No personal-data consent checkbox; submission requires no extra clicks beyond required fields.
- Avoid text-heavy layout; page overload with copy is explicitly undesirable.
- Success flow redirects to dedicated `/thanks` page (exact user-supplied copy).
- Unified typography scale: body 16 px mobile / 18 px desktop; section headings sized to «Узнаёте себя?» reference.
- **Unified card alignment site-wide:** text vertically centered but left-aligned horizontally in all card blocks, starting after the number/icon — «Чем поможет психолог?» is the reference block.

## Decisions, constraints & rationale

- Framework: Vite + React; React Router for `/thanks`.
- Analytics:
  - Yandex Metrika counter **ID 114891582** in the shared template (main page + `/thanks`), with Webvisor, clickmap, ecommerce dataLayer, accurateTrackBounce, trackLinks, ssr:true, noscript fallback.
  - Meta Pixel (ID `1133814482611505`) in the same shared template — PageView on main and `/thanks`; custom thank-you event retained; not duplicated in React. Price event sends value `50 BYN`.
- Submissions via server-side function (Supabase edge function): lead stored in DB, forwarded to Telegram; bot token in server-side secrets, never exposed to browser.
- Telegram message format: source mark «Источник: Расставание» (updated — previously «Расставание / Развод»), name, phone, contact method, comment, date/time, page URL and UTM tags when present.
- Double-submit prevented (button disabled during send); no success indication on error.
- Constraint: changes apply only to this universal site; the separate Yandex Direct divorce site is off-limits (divorce copy removed here without touching that site).
- Lesson: "remove from the main page" may need clarification for site-wide elements (header) — previous removal was scoped to hero only. Alignment/styling requests should be applied consistently across all analogous blocks.
- Lesson: "remove X" may mean "replace with a simpler element" (icons → checkmarks) and can be scoped to a breakpoint (mobile only) — keep original version on other breakpoints.
- Lesson: copy-topic requests (e.g., removing a theme like «развод») apply across all surfaces: headings, SEO/meta/OG descriptions, final block, and server-side Telegram notification.
- Pattern: honor exact supplied copy/code verbatim; avoid touching sizes/styling unless told. User supplies analytics snippets directly — install them as given in the shared template.
- Ordering principle: group messengers together in UI lists (MAX belongs with Telegram/WhatsApp, before phone call option).

## Open questions & assumptions

- Blocked on user: Telegram bot token (@BotFather) and channel ID (bot must be channel admin) — needed to finish connection and send a test lead.
- Not yet verified: end-to-end delivery of a test message to the channel; Pixel firing correctly; Yandex Metrika counter working (owner should verify visits in Metrika dashboard).
- Assumption: same bot/channel as the separate divorce site; no new bot/channel to be created. Metrika counter 114891582 is intended for this site only (separate from the divorce site's setup).
- Assumption: pricing in BYN applies to all audiences (page previously showed USD).
- Assumption: Telegram notification source mark change is deployed on the server edge function (assistant reported applied).