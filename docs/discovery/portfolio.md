# The Workbench — Portfolio discovery
Snapshot: `DataSage-Parth/Portfolio@bba31d8e` (2026-12-10). This is an evidence review, not a performance audit. Source: [repository](https://github.com/DataSage-Parth/Portfolio), [build workflow](https://github.com/DataSage-Parth/Portfolio/blob/main/.github/workflows/pages.yml), [package](https://github.com/DataSage-Parth/Portfolio/blob/main/package.json).

## Purpose / present state
Existing developer portfolio, project case pages and a static, documented Portfolio API. The requested workbench is a **new presentation and interaction architecture**, not a new backend.

## Actual stack / entry points
Next.js 16, React 19, TypeScript, CSS and Matter.js. `app/layout.tsx` is the root document; `app/page.tsx` home; `app/projects/[slug]/page.tsx` static project cases; `app/api/page.tsx` and `app/api/explorer.tsx` interactive API docs. `app/data.ts` imports `data/profile.json`; `data/profile.schema.json` validates source content. `data/architecture/*.json` stores diagram information. The export configuration uses `output: "export"`, `trailingSlash: true`, and GitHub Actions `/Portfolio` basePath. GitHub Pages deploy uses Node 22, Pillow OG generation, `next build`, generated-API checks and post-deploy CORS-header/API-link verification.

## Gravity chamber
`app/gravity.tsx` uses a Matter Engine and Runner, four rectangular bodies, static enclosure, MouseConstraint, DOM transforms, Shake/Reset/Tilt controls, orientation permission flow and ResizeObserver. It checks reduced-motion at mount and cleans up the runner and orientation handler on unmount. **Gaps:** no IntersectionObserver/visibility pause; touchscreen `touch-action` needs audit; wheel-handler removal uses newly created callbacks and should be tested; animation-to-project-list scroll transition is not implemented.

## Portfolio API
`scripts/generate-api.mjs` validates `data/profile.json` against its schema (AJV 2020), checks slug uniqueness, generates `public/api/me.json`, `projects.json`, `projects/<slug>.json`, `achievements.json`, `stats.json`, `resume.json`, and `schema.json`. The client explorer supports Try it, request examples, response views and measured HTTP response properties. Existing CI checks deployed CORS header and endpoints. Build-generated `updatedAt` is not a source-record revision date; label it build timestamp and do not fabricate a content-updated date. `resume.json` currently emits the full profile object; verify public exposure is intentional.

## Observed engineering choices
1. Static-exported React app on GitHub Pages rather than a server.
2. Single validated profile JSON driving both pages and API.
3. Matter.js DOM-based interaction instead of rendering inaccessible text into canvas.
4. Schema-produced API endpoints and live fetch explorer.
5. Deploy-time CORS smoke test rather than merely asserting CORS works.

## Failure/refactor evidence
Commit [bba31d8e](https://github.com/DataSage-Parth/Portfolio/commit/bba31d8e40674d0c01520edd1b1316ee5d40918d) describes source-backed architecture/project-case work. Earlier discovery notes and source exist; earlier note incorrectly claimed API and diagrams not implemented. [FILL: independently reproduced bug and linked fix]; commit titles alone do not prove a runtime incident.

## Tests and verification
CI generates and checks API JSON and post-deploy endpoint/CORS responses. The latest inspected workflow run [48336695529](https://github.com/DataSage-Parth/Portfolio/actions/runs/48336695529) reports success. No dedicated unit/browser test suite or Lighthouse budget found in repository tree. **Not run:** local build, live cross-origin browser test, Lighthouse, 360/768/1440 checks, keyboard screen-reader audit, JS-off audit.

## Exposure and compatibility
Resume PDF may contain personally identifying information; audit before redistribution. Confirm `profile.json` public fields and API endpoint privacy. Preserve `/api/`, `/projects/<slug>/`, `/resume/`, `/about/`, `/achievements/`, `/community/`, `/contact/`, static `/api/*.json`, and 404 handling. Generate a URL inventory before replacing output.

## Open [FILL] items
- [FILL: public-contact and résumé fields approved for publication]
- [FILL: verified Lighthouse 4-category scores across key pages and widths]
- [FILL: cross-origin CORS browser test and deployed header evidence]
- [FILL: complete old URL inventory from deployed sitemap and crawl]
- [FILL: source-backed measured achievement metrics and analytics screenshots]
- [FILL: reproduced chamber/input bug with before/after evidence]
