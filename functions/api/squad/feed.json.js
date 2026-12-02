import { publicSquad, profilesFor } from '../_lib/squadPublish.js';
import { buildSquadFeed, privateKeysIn } from '../_lib/squadFeed.js';
import { careerData, careerFor } from '../_lib/squadCareer.js';
import { parseJson } from '../_lib/squadProfiles.js';

// GET /api/squad/feed.json -- this season's live squad for Aeson Sports' match commentary (built by
// _lib/squadFeed.js). Needs the header "x-feed-key: <SQUAD_FEED_KEY>" (401 otherwise; 503 if the key
// is not set). Kept for 5 minutes. Browsers may only call it from aesonsports.com, but the key belongs
// on Aeson's server: never put it in a web page.
const ORIGINS = ['https://www.aesonsports.com', 'https://aesonsports.com'];
const TTL = 300;
const cors = request => {
  const o = request.headers.get('Origin');
  return ORIGINS.includes(o) ? { 'Access-Control-Allow-Origin': o, 'Access-Control-Allow-Methods': 'GET, OPTIONS', 'Access-Control-Allow-Headers': 'x-feed-key', 'Access-Control-Max-Age': '600', Vary: 'Origin' } : { Vary: 'Origin' };
};
const json = (request, d, status = 200, extra = {}) => Response.json(d, { status, headers: { 'X-Robots-Tag': 'noindex', ...cors(request), ...extra } });
const sameText = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

export const onRequestOptions = ({ request }) => new Response(null, { status: 204, headers: cors(request) });

export async function onRequestGet({ request, env }) {
  const want = String(env.SQUAD_FEED_KEY || '');
  if (!want) return json(request, { error: 'The squad feed is not set up yet.' }, 503, { 'Cache-Control': 'no-store' });
  if (!sameText(request.headers.get('x-feed-key') || '', want)) return json(request, { error: 'Unauthorized' }, 401, { 'Cache-Control': 'no-store' });

  const url = new URL(request.url), origin = String(env.SITE_URL || url.origin).replace(/\/+$/, '');
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const key = new Request(`${url.origin}/__squad-feed-json`);
  const hit = cache ? await cache.match(key).catch(() => null) : null;
  const headers = { 'Cache-Control': `private, max-age=${TTL}` };
  if (hit) return json(request, await hit.json(), 200, headers);
  try {
    const squad = await publicSquad(env);
    const ids = new Set([...squad.players, ...squad.staff, ...squad.loans].map(x => x.id));
    // The two commentary notes, from the approved (live) version only.
    const notes = new Map();
    for (const r of await profilesFor(env.DB, { season: squad.season, statuses: ['LIVE', 'ON_LOAN'] })) {
      if (!ids.has(r.id)) continue;
      const d = parseJson(r.data_json, {});
      notes.set(r.id, { careerHighlight: String(d.careerHighlight || '').trim() || null, interestingFact: String(d.interestingFact || '').trim() || null });
    }
    let site = {};
    try { site = await (await env.ASSETS.fetch(new URL('/data/site.json', url))).json(); } catch { /* defaults */ }
    const startMonth = /^\d{4}-(\d{2})-\d{2}$/.test(site.seasonStart || '') ? Number(site.seasonStart.slice(5, 7)) : 8;
    const career = new Map();
    try {
      const data = await careerData(env.DB, { startMonth });
      for (const p of [...squad.players, ...squad.loans.filter(x => !x.role)]) career.set(p.id, careerFor(data, [p.slug, ...(p.oldSlugs || [])], { goalkeeper: p.positionGroup === 'Goalkeeper' }));
    } catch (err) { console.error('[squad feed] career', err); }
    const doc = buildSquadFeed({ squad, notes, career, origin });
    const leak = privateKeysIn(doc);
    if (leak.length) { console.error('[squad feed] refused, private keys:', leak.join(', ')); return json(request, { error: 'The feed could not be made.' }, 500, { 'Cache-Control': 'no-store' }); }
    if (cache) await cache.put(key, new Response(JSON.stringify(doc), { headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${TTL}` } })).catch(() => null);
    return json(request, doc, 200, headers);
  } catch (err) {
    console.error('[squad feed]', err);
    return json(request, { error: 'Could not load the squad.' }, 500, { 'Cache-Control': 'no-store' });
  }
}
