# The Workbench — VivaVault discovery
Source: [repo](https://github.com/DataSage-Parth/Viva_Vault) at latest inspected main tree, [package](https://github.com/DataSage-Parth/Viva_Vault/blob/main/package.json), [schema](https://github.com/DataSage-Parth/Viva_Vault/blob/main/supabase/schema.sql), [browse](https://github.com/DataSage-Parth/Viva_Vault/blob/main/src/lib/browse.ts).

## Purpose / stack
Community viva-exam question platform with browse/search, proctor pages, frequently asked questions, user submissions and analytics. Next.js 16.2.1 App Router, TypeScript, React 19, Tailwind 4, Supabase JS/SSR backed by PostgreSQL/RLS; deployed separately on Vercel. UI includes shadcn/Base UI and supporting libraries.

## Architecture / entry points / models / routes
`src/app/page.tsx` home; `search`, `submit`, `most-asked`, `proctor/[id]`, `coding-questions`, `maintenance` routes. `src/lib/browse.ts` and `src/lib/supabase/{client,public,server}.ts` handle data access; `src/components/browse-questions.tsx` renders results. SQL repository schema defines `questions` and `submissions` with proctor_id, subject, level, questions_text, advice, viva_datetime and timestamps; submissions include status. The TypeScript question type also contains optional tags/upvotes. The repository SQL document **may lag deployed production migrations**: verify live schema/permissions before stating current database policies or table contents.

## Can core run in browser?
Client-side filtering and pagination can run on a small **Simulated demo** dataset that mirrors declared question fields. A static demo cannot reproduce real Supabase RPCs, RLS, moderated contributions, network behavior or production traffic. No production writes or real student content.

## Notable decisions
1. App Router route segmentation and incremental cache/revalidation for public reading.
2. Cookie-free public client used for cacheable reads.
3. Stable ID ordering for paginated question browse.
4. Indexed proctor, subject, level data; repository code references database aggregation RPCs for summaries.
5. Separate public/client/server data adapters rather than one universal data connection.

## Bugs, refactors and tests
The prior discovery identifies commit [5288777f](https://github.com/DataSage-Parth/Viva_Vault/commit/5288777f) about 1,000-row truncation/pagination and cache behavior; [f430a516](https://github.com/DataSage-Parth/Viva_Vault/commit/f430a516) about reducing Vercel CPU/ISR work; and [5c3a0283](https://github.com/DataSage-Parth/Viva_Vault/commit/5c3a0283) about proctor normalization. These are commit claims; [FILL: verified diffs and before/after measurements]. `npm run lint` exists; no dedicated automated test suite identified from tree. Not executed.

## Exposure risks
**Important:** `supabase/schema.sql` grants public SELECT on submissions and broad authenticated modifications in its example policies; check the real database RLS setup before publishing or making security guarantees. Public anon credentials are not service-role keys, but their safety depends on correct RLS. Never embed service-role secrets, genuine private student answers, analytics dashboard screenshots containing identifiers, or access tokens in the workbench.

## Open [FILL] items
- [FILL: 11K+/30-day analytics screenshot, exact interval, definition of visitors]
- [FILL: verified production RLS and deployed migrations]
- [FILL: measured CPU before/after optimization]
- [FILL: real traffic and issue reproduction commits]
- [FILL: author-confirmed architecture trade-off rationale]
