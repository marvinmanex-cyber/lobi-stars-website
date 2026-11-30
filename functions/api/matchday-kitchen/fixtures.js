import { listMatches, toSummary } from '../_lib/matchCentre.js';
import { decorateMatches } from '../_lib/ticketShop.js';

// GET /api/matchday-kitchen/fixtures?upcoming=1 -- the matches MatchDay Kitchen opens around (Shared contract, section 5).
// Only for MatchDay Kitchen: Authorization: Bearer <LSFC_FIXTURES_TOKEN>. A match's fixtureId never changes (the database id).
const equal = (a, b) => {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
};
const LAGOS = 3600e3;
const lagosIso = iso => { const t = new Date(iso); return Number.isNaN(t.getTime()) ? null : new Date(t.getTime() + LAGOS).toISOString().replace(/\.\d{3}Z$/, '+01:00'); };
const STATUS = { scheduled: 'scheduled', live: 'live', 'half-time': 'live', 'full-time': 'finished', postponed: 'postponed', cancelled: 'cancelled' };

export async function onRequestGet({ request, env }) {
  const token = String(env.LSFC_FIXTURES_TOKEN || ''), got = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token || token.length < 32 || !equal(got, token)) return Response.json({ error: 'unauthorized' }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  // Every visible match (the live list), and any that were cancelled today or later so MatchDay Kitchen does not open for them.
  const rows = await listMatches(env.DB);
  const cancelled = await env.DB.prepare(`SELECT e.*, m.status FROM events e JOIN match_centre m ON m.event_id = e.id WHERE e.active = 0 AND m.status = 'cancelled'`).all().catch(() => ({ results: [] }));
  const today = new Date(Date.now() + LAGOS).toISOString().slice(0, 10);
  const isLobi = n => /lobi stars/i.test(n || '');
  // A postponement entered in League › Fixtures counts too (the same rule as the fixtures page).
  const live = await decorateMatches(env, rows.map(r => toSummary(r, r)), rows);
  const list0 = live.map(m => (m.league_status === 'postponed' && !['live', 'half-time'].includes(m.status) ? { ...m, status: 'postponed' } : m.league_status === 'cancelled' && !['live', 'half-time'].includes(m.status) ? { ...m, status: 'cancelled' } : m));
  const out = [...list0, ...(cancelled.results || []).map(r => ({ ...toSummary(r, r), status: 'cancelled' }))]
    .filter(m => (isLobi(m.home_team) || isLobi(m.away_team)) && m.event_date)
    .map(m => ({
      fixtureId: `lsfc-${m.id}`, home: m.home_team, away: m.away_team, kickoff: lagosIso(m.event_date), venue: m.venue || 'McCarthy Stadium',
      isHome: !!m.is_home, competition: m.competition || 'NPFL', status: STATUS[m.status] || 'scheduled',
    }))
    .filter(m => m.kickoff && m.kickoff.slice(0, 10) >= today && m.status !== 'finished')
    .sort((a, b) => a.kickoff.localeCompare(b.kickoff));
  const list = new URL(request.url).searchParams.get('upcoming') === '1' ? out.slice(0, 20) : out;
  return Response.json({ fixtures: list }, { headers: { 'Cache-Control': 'no-store' } });
}
