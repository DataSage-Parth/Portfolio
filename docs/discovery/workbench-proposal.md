# The Workbench — Phase 0 architecture proposal
Date: 2026-12-10. Status: **proposal only; do not implement before approval.**

## Decision: keep Next.js static export for the first rebuild
The existing repository already ships a working `output: export` Next.js application, typed project routes, `data/profile.json` validated by AJV, generated `/api/*.json`, accessible DOM-based Matter.js objects and a successful GitHub Pages workflow. Keeping Next for now avoids converting working routes, API documentation, JSON generation, asset base paths, and chamber logic simply for aesthetic reasons. **Trade-off:** React hydration/Next runtime is heavier than Astro and makes JS-disabled behavior require explicit semantic static content. Measure first. If a minimal Next shell cannot hit realistic Lighthouse budgets with route-based code splitting, evaluate migrating to Astro (static output + progressively enhanced islands) after benchmarking a small representative spike, not on intuition.

## Proposed IA
```
app/
  layout.tsx                 # shared SSR/SSG semantic document
  page.tsx                   # workbench home
  design/page.tsx
  api/{page.tsx,explorer.tsx}
  projects/{page.tsx,[slug]/page.tsx}
  resume/page.tsx
  about/page.tsx
  achievements/page.tsx
  community/page.tsx
  contact/page.tsx
  not-found.tsx
  components/
    shell/{tree,inspector,mobile-sheet}.tsx
    primitives/{button,tag,status-dot,kbd,code,panel,tabs,tree-item}.tsx
    command/{palette,shortcuts}.tsx
    gravity/{chamber,controls}.tsx
    diagrams/{diagram,accessible-list}.tsx
    demos/{aftercompile,wayfinder,vivavault,careerdock}.tsx
    inspect/{lens,build-info}.tsx
data/
  profile.json               # canonical public profile and achievements
  profile.schema.json
  architecture/{slug}.json   # real nodes/edges + evidence
  demos/{slug}.json          # synthetic, labeled fixtures
  sources.json               # durable metric/source/date declarations
scripts/
  generate-api.mjs
  verify-api.mjs
  validate-sources.mjs
  generate-og.py
  check-links.mjs
public/
  api/                       # build generated only
  fonts/                     # license-checked, subset WOFF2
  resume.pdf
docs/
  discovery/{slug}.md
  decisions/
  quality/
.github/workflows/
  pages.yml
  quality.yml
```

## Design decisions / invariants
- Three-pane responsive desktop layout: nav file tree / semantic content / contextual inspector, no essential information hidden behind JS. On mobile, inspector is a button-triggered bottom sheet with fallback inline details or `details`.
- Use graphite + warm off-white + **amber** as the single interactive/live-state accent in dark and light modes. Statuses also carry written labels/icons, never color alone. System theme first; light/dark control with small no-flash preference bootstrap and progressive enhancement; core content remains meaningful without JS.
- Self-host licensed, subset fonts only after verifying licenses, final subsets and loading behavior. Avoid font-file licensing surprises. Loading costs need real measurement.
- `/design/` must present actual CSS tokens and real primitive variants, not duplicated mock values.
- Use `data/profile.json` for public facts; `sources.json` for evidence provenance only if clearly linked to the canonical profile, never an independent source of metric values.
- Migrate old routes by preserving their static exports, redirect stubs where unavoidable, and inventory old URLs including raw API URLs; GitHub Pages has no server redirects.
- Chamber must be dynamically imported only when visible/needed; placeholder anchors or project rows remain usable with JS off and reduced motion. Pause on intersection/visibility change.
- Runtime demos explicitly label **Simulated demo**; actual CLI captured outputs label **Recorded session**; no client-side service secrets.
- Inspector values only read evidence-backed fields. Debug lens uses build-time source attribution and optional lazy script; do not assert production component internals beyond supplied mapping.
- CI should measure Lighthouse pages and preserve results, schema/API generation, links, accessibility smoke test, CORS response. Threshold failures are real failures; report unavailable browsers/tools rather than fabricate scores.
- Existing pipeline uses `npm install`, but no package lock was seen in current tree: introduce a lockfile and `npm ci` in Phase 1, subject to build test.

## Rebuild sequencing and acceptance
Phase 1: static content shell + theme + design tokens + compatibility stubs, all old APIs still reachable; stop.
Phase 2: chamber/hybrid static hero + documented sourced stats; stop.
Phase 3: keyboard command palette/focus; stop.
Phase 4: four cited case files + accessible diagrams; stop.
Phase 5: isolated demo workers/recorded real CLI; stop.
Phase 6: endpoint docs, verification and optional inspect mode; stop.
Phase 7 (optional): verified challenges/player; stop.
Phase 8: SEO, tests, Lighthouse, performance, build/deploy; stop.

## Truthfulness and safety blockers
- [FILL: actual 11K+ visitors in 30 days — dated dashboard evidence and definition]
- [FILL: YouTube 100K+ views and ~1.4K subscribers — dated snapshot]
- [FILL: confirmed hackathon runner-up and UNWIND singing placement sources]
- [FILL: verified CV public fields and public-resume approval]
- [FILL: verified academic grade if retained]
- [FILL: unambiguous original project metrics: downloads, traffic, usages, counts]
- [FILL: linked issue/commit and reproducible observed bug for each app where available]
- [FILL: baseline Lighthouse scores and manual keyboard/JS-disabled checks at 360/768/1440]
- [FILL: Pyodide compatibility and worker bundle measurements]
- [FILL: production VivaVault RLS and student data exposure assessment]
- [FILL: exact deployed GitHub Pages legacy URL crawl]
- [FILL: font licensing/subset proof and contrast verification]

## Risks
1. The existing project is already mid-rebuild; don't discard currently functioning API or architecture pages.
2. The existing portfolio's `updatedAt` is generated at build time; don't confuse build timestamp and content update.
3. Several case pages currently include self-reported outcomes; distinguish from external verification.
4. Subset fonts, physics, diagram script and command UI can blow performance budget if loaded globally.
5. GitHub Pages path prefix requires every asset and link to respect `/Portfolio`.
6. Demo records must never contain actual student data or local administrative secrets.

## Verification in Phase 0
Source files/repository trees, existing docs, CI workflow and latest workflow success inspected. No code executed, no browser/lighthouse tests run. Do not report scores before running them.
