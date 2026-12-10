# Parth Sharma — Portfolio
A living-water landing page: your cursor pulls the tide, the name is filled with real waves, and every project is a boat you can drag, toss and open at `/projects`. Engine: `app/water.tsx` (wave sim + Matter.js buoyancy). Project logo marks: `app/marks.ts` (add real logos via `public/logos/<slug>.png` + `realLogos`).

Next.js static export on GitHub Pages. Node 22 recommended.

```sh
npm install
npm run dev
npm run validate:api
npm run build
```
Open http://localhost:3000/api/. Edit data/profile.json for projects, skills, achievements, community and stats. Architecture JSON is planned for Phase 2. Ajv validates source and endpoint payloads before dev/build; Pages CI fails on invalid data. Generated public/api files are ignored by Git. No server or API keys. Verify deployed CORS with curl -I -H 'Origin: https://example.com' https://datasage-parth.github.io/Portfolio/api/me.json. The JSON résumé is a structured profile, not the PDF. Existing contact email remains website-only. Unknown values use [FILL: ...].
