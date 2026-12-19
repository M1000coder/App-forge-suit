# AppForge v5 — public complaints → implemented fixes

V5 researched recurring public complaints in each product category, then implemented feasible local-first corrections inside every standalone HTML file. No original branding, code or assets are used. Every app gains a v5 fixes panel, no paywall/account/ads, complete export, validated import, snapshots/undo, offline status, accessibility controls and performance diagnostics.

| App | Complaints targeted | V5 solutions in the file |
|---|---|---|
| BlockNest | Partial offline, lossy export, capped history, slowness, broken/orphan links | Full offline file, checksum JSON + Markdown front-matter, unlimited versions/snapshots, debounced ranked search, link graph, broken-link repair, orphan finder, daily note |
| TaskLoop | Project/filter/history caps, no start dates/durations/dependencies, sync loss, silent reminders | Unlimited local data, start/duration/blocked-by with cycle detection, focus list, time-blocking, overdue rescue, orphan repair, notification tester, ICS alarms |
| LinkLane | Forced branding, short analytics window, one featured link, paid scheduling/UTM, commerce fees | No branding, all-time analytics/export, unlimited featured links, reorder, WCAG contrast auto-fix, bulk UTM, standalone public-page export |
| SlotBook | One event/calendar free, timezone errors, double booking, paid reminders, public-link spam | Unlimited types, timezone/DST tools, overlap detector/fixer, blocklist/caps/simulator, reminder drafts, ICS alarms, cloning, bulk day blocking |
| ShortPath | Link/QR quotas, ad interstitial, no free analytics, immutable destination, paid expiry/bulk | No quotas/ads, all-time anti-bot analytics, editable redirects with history, rename collision checks, QR, bulk creation, URL risk scan, revive expired, HTTPS upgrade |
| FormFlow | Shared response caps stop collection, logic/drop-off/branding tiers, surprise renewals, heavy mobile forms | Caps/closing dates removable, logic audit/fix, completion-load score, distributions, spam/duplicate cleanup, anonymised export, partial drafts, lightweight standalone export |
| FlowBoard | Card/board limits, paid search/automations, clutter, lost work | Unlimited boards/cards, WIP/bottleneck analysis, overdue/duplicate detection, CSV/ICS export, deep search, bulk add, templates, throughput forecast, snapshots |
| StreakGarden | Habit caps, cannot fix yesterday, streak shame, notifications, rigid day boundary | Unlimited habits, backfill any day, rest/skip protection, repair reasons, night-owl boundary, gentle weekly mode, strength score, CSV, ICS reminders |
| SplitFair | Daily expense cap/ads, confusing selective splits, rounding, currency, payment friction | Unlimited/no ads, exact-cent equal/shares/percent, manual-rate multi-currency, fewest transfers, partial settlements, search/CSV, shareable summary, recurring generator |
| MailNest | Per-contact billing incl. unsubscribed, shrinking free tier, deliverability, cancellation/support | Unlimited local list, hygiene/dedupe, permanent suppression, segments, pre-send checklist, A/B significance, SPF/DKIM/DMARC generator, clean/suppression CSV |
| DigitalShelf | Fee overhaul, held balances, download failures, weak licence/refund tools, audience lock-in | Transparent fee/net/tax/refund calculator, scenarios, pay-what-you-want floor, checksum licence keys, expiring download tokens, refund policy, full CSV export |
| RecordRoom | Duration/watermark/account limits, lost long recordings, export failures, privacy worries | No limit/watermark/account in file, pre-flight formats/permissions, size estimator, chapters WebVTT/SRT, trim command, teleprompter, privacy/sensitive-word checklist, session log |
| LinguaQuest | Hearts/energy, streak anxiety, tapping without speaking, hidden grammar | Unlimited calm practice, rest days, free-production trainer, dictation speed, grammar cards from mistakes, vocab CSV/TSV dedupe, goal-based 7-day plan |
| ChatCanvas | Lost/locked history, context/quota limits, slow export, hallucinations, privacy | Local searchable archive, MD/JSON export, context budget, handover summary, secret/PII scanner/redaction, offline prompt queue, claim extractor, regression tests |
| CopyForge | Credit burn, generic copy, imprecise brand voice, invented stats, SEO/originality gaps | Unlimited local variants, cliché detector, measured voice profile, fact-claim scanner, originality overlap check, SEO/readability fixes, headline A/B, version diff |
| RoomChat | Expiring free history, per-seat pricing, notification overload, paid search/summaries | Unlimited local archive/search/export, channel notification rules/quiet hours/keywords, catch-up digest, retention preview/export-first, thread triage, plain-language/alt-text checker |
| TriggerFlow | Per-task surprise bills, loops, vague/silent failures, debugging on real data | Cost/loop simulator, dry-run sandbox, idempotency/dedupe, plain-language failure inbox, retry planner, silent-failure watchdog, flow validation/diff, secret scan |
| ShopShelf | Stacked subscription/app/transaction fees, essential apps paywalled, locked checkout, hostage data | True-cost calculator, margin/break-even/discount floor, inventory ABC/reorder, checkout friction/a11y audit, tax/shipping simulator, reconciliation, anonymised/full export |

## Honest backend limits

A browser file cannot honestly provide shared multi-user data, global public URLs, real payment/tax compliance, email deliverability, guaranteed native push, proprietary catalogues/models or planet-scale realtime. Backend guides remain in `INTEGRATIONS.md`; simulations and mail actions stay labelled/validated, keys session-only, recordings local unless the user exports them.

## Verification

`node tests/apps-v5.test.js` verifies 18/18 standalone files, syntax, no external dependencies, persistence, import/export, no original brands and 138 declared complaint-fix features. V4, V3 and core suites also pass.
