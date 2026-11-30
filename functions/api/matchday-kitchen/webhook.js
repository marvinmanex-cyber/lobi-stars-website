import { verifySigned, ensureMdkTables } from '../_lib/mdk.js';

// POST /api/matchday-kitchen/webhook -- order updates from MatchDay Kitchen (signed; Shared contract, section 4).
// Only the order's number there, ours, and its latest status are kept; the food, prices and fans' details stay on MatchDay
// Kitchen. A repeated event changes nothing. Replies quickly.
const STATUSES = new Set(['awaiting_payment', 'paid', 'preparing', 'ready', 'on_the_way', 'delivered', 'collected', 'cancelled', 'refunded']);
const json = (d, status = 200) => Response.json(d, { status, headers: { 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  const raw = await request.text();
  if (!(await verifySigned(env, request, raw))) return json({ error: 'bad_signature' }, 401);
  let b;
  try { b = JSON.parse(raw); } catch { return json({ error: 'bad_json' }, 400); }
  const o = b?.order || {};
  if (!b?.eventId || !o.reference || !STATUSES.has(o.status)) return json({ error: 'bad_event' }, 400);
  try {
    await ensureMdkTables(env.DB);
    const seen = await env.DB.prepare(`INSERT OR IGNORE INTO mdk_events (event_id, at) VALUES (?, ?)`).bind(String(b.eventId).slice(0, 80), new Date().toISOString()).run();
    if (!seen.meta?.changes) return json({ ok: true, repeated: true });
    // A late retry can arrive after a newer update: the older one never replaces the newer status.
    const when = Date.parse(b.occurredAt), at = new Date(Number.isFinite(when) ? Math.min(when, Date.now()) : Date.now()).toISOString();
    await env.DB.prepare(`INSERT INTO mdk_orders (partner_ref, reference, status, updated_at, tracking_url) VALUES (?, ?, ?, ?, ?)
      ON CONFLICT (partner_ref) DO UPDATE SET reference = excluded.reference, status = excluded.status, updated_at = excluded.updated_at, tracking_url = COALESCE(excluded.tracking_url, mdk_orders.tracking_url)
      WHERE excluded.updated_at >= mdk_orders.updated_at OR mdk_orders.reference IS NULL OR mdk_orders.reference = ''`)
      .bind(String(o.partnerRef || '').slice(0, 40), String(o.reference).slice(0, 60), o.status, at, o.trackingUrl ? String(o.trackingUrl).slice(0, 300) : null).run();
    return json({ ok: true });
  } catch (err) {
    console.error('[mdk webhook]', err);
    return json({ error: 'try_again' }, 503); // MatchDay Kitchen sends it again later
  }
}
