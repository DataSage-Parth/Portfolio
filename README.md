# Parth Sharma — Portfolio

[Visit the live portfolio](https://parthsharma.is-a.dev/)

An interactive ocean-themed developer portfolio built with Next.js, TypeScript, Canvas 2D and Matter.js. Water-filled lettering, floating section-navigation buoys, a lighthouse that follows selected boats, a free-swimming shark, floating achievement medals and contact cards connect the pages into one ocean story.

## Local development

Node.js 22 is recommended.

```sh
npm install
npm run dev
npm run build
node --test scripts/test-ocean-motion.mjs
```

Open http://localhost:3000/ while developing. The production build exports static files to `out/`; no backend or secrets are required.

## Project structure

- `app/` — pages, components, styles and ocean simulations
- `app/water.tsx` — spring-wave simulation, buoyancy and motion inputs
- `app/ocean-motion.ts` — desktop window motion mapping
- `data/profile.json` — project, profile and community content
- `data/architecture/` — six project architecture diagrams
- `public/` — original résumé, certificate and static site metadata
- `scripts/` — social preview, PDF previews and motion regression tests
- `docs/discovery/` — historical project research notes

## Motion controls

On phones, touch the water to create waves and scroll to explore the ocean. No device orientation or accelerometer input is used, and no motion permission is requested. On desktop, restore the browser to a movable window and drag its title bar to create inertial sloshing. A stationary tab cannot report movement within the browser chrome. Reduced-motion preferences disable these motion inputs.

## Deployment

The GitHub Actions workflow on `main` installs dependencies, runs motion regression tests, generates the social image and PDF previews, builds the static export and deploys `out/` to GitHub Pages. The Pages source must remain **GitHub Actions**, with the custom domain `parthsharma.is-a.dev` configured in repository settings. The site builds at the domain root, with no `/Portfolio` base path.

## Ocean journey
The landing route joins the six original ocean scenes in the order Home, About, Harbor, Community, Achievements and Contact. Desktop wheel/trackpad movement travels horizontally; phones scroll vertically with a scroll-linked water spill into the next chapter. A shared boundary network blends the neighboring wave surfaces on desktop, while each scene keeps its original interactive objects. Section navigation uses in-document history state; legacy standalone pages, case files and the résumé remain available on the custom domain. Each scene has an accessible details dialog for its original longer content.

The main ocean voyage now keeps the address at `https://parthsharma.is-a.dev/`: sections, all six case files and the résumé open without leaving the document. Browser history state tracks navigation without fragments; legacy routes remain available for bookmarks, and PDF downloads/external links retain their normal behavior.
