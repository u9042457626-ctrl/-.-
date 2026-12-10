# Project memory

## Product intent & audience

- Single-page React landing: психолог после расставания; link placed in Instagram profile header, so page must work as a universal mobile-first entry point.
- Positioning: page is exclusively about breakups («расставание») — all «развод» mentions removed (H1, SEO/meta, final block, server-side source mark). Do not reintroduce.
- Audience: Russian-speaking people seeking post-breakup support; sensitive context → privacy-focused copy.
- Pricing: online consultation, 60 minutes, **1 500 ₽** (changed from 50 BYN in all surfaces), money-back guarantee.
- Booking form on-site; leads flow into the existing Telegram bot → existing Telegram channel (shared with a separate divorce site for Yandex Direct, which must not be modified).
- Domain used in deliverables: `https://prostranstvo-rasstavanie.bolt.host/`.

## Brand personality & voice

- Reassuring, respectful, consent-oriented (e.g., «Мы свяжемся с вами только выбранным способом…»).
- Copy avoids invented facts about specialists; community block kept without fabricated details.

## Visual design & UX direction

- Preserve existing green-and-white palette, photos, fonts; new sections styled to match.
- Brand name «Пространство психологии» + tagline «Психологическое сообщество» in sticky top menu; absent from hero.
- Section structure: hero → «Узнаёте себя?» → «Почему так трудно?» → «Чем поможет психолог?» → «Как проходит консультация?» → community block → pricing → 3-step how-to-book → final block («Онлайн · 60 минут · 1 500 ₽»).
- Price shown in hero, pricing block, final block, footer, meta/OG — keep in sync.
- All CTAs: «Записаться на консультацию»; submit buttons open booking form modal.
- Header social icons (Telegram, Instagram) → t.me/prostranstvo_psihologii (profile, not bot).
- Hero benefit icons: checkmarks on mobile, original icons on tablet/desktop.
- Form fixed order: contact-method radio (Telegram, WhatsApp, MAX; **Telegram preselected each open**), then Телефонный звонок, consent note, name (required), phone (required), comment (optional), submit «Отправить заявку». No personal-data checkbox.
- Phone field placeholder is **Russian format: +7 (___) ___-__-__** (replaced the old +375 template); field still accepts any input — formatting is left to the visitor. Offered auto-masking (auto-insert brackets/spaces as user types) — not yet requested/confirmed.
- Success flow redirects to `/thanks` (exact user-supplied copy) via full page reload (`window.location.href`).
- Typography: body 16 px mobile / 18 px desktop; headings sized to «Узнаёте себя?» reference.
- Card alignment site-wide: text vertically centered, left-aligned, starting after number/icon («Чем поможет психолог?» is reference).
- **Anchor navigation:** all 8 sections carry ids — `#symptoms` (Узнаёте себя?), `#reasons`, `#help`, `#consultation`, `#about`, `#price`, `#guarantee`, `#booking`. Smooth scroll implemented; sticky header offset handled; works for initial load with hash and in-page navigation.

## Decisions, constraints & rationale

- Framework: Vite + React; React Router for `/thanks`.
- **Yandex Metrika (ID 114891582) — reworked for reliable goal tracking (user-reported: /thanks goal not firing):**
  - Init changed to `defer: true` — auto pageview disabled, no duplicates, single initialization in shared template (main + `/thanks`).
  - Dedicated helper sends `ym(ID, 'hit', URL)` manually per page load: main page on load, `/thanks` explicitly sends hit with `/thanks` — official Metrika SPA pattern.
  - Note: `/thanks` is reached via full reload, not SPA transition, so goal failure was likely due to unreliable auto-pageview / script timing; manual `hit` makes it deterministic.
- Meta Pixel **1133814482611505** — unchanged; PageView on main and `/thanks`, custom thank-you event, price event `1 500 ₽`.
- Submissions via server-side Supabase edge function: lead stored in DB, forwarded to Telegram; bot token in server secrets only.
- Telegram message format: source mark «Источник: Расставание», name, phone, contact method, comment, date/time, URL + UTM when present.
- Double-submit prevented (button disabled during send).
- Constraint: changes only to this universal site; separate Yandex Direct divorce site off-limits. Metrika/design/texts/form/Pixel are protected — never modify without instruction.
- Anchors added for Yandex Direct быстрые ссылки per explicit user list; anchors were the only structural change.
- Lesson: "remove X" can mean replace with a simpler element and may be breakpoint-scoped (icons → mobile checkmarks).
- Lesson: copy-wide edits (topic, price) apply across all surfaces: visible text, SEO/meta/OG, final block, footer, analytics events.
- Lesson: alignment/styling requests should be applied consistently across all analogous blocks; site-wide element changes need scope clarification.
- Lesson: analytics goal issues in SPA → check whether navigation is full reload vs client-side; prefer explicit `hit` over auto-pageview for deterministic goal firing.
- Lesson: localization details (phone format) follow the audience's country — placeholder changed from +375 to +7 when user said landing targets Russia.
- Pattern: honor exact supplied copy/code verbatim; don't alter sizes/styling unless told.
- Ordering principle: group messengers together in UI lists (MAX with Telegram/WhatsApp, before phone call).

## Open questions & assumptions

- Blocked on user: Telegram bot token (@BotFather) and channel ID (bot must be channel admin) to finish connection and send a test lead.
- **Metrika goal configuration (user action needed):** goal in Metrika UI must be type «Посещение страниц» with URL containing `/thanks`; if it's a «JavaScript-событие» goal, user must reconfigure. Verification: open site with `?_ym_debug=2`, check console for `/thanks` hit. Not yet confirmed by user.
- Not yet verified: end-to-end test message delivery; Pixel firing; Metrika goals after the hit-based fix.
- Pending offer: automatic phone input masking (+7 template with auto-formatting) — awaiting user decision.
- Assumption: same bot/channel as the separate divorce site; no new bot/channel. Metrika counter 114891582 is for this site only.
- Assumption: server-side Telegram source mark change is deployed (assistant reported applied).
- Assumption: BYN→₽ price change applies to all audiences; no currency clarification requested.
- Anchor links: not yet verified whether the domain given in deliverables is the user's final production URL for Yandex Direct; user was told to append hashes to their main domain if different.