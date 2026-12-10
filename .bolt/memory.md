# Project memory

## Product intent & audience

- Single-page React landing: психолог после расставания; link placed in Instagram profile header, so page must work as a universal mobile-first entry point.
- Positioning: page is exclusively about breakups («расставание») — all «развод» mentions removed (H1, SEO/meta, final block, server-side source mark). Do not reintroduce.
- Audience: Russian-speaking people seeking post-breakup support; sensitive context → privacy-focused copy.
- Pricing: online consultation, 60 minutes, **50 белорусских рублей (BYN)**, money-back guarantee.
- Booking form on-site; leads flow into the existing Telegram bot → existing Telegram channel (shared with a separate divorce site for Yandex Direct, which must not be modified).
- Domain used in deliverables: `https://prostranstvo-rasstavanie.bolt.host/`.

## Brand personality & voice

- Reassuring, respectful, consent-oriented (e.g., «Мы свяжемся с вами только выбранным способом…»).
- Copy avoids invented facts about specialists; community block kept without fabricated details.

## Visual design & UX direction

- Preserve existing green-and-white palette, photos, fonts; new sections styled to match.
- Brand name «Пространство психологии» + tagline «Психологическое сообщество» in sticky top menu; absent from hero.
- Section structure: hero → «Узнаёте себя?» → «Почему так трудно?» → «Чем поможет психолог?» → «Как проходит консультация?» → community block → pricing → 3-step how-to-book → final block («Онлайн · 60 минут · 50 белорусских рублей»).
- Price shown in hero, pricing block, final block, footer, meta/OG — keep in sync.
- All CTAs: «Записаться на консультацию»; submit buttons open booking form modal.
- Header social icons (Telegram, Instagram) → t.me/prostranstvo_psihologii (profile, not bot).
- Hero benefit icons: checkmarks on mobile, original icons on tablet/desktop.
- Form fixed order: contact-method radio (Telegram, WhatsApp, MAX; **Telegram preselected each open**), then Телефонный звонок, consent note, name (required), phone (required), comment (optional), submit «Отправить заявку». No personal-data checkbox.
- Success flow redirects to `/thanks` (exact user-supplied copy).
- Typography: body 16 px mobile / 18 px desktop; headings sized to «Узнаёте себя?» reference.
- Card alignment site-wide: text vertically centered, left-aligned, starting after number/icon («Чем поможет психолог?» is reference).
- **Anchor navigation (new):** all 8 sections carry ids — `#symptoms` (Узнаёте себя?), `#reasons` (Причины переживаний / «Почему так трудно?»), `#help`, `#consultation`, `#about`, `#price`, `#guarantee` (guarantee in pricing area), `#booking` (how-to-book). Smooth scroll implemented; sticky header offset handled so headings aren't covered; works for both initial load with hash and in-page navigation; no design/text changes.

## Decisions, constraints & rationale

- Framework: Vite + React; React Router for `/thanks`.
- Analytics in shared template (main + `/thanks`), installed verbatim as supplied:
  - Yandex Metrika **ID 114891582** (Webvisor, clickmap, ecommerce dataLayer, accurateTrackBounce, trackLinks, ssr:true, noscript).
  - Meta Pixel **1133814482611505** — PageView on main and `/thanks`; custom thank-you event; price event value `50 BYN`.
- Submissions via server-side Supabase edge function: lead stored in DB, forwarded to Telegram; bot token in server secrets only.
- Telegram message format: source mark «Источник: Расставание», name, phone, contact method, comment, date/time, URL + UTM when present.
- Double-submit prevented (button disabled during send).
- Constraint: changes only to this universal site; separate Yandex Direct divorce site off-limits.
- New decision: anchor IDs added for Yandex Direct быстрые ссылки, per explicit user list; requirement to not touch design/texts/structure/forms/Metrika — anchors are the only structural change.
- Lesson: "remove X" can mean replace with a simpler element and may be breakpoint-scoped (icons → mobile checkmarks).
- Lesson: copy-topic edits (e.g., «развод») apply across all surfaces: headings, SEO/meta/OG, final block, server-side Telegram notification.
- Lesson: alignment/styling requests should be applied consistently across all analogous blocks; site-wide element changes need scope clarification.
- Pattern: honor exact supplied copy/code verbatim; don't alter sizes/styling unless told.
- Ordering principle: group messengers together in UI lists (MAX with Telegram/WhatsApp, before phone call).

## Open questions & assumptions

- Blocked on user: Telegram bot token (@BotFather) and channel ID (bot must be channel admin) to finish connection and send a test lead.
- Not yet verified: end-to-end test message delivery; Pixel firing; Metrika counter working (owner should verify in dashboard).
- Assumption: same bot/channel as the separate divorce site; no new bot/channel. Metrika counter 114891582 is for this site only.
- Assumption: BYN pricing applies to all audiences (page previously showed USD).
- Assumption: server-side Telegram source mark change is deployed (assistant reported applied).
- Anchor links: not yet verified whether the domain given in deliverables is the user's final production URL for Yandex Direct; user was told to append hashes to their main domain if different.