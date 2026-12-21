// Digital Locke competitive landscape — renders everything from /data/*.json.
// To update content, edit the JSON files in /data; no build step needed.

const state = { site: null, comps: [], inds: [], sortKey: 'ring', sortDir: 1, filters: {} };
const $app = document.getElementById('app');

const RING_COLORS = { 1: '#b91c1c', 2: '#d97706', 3: '#0f766e', 4: '#475569' };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Text helper: escapes, then marks estimates and simple **bold**.
function t(s) {
  if (s === undefined || s === null || s === '') return '<span class="muted">Not disclosed</span>';
  let h = esc(s);
  h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  h = h.replace(/\((est\.?|estimate[sd]?|third-party estimate)[^)]*\)/gi, (m) => `<span class="pill est" title="Third-party or Blue Lion estimate, not company-stated">${m.slice(1, -1)}</span>`);
  return h;
}
const list = (arr, cls = 'clean') => (arr && arr.length ? `<ul class="${cls}">${arr.map((x) => `<li>${t(x)}</li>`).join('')}</ul>` : '<span class="muted">—</span>');
const tags = (arr) => (arr && arr.length ? `<div class="tags">${arr.map((x) => `<span class="pill">${esc(x)}</span>`).join('')}</div>` : '');
const ringPill = (r) => `<span class="pill r${r}">${esc(state.site.rings[r - 1].short)}</span>`;
const threatPill = (x) => (x ? `<span class="pill ${x === 'High' ? 'hi' : x === 'Medium' ? 'med' : 'lo'}">${esc(x)} threat</span>` : '');
const partnerPill = (c) => (c.partner_potential && c.partner_potential !== 'None' ? `<span class="pill partner">Partner: ${esc(c.partner_potential)}</span>` : '');
const initials = (n) => n.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const logo = (c, size = 56) => `<div class="logo" style="width:${size}px;height:${size}px;background:${RING_COLORS[c.ring]}">${initials(c.name)}</div>`;
const byId = (id) => state.comps.find((c) => c.id === id);
const link = (c) => `<a href="#/c/${c.id}">${esc(c.name)}</a>`;
const updPill = (c) => (c.is_new ? ' <span class="pill upd">New Dec 21</span>' : c.updated_since_launch ? ' <span class="pill upd">Updated Dec 21</span>' : '');
const updBadge = '<span class="pill upd">Updated Dec 21</span>';
const banner = () => (state.site.launch_banner ? `<div class="banner"><span class="pill upd">Updated ${esc(state.site.launch_banner.date)}</span> ${t(state.site.launch_banner.text)} <a href="#/launch">See what changed →</a> · <a href="#/unique">What makes Locke unique →</a></div>` : '');

async function load() {
  const [site, comps, inds] = await Promise.all(['site', 'competitors', 'industries'].map((f) => fetch(`/data/${f}.json`, { cache: 'no-store' }).then((r) => r.json())));
  state.site = site; state.comps = comps.competitors; state.inds = inds.industries;
  document.getElementById('updated').textContent = `Last updated ${site.updated}`;
  route();
}

function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [page, id] = h.split('/');
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.route === (page || 'home') || (page === 'c' && a.dataset.route === 'competitors') || (page === 'i' && a.dataset.route === 'industries')));
  document.getElementById('nav').classList.remove('open');
  const views = { '': home, home, launch, unique, muddy, rings, competitors, c: profile, compare, industries, i: industry, plan, sources, };
  (views[page] || home)(id);
  window.scrollTo(0, 0);
}

/* ---------- Ring diagram ---------- */
function ringSvg(opts = {}) {
  const S = 640, cx = S / 2, cy = S / 2, R = [80, 150, 220, 300];
  const rings = state.site.rings;
  let svg = `<svg class="ringsvg" viewBox="0 0 ${S} ${S}" role="img" aria-label="Concentric competitor rings">`;
  for (let i = 3; i >= 0; i--) svg += `<circle cx="${cx}" cy="${cy}" r="${R[i]}" fill="${RING_COLORS[i + 1]}" fill-opacity="${0.05 + (3 - i) * 0.02}" stroke="${RING_COLORS[i + 1]}" stroke-opacity=".35"/>`;
  svg += `<circle cx="${cx}" cy="${cy}" r="34" fill="#1d4ed8"/><text x="${cx}" y="${cy - 2}" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">LOCKE</text><text x="${cx}" y="${cy + 12}" text-anchor="middle" fill="#dbeafe" font-size="9">reasoning brain</text>`;
  rings.forEach((r, i) => svg += `<text x="${cx}" y="${cy - R[i] + 14}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${RING_COLORS[i + 1]}" opacity=".9">${esc(r.short.toUpperCase())}</text>`);
  for (let ring = 1; ring <= 4; ring++) {
    const members = state.comps.filter((c) => c.ring === ring);
    const inner = ring === 1 ? 42 : R[ring - 2], outer = R[ring - 1];
    const n = members.length;
    members.forEach((c, k) => {
      const lane = k % 2, rad = inner + (outer - inner) * (lane ? 0.68 : 0.38);
      const ang = (-Math.PI / 2) + 0.35 + (k / Math.max(n, 1)) * (Math.PI * 2 - 0.7) + ring * 0.21;
      const x = cx + rad * Math.cos(ang), y = cy + rad * Math.sin(ang);
      const big = c.threat === 'High' ? 8 : c.threat === 'Medium' ? 6 : 4.5;
      svg += `<a href="#/c/${c.id}" class="dot"><title>${esc(c.name)} · ${esc(c.category)}${c.threat ? ' · ' + esc(c.threat) + ' threat' : ''}</title><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${big}" fill="${RING_COLORS[ring]}" stroke="#fff" stroke-width="1.5"/>`;
      if (!opts.compact || c.threat === 'High') svg += `<text x="${(x + big + 3).toFixed(1)}" y="${(y + 3.5).toFixed(1)}" font-size="${opts.compact ? 10 : 9.5}" fill="#0f1b2d">${esc(c.short || c.name)}</text>`;
      svg += `</a>`;
    });
  }
  return svg + '</svg>';
}

/* ---------- Pages ---------- */
function home() {
  const s = state.site, sum = s.summary;
  const counts = [1, 2, 3, 4].map((r) => state.comps.filter((c) => c.ring === r).length);
  const high = state.comps.filter((c) => c.threat === 'High');
  const partners = state.comps.filter((c) => c.partner_potential === 'High');
  $app.innerHTML = `
    ${banner()}
    <div class="eyebrow">Executive summary</div>
    <h1>${esc(sum.headline)}</h1>
    <p class="lede">${t(sum.lede)}</p>
    <div class="grid g4" style="margin:20px 0 8px">
      <div class="card tight"><div class="kpi">${state.comps.length}</div><div class="kpi-label">companies profiled across 4 rings</div></div>
      <div class="card tight"><div class="kpi">${high.length}</div><div class="kpi-label">rated a high threat today</div></div>
      <div class="card tight"><div class="kpi">${partners.length}</div><div class="kpi-label">strong potential partners (platforms that could run Locke's brain)</div></div>
      <div class="card tight"><div class="kpi">${state.inds.length}</div><div class="kpi-label">priority industries with sales and marketing plays</div></div>
    </div>
    <h2>What matters most</h2>
    <ol class="takeaways">${sum.takeaways.map((x) => `<li><span class="tk">${esc(x.title)}</span>${t(x.body)}</li>`).join('')}</ol>
    <h2>The landscape at a glance</h2>
    <div class="ringwrap">
      <div class="card">${ringSvg({ compact: true })}<p class="small muted" style="text-align:center;margin:6px 0 0">Larger dots are bigger threats. Click any dot for the profile. <a href="#/rings">Full ring view →</a></p></div>
      <div class="legend">${s.rings.map((r, i) => `<div class="ring" style="border-left-color:${RING_COLORS[i + 1]}"><h3>${esc(r.name)} <span class="muted small">· ${counts[i]} companies</span></h3><p>${t(r.description)}</p></div>`).join('')}</div>
    </div>
    <h2>Highest-threat competitors</h2>
    <div class="grid g3">${high.map(miniCard).join('')}</div>
    <h2>Where Locke wins, and where it is exposed</h2>
    <div class="grid g2">
      <div class="card win"><h3>Locke's edge</h3>${list(sum.wins)}</div>
      <div class="card"><h3>Where competitors are ahead</h3>${list(sum.gaps)}</div>
    </div>
    <h2>Recommended moves</h2>
    <div class="grid g3">${sum.moves.map((m) => `<div class="card"><h3>${esc(m.title)}</h3><p>${t(m.body)}</p></div>`).join('')}</div>
    <p style="margin-top:18px"><a href="#/plan">See the full marketing and sales plan →</a> · <a href="#/industries">Industry by industry →</a></p>`;
}

function miniCard(c) {
  return `<div class="card"><div class="profile-head">${logo(c, 40)}<div><h3 style="margin:0">${link(c)}</h3><div class="tags" style="margin-top:4px">${ringPill(c.ring)} ${threatPill(c.threat)}</div></div></div>
    <p class="small" style="margin-top:10px">${t(c.summary)}</p>
    <div class="small muted">${t(c.funding?.total)} raised · ${t(c.stage)}</div></div>`;
}

function rings() {
  const s = state.site;
  $app.innerHTML = `<div class="eyebrow">The rings</div><h1>From inner circle to outer circle</h1>
    <p class="lede">${t(s.rings_intro)}</p>
    <div class="ringwrap"><div class="card">${ringSvg()}</div>
    <div class="legend">${s.rings.map((r, i) => {
      const m = state.comps.filter((c) => c.ring === i + 1);
      return `<div class="ring" style="border-left-color:${RING_COLORS[i + 1]}"><h3>${esc(r.name)}</h3><p>${t(r.description)}</p><p class="small" style="margin-top:6px"><strong>Why it matters:</strong> ${t(r.why)}</p><p class="small" style="margin-top:6px">${m.map(link).join(' · ')}</p></div>`;
    }).join('')}</div></div>`;
}

const COLS = [
  ['name', 'Company'], ['ring', 'Ring'], ['category', 'Category'], ['threat', 'Threat'], ['buyer', 'Buyer'],
  ['entry', 'Entry price'], ['funding', 'Total funding'], ['stage', 'Stage'], ['customers', 'Customers (claimed)'],
];
function cell(c, k) {
  switch (k) {
    case 'name': return `<div class="name">${link(c)}${updPill(c)}</div><div class="small muted">${esc(c.tagline || '')}</div>`;
    case 'ring': return ringPill(c.ring);
    case 'threat': return threatPill(c.threat) + (c.partner_potential === 'High' ? ' ' + partnerPill(c) : '');
    case 'entry': return t(c.pricing?.entry);
    case 'funding': return t(c.funding?.total);
    case 'customers': return t(c.customers);
    default: return t(c[k]);
  }
}
const sortVal = (c, k) => ({ ring: c.ring * 10 + ({ High: 0, Medium: 1, Low: 2 }[c.threat] ?? 3), threat: { High: 0, Medium: 1, Low: 2 }[c.threat] ?? 3, entry: c.pricing?.entry || '', funding: -(c.funding?.total_usd_m || 0), customers: c.customers || '' }[k] ?? String(c[k] || '').toLowerCase());

function competitors() {
  const cats = [...new Set(state.comps.map((c) => c.category))].sort();
  $app.innerHTML = `<div class="eyebrow">All competitors</div><h1>Every company we track</h1>
    <p class="lede">Search, filter and sort. Figures marked <span class="pill est">est.</span> are third-party or Blue Lion estimates; everything else is company-stated or reported, with sources on each profile.</p>
    <div class="filters">
      <input id="q" placeholder="Search name, buyer, industry…" value="${esc(state.filters.q || '')}">
      <select id="fr"><option value="">All rings</option>${state.site.rings.map((r, i) => `<option value="${i + 1}" ${state.filters.r == i + 1 ? 'selected' : ''}>${esc(r.short)}</option>`).join('')}</select>
      <select id="fc"><option value="">All categories</option>${cats.map((c) => `<option ${state.filters.c === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
      <select id="ft"><option value="">Any threat</option>${['High', 'Medium', 'Low'].map((x) => `<option ${state.filters.t === x ? 'selected' : ''}>${x}</option>`).join('')}</select>
      <span class="small muted" id="count"></span>
    </div>
    <div class="table-wrap"><table><thead><tr>${COLS.map(([k, l]) => `<th data-k="${k}">${l}${state.sortKey === k ? (state.sortDir > 0 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr></thead><tbody id="tb"></tbody></table></div>`;
  const draw = () => {
    const f = state.filters, q = (f.q || '').toLowerCase();
    let rows = state.comps.filter((c) => (!f.r || c.ring == f.r) && (!f.c || c.category === f.c) && (!f.t || c.threat === f.t) && (!q || JSON.stringify(c).toLowerCase().includes(q)));
    rows.sort((a, b) => { const x = sortVal(a, state.sortKey), y = sortVal(b, state.sortKey); return (x > y ? 1 : x < y ? -1 : 0) * state.sortDir; });
    document.getElementById('tb').innerHTML = rows.map((c) => `<tr>${COLS.map(([k]) => `<td>${cell(c, k)}</td>`).join('')}</tr>`).join('');
    document.getElementById('count').textContent = `${rows.length} of ${state.comps.length}`;
  };
  ['q', 'fr', 'fc', 'ft'].forEach((id) => document.getElementById(id).addEventListener('input', (e) => { state.filters[{ q: 'q', fr: 'r', fc: 'c', ft: 't' }[id]] = e.target.value; draw(); }));
  document.querySelectorAll('th').forEach((th) => th.addEventListener('click', () => { const k = th.dataset.k; state.sortDir = state.sortKey === k ? -state.sortDir : 1; state.sortKey = k; competitors(); }));
  draw();
}

function profile(id) {
  const c = byId(id);
  if (!c) return ($app.innerHTML = `<p>Not found. <a href="#/competitors">Back to all competitors</a></p>`);
  const p = c.pricing || {}, f = c.funding || {};
  const inds = state.inds.filter((i) => (i.competitors || []).includes(c.id));
  $app.innerHTML = `<a class="back" href="#/competitors">← All competitors</a>
    <div class="profile-head">${logo(c)}<div style="flex:1;min-width:260px">
      <div class="eyebrow">${esc(c.category)}</div><h1 style="margin-bottom:4px">${esc(c.name)}${updPill(c)}</h1>
      <div class="tags">${ringPill(c.ring)} ${threatPill(c.threat)} ${partnerPill(c)} ${c.url ? `<a class="pill" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.url.replace(/^https?:\/\//, ''))} ↗</a>` : ''}</div>
      ${c.tagline ? `<p class="muted" style="margin-top:8px"><em>“${esc(c.tagline)}”</em></p>` : ''}
    </div></div>
    ${c.launch_note ? `<div class="callout upd-callout">${updBadge} <strong>Since Locke's launch.</strong> ${t(c.launch_note)}</div>` : ''}
    <div class="callout"><strong>Executive summary.</strong> ${t(c.summary)}</div>
    <div class="facts">
      <div class="fact"><div class="k">Total funding</div><div class="v">${t(f.total)}</div></div>
      <div class="fact"><div class="k">Stage</div><div class="v">${t(c.stage)}</div></div>
      <div class="fact"><div class="k">Customers (claimed)</div><div class="v">${t(c.customers)}</div></div>
      <div class="fact"><div class="k">Entry price</div><div class="v">${t(p.entry)}</div></div>
    </div>
    <div class="grid g2">
      <div class="card"><h3>Positioning and audience</h3><dl class="dl">
        <dt>What they sell</dt><dd>${t(c.what_they_sell)}</dd>
        <dt>Who buys</dt><dd>${t(c.buyer)}</dd>
        <dt>Industries</dt><dd>${tags(c.industries) || '<span class="muted">Horizontal</span>'}</dd>
        <dt>Channels</dt><dd>${tags(c.channels)}</dd>
        <dt>Trust and compliance</dt><dd>${t(c.compliance)}</dd>
        <dt>Governance features</dt><dd>${t(c.governance)}</dd>
      </dl></div>
      <div class="card"><h3>Business</h3><dl class="dl">
        <dt>Pricing</dt><dd>${t(p.summary)}</dd>
        <dt>Pricing model</dt><dd>${t(p.model)}</dd>
        <dt>Latest round</dt><dd>${t(f.latest)}</dd>
        <dt>Valuation</dt><dd>${t(f.valuation)}</dd>
        <dt>Key investors</dt><dd>${t((f.investors || []).join(', '))}</dd>
        <dt>Revenue / ARR</dt><dd>${t(c.revenue)}</dd>
        <dt>Employees</dt><dd>${t(c.employees)}</dd>
        <dt>Founded · HQ</dt><dd>${t([c.founded, c.hq].filter(Boolean).join(' · '))}</dd>
        <dt>Notable customers</dt><dd>${t((c.notable_customers || []).join(', '))}</dd>
      </dl></div>
    </div>
    <div class="grid g3" style="margin-top:16px">
      <div class="card"><h3>Their strengths</h3>${list(c.strengths)}</div>
      <div class="card"><h3>Their weaknesses</h3>${list(c.weaknesses)}</div>
      <div class="card win"><h3>How Locke wins</h3>${list(c.how_locke_wins)}</div>
    </div>
    ${c.recent ? `<h2>Recent developments</h2><p>${t(c.recent)}</p>` : ''}
    ${c.watch ? `<div class="callout warn"><strong>What to watch.</strong> ${t(c.watch)}</div>` : ''}
    ${inds.length ? `<h2>Shows up in these priority industries</h2><div class="tags">${inds.map((i) => `<a class="pill" href="#/i/${i.id}">${esc(i.name)}</a>`).join('')}</div>` : ''}
    <h2>Sources</h2>${c.estimates ? `<p class="small"><span class="pill est">Estimates</span> ${t(c.estimates)}</p>` : ''}
    <ul class="sources">${(c.sources || []).map((s) => `<li><a href="${esc(s)}" target="_blank" rel="noopener">${esc(s)}</a></li>`).join('')}</ul>
    <p class="small muted">Last verified ${esc(c.verified || state.site.updated)}.</p>`;
}

function compare() {
  const s = state.site;
  const rows = state.comps.filter((c) => c.ring <= 2 || c.compare);
  const W = 640, H = 460, pad = 50;
  let m = `<svg viewBox="0 0 ${W} ${H}"><rect x="${pad}" y="10" width="${W - pad - 10}" height="${H - pad - 10}" fill="#fafbfd" stroke="#e2e8f0"/>`;
  m += `<line x1="${(W + pad) / 2}" y1="10" x2="${(W + pad) / 2}" y2="${H - pad}" stroke="#e2e8f0" stroke-dasharray="4"/><line x1="${pad}" y1="${(H - pad + 10) / 2}" x2="${W - 10}" y2="${(H - pad + 10) / 2}" stroke="#e2e8f0" stroke-dasharray="4"/>`;
  m += `<text x="${pad}" y="${H - pad + 22}" font-size="11" fill="#64748b">${esc(s.matrix.x_low)}</text><text x="${W - 10}" y="${H - pad + 22}" font-size="11" fill="#64748b" text-anchor="end">${esc(s.matrix.x_high)}</text>`;
  m += `<text x="${(W + pad) / 2}" y="${H - 8}" font-size="12" font-weight="600" text-anchor="middle" fill="#0f1b2d">${esc(s.matrix.x_label)}</text>`;
  m += `<text transform="translate(16 ${(H - pad) / 2}) rotate(-90)" font-size="12" font-weight="600" text-anchor="middle" fill="#0f1b2d">${esc(s.matrix.y_label)}</text>`;
  m += `<text x="${pad + 6}" y="26" font-size="11" fill="#64748b">${esc(s.matrix.y_high)}</text><text x="${pad + 6}" y="${H - pad - 6}" font-size="11" fill="#64748b">${esc(s.matrix.y_low)}</text>`;
  const pt = (x, y) => [pad + (x / 100) * (W - pad - 10), 10 + (1 - y / 100) * (H - pad - 10)];
  state.comps.filter((c) => c.pos && (c.ring <= 2 || c.threat !== 'Low')).forEach((c) => {
    const [x, y] = pt(c.pos[0], c.pos[1]);
    m += `<a href="#/c/${c.id}"><title>${esc(c.name)}</title><circle cx="${x}" cy="${y}" r="6" fill="${RING_COLORS[c.ring]}" stroke="#fff" stroke-width="1.5"/><text x="${x + 8}" y="${y + 4}" font-size="10" fill="#0f1b2d">${esc(c.short || c.name)}</text></a>`;
  });
  const [lx, ly] = pt(s.matrix.locke[0], s.matrix.locke[1]);
  m += `<circle cx="${lx}" cy="${ly}" r="11" fill="#1d4ed8" stroke="#fff" stroke-width="2"/><text x="${lx + 14}" y="${ly + 4}" font-size="12" font-weight="700" fill="#1d4ed8">Locke</text></svg>`;
  $app.innerHTML = `<div class="eyebrow">Compare</div><h1>Positioning and price, side by side</h1>
    <p class="lede">${t(s.matrix.intro)}</p>
    <div class="grid g2" style="align-items:start"><div class="matrix">${m}</div>
      <div class="card"><h3>How to read it</h3>${list(s.matrix.notes)}</div></div>
    <h2>Locke's own pricing ${updBadge}</h2><p class="section-note">Now published on digitallocke.ai. See <a href="#/launch">Since launch</a> for price per minute against rivals.</p>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th>Source</th><th>Price</th><th>What it implies</th></tr></thead><tbody>
      ${s.locke_pricing.map((r) => `<tr><td><strong>${esc(r.source)}</strong></td><td>${t(r.price)}</td><td>${t(r.note)}</td></tr>`).join('')}</tbody></table></div>
    <h2>Price and business model, inner and second rings</h2>
    <p class="section-note">Click a column to sort on the All Competitors page; this view is fixed to the rings closest to Locke.</p>
    <div class="table-wrap"><table><thead><tr><th>Company</th><th>Ring</th><th>Pricing model</th><th>Published pricing</th><th>Funding · stage</th><th>Governance</th></tr></thead><tbody>
      ${rows.map((c) => `<tr><td class="name">${link(c)}</td><td>${ringPill(c.ring)}</td><td>${t(c.pricing?.model)}</td><td class="small">${t(c.pricing?.summary)}</td><td class="small">${t(c.funding?.total)}<br><span class="muted">${t(c.stage)}</span></td><td class="small">${t(c.governance)}</td></tr>`).join('')}
    </tbody></table></div>
    <h2>Feature checklist: what buyers will compare</h2>
    <div class="table-wrap"><table><thead><tr><th>Capability</th>${s.feature_matrix.columns.map((x) => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>
      ${s.feature_matrix.rows.map((r) => `<tr><td><strong>${esc(r[0])}</strong></td>${r.slice(1).map((v) => `<td>${v === 'yes' ? '✅' : v === 'partial' ? '◐' : v === 'no' ? '—' : t(v)}</td>`).join('')}</tr>`).join('')}
    </tbody></table></div>
    <p class="small muted">✅ yes · ◐ partial or depends on how the customer builds it · — not offered. ${t(s.feature_matrix.note)}</p>`;
}

function industries() {
  $app.innerHTML = `<div class="eyebrow">Industries</div><h1>Priority industries: who Locke meets, and how to win</h1>
    <p class="lede">${t(state.site.industries_intro)}</p>
    <div class="grid g3 ind-grid">${state.inds.map((i) => `<div class="card" onclick="location.hash='#/i/${i.id}'">
      <div class="tags" style="margin-bottom:6px"><span class="pill ${i.tier === 'Wave 1' ? 'hi' : i.tier === 'Wave 2' ? 'med' : ''}">${esc(i.tier)}</span></div>
      <h3>${esc(i.name)}${i.launch_note ? ' ' + updBadge : ''}</h3><p class="small">${t(i.summary)}</p>
      <div class="small muted">Main rivals: ${(i.competitors || []).slice(0, 4).map((id) => byId(id)?.short || byId(id)?.name || id).join(', ')}</div></div>`).join('')}</div>
    <h2>How we scored them</h2>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th>Industry</th>${state.site.score_criteria.map((x) => `<th>${esc(x)}</th>`).join('')}<th>Total</th></tr></thead><tbody>
      ${[...state.inds].sort((a, b) => sum(b.scores) - sum(a.scores)).map((i) => `<tr><td><a href="#/i/${i.id}">${esc(i.name)}</a></td>${(i.scores || []).map((v) => `<td>${scoreBar(v)}</td>`).join('')}<td><strong>${sum(i.scores)}</strong></td></tr>`).join('')}
    </tbody></table></div><p class="small muted">${t(state.site.score_note)}</p>`;
}
const sum = (a) => (a || []).reduce((x, y) => x + y, 0);
const scoreBar = (v) => `<span class="score" title="${v}/5">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= v ? 'on' : ''}"></i>`).join('')}</span>`;
const owner = (o) => `<span class="owner ${o === 'Blue Lion' ? 'bl' : o === 'Locke' ? 'locke' : 'partner'}">${esc(o)}</span>`;

function industry(id) {
  const i = state.inds.find((x) => x.id === id);
  if (!i) return industries();
  const comps = (i.competitors || []).map(byId).filter(Boolean);
  const playTable = (rows) => `<div class="table-wrap" style="max-height:none"><table><thead><tr><th style="width:26%">Play</th><th>What we do</th><th style="width:110px">Owner</th></tr></thead><tbody>${rows.map((r) => `<tr><td><strong>${esc(r.play)}</strong></td><td>${t(r.detail)}</td><td>${owner(r.owner)}</td></tr>`).join('')}</tbody></table></div>`;
  $app.innerHTML = `<a class="back" href="#/industries">← All industries</a>
    <div class="eyebrow">${esc(i.tier)} · ${esc(i.group || '')}</div><h1>${esc(i.name)}</h1><p class="lede">${t(i.summary)}</p>
    ${i.launch_note ? `<div class="callout upd-callout">${updBadge} <strong>Since Locke's launch.</strong> ${t(i.launch_note)}</div>` : ''}
    <div class="toc"><a href="#comp">Competitors here</a><a href="#pos">Positioning</a><a href="#mkt">Marketing</a><a href="#sales">Sales</a><a href="#kpi">Targets</a></div>
    <div class="grid g3" style="margin-top:12px">
      <div class="card"><h3>The buyer</h3><p class="small">${t(i.buyer)}</p></div>
      <div class="card"><h3>The pain</h3><p class="small">${t(i.pain)}</p></div>
      <div class="card"><h3>Guardrails that matter</h3><p class="small">${t(i.guardrails)}</p></div>
    </div>
    <h2 id="comp">Who Locke will run into</h2>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th>Competitor</th><th>Ring</th><th>Their angle in this industry</th></tr></thead><tbody>
      ${comps.map((c) => `<tr><td class="name">${link(c)}</td><td>${ringPill(c.ring)}</td><td class="small">${t((i.competitor_notes || {})[c.id] || c.summary)}</td></tr>`).join('')}
      ${(i.status_quo ? `<tr><td class="name">Status quo</td><td><span class="pill">Today</span></td><td class="small">${t(i.status_quo)}</td></tr>` : '')}
    </tbody></table></div>
    <h2 id="pos">Positioning against them</h2>
    <div class="callout"><strong>Message:</strong> ${t(i.message)}</div>
    <div class="grid g2"><div class="card"><h3>Proof points to lead with</h3>${list(i.proof)}</div><div class="card"><h3>Objections and answers</h3>${(i.objections || []).map((o) => `<p class="small"><strong>“${esc(o.q)}”</strong><br>${t(o.a)}</p>`).join('')}</div></div>
    <h2 id="mkt">Marketing plays</h2>${playTable(i.marketing || [])}
    <h2 id="sales">Sales plays</h2>${playTable(i.sales || [])}
    <div class="grid g2" style="margin-top:16px">
      <div class="card"><h3>Where these buyers gather</h3>${list(i.channels)}</div>
      <div class="card"><h3>Offer and pricing angle</h3><p class="small">${t(i.offer)}</p></div>
    </div>
    <h2 id="kpi">First 90-day targets</h2>${list(i.kpis)}
    ${i.sources?.length ? `<h2>Sources</h2><ul class="sources">${i.sources.map((s) => `<li><a href="${esc(s)}" target="_blank" rel="noopener">${esc(s)}</a></li>`).join('')}</ul>` : ''}`;
}

function plan() {
  const p = state.site.plan;
  $app.innerHTML = `<div class="eyebrow">Marketing &amp; sales</div><h1>${esc(p.headline)}</h1><p class="lede">${t(p.lede)}</p>
    <h2>Positioning against the field</h2>
    <div class="callout"><strong>Category we claim:</strong> ${t(p.category)}</div>
    <div class="grid g2">${p.pillars.map((x) => `<div class="card"><h3>${esc(x.title)}</h3><p class="small">${t(x.body)}</p><p class="small muted"><strong>Beats:</strong> ${t(x.beats)}</p></div>`).join('')}</div>
    <h2>Competitive plays by ring</h2>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th>Ring</th><th>How we treat them</th><th>What we say</th></tr></thead><tbody>
      ${p.by_ring.map((r, k) => `<tr><td>${ringPill(k + 1)}</td><td class="small">${t(r.stance)}</td><td class="small">${t(r.say)}</td></tr>`).join('')}</tbody></table></div>
    <h2>Industry sequence</h2>
    <div class="grid g3">${p.waves.map((w) => `<div class="card"><h3>${esc(w.name)}</h3><p class="small">${t(w.why)}</p>${tags(w.industries)}</div>`).join('')}</div>
    <h2>First 90 days</h2>
    <div class="grid g3">${p.phases.map((ph) => `<div class="card"><div class="eyebrow">${esc(ph.when)}</div><h3>${esc(ph.title)}</h3>${list(ph.items)}</div>`).join('')}</div>
    <h2>Who does what</h2>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th>Workstream</th><th>Owner</th><th>Notes</th></tr></thead><tbody>
      ${p.owners.map((o) => `<tr><td><strong>${esc(o.work)}</strong></td><td>${owner(o.owner)}</td><td class="small">${t(o.note)}</td></tr>`).join('')}</tbody></table></div>
    <h2>Competitive intelligence, ongoing</h2>${list(p.ci)}
    <h2>Metrics we would report</h2>${list(p.metrics)}`;
}

function sources() {
  const s = state.site.method;
  const all = [...new Set(state.comps.flatMap((c) => c.sources || []))].sort();
  $app.innerHTML = `<div class="eyebrow">Method</div><h1>How this was built, and how to keep it current</h1>
    <div class="grid g2"><div class="card"><h3>Method</h3>${list(s.how)}</div><div class="card"><h3>Ratings explained</h3>${list(s.ratings)}</div></div>
    ${state.site.changelog ? `<h2>Change log</h2>${state.site.changelog.map((x) => `<div class="card tight" style="margin-bottom:10px"><strong>${esc(x.date)}</strong>${list(x.items)}</div>`).join('')}` : ''}
    <h2>How to update this site</h2>${list(s.update)}
    <h2>Caveats</h2>${list(s.caveats)}
    <h2>All sources (${all.length})</h2><ul class="sources">${all.map((u) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a></li>`).join('')}</ul>`;
}


/* ---------- Since launch (Dec 21, 2026) ---------- */
const statusPill = (st) => `<span class="pill ${st === 'Done' ? 'lo' : st === 'Partly' ? 'med' : 'hi'}">${esc(st)}</span>`;
const sevPill = (st) => `<span class="pill ${st === 'High' ? 'hi' : st === 'Medium' ? 'med' : 'lo'}">${esc(st)}</span>`;
const verdictPill = (v) => `<span class="pill ${v === 'Ownable' || v === 'Lead' ? 'lo' : v === 'Contested' || v === 'Narrow' || v.startsWith('Lead with') ? 'med' : 'hi'}">${esc(v)}</span>`;
function launch() {
  const L = state.site.launch;
  const cn = (id) => (byId(id) ? link(byId(id)) : '');
  $app.innerHTML = `<div class="eyebrow">Since launch · ${esc(state.site.launch_banner.date)}</div><h1>${esc(L.headline)}</h1><p class="lede">${t(L.lede)}</p>
    <div class="toc"><a href="#l-what">What launched</a><a href="#l-score">Scorecard</a><a href="#l-obs">Observations</a><a href="#l-crit">Critiques</a><a href="#l-opp">Opportunities</a><a href="#l-seg">By segment</a><a href="#l-price">Price per minute</a><a href="#l-news">Competitor moves</a></div>
    <h2 id="l-what">What Locke launched</h2>
    <div class="grid g3">${L.what_launched.map((x) => `<div class="card"><h3>${esc(x.title)}</h3><p class="small">${t(x.body)}</p></div>`).join('')}</div>
    <h2 id="l-score">Scorecard: our December 11 recommendations</h2><p class="section-note">${t(L.scorecard_intro)}</p>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th>We recommended</th><th style="width:90px">Status</th><th>What launched</th></tr></thead><tbody>
      ${L.scorecard.map((r) => `<tr><td><strong>${esc(r.rec)}</strong></td><td>${statusPill(r.status)}</td><td class="small">${t(r.note)}</td></tr>`).join('')}</tbody></table></div>
    <p class="small muted">${['Done', 'Partly', 'Not yet'].map((s) => `${L.scorecard.filter((r) => r.status === s).length} ${s.toLowerCase()}`).join(' · ')}</p>
    <h2 id="l-obs">New observations</h2>
    <ol class="takeaways">${L.observations.map((x) => `<li><span class="tk">${esc(x.title)}</span>${t(x.body)}</li>`).join('')}</ol>
    <h2 id="l-crit">Critiques: where the launch is exposed</h2>
    <div class="grid g2">${L.critiques.map((x) => `<div class="card"><div class="tags" style="margin-bottom:6px">${sevPill(x.severity)}</div><h3>${esc(x.title)}</h3><p class="small">${t(x.body)}</p></div>`).join('')}</div>
    <h2 id="l-opp">Opportunities the launch opens</h2>
    <div class="grid g3">${L.opportunities.map((x) => `<div class="card win"><h3>${esc(x.title)}</h3><p class="small">${t(x.body)}</p></div>`).join('')}</div>
    <h2 id="l-seg">Segment by segment</h2><p class="section-note">${t(L.segments_intro)}</p>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th>Locke page</th><th>Who Locke meets there</th><th>Our read</th><th>Call</th></tr></thead><tbody>
      ${L.segments.map((r) => `<tr><td><strong><a href="${esc(r.page)}" target="_blank" rel="noopener">${esc(r.name)} ↗</a></strong></td><td class="small">${t(r.rivals)}</td><td class="small">${t(r.read)}</td><td>${verdictPill(r.verdict)}</td></tr>`).join('')}</tbody></table></div>
    <h2 id="l-price">Price per minute, as an owner will compare it</h2><p class="section-note">${t(L.price_intro)}</p>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th>Plan</th><th>Price</th><th>Included</th><th>Per included minute</th><th>What you get</th></tr></thead><tbody>
      ${L.price_table.map((r) => `<tr class="${r.locke ? 'locke-row' : ''}"><td><strong>${esc(r.who)}</strong></td><td>${esc(r.price)}</td><td>${esc(r.incl)}</td><td>${t(r.per)}</td><td class="small">${t(r.what)}</td></tr>`).join('')}</tbody></table></div>
    <h2 id="l-news">Competitor moves worth noting</h2><p class="section-note">${t(L.news_intro)}</p>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th style="width:110px">Date</th><th>Who</th><th>What happened</th><th>Why it matters to Locke</th></tr></thead><tbody>
      ${L.news.map((r) => `<tr><td class="small">${esc(r.date)}</td><td><strong>${esc(r.who)}</strong><br><span class="small">${cn(r.id)}</span></td><td class="small">${t(r.what)} <a href="${esc(r.src)}" target="_blank" rel="noopener">Source ↗</a></td><td class="small">${t(r.so)}</td></tr>`).join('')}</tbody></table></div>
    <p style="margin-top:18px"><a href="#/unique">Next: what makes Locke truly unique →</a> · <a href="#/muddy">What Dr. Muddy's brain said →</a></p>`;
}

function unique() {
  const U = state.site.unique;
  $app.innerHTML = `<div class="eyebrow">What makes Locke unique · ${updBadge}</div><h1>${esc(U.headline)}</h1><p class="lede">${t(U.lede)}</p>
    <h2>The copy test</h2><p class="section-note">${t(U.test_intro)}</p>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th>Claim on digitallocke.ai</th><th>Who else can say it today</th><th style="width:110px">Verdict</th><th>What to do with it</th></tr></thead><tbody>
      ${U.test.map((r) => `<tr><td><strong>${esc(r.claim)}</strong></td><td class="small">${t(r.others)}</td><td>${verdictPill(r.verdict)}</td><td class="small">${t(r.use)}</td></tr>`).join('')}</tbody></table></div>
    <h2>Three things only Locke can say</h2><p class="section-note">${t(U.pillars_intro)}</p>
    <div class="grid g3">${U.pillars.map((x) => `<div class="card win"><h3>${esc(x.title)}</h3><p class="small">${t(x.claim)}</p><p class="small"><strong>Turn it into a moat:</strong> ${t(x.moat)}</p><p class="small muted"><strong>Proof to show:</strong> ${t(x.proof)}</p></div>`).join('')}</div>
    <div class="callout" style="margin-top:18px">${t(U.line)}</div>
    <div class="grid g2" style="margin-top:16px">
      <div class="card"><h3>Where Locke should not compete</h3>${list(U.dont)}</div>
      <div class="card"><h3>Why pay more</h3><p class="small">${t(U.price_link)}</p></div>
    </div>`;
}

function muddy() {
  const M = state.site.muddy;
  $app.innerHTML = `<div class="eyebrow">What the brain said · ${updBadge}</div><h1>${esc(M.headline)}</h1><p class="lede">${t(M.lede)}</p>
    <h2>Six signals</h2>
    <ol class="takeaways">${M.signals.map((x) => `<li><span class="tk">${esc(x.title)}</span>${t(x.body)}</li>`).join('')}</ol>
    <h2>In its own words</h2>
    <div class="table-wrap" style="max-height:none"><table><thead><tr><th style="width:24%">Topic</th><th>What the brain said</th></tr></thead><tbody>
      ${M.quotes.map((r) => `<tr><td><strong>${esc(r.topic)}</strong></td><td>${t(r.q)}</td></tr>`).join('')}</tbody></table></div>
    <h2>What to watch</h2>
    <div class="grid g2">${M.watch.map((x) => `<div class="card"><h3>${esc(x.title)}</h3><p class="small">${t(x.body)}</p></div>`).join('')}</div>
    <div class="callout upd-callout" style="margin-top:18px">${t(M.site_impact)}</div>
    <p style="margin-top:18px"><a href="#/unique">See how this fits the Unique edge →</a></p>`;
}

window.addEventListener('hashchange', route);
document.addEventListener('click', (e) => { const a = e.target.closest('.toc a'); if (!a) return; const el = document.getElementById(a.getAttribute('href').slice(1)); if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); } });
document.getElementById('navToggle').addEventListener('click', () => document.getElementById('nav').classList.toggle('open'));
load().catch((e) => ($app.innerHTML = `<p>Could not load data: ${esc(e.message)}</p>`));
