# Locke competitive landscape

A living competitive landscape for Locke (Digital Locke), prepared by Blue Lion Strategy. Static site, no build step, hosted on Vercel behind a password.

## Where the content lives

| File | What it holds |
|---|---|
| `data/competitors.json` | Every company profile (ring, threat, pricing, funding, customers, how Locke wins, sources) |
| `data/industries.json` | Industry pages: who competes there, messaging, objections, marketing and sales plays, targets, scores |
| `data/site.json` | Executive summary, ring definitions, positioning matrix, Locke pricing, feature checklist, plan, internal notes, method |

Edit a JSON file on GitHub and commit; Vercel redeploys automatically. Run `npm run check` to validate before pushing.

`scripts/*.py` are the original authoring sources used to generate the JSON. The JSON files are now the source of truth: edit them directly.

## Adding a competitor

Copy an existing entry in `competitors.json`, give it a unique `id`, set `ring` (1–4), `threat` (High/Medium/Low), `partner_potential`, and `pos` ([x, y] from 0–100 for the positioning matrix). Mark estimates with "(est.)" in the text and they will show as an estimate badge. Update `verified` with the date you checked it.

## Access

- Password protection is in `middleware.js` (HTTP Basic Auth). The password is the Vercel environment variable `SITE_PASSWORD`; any username works unless `SITE_USER` is set. Never commit the password.
- The internal Blue Lion page appears only when the URL includes `?bls=internal` (it then stays on for that browser tab).
- Pages carry `noindex` headers.

## Local preview

`npm run dev` (or `python3 -m http.server`) and open http://localhost:3000 (middleware does not run locally).
