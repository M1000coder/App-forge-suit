# Architecture

- `index.html` — shell, navigation, import/export.
- `styles.css` — responsive layout, cards, kanban, chat, public pages.
- `core.js` — pure logic for all 18 modules (tree building, recurrence, slots, short codes, form stats, debt simplification, streaks, tokens, SSE parsing, queue backoff, cart totals). Runs in the browser and in Node tests.
- `app.js` — state, seed data, renderers, actions, public hash routes (`#links/:username`, `#book/:slug`, `#form/:id`, `#s/:code`, `#download/:order/:token`, `#unsubscribe/:email/:token`), BroadcastChannel realtime, optional WebSocket and AI streaming.
- `tests/core.test.js` — one or more assertions per module.
- `examples/supabase/schema.sql` — Postgres model mirroring local state.
- `examples/api/` — server-only Stripe webhook and Resend sending examples.

State is a single JSON document in `localStorage` under `appforge-suite-v1`. Export wraps it as `{app:"AppForge Suite", exported_at, state}`; import validates that envelope. The local PIN hash and API keys are excluded from exports (keys live in session storage).

Security notes: all user text is HTML-escaped before rendering, Markdown is a small safe subset, URLs are restricted to http/https/mailto, newsletter sending requires explicit validation plus an unsubscribe placeholder, and no secret is bundled.
