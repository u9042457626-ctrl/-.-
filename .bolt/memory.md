# Project memory

## Product intent & audience

- Single-page React landing: психолог после расставания; link placed in Instagram profile header, so page must work as a universal mobile-first entry point.
- Positioning: page is exclusively about breakups («расставание») — all «развод» mentions removed (H1, SEO/meta, final block). Do not reintroduce.
- Audience: Russian-speaking (Russia-targeted) people seeking post-breakup support; sensitive context → privacy-focused copy.
- Pricing: online consultation, 60 minutes, **1 500 ₽**, money-back guarantee.
- Booking form on-site; leads flow into the existing Telegram bot → existing Telegram channel (shared with a separate divorce site for Yandex Direct, which must not be modified).
- Domain used in deliverables: `https://prostranstvo-rasstavanie.bolt.host/`.
- External MAX profile link (opens in new tab).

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
- **MAX in sticky header (desktop/tablet only):** message-icon button **with visible text label «MAX» next to the icon**, next to «Консультация психолога» text, top-right; opens MAX profile in new tab; styled to match site. Hidden on mobile — MAX is in the bottom bar there (icon-only, no label requested there).
- Hero benefit icons: neat checkmarks on all breakpoints (user replaced thematic icons).
- Mobile sticky bottom bar (scroll): two buttons in one row — compact «Записаться на консультацию» + MAX button (dark green, message icon). Both show/hide together on scroll. Desktop/tablet: single booking button.
- Form fixed order: contact-method radio (Telegram, WhatsApp, MAX; **Telegram preselected each open**), then Телефонный звонок, consent note, name (required), phone (required), comment (optional), submit «Отправить заявку». No personal-data checkbox.
- Phone field placeholder: Russian format **+7 (___) ___-__-__**; field accepts any input; auto-masking offered but not confirmed.
- Success flow redirects to `/thanks` (exact user-supplied copy) via full page reload (`window.location.href`).
- Typography: body 16 px mobile / 18 px desktop; headings sized to «Узнаёте себя?» reference.
- Card alignment site-wide: text vertically centered, left-aligned, starting after number/icon.
- **Anchor navigation:** section ids — `#symptoms`, `#reasons`, `#help`, `#consultation`, `#about`, `#price`, `#guarantee`, `#booking`; smooth scroll with sticky-header offset, works on load with hash.

## Decisions, constraints & rationale

- Framework: Vite + React; React Router for `/thanks`.
- **Yandex Metrika counter 114996047** (old 114891582 removed). Init with `defer: true` (auto-pageview off) + manual `ym(ID, 'hit', URL)` per page — deterministic goal firing for `/thanks` via full reload.
- Meta Pixel **1133814482611505** — unchanged; PageView on main and `/thanks`, custom thank-you event, price event `1 500 ₽`.
- Submissions via server-side Supabase edge function: lead stored in DB, forwarded to Telegram; bot token in server secrets only — never hardcode tokens.
- Telegram message source mark: «Источник: 2 Психолог после расставание лендинг» (changed server-side).
- Double-submit prevented (button disabled during send).
- Constraint: changes only to this universal site; separate Yandex Direct divorce site off-limits. Design/texts/form/Pixel protected — never modify without instruction.
- Lessons: merge user-supplied analytics snippets with project-specific fixes rather than pasting verbatim; counter replacement needs user-side goal reconfiguration; "remove X" may mean replace with simpler element and be breakpoint-scoped; copy-wide edits apply across all surfaces; SPA goal issues → prefer explicit `hit` over auto-pageview; phone format follows audience country; mobile layout changes can be breakpoint-scoped; honor exact supplied copy verbatim; group messengers together in UI lists; «убери иконки, поставь галочки» means uniform styled checkmarks everywhere. MAX placement follows device pattern: bottom bar on mobile, top header on desktop; user later asked for text label «MAX» on the header button — external-brand buttons may need visible text, not icon only.

## Open questions & assumptions

- Blocked on user: Telegram bot token (@BotFather) and channel ID (bot must be channel admin) to finish connection and send a test lead.
- **Metrika setup (user action needed):** create goal «Посещение страниц» with URL containing `/thanks` for counter 114996047. Not yet confirmed.
- Not yet verified: end-to-end Telegram delivery; Pixel firing; Metrika goals under the new counter.
- Pending offers: automatic phone input masking (+7 auto-format); official MAX brand icon (currently neutral message glyph + text label).
- Assumption: same bot/channel as the separate divorce site; no new bot/channel.
- Assumption: server-side changes (source mark, price ₽) are deployed and apply to all audiences.
- Anchor links: not yet verified whether the given domain is the user's final production URL for Yandex Direct; user was told to append hashes to their main domain if different.