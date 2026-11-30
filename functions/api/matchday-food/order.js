import { ensureMdkTables, mdkCall } from '../_lib/mdk.js';
import { clientIp, rateLimit, ensureFanSchema } from '../_lib/fans.js';
import { readSession } from '../_lib/session.js';

// GET /api/matchday-food/order?ref=<reference>   one food order: asks MatchDay Kitchen (signed) and keeps the latest status.
// GET /api/matchday-food/order?mine=1            the signed-in fan's own food orders (status and tracking links only).
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url), noStore = { 'Cache-Control': 'no-store' };
  await ensureMdkTables(env.DB);
  if (url.searchParams.get('mine') === '1') {
    const member = await readSession(request, env.SESSION_SECRET).catch(() => null);
    if (!member) return Response.json({ orders: [] }, { headers: noStore });
    const { results } = await env.DB.prepare(`SELECT partner_ref, reference, status, updated_at, tracking_url FROM mdk_orders WHERE member_id = ? ORDER BY updated_at DESC LIMIT 20`).bind(member).all();
    return Response.json({ orders: results }, { headers: noStore });
  }
  const ref = String(url.searchParams.get('ref') || '');
  if (!/^mdk_[0-9a-f]{32}$/.test(ref)) return Response.json({ error: 'not_found' }, { status: 404, headers: noStore });
  await ensureFanSchema(env.DB);
  if (!(await rateLimit(env.DB, `mdk-order:${clientIp(request)}`, 60, 600))) return Response.json({ error: 'rate_limited' }, { status: 429, headers: noStore });
  try {
    const r = await mdkCall(env, 'GET', `/orders/${ref}`);
    if (r.status === 200 && r.data?.reference) {
      await env.DB.prepare(`UPDATE mdk_orders SET status = ?, updated_at = ?, tracking_url = COALESCE(?, tracking_url) WHERE reference = ?`).bind(r.data.status, new Date().toISOString(), r.data.trackingUrl || null, ref).run();
      return Response.json({ order: r.data }, { headers: noStore });
    }
  } catch (err) { console.error('[matchday-food] order', err); }
  // MatchDay Kitchen could not be asked: the latest status its updates told us.
  const kept = await env.DB.prepare(`SELECT reference, status, tracking_url, updated_at FROM mdk_orders WHERE reference = ?`).bind(ref).first();
  return kept ? Response.json({ order: { reference: kept.reference, status: kept.status, trackingUrl: kept.tracking_url }, kept: true }, { headers: noStore }) : Response.json({ error: 'not_found' }, { status: 404, headers: noStore });
}
