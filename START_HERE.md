# Start here — AppForge Suite v5

## Fastest route

Open `index.html`, search or filter the 18 apps, then open the one you want.

Every app in `apps/` is also a complete standalone file. You can copy a single HTML file anywhere and open it offline; it needs no account, server, CDN or build step.

## Recommended first checks

1. Open `apps/01-blocknest-notes.html`, edit a block, type `/`, then export Markdown.
2. Open `apps/02-taskloop-todo.html`, quick-add `Pay rent tomorrow 9am p1 #home every month`.
3. Open `apps/07-flowboard-kanban.html`, move a card and watch the local automation/activity.
4. Open `apps/12-recordroom-recorder.html` on `localhost` or HTTPS to test browser recording permissions.
5. In any app, press **Alt+P** (or the ★ Pro button) for the Pro studio: local assistant, automations, analytics, backups.
6. Export JSON from any app before clearing browser data.

## Combined suite

`suite.html` keeps the original all-in-one interface. The 18 standalone files are the deeper v5 products and use separate storage keys, so their data does not overwrite the combined suite.

## Optional backend

Supabase, Vercel, Stripe, Resend, WebSocket and AI endpoint guides are in `docs/INTEGRATIONS.md`. None is required, enabled automatically or paid by default. Verify current free limits and terms on the provider's official site before connecting an account.

## Tests

```bash
node tests/apps-v5.test.js
node tests/apps-v4.test.js
node tests/apps-v3.test.js
node tests/core.test.js
```
