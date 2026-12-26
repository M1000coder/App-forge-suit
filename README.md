# AppForge Suite v5

![AppForge Suite hero](assets/hero.svg)

![Illustration of the AppForge Suite home launcher](assets/preview-home.svg)

**18 original local-first apps, each as one autonomous HTML file — complaint-fixed and boosted beyond the originals.** V5 researched recurring public complaints in every category and implemented feasible corrections in each file: no paywall/account/ads, complete checksum export, validated import, snapshots/undo, offline status, accessibility and performance tools, plus app-specific fixes documented in [`docs/COMPLAINTS_TO_FIXES.md`](docs/COMPLAINTS_TO_FIXES.md). The v4 Pro studio remains (★ Pro / Alt+P), alongside the new v5 fixes panel. 592 declared feature areas in total (220 core + 234 Pro + 138 complaint fixes), verified file by file. Notes, tasks, link pages, booking, URL shortening, forms, kanban, habits, shared expenses, newsletters, digital products, screen recording, language lessons, AI chat, copy generation, realtime chat, automations and a shop — running offline in the browser with no account, no payment and no build step. `index.html` is the launcher; `suite.html` keeps the combined interface.

> AppForge is an original implementation of common product workflows. It is not affiliated with Notion, Todoist, Linktree, Calendly, Bitly, Typeform, Trello, Streaks, Splitwise, Mailchimp, Gumroad, Loom, Duolingo, ChatGPT, Jasper, Slack, Zapier or Shopify, and uses none of their code, branding or assets.

## Run it

Open `index.html` and choose an app, open any file in `apps/` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Screen recording, notifications and some browser APIs require `localhost` or HTTPS.

## The 18 standalone apps

| # | Module | Core workflow |
|---|---|---|
| 1 | [BlockNest Notes](apps/01-blocknest-notes.html) | Nested pages (`parent_id`), editable blocks, checklists, quotes, code |
| 2 | [TaskLoop](apps/02-taskloop-todo.html) | Projects, due dates, priorities, recurrence rules |
| 3 | [LinkLane](apps/03-linklane-links.html) | Public page per username, sortable links, click counters |
| 4 | [SlotBook](apps/04-slotbook-booking.html) | Availability, public booking page, confirmation email draft |
| 5 | [ShortPath](apps/05-shortpath-shortener.html) | Short codes, redirect route, click analytics |
| 6 | [FormFlow](apps/06-formflow-forms.html) | JSON forms, one question at a time, results charts |
| 7 | [FlowBoard](apps/07-flowboard-kanban.html) | Boards, columns, cards with positions, drag and drop |
| 8 | [StreakGarden](apps/08-streakgarden-habits.html) | Daily checks, streaks, completion rates, notifications |
| 9 | [SplitFair](apps/09-splitfair-expenses.html) | Groups, expenses, shares, simplified debts |
| 10 | [MailNest](apps/10-mailnest-newsletter.html) | CSV contacts, editor, validated batches, unsubscribe |
| 11 | [DigitalShelf](apps/11-digitalshelf-products.html) | Digital products, orders, download tokens |
| 12 | [RecordRoom](apps/12-recordroom-recorder.html) | `getDisplayMedia` + `MediaRecorder`, preview, download |
| 13 | [LinguaQuest](apps/13-linguaquest-language.html) | JSON lessons, QCM, XP, streak, local leaderboard |
| 14 | [ChatCanvas AI](apps/14-chatcanvas-ai.html) | History, Markdown, streaming endpoint you configure |
| 15 | [CopyForge](apps/15-copyforge-generator.html) | Ad/email/post/product templates with predefined prompts |
| 16 | [RoomChat](apps/16-roomchat-realtime.html) | Rooms, presence, cross-tab realtime, optional WebSocket |
| 17 | [TriggerFlow](apps/17-triggerflow-automations.html) | Trigger → action automations, queue, retries, logs |
| 18 | [ShopShelf](apps/18-shopshelf-store.html) | Products, cart, demo checkout, orders |

## Data model

Everything is local-first: each standalone app uses its own `appforge-v2-*` storage key, exports/imports JSON (plus CSV/Markdown/ICS where relevant), and keeps API keys session-only. The same entities are modelled for a real backend in [`examples/supabase/schema.sql`](examples/supabase/schema.sql).

## Optional hosted upgrades

Nothing below is required or paid by default. Each is a guide plus example code you deploy under your own account:

- **Supabase** — Auth, Postgres tables with row-level security, Realtime, Storage for recordings/downloads. See [`docs/INTEGRATIONS.md`](docs/INTEGRATIONS.md).
- **Vercel** — static hosting, clean `/username` and `/s/code` routes, serverless functions. See [`docs/INTEGRATIONS.md`](docs/INTEGRATIONS.md).
- **Stripe** — Checkout sessions and a verified webhook that marks orders paid. See [`examples/api/stripe-webhook.js`](examples/api/stripe-webhook.js).
- **Resend** — transactional confirmation and newsletter sending with unsubscribe. See [`examples/api/resend-send.js`](examples/api/resend-send.js).

## Honest limits

Local-first means one browser profile: no shared multi-user data, no guaranteed background notifications, no real payment capture, no email deliverability and no global realtime until you connect your own backend services. Read [`docs/PARITY_AND_LIMITS.md`](docs/PARITY_AND_LIMITS.md) for the module-by-module parity table.

## Tests

```bash
node tests/apps-v5.test.js
node tests/apps-v4.test.js
node tests/apps-v3.test.js
node tests/core.test.js
```

The v5 suite verifies all 18 standalone files and 138 declared complaint-fix features; v4/v3 suites and 19 core tests cover earlier layers.

## License

MIT — see [`LICENSE`](LICENSE). Use it, fork it, ship your own suite.
