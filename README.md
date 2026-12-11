# Parth Sharma — Portfolio

A continuous, interactive ocean portfolio using Next.js 16, React, TypeScript, Canvas 2D and Matter.js. The native horizontal track snaps between six sections (Home, Projects, About, Achievements, Community, Contact). The same water canvas persists across the track; Home's project logos and liquid-filled name are isolated to Home. Separate case-study and résumé URLs remain available. Legacy top-level routes link back to their matching hash panel; their static content remains readable without JavaScript.

## Development

Node.js 22 recommended.

```sh
npm ci
npm run dev
npm run build
```

Open http://localhost:3000/. Production on GitHub Pages exports static files under /Portfolio/. Edit data/profile.json for public profile content and data/architecture/*.json for project diagrams. The résumé and singing certificate PDFs are in public/. Deployment generates their previews and the shared social image.

## Motion and accessibility

Swipe, trackpad, keyboard arrows, navigation links and bottom controls move between sections. The Home water interaction has a dedicated touch-drag area; outside it, use native swipe. Phone tilt depends on browser sensor permission. Desktop window motion depends on exposed screen coordinates. Reduced-motion mode uses a static ocean and normal heading text; without JavaScript or Canvas, sections remain a readable vertical stack.

## Verification

```sh
node --test scripts/test-ocean-motion.mjs
node --test scripts/test-sail-state.mjs
```

The separate feature-branch verification workflow does not publish to GitHub Pages. Production deployment is still controlled by the existing pages.yml workflow on main.

## Owner follow-ups

- All six projects are owner-confirmed solo projects. Project dates use GitHub repository creation dates by owner preference.
- Wayfinder, EMP and CareerDock are not yet in production. Production usage metrics are not applicable until deployed.
- Aftercompile: owner-reported successful tests on 50+ apps and websites; optional follow-up: publish reproducible test cases and adoption metrics.
- VivaVault: owner-provided Vercel Analytics screenshot, last 30 days as of Dec 11, 2026: 12,115 visitors, 33,124 page views, 45% bounce rate. The private dashboard screenshot is not published.
- Pending: hackathon certificate.

### Brave and interactive preview
The branch workflow builds an offline preview ZIP (`portfolio-interactive-preview`) before browser checks. Extract it and run `python -m http.server 8000` in the extracted directory, then open `http://localhost:8000/Portfolio/` in Brave. The separate Brave job installs the official stable Linux binary and checks desktop navigation, logo dragging, mobile touch emulation, blocked sensor feedback and synthetic orientation input. Emulation does not validate Android Brave hardware sensors or all Shields settings.
