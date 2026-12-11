// Validates the JSON data files. Run: npm run check
import { readFileSync } from 'node:fs';
const load = (f) => JSON.parse(readFileSync(new URL(`../data/${f}.json`, import.meta.url)));
const site = load('site'), { competitors } = load('competitors'), { industries } = load('industries');
const errs = []; const ids = new Set();
for (const c of competitors) {
  for (const k of ['id', 'name', 'ring', 'category', 'threat', 'summary']) if (c[k] === undefined) errs.push(`${c.id || '?'}: missing ${k}`);
  if (ids.has(c.id)) errs.push(`duplicate id ${c.id}`); ids.add(c.id);
  if (![1, 2, 3, 4].includes(c.ring)) errs.push(`${c.id}: ring must be 1-4`);
  if (!['High', 'Medium', 'Low'].includes(c.threat)) errs.push(`${c.id}: threat must be High/Medium/Low`);
  if (c.pos && (c.pos.length !== 2 || c.pos.some((v) => v < 0 || v > 100))) errs.push(`${c.id}: pos must be [0-100, 0-100]`);
}
for (const i of industries) {
  for (const id of i.competitors || []) if (!ids.has(id)) errs.push(`industry ${i.id}: unknown competitor ${id}`);
  if ((i.scores || []).length !== site.score_criteria.length) errs.push(`industry ${i.id}: needs ${site.score_criteria.length} scores`);
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`OK: ${competitors.length} competitors, ${industries.length} industries`);
