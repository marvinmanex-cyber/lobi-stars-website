import { ensureMdkTables, mdkCall } from '../_lib/mdk.js';
import { clientIp, rateLimit, ensureFanSchema } from '../_lib/fans.js';
import { readSession } from '../_lib/session.js';

// POST /api/matchday-food/checkout -- sends a fan's food order to MatchDay Kitchen and returns where to pay.
// Only item ids and quantities are sent on; MatchDay Kitchen works out the prices and takes the payment. Nothing about the
// food or the fan is kept here except our number for the order, its number there, and (if signed in) whose it is.
const bad = (message, status = 400, error = 'invalid') => Response.json({ error, message }, { status, headers: { 'Cache-Control': 'no-store' } });
const s = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const RETURN = 'https://lobistarsfc.com/matchday-food/thanks/';

export async function onRequestPost({ request, env }) {
  let b;
  try { b = await request.json(); } catch { return bad('The order could not be read. Please try again.'); }
  b = b || {};
  if (!env.MDK_PARTNER_SECRET) return bad('Food ordering is not open here yet. You can order at matchdaykitchen.com.ng/kitchen.', 503, 'kitchen_paused');
  // The fan's own number for this order: the same number on a second click gives the same order, never a second one.
  const partnerRef = s(b.partnerRef, 30);
  if (!/^LSFC-[A-Z0-9]{6,20}$/.test(partnerRef)) return bad('Please reload the page and try again.');
  await ensureFanSchema(env.DB);
  if (!(await rateLimit(env.DB, `mdk-food:${clientIp(request)}`, 20, 600))) return bad('Too many orders from this connection. Please wait a few minutes.', 429, 'rate_limited');
  const c = b.customer || {}, f = b.fulfilment || {};
  const items = (Array.isArray(b.items) ? b.items : []).map(i => ({ id: s(i?.id, 60), qty: Number(i?.qty) })).filter(i => i.id && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= 20);
  if (!items.length) return bad('Your cart is empty.');
  if (s(c.name, 80).length < 2) return bad('Please enter your name.');
  const collect = f.type === 'collect';
  const body = {
    partnerRef, customer: { name: s(c.name, 80), phone: s(c.phone, 30), ...(s(c.email, 200) ? { email: s(c.email, 200).toLowerCase() } : {}) },
    items, fulfilment: collect ? { type: 'collect', collectPoint: s(f.collectPoint, 60) } : { type: 'seat', stand: s(f.stand, 60), row: s(f.row, 4), seat: s(f.seat, 5) },
    when: ['asap', 'before_kickoff', 'half_time'].includes(b.when) ? b.when : 'asap', note: s(b.note, 200), ageConfirmed: b.ageConfirmed === true, returnUrl: RETURN,
  };
  let r;
  try { r = await mdkCall(env, 'POST', '/orders', body, { 'Idempotency-Key': partnerRef }); }
  catch (err) { console.error('[matchday-food] order', err); return bad('MatchDay Kitchen did not answer. Please try again in a moment, or order at matchdaykitchen.com.ng/kitchen.', 502, 'unavailable'); }
  if (r.status >= 400 || !r.data.paymentUrl) return bad(r.data?.message || 'Your order could not be placed. Please try again.', r.status >= 400 && r.status < 500 ? r.status : 502, r.data?.error || 'unavailable');
  // Remember which order it is (and whose, if signed in), for the thank-you page and My food orders.
  try {
    await ensureMdkTables(env.DB);
    const member = await readSession(request, env.SESSION_SECRET).catch(() => null);
    await env.DB.prepare(`INSERT INTO mdk_orders (partner_ref, reference, status, updated_at, member_id, tracking_url) VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT (partner_ref) DO UPDATE SET reference = excluded.reference, tracking_url = excluded.tracking_url`)
      .bind(partnerRef, String(r.data.reference || ''), String(r.data.status || 'awaiting_payment'), new Date().toISOString(), member || null, r.data.trackingUrl || null).run();
  } catch (err) { console.error('[matchday-food] keep', err); }
  return Response.json({ ok: true, reference: r.data.reference, paymentUrl: r.data.paymentUrl, trackingUrl: r.data.trackingUrl, total: r.data.total }, { headers: { 'Cache-Control': 'no-store' } });
}
