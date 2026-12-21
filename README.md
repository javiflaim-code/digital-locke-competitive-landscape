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

## Launch refresh (Dec 21, 2026)

`site.json` now also holds `launch_banner`, `launch` (Since launch tab), `unique` (Unique edge tab) and `changelog` (Method page). Competitors and industries can carry `launch_note`, `updated_since_launch` and `is_new`, which show as purple "Updated Dec 21" / "New Dec 21" tags. For the next refresh, add a new changelog entry and reuse these fields.

## Adding a competitor

Copy an existing entry in `competitors.json`, give it a unique `id`, set `ring` (1–4), `threat` (High/Medium/Low), `partner_potential`, and `pos` ([x, y] from 0–100 for the positioning matrix). Mark estimates with "(est.)" in the text and they will show as an estimate badge. Update `verified` with the date you checked it.

## Access

- The site is public (no password) as of Dec 11, 2026. Anything in `/data` is readable by anyone with the link.
- Blue Lion internal notes live in `research/internal-notes.md` in this private repo, not on the site.
- Pages carry `noindex` headers.

## Local preview

`npm run dev` (or `python3 -m http.server`) and open http://localhost:3000 (middleware does not run locally).
