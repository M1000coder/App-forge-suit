# Optional integrations

Everything here is optional. The suite runs fully without accounts. When you want shared, hosted behaviour, deploy these pieces under your own accounts and keep every secret on the server.

## Supabase (auth, database, realtime, storage)

1. Create a Supabase project (free tier is enough to start; verify current limits on supabase.com).
2. Run `examples/supabase/schema.sql` in the SQL editor. It creates the 18 modules' tables with `owner_id` columns and enables row-level security.
3. Add policies so users only access their own rows, for example:

```sql
create policy "own rows" on pages
for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
```

Repeat per table, with public-read policies only where a public page needs them (link pages, booking slots, published forms, products) and public-insert policies for bookings and form responses with rate limiting in front.
4. Enable Supabase Auth (email or OAuth) or use Clerk and pass its JWT to PostgREST. Never expose the service-role key in the browser; the anon key plus RLS is the browser-safe path.
5. Realtime: subscribe to `messages` inserts for RoomChat and `cards` updates for FlowBoard.
6. Storage: private buckets for recordings and digital downloads, served through signed URLs after an order check.

## Vercel (hosting and clean routes)

1. Import the repository into Vercel as a static site, or run `vercel deploy`.
2. Add rewrites so `/username` serves the link page and `/s/:code` hits a serverless redirect that records the click and returns HTTP 301.
3. Put `examples/api/*.js` in `/api` as serverless functions. Configure secrets as environment variables, never in client code.

## Stripe (digital products and shop)

1. Create products/prices in Stripe, or create Checkout Sessions server-side from your product table.
2. Point a Stripe webhook at your deployed `examples/api/stripe-webhook.js`.
3. Set `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as server environment variables.
4. The webhook verifies the signature, marks the order paid, and only then is a download token or signed URL issued. Test with Stripe test mode first; live payments involve fees and tax obligations that are yours to verify.

## Resend (booking confirmations and newsletters)

1. Verify your sending domain in Resend and set `RESEND_API_KEY` server-side.
2. Deploy `examples/api/resend-send.js` behind your own authentication.
3. Every campaign must contain a working unsubscribe link; the example rejects payloads without one. Honour unsubscribes, bounces and complaints, and only email people who consented.

## AI endpoints

ChatCanvas AI and CopyForge accept any OpenAI-compatible chat-completions URL plus model name. Options include a local model server or a free tier you verified yourself. Keys entered in the UI stay in session storage; for production, proxy requests through your server so keys never reach browsers.

## WebSocket / realtime

RoomChat speaks JSON messages (`id`, `room`, `author`, `text`, `at`). Run any WebSocket server that authenticates users, authorizes rooms and broadcasts messages, or use Supabase Realtime instead.
