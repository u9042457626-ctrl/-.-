# Project memory

## Product intent & audience

- Single-page React landing: психолог после расставания; link placed in Instagram profile header, so page must work as a universal mobile-first entry point.
- Positioning: page is exclusively about breakups («расставание») — all «развод» mentions removed (H1, SEO/meta, final block). Do not reintroduce.
- Audience: Russian-speaking (Russia-targeted) people seeking post-breakup support; sensitive context → privacy-focused copy.
- Pricing: online consultation, 60 minutes, **1 500 ₽**, money-back guarantee.
- Booking form on-site; leads flow into the existing Telegram bot → existing Telegram channel (shared with a separate divorce site for Yandex Direct, which must not be modified).
- Domain used in deliverables: `https://prostranstvo-rasstavanie.bolt.host/`.
- External links: Telegram `t.me/prostranstvo_psihologii` (profile, not bot); MAX profile URL (user-supplied, opens in new tab).

## Brand personality & voice

- Reassuring, respectful, consent-oriented (e.g., «Мы свяжемся с вами только выбранным способом…»).
- Copy avoids invented facts about specialists; community block kept without fabricated details.

## Visual design & UX direction

- Preserve existing green-and-white palette, photos, fonts; new sections styled to match.
- Brand name «Пространство психологии» + tagline «Психологическое сообщество» in sticky top menu; absent from hero.
- Section structure: hero → «Узнаёте себя?» → «Почему так трудно?» → «Чем поможет психолог?» → «Как проходит консультация?» → community block → pricing → 3-step how-to-book → final block («Онлайн · 60 минут · 1 500 ₽»).
- Price shown in hero, pricing block, final block, footer, meta/OG — keep in sync.
- All CTAs: «Записаться на консультацию»; submit buttons open booking form modal.
- **Desktop/tablet sticky header:** logo + brand text + надпись «Консультация психолога», справа **две кнопки с полными подписями — «Написать в Telegram» (plane icon) и «Написать в MAX» (message icon)**; links unchanged, open in new tab.
- **Mobile sticky header:** two compact oval messenger buttons (icon + text label **Telegram** / **MAX**) in one row with logo and brand text, right side. Site-colored, reduced font, open in new tab. Brand name on mobile stacked in two lines.
- Hero benefit icons: neat checkmarks on all breakpoints.
- Mobile sticky bottom bar (scroll): two buttons in one row — compact «Записаться на консультацию» + MAX button (dark green, message icon). Both show/hide together on scroll.
- **Footer messenger buttons:** «Написать в Telegram» (plane icon) and «Написать в MAX» (message icon) — full labels always; do not shorten. Open in new tab, one horizontal row on all breakpoints. Desktop: compact, fit-to-text widths, reduced height/padding, 12 px font, slightly smaller icons. Mobile sizing untouched. Copyright line unchanged.
- **Footer layout (desktop, user-approved):** line «Консультация психолога · 60 минут онлайн · 1 500 ₽» sits directly below «Пространство психологии», left-aligned, stacked vertically. Mobile already vertical — unchanged.
- **Form fixed order:** contact-method radio (**MAX preselected each open — user-requested, promoted over Telegram**; then Telegram, WhatsApp, Телефонный звонок), consent note, name (required), phone (required), comment (optional), submit «Отправить заявку». No personal-data checkbox.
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
- **MAX is prioritized in the product** (default contact method) — reflects user preference for MAX messenger; keep it prominent in future UI changes.
- Lessons: merge user-supplied analytics snippets with project-specific fixes rather than pasting verbatim; "remove X" may mean replace with simpler element and be breakpoint-scoped; copy-wide edits apply across all surfaces; SPA goal issues → prefer explicit `hit` over auto-pageview; honor exact supplied copy verbatim; group messengers together in UI lists. **Messengers need explicit text labels** — icon-only buttons unclear; compact oval icon+label buttons are the approved mobile pattern. **When buttons must fit one row, shrink padding/font and prevent wrapping rather than stacking.** **Do not shorten explicit user-requested labels (e.g., «Написать в MAX»).** Header brand text may be restructured/shrunk to fit. **Breakpoint-scoped sizing: desktop-only changes must not touch mobile sizing (locked). Footer paired buttons may deviate from width-split rules — desktop uses fit-to-text widths.** Footer minor layout tweaks (stacking lines) are acceptable when user-requested.

## Open questions & assumptions

- Blocked on user: Telegram bot token and channel ID (bot must be channel admin) to finish connection and send a test lead.
- **Metrika setup (user action needed):** create goal «Посещение страниц» with URL containing `/thanks` for counter 114996047. Not yet confirmed.
- Not yet verified: end-to-end Telegram delivery; Pixel firing; Metrika goals under the new counter.
- Pending offers: automatic phone input masking (+7 auto-format); official MAX brand icon (currently neutral message glyph + text label).
- Assumption: same bot/channel as the separate divorce site; no new bot/channel.
- Assumption: server-side changes (source mark, price ₽) are deployed and apply to all audiences.
- Anchor links: not yet verified whether the given domain is the user's final production URL for Yandex Direct; user was told to append hashes to their main domain if different.