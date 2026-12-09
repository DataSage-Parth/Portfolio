# Parth Sharma — Portfolio
Next.js static export on GitHub Pages. Node 22 recommended.

```sh
npm install
npm run dev
npm run validate:api
npm run build
```
Open http://localhost:3000/api/. Edit data/profile.json for projects, skills, achievements, community and stats. Architecture JSON is planned for Phase 2. Ajv validates source and endpoint payloads before dev/build; Pages CI fails on invalid data. Generated public/api files are ignored by Git. No server or API keys. Verify deployed CORS with curl -I -H 'Origin: https://example.com' https://datasage-parth.github.io/Portfolio/api/me.json. The JSON résumé is a structured profile, not the PDF. Existing contact email remains website-only. Unknown values use [FILL: ...].
