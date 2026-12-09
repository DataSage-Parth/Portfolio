# VivaVault discovery
Snapshot: DataSage-Parth/Viva_Vault main, f430a516. Sources: README, package.json, src/app/page.tsx, submit/page.tsx, src/lib/browse.ts, supabase/public.ts, src/types/index.ts, supabase/schema.sql and recent commits.
## Purpose
Community viva preparation for students: search, browse, contributions and trends.
## Stack
Next.js 16.2.1, React 19.2.4, TypeScript 5, Tailwind 4, Supabase JS 2.100 and SSR 0.9, Vercel Analytics; UI dependencies include Base UI, shadcn, lucide, next-themes, sonner, date-fns, jsPDF, QR code.
## Architecture
App Router home uses cookie-free public Supabase client, fetchBrowsePage and home_stats/trending_proctors RPCs. Browse queries questions with subject/level filters, exact count, deterministic sort and range. Submit page inserts into questions directly (not submissions in inspected code). SQL defines questions and submissions tables, indexes and RLS policies; actual deployed policies/RPC definitions not verified. Routes include search, proctor/[id], most-asked, coding-questions, submit, maintenance. Question type: id, proctor_id, subject, level nullable, questions_text, advice, viva_datetime, tags, created_at, optional upvotes.
## Browser feasibility
Production depends on Supabase and Next server/ISR; use local synthetic Question fixtures and simulated filtering, not production writes.
## Observed engineering choices
- Cookie-free read client enables ISR; homepage revalidate=3600.
- Six rows per browse page with exact count and stable ID tie-breaker.
- SQL aggregation RPCs for home totals and trends rather than full table transfer.
- Indexed subject/proctor/level columns.
[FILL: author decision rationale].
## Failure evidence
5288777f describes 1000-row truncation and cookie-driven cache bypass fixes, paging and search cap; a7b3faed extends revalidation to an hour; f430a516 reduces Vercel CPU/ISR writes. 5c3a0283 changes proctor ID normalization and notes DB constraint migration. Commit messages inspected; actual before/after costs not measured.
## Tests
ESLint script exists; no dedicated test suite found. Not run.
## Exposure risks
Do not expose service-role keys or actual student submissions. Public anon key is not a substitute for RLS. Schema permits public read of submissions; inspect deployed policy and direct question insert permissions before any demo. [FILL: analytics evidence, returning users, submission counts, CPU before/after].