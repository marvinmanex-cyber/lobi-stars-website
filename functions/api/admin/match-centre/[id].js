import { requireAdmin, requireAdminUser } from '../../_lib/adminEvents.js';
import { can } from '../../_lib/adminRoles.js';
import { logAdminAction } from '../../_lib/adminSession.js';
import { parseStreams } from '../../_lib/streams.js';
import { settlePredictions } from '../../_lib/predict.js';
import { notifyFans } from '../../_lib/notify.js';
import { autoAlert } from '../../_lib/matchAlerts.js';
import { parsePlayerStats, savePlayerStats, loadPlayerStats } from '../../_lib/stats.js';
import { fromLiveMatchControl } from '../../_lib/scores/consensus.js';
import { loadMatch, toPublic, parseCentrePayload, parseSquad, scoreInt, isHomeGame, LIVE_STATUSES, nextSecondHalfAt, stampTimeline } from '../../_lib/matchCentre.js';
import { mediaLineup } from '../../_lib/motm.js';

async function roster(request, env) {
  try {
    const res = await env.ASSETS.fetch(new URL('/data/players.json', request.url));
    return res.ok ? await res.json() : [];
  } catch {
    return [];
  }
}

// GET /api/admin/match-centre/:id -- the match plus its Match Centre data.
export async function onRequestGet({ request, env, params }) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;
  const m = await loadMatch(env.DB, params.id);
  if (!m) return Response.json({ error: 'Match not found' }, { status: 404 });
  return Response.json({
    match: {
      ...toPublic(m.event, m.centre), auto_closed: !!m.centre?.auto_closed,
      youtube_url: m.centre?.youtube_url || '', facebook_url: m.centre?.facebook_url || '',
      // The Media Centre line-up (staff only): fills an empty matchday squad.
      media_lineup: await mediaLineup(env.DB, m.event.id),
      playerStats: await loadPlayerStats(env.DB, params.id),
    },
    serverTime: new Date().toISOString(),
  });
}

// PUT /api/admin/match-centre/:id -- save status, score, preview, line-ups,
// timeline, report, stats, gallery and the matchday squad.
export async function onRequestPut({ request, env, params, waitUntil }) {
  const { admin, denied } = await requireAdminUser(request, env);
  if (denied) return denied;
  const m = await loadMatch(env.DB, params.id);
  if (!m) return Response.json({ error: 'Match not found' }, { status: 404 });

  let body;
  try { body = await request.json(); } catch { return Response.json({ error: 'Invalid JSON body' }, { status: 400 }); }
  const { value: v } = parseCentrePayload(body);
  const streams = parseStreams(body);
  if (streams.error) return Response.json({ error: streams.error }, { status: 400 });
  // Stream links only apply to home games.
  let s = isHomeGame(m.event) ? streams.value : { youtube_url: null, facebook_url: null };
  const players = await roster(request, env);
  let squad = parseSquad(body.squad, players);

  // Each part of the form needs its own permission. Parts this person can't
  // change are kept exactly as they were (so saving never wipes them).
  const old = m.centre || {};
  const control = can(admin, 'matchday.live_control');
  if (!control) {
    v.status = old.status || 'scheduled'; v.home_score = old.home_score ?? null; v.away_score = old.away_score ?? null;
    v.timeline_json = old.timeline_json ?? v.timeline_json;
  }
  if (!control && !can(admin, 'matchday.squad.edit')) {
    v.lineups_json = old.lineups_json ?? v.lineups_json;
    try { squad = old.squad_json ? JSON.parse(old.squad_json) : squad; } catch { /* keep the parsed one */ }
  }
  if (!control && !can(admin, 'matchday.stats.edit')) { v.stats_json = old.stats_json ?? v.stats_json; delete body.playerStats; }
  if (!control && !can(admin, 'broadcast.watch_live.edit')) s = { youtube_url: old.youtube_url ?? null, facebook_url: old.facebook_url ?? null };
  if (!control && !can(admin, 'matchday.live_updates')) {
    v.preview = old.preview ?? v.preview; v.report = old.report ?? v.report; v.gallery_json = old.gallery_json ?? v.gallery_json;
  }

  // Keep the recorded kick-off / end times consistent with a status chosen
  // from the dropdown (the big Kick-off / Full-time buttons are preferred).
  const now = new Date().toISOString();
  const prev = m.centre || {};
  const kickoffAt = LIVE_STATUSES.includes(v.status) || v.status === 'full-time' ? (prev.kickoff_at || now) : (v.status === 'scheduled' ? null : prev.kickoff_at || null);
  const endedAt = v.status === 'full-time' ? (prev.ended_at || now) : null;
  const secondHalfAt = nextSecondHalfAt(prev, v.status, now);
  try { v.timeline_json = JSON.stringify(stampTimeline(JSON.parse(v.timeline_json || '[]'), JSON.parse(prev.timeline_json || '[]'), now)); } catch { /* keep as sent */ }

  await env.DB.prepare(
    `INSERT INTO match_centre
       (event_id, status, home_score, away_score, preview, report, lineups_json, timeline_json, stats_json, gallery_json,
        squad_json, kickoff_at, ended_at, youtube_url, facebook_url, second_half_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(event_id) DO UPDATE SET
       status = excluded.status, home_score = excluded.home_score, away_score = excluded.away_score,
       preview = excluded.preview, report = excluded.report, lineups_json = excluded.lineups_json,
       timeline_json = excluded.timeline_json, stats_json = excluded.stats_json,
       gallery_json = excluded.gallery_json, squad_json = excluded.squad_json,
       kickoff_at = excluded.kickoff_at, ended_at = excluded.ended_at,
       youtube_url = excluded.youtube_url, facebook_url = excluded.facebook_url, second_half_at = excluded.second_half_at,
       auto_closed = CASE WHEN excluded.status = 'full-time' THEN match_centre.auto_closed ELSE 0 END,
       updated_at = excluded.updated_at`
  ).bind(
    params.id, v.status, v.home_score, v.away_score, v.preview, v.report,
    v.lineups_json, v.timeline_json, v.stats_json, v.gallery_json, JSON.stringify(squad), kickoffAt, endedAt, s.youtube_url, s.facebook_url, secondHalfAt
  ).run();

  // Score verification: Live Match Control is one source for this match.
  waitUntil(fromLiveMatchControl(env, params.id, { status: v.status, home: v.home_score, away: v.away_score, admin }));
  // The Activity Log: status and score changes.
  const label = `${m.event.home_team} VS ${m.event.away_team}`;
  if (v.status !== (old.status || 'scheduled') || v.home_score !== (old.home_score ?? null) || v.away_score !== (old.away_score ?? null)) {
    await logAdminAction(env.DB, admin, 'match_update', `${label}: ${old.status || 'scheduled'} ${old.home_score ?? '-'}-${old.away_score ?? '-'} -> ${v.status} ${v.home_score ?? '-'}-${v.away_score ?? '-'}`);
  }
  // Match alerts for fans: kick-off, goals, half-time, second half, full time (each once).
  const origin = new URL(request.url).origin;
  const ps = prev.status || 'scheduled', ph = Number(prev.home_score) || 0, pa = Number(prev.away_score) || 0;
  const h = Number(v.home_score) || 0, a = Number(v.away_score) || 0;
  const alert = (kind, extra = {}, onceKey) => waitUntil(autoAlert(env, kind, m.event, { home: h, away: a, ...extra }, { onceKey, waitUntil, origin }));
  if (ps === 'scheduled' && v.status === 'live') alert('kickoff');
  if (LIVE_STATUSES.includes(v.status) || (v.status === 'full-time' && LIVE_STATUSES.includes(ps))) {
    if (h > ph) alert('goal', { scorerTeam: m.event.home_team }, `goal:${h}-${a}`);
    if (a > pa) alert('goal', { scorerTeam: m.event.away_team }, `goal:${h}-${a}${h > ph ? ':away' : ''}`);
  }
  if (ps === 'live' && v.status === 'half-time') alert('halftime');
  if (ps === 'half-time' && v.status === 'live') alert('second_half');
  if (v.status === 'full-time' && ps !== 'full-time' && ps !== 'scheduled') alert('fulltime');

  // Player stats for the /stats page (only sent by the admin form).
  if (Array.isArray(body.playerStats)) await savePlayerStats(env.DB, params.id, parsePlayerStats(body.playerStats, players));

  // A corrected final score recalculates the Predict & Win winner.
  if (v.status === 'full-time' && isHomeGame(m.event)) await settlePredictions(env, { ...toPublic(m.event, m.centre), home_score: v.home_score, away_score: v.away_score });
  return Response.json({ ok: true, squad });
}

// POST /api/admin/match-centre/:id { action: 'kickoff' } or
// { action: 'fulltime', home_score, away_score } -- the big match-control
// buttons. Times are recorded from the server clock.
export async function onRequestPost({ request, env, params, waitUntil }) {
  const { admin, denied } = await requireAdminUser(request, env);
  if (denied) return denied;
  if (!can(admin, 'matchday.live_control')) return Response.json({ error: 'Only staff who run Live Match Control can start or end the match.' }, { status: 403 });
  const m = await loadMatch(env.DB, params.id);
  if (!m) return Response.json({ error: 'Match not found' }, { status: 404 });

  let body;
  try { body = await request.json(); } catch { body = {}; }
  const now = new Date().toISOString();
  const status = m.centre?.status || 'scheduled';

  if (body.action === 'kickoff') {
    if (!isHomeGame(m.event)) return Response.json({ error: 'Kick-off control is only used for Lobi Stars home games.' }, { status: 400 });
    if (status === 'full-time') return Response.json({ error: 'This match has already finished.' }, { status: 409 });
    if (LIVE_STATUSES.includes(status)) return Response.json({ error: 'This match has already kicked off.' }, { status: 409 });
    await env.DB.prepare(
      `INSERT INTO match_centre (event_id, status, kickoff_at, updated_at) VALUES (?, 'live', ?, datetime('now'))
       ON CONFLICT(event_id) DO UPDATE SET status = 'live', kickoff_at = excluded.kickoff_at, ended_at = NULL, second_half_at = NULL,
         auto_closed = 0, updated_at = excluded.updated_at`
    ).bind(params.id, now).run();
    await logAdminAction(env.DB, admin, 'match_kickoff', `${m.event.home_team} VS ${m.event.away_team}`);
    waitUntil(fromLiveMatchControl(env, params.id, { status: 'live', home: 0, away: 0, admin }));
    // "Kick-off! Vote for Man of the Match" reminder for fans who opted in.
    waitUntil(notifyFans(env, m.event, 'kickoff'));
    waitUntil(autoAlert(env, 'kickoff', m.event, {}, { waitUntil, origin: new URL(request.url).origin }));
    return Response.json({ ok: true, status: 'live', kickoff_at: now });
  }

  if (body.action === 'fulltime') {
    const home = scoreInt(body.home_score), away = scoreInt(body.away_score);
    if (home === null || away === null) return Response.json({ error: 'Please enter the final score for both teams.' }, { status: 400 });
    if (!m.centre?.kickoff_at && status === 'scheduled') {
      return Response.json({ error: 'Press "Start Match" at kick-off before ending the match.' }, { status: 409 });
    }
    // Keep the original end time if the match auto-closed; staff are just adding the score.
    const endedAt = status === 'full-time' && m.centre?.ended_at ? m.centre.ended_at : now;
    await env.DB.prepare(
      `UPDATE match_centre SET status = 'full-time', home_score = ?, away_score = ?, ended_at = ?, updated_at = datetime('now')
       WHERE event_id = ?`
    ).bind(home, away, endedAt, params.id).run();
    await logAdminAction(env.DB, admin, 'match_fulltime', `${m.event.home_team} ${home}-${away} ${m.event.away_team}`);
    waitUntil(fromLiveMatchControl(env, params.id, { status: 'full-time', home, away, admin }));
    if (status !== 'full-time') waitUntil(autoAlert(env, 'fulltime', m.event, { home, away }, { waitUntil, origin: new URL(request.url).origin }));
    // Predict & Win: the winner is worked out as soon as the final score is in.
    const prediction = isHomeGame(m.event) ? await settlePredictions(env, { ...toPublic(m.event, m.centre), home_score: home, away_score: away }) : null;
    return Response.json({ ok: true, status: 'full-time', ended_at: endedAt, home_score: home, away_score: away, predictionWinner: !!prediction?.winner, correctPredictions: prediction?.correct ?? 0 });
  }

  return Response.json({ error: 'Unknown action.' }, { status: 400 });
}
