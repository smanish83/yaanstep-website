# Yaanstep website

Static site for yaanstep.com. Plain HTML and CSS. Small scripts power the Yaanstep Sprouts pages. No cookies. Visits are counted with Umami Cloud (cookie-free, no personal data; never under automated tests, Do Not Track or Global Privacy Control): see `assets/analytics.js` and the "Counting visits" part of `privacy.html`.

- Site pages: `index.html`, `team.html`, `sprouts.html`, `privacy.html`, `terms.html`, `accessibility.html`; the other pages are Yaanstep Sprouts games and stories
- Versions: `src/version.json` is the only place a version number is written; `node build.mjs` puts it in the footers. See `CHANGELOG.md`.
- Styles and logo: `assets/`
- Legal pages are team-written drafts; no lawyer has reviewed them.
