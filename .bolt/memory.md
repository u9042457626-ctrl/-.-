# Project memory

## Product intent & audience

- Single-page React landing: психолог после расставания; link placed in Instagram profile header, so page must work as a universal mobile-first entry point.
- Positioning: page is exclusively about breakups («расставание») — all «развод» mentions removed (H1, SEO/meta, final block, server-side source mark). Do not reintroduce.
- Audience: Russian-speaking (Russia-targeted) people seeking post-breakup support; sensitive context → privacy-focused copy.
- Pricing: online consultation, 60 minutes, **1 500 ₽**, money-back guarantee.
- Booking form on-site; leads flow into the existing Telegram bot → existing Telegram channel (shared with a separate divorce site for Yandex Direct, which must not be modified).
- Domain used in deliverables: `https://prostranstvo-rasstavanie.bolt.host/`.
- External MAX profile link: `https://max.ru/u/f9LHodD0cOIKokIuWjhsXc-0eFyenee1irAqLiCcWJU3FF1zKLVIGgjhuHE` (opens in new tab; used in mobile bottom bar).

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
- **Mobile sticky bottom bar (scroll): two buttons in one row** — compact «Записаться на консультацию» (reduced font/padding, takes main width) + **MAX button** (dark green, message icon, → MAX URL). Both show/hide together on scroll. Desktop/tablet: single booking button as before, no MAX. MAX icon is a neutral message glyph (no official icon available); user may supply brand image.
- Form fixed order: contact-method radio (Telegram, WhatsApp, MAX; **Telegram preselected each open**), then Телефонный звонок, consent note, name (required), phone (required), comment (optional), submit «Отправить заявку». No personal-data checkbox.
- Phone field placeholder: Russian format **+7 (___) ___-__-__**; field accepts any input; auto-masking offered but not confirmed.
- Success flow redirects to `/thanks` (exact user-supplied copy) via full page reload (`window.location.href`).
- Typography: body 16 px mobile / 18 px desktop; headings sized to «Узнаёте себя?» reference.
- Card alignment site-wide: text vertically centered, left-aligned, starting after number/icon.
- **Anchor navigation:** section ids — `#symptoms`, `#reasons`, `#help`, `#consultation`, `#about`, `#price`, `#guarantee`, `#booking`; smooth scroll with sticky-header offset, works on load with hash.

## Decisions, constraints & rationale

- Framework: Vite + React; React Router for `/thanks`.
- **Yandex Metrika — counter replaced (new ID 114996047, old 114891582 fully removed).** Init with `defer: true` (auto-pageview off) + manual `ym(ID, 'hit', URL)` per page — deterministic goal firing for `/thanks` reached via full reload.
- Meta Pixel **1133814482611505** — unchanged; PageView on main and `/thanks`, custom thank-you event, price event `1 500 ₽`.
- Submissions via server-side Supabase edge function: lead stored in DB, forwarded to Telegram; bot token in server secrets only.
- Telegram message format: source mark «Источник: Расставание», name, phone, contact method, comment, date/time, URL + UTM when present.
- Double-submit prevented (button disabled during send).
- Constraint: changes only to this universal site; separate Yandex Direct divorce site off-limits. Design/texts/form/Pixel protected — never modify without instruction.
- Lesson: when user supplies an external snippet (counter), merge it with project-specific fixes already in place (defer/manual hit) rather than pasting verbatim — and explain the deviation.
- Lesson: counter replacement requires user-side reconfiguration in the analytics UI (goals don't carry over between counter IDs).
- Lesson: "remove X" can mean replace with a simpler element and may be breakpoint-scoped.
- Lesson: copy-wide edits (topic, price) apply across all surfaces: visible text, SEO/meta/OG, final block, footer, analytics events.
- Lesson: analytics goal issues in SPA → check full reload vs client-side navigation; prefer explicit `hit` over auto-pageview.
- Lesson: localization details (phone format) follow audience's country.
- Lesson: mobile layout changes can be breakpoint-scoped; desktop defaults preserved unless told otherwise.
- Pattern: honor exact supplied copy verbatim; don't alter styling unless told.
- Ordering principle: group messengers together in UI lists (MAX with Telegram/WhatsApp, before phone call).

## Open questions & assumptions

- Blocked on user: Telegram bot token (@BotFather) and channel ID (bot must be channel admin) to finish connection and send a test lead.
- **New counter setup (user action needed):** in Metrika UI for 114996047, create goal type «Посещение страниц» with URL containing `/thanks`. Not yet confirmed.
- Not yet verified: end-to-end Telegram delivery; Pixel firing; Metrika goals under the new counter.
- Pending offer: automatic phone input masking (+7 auto-format) — awaiting user decision.
- Pending offer: replace neutral MAX icon with official brand image if user supplies one — awaiting reply.
- Assumption: same bot/channel as the separate divorce site; no new bot/channel.
- Assumption: server-side Telegram source mark change is deployed; BYN→₽ price change applies to all audiences.
- Anchor links: not yet verified whether the given domain is the user's final production URL for Yandex Direct; user was told to append hashes to their main domain if different.