# AppForge v5 parity audit and honest limits

V5 adds complaint-driven fixes to every standalone file. See [`COMPLAINTS_TO_FIXES.md`](COMPLAINTS_TO_FIXES.md) for the app-by-app complaints → solutions table and backend limits. Declared areas now total 592 (220 core + 234 Pro + 138 v5 fixes).

## V4 layer retained

AppForge v4 keeps **one autonomous HTML file per app** in `apps/` and adds a **Pro studio** module to every file (★ Pro button / Alt+P), on top of the v3 core. Each app was audited against the real product's workflow and the missing feasible features were implemented inside the file — then boosted beyond the original with capabilities the originals paywall or do not offer free:

- **Local intelligent assistant** per app (real heuristics on your data, one-click fixes, locally generated summaries) + **optional free AI endpoint** you configure (OpenAI-compatible URL/model, key in sessionStorage only, never exported, nothing sent without your click).
- **Local automations** trigger→action executed inside the file, with logs.
- **Advanced analytics** with charts drawn locally (canvas/SVG), no tracking, no account.
- **Accessibility**: full keyboard navigation, documented shortcuts (Alt+P, Alt+1…n, Esc), aria-live, large text / high contrast / reduced motion persisted.
- **Offline/PWA**: online/offline badge, install prompt where the browser allows, standalone HTML export, rotating auto-backups (5) with restore, JSON export/import.

Declared feature areas: **454** (220 core + 234 Pro), verified per file by `tests/apps-v4.test.js` (structure, syntax of every inline script, no external dependency, no original brand, local persistence, import/export, v4 module present). Each app batch was also runtime-tested headlessly (mount, every tab rendered, real actions dispatched) during construction.

## What v4 added, app by app

| # | File | Pro studio additions (all functional, local-first) |
|---|---|---|
| 1 | `01-blocknest-notes.html` | Database board/calendar/gallery views, formula engine (concat/daysBetween/if…), page comments, Markdown import, standalone page HTML export, favourites/recents, duplicate/move subtree |
| 2 | `02-taskloop-todo.html` | Full filter language (`today & p1`, `#project`, `@label`, `overdue`…), project templates, CSV import/export, local karma/productivity, members + assignment, deadlines distinct from due dates |
| 3 | `03-linklane-links.html` | Real locally generated QR codes (PNG), video/music/email-capture link types, A/B tests with significance verdict, sensitive-content interstitial, referrer/device analytics, sanitised custom CSS |
| 4 | `04-slotbook-booking.html` | Team round-robin, group events with capacity + waitlist, ICS import conflict detection, reminder queue with drafts, no-show tracking, embed generator, routing form |
| 5 | `05-shortpath-shortener.html` | QR per link + printable QR sheet, A/B destination split, folders/tags + bulk edit, UTM campaign builder, suspicious-click filter, local API token + simulated API console |
| 6 | `06-formflow-forms.html` | Quiz mode with scoring, calculated fields, hidden fields + UTM capture, personalised thank-you pages, per-question drop-off analysis, local file upload metadata, webhook payload export |
| 7 | `07-flowboard-kanban.html` | Custom fields, when/then automation rules on the real board, card covers, local attachments metadata, archive search/restore, dashboard charts |
| 8 | `08-streakgarden-habits.html` | Morning/midday/evening routines, skip reasons, mood/energy correlation, goal milestones, local multi-profile leaderboard, week/month charts, standalone widget export |
| 9 | `09-splitfair-expenses.html` | Itemised receipt splits, multi-currency manual rates, validated payment-reminder drafts, group budget gauge, printable member statement, simplified vs pairwise debts toggle |
| 10 | `10-mailnest-newsletter.html` | Welcome automation journey queue, landing-page builder with standalone export, embed signup form generator, condition segment builder, local spam score, mobile/desktop preview, campaign comparison |
| 11 | `11-digitalshelf-products.html` | Bundles, order bump/upsell, pay-what-you-want, preorders, licence activation simulator, customer library, refund workflow, affiliate payout ledger |
| 12 | `12-recordroom-recorder.html` | Real webcam-bubble canvas composite recording, SRT import/export + captions playback, playback speeds, thumbnail frame capture, resolvable timestamped comments, Web Audio silence detection → suggested chapters |
| 13 | `13-linguaquest-language.html` | Adaptive placement test A1–C1, reading stories, speaking repetition (TTS + local mic + duration comparison), Anki-compatible vocabulary CSV, daily quests, mistake training, lesson builder |
| 14 | `14-chatcanvas-ai.html` | Model presets + temperature/top-p/max-tokens, system-prompt library with variables, image attachment preview, Markdown + standalone HTML conversation export, token/cost budget alerts, streaming Stop, local tool-call simulator |
| 15 | `15-copyforge-generator.html` | Long-form outline builder, multi-channel campaign pack, brand-voice analysis, rewrite modes, SEO keyword density, headline A/B scoring |
| 16 | `16-roomchat-realtime.html` | Local voice notes, local attachments, scheduled messages, message reminders, per-channel canvas notes, user groups, configurable retention, channel export |
| 17 | `17-triggerflow-automations.html` | Multi-step branching paths, delay steps in a real queue, local data-store tables, formatter tools, error routes + dead letters, version history with diff/restore, execution replay |
| 18 | `18-shopshelf-store.html` | Abandoned-cart recovery drafts (validated), local gift cards, labelled simulated subscriptions, review moderation, shipping zones calculator, low-stock alerts + purchase orders, conditional discount codes, customer segments |

## Honest limits (unchanged in kind)

A static file still cannot honestly provide hosted-platform parity: shared multi-user data, global public URLs, real payment capture/tax compliance, email deliverability, guaranteed native push, proprietary AI/content catalogues, planet-scale realtime. Those layers are documented with backend guides (Supabase/Vercel/Stripe/Resend/WebSocket) under your own accounts; nothing is faked — checkout and subscriptions are labelled simulations, email actions require explicit validation, AI keys are session-only and excluded from exports, recordings never upload automatically.

---


AppForge v3 gives **one autonomous HTML file per app** in `apps/`. Every file works offline after download, stores its own namespaced data, and includes dashboard/stats, search/filter/sort, CRUD, settings, import/export, guided tour, command palette (Ctrl/Cmd+K), exact workflow parity checklist, snapshots/restore, full backup, activity log, accessibility/display controls, print/PDF and an in-app Help/parity panel.

"Exactly the same level" has two layers:

1. **Product workflow parity** — the screens, data model and actions a user performs. This is implemented as deeply as a browser file allows, and several local workflows go beyond a basic clone (offline use, full export, no account, no paywall).
2. **Hosted-platform parity** — shared multi-user data, global public URLs, deliverability, payment compliance, abuse prevention, native push, proprietary AI/content catalogues and planet-scale realtime. A static file cannot honestly provide those. The backend guides explain how to add them under your own accounts; nothing is faked.

| # | Standalone file | Implemented now | Backend/service needed for |
|---|---|---|---|
| 1 | `01-blocknest-notes.html` | Nested `parent_id` pages, 14 block types, slash menu, drag/button reorder, wikilinks/backlinks, tags/properties, database table, templates, snapshots, trash, search, Markdown/CSV/JSON export | Shared workspaces, permissions, realtime co-editing, hosted AI/search, public sites |
| 2 | `02-taskloop-todo.html` | Projects/sections/labels/priorities, dates/reminders UI, RRULE recurrence incl. weekdays, subtasks/comments/activity, list/board/calendar, NL quick add, stats | Shared projects, assignment notifications, guaranteed push, calendar two-way sync |
| 3 | `03-linklane-links.html` | Multiple profiles, public hash route, drag order, themes/custom colours, scheduling, UTM, click analytics, share/embed | Clean `/username`, custom domain, cross-device click collection, commerce checkout |
| 4 | `04-slotbook-booking.html` | Event types/questions, weekly availability/breaks/overrides, buffers/minimum notice, timezones, public flow, reschedule/cancel, ICS, validated mail drafts, analytics | Calendar sync, automatic email/SMS, payments, team routing, conferencing links |
| 5 | `05-shortpath-shortener.html` | Custom codes, expiry/password gate, UTM, redirect interstitial, analytics, bulk CSV, URL safety checks | True domain HTTP 301, geo-IP, bot filtering, branded-domain DNS, cross-device analytics |
| 6 | `06-formflow-forms.html` | 14 question types, logic jumps, validation, one-question flow, partial save, responses/search, insight charts, templates, CSV/JSON | Public multi-device collection, spam defence, file uploads, payments, integrations |
| 7 | `07-flowboard-kanban.html` | Boards/lists/cards, drag + touch move, labels/members/due/checklists/comments/activity, filters, calendar/table, WIP limits, local automations, templates | Multi-user realtime, permissions, attachments storage, Power-Up marketplace |
| 8 | `08-streakgarden-habits.html` | Schedules/goals, check-ins, streaks/freezes, heatmap/backfill, reminders permission, insights, challenges, CSV | Guaranteed background/native push, wearable sync, social challenges |
| 9 | `09-splitfair-expenses.html` | Groups/currencies, equal/percent/shares/exact splits, balances, debt simplification, settle-up records, recurring, categories/charts/activity | Shared groups, receipt OCR/storage, real payment requests/transfers |
| 10 | `10-mailnest-newsletter.html` | Audiences/tags/segments, CSV dedupe, block campaigns, tokens, A/B subjects, schedule queue, validation gate, suppression/unsubscribe, event import | Real sending, domain authentication, bounces/complaints, deliverability, hosted forms |
| 11 | `11-digitalshelf-products.html` | Storefront, variants/SKU, discounts, labelled checkout simulation, orders/customers, licence expiry/limits, affiliates, analytics, webhook guide | Real checkout/tax/payouts, protected file delivery, fraud controls |
| 12 | `12-recordroom-recorder.html` | Screen/camera/mic, pause/resume, preview/level meter, IndexedDB library, trim metadata, chapters/comments, transcript import, download/share | Hosted playback links, cloud transcription/AI, team comments, retention controls |
| 13 | `13-linguaquest-language.html` | Courses/units/lessons, MCQ/typing/listening/matching/order, hearts/XP/gems/streak, leagues, SM-2 review, mistakes, charts, lesson import | Proprietary course catalogue, speech scoring, global leagues, AI conversation |
| 14 | `14-chatcanvas-ai.html` | Conversations/folders/search, safe Markdown/code copy, OpenAI-compatible SSE streaming, session-only key, local fallback, branch/regenerate, attachments, token/cost, prompts | Bundled frontier model, browsing/tools, voice, shared workspaces, provider billing |
| 15 | `15-copyforge-generator.html` | 20 templates/10 categories, brand voices, variables, 5 variants, readability/CTA/SEO scoring, history/favourites, local + optional endpoint generation | Bundled model, plagiarism/SEO databases, team approvals, publishing integrations |
| 16 | `16-roomchat-realtime.html` | Workspaces/channels/DMs, threads/reactions/pins/search/unread, presence/typing, BroadcastChannel cross-tab realtime, optional WebSocket, moderation | Hosted multi-device auth, retention/eDiscovery, calls/huddles, app marketplace |
| 17 | `17-triggerflow-automations.html` | Trigger/condition/transform/action builder, webhook test inbox, validated HTTP/mailto actions, queue/retries/logs, schedules, templates | Always-on execution, thousands of maintained connectors, OAuth vault, SLA |
| 18 | `18-shopshelf-store.html` | Storefront, variants/inventory, collections/search, cart/discounts/tax/shipping, labelled checkout simulation, orders/customers, analytics, themes, CSV | Real payments/tax/shipping rates, fraud, fulfilment, apps, hosted checkout |

## Safety defaults

- Email/newsletter actions require explicit validation and never auto-send from the file.
- Checkout is a labelled simulation; it never charges a card.
- AI/API keys are session-only where supported and excluded from exports.
- Recording starts only after browser permission and never uploads automatically.
- Demo analytics/seed data are generic and editable; imported events replace guesswork.

## Verification

```bash
node tests/apps-v3.test.js
node tests/core.test.js
```

The v3 test verifies exactly 18 standalone files, minimum depth, no external script/style dependency, local persistence, import/export, test hooks, JavaScript syntax and declared feature coverage. Each app batch was also render/core tested during construction.
