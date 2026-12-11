# Parth Sharma — Portfolio

A monochrome, living-water landing page: the cursor pulls the tide, the name is filled with waves, and six projects float as draggable boats at `/projects`. The water uses `app/water.tsx` (spring-wave simulation and Matter.js buoyancy). Vector project logos are defined in `app/marks.ts`.

Next.js static export deployed to GitHub Pages. Node.js 22 recommended.

```sh
npm install
npm run dev
npm run build
```

Open http://localhost:3000/ while developing. Edit `data/profile.json` to update projects, skills, achievements, community and stats. The six project architecture diagrams read `data/architecture/*.json`. The printable résumé lives at `/resume/` and the downloadable PDF is in `public/`.

The site uses static files only and needs no server or secrets. The GitHub Pages workflow generates the monochrome social preview, builds the static output and deploys `out/`.

### Motion controls
On compatible phones, tilt left or right to shift the water and floating objects. Motion starts automatically when permitted. Browsers requiring a user gesture can show a native permission prompt on the first interaction with a water scene. Device orientation stays in the browser. On desktop, restore the browser to a movable window and drag its title bar to create inertial sloshing; a stationary tab cannot report movement within the browser chrome. Reduced-motion preferences disable these motion inputs. Run the input-mapping regression tests with `node --test scripts/test-ocean-motion.mjs`.
