import { randomId } from './_lib/crypto.js';
import { goalDiscount } from './_lib/goalDeal.js';
import { pickSlot, setSlot } from './_lib/halftimeSlots.js';
import { payTransferOn } from './_lib/payTransfer.js';
import { initializeFood } from './_lib/paystackClient.js';
import { ensureMenuSchema, orderingState } from './_lib/foodMenuDb.js';
import { ensureFoodSchema, nextRef, foodSettings, priceCart, setDelivery, newDeliveryCode } from './_lib/foodOrders.js';
import { activeVenueId } from './_lib/kitchenOps.js';
import { holdCheckoutRewards, releaseCheckout, ensureCheckoutColumns } from './_lib/rewardsCheckout.js';
import { readSession } from './_lib/session.js';
import { normalizeNigerianPhone, rateLimit, tooMany, clientIp, ensureFanSchema } from './_lib/fans.js';
import { listMatches, isMatchDay, toSummary } from './_lib/matchCentre.js';
import { raiseFoodAlert } from './_lib/foodAlerts.js';

// POST /api/food-checkout { name, seat, stand, phone, email, notes, adultConfirmed, items: [{ id, qty }], fulfilment?, pickupPoint?, returnTo? }
// returnTo 'kitchen': after paying, Paystack brings the fan back to /kitchen/ (MatchDay Kitchen) instead of /food/order/.
// fulfilment 'pickup' (collect at a pickup point from Ordering settings) instead of seat delivery.
// Saves the order straight away as AWAITING_PAYMENT with a reference such as
// FD-20261011-0042, then returns the Paystack checkout address. Prices come
// from the server's menu only (never from the browser). The order becomes
// PAID only when the server has confirmed the payment with Paystack.
export async function onRequestPost({ request, env, waitUntil }) {
  // MatchDay Kitchen takes every food order since 30 Nov 2026 (a fan who still has an old page is sent there).
  if (env.KITCHEN_HERE !== '1') return Response.json({ error: 'Food is ordered on MatchDay Kitchen now: matchdaykitchen.com.ng/kitchen.', code: 'moved' }, { status: 410 });
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: 'Invalid JSON body' }, { status: 400 }); }
  const s = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
  const b = body || {};
  const name = s(b.name, 80), seat = s(b.seat, 20), stand = s(b.stand, 60), email = s(b.email, 200).toLowerCase(), notes = s(b.notes, 200);
  const phone = normalizeNigerianPhone(b.phone);
  const items = Array.isArray(b.items) ? b.items : [];
  const pickup = b.fulfilment === 'pickup';
  const pickupPoint = s(b.pickupPoint, 60);

  if (!name) return Response.json({ error: 'Please enter your name.' }, { status: 400 });
  if (!pickup && !seat) return Response.json({ error: 'Please enter your seat number.' }, { status: 400 });
  if (!phone) return Response.json({ error: 'Please enter a valid Nigerian WhatsApp number (e.g. 0803 123 4567).' }, { status: 400 });
  // Email is optional: only for buyers who want the receipt by email.
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return Response.json({ error: 'Please check your email address (or leave it empty).' }, { status: 400 });
  if (!items.length) return Response.json({ error: 'Please choose at least one item.' }, { status: 400 });

  await ensureFanSchema(env.DB); // rate limit table
  if (!(await rateLimit(env.DB, `food:${clientIp(request)}`, 20, 600))) return tooMany();

  await ensureFoodSchema(env.DB);
  await ensureMenuSchema(env.DB);
  const settings = await foodSettings(env.DB);
  const { paymentExpiryMinutes } = settings;
  const venueId = await activeVenueId(env.DB, b.venueId);
  const ordering = await orderingState(env, settings, venueId);
  if (!ordering.open) return Response.json({ error: ordering.message || 'In-seat ordering is closed at the moment. It opens on matchday.', code: 'closed' }, { status: 409 });
  if (pickup && !settings.pickupPoints.includes(pickupPoint)) return Response.json({ error: 'Please choose where you will collect your order.' }, { status: 400 });
  if (!pickup && settings.stands.length && !settings.stands.includes(stand)) return Response.json({ error: 'Please choose your stand from the list.' }, { status: 400 });

  // Prices, availability and limits come from the menu in the database (Admin -> In-Seat Food -> Menu).
  const priced = await priceCart(env.DB, items, venueId);
  if (priced.error) return Response.json({ error: priced.error }, { status: priced.status });
  const { orderItems, adult } = priced;
  // Goal deal (a Lobi Stars goal a few minutes ago): money off, saved on the order.
  const { dealKobo } = await goalDiscount(env.DB, priced.totalKobo);
  const totalKobo = priced.totalKobo - dealKobo;
  if (adult && b.adultConfirmed !== true) return Response.json({ error: 'Please confirm you are 18 or older to order alcoholic drinks.', code: 'adult' }, { status: 400 });
  if (settings.minOrderKobo && totalKobo < settings.minOrderKobo) return Response.json({ error: `The minimum order is ₦${(settings.minOrderKobo / 100).toLocaleString('en-NG')}.` }, { status: 400 });
  // The home match being played today, if any (for reports per match).
  let eventId = null;
  try {
    const now = Date.now();
    const m = (await listMatches(env.DB)).map(r => toSummary(r, r)).find(x => x.is_home && isMatchDay(x, now));
    eventId = m?.id || null;
  } catch { /* no match */ }

  // Half-time: a slot with room (start, middle or end of half-time).
  const slot = b.when === 'half-time' && eventId ? await pickSlot(env.DB, eventId, b.slot) : { slot: null };
  if (slot.error) return Response.json({ error: slot.error, code: slot.code }, { status: 409 });
  const id = randomId('LS-FOOD');
  const ref = await nextRef(env.DB);
  // Lobi Stars Rewards: a food voucher and/or Star Points (held now, taken when paid).
  await ensureCheckoutColumns(env.DB);
  const pay = await holdCheckoutRewards(env, { memberId: await readSession(request, env.SESSION_SECRET).catch(() => null), kind: 'food', subtotalKobo: totalKobo, usePoints: b.usePoints, voucherCode: b.voucherCode, reference: ref });
  if (pay.error) return Response.json({ error: pay.error }, { status: 400 });
  const token = randomId('t', 20);
  const created = new Date();
  const expires = new Date(created.getTime() + paymentExpiryMinutes * 60_000);
  await env.DB.prepare(
    `INSERT INTO food_orders (id, ref, seat, stand, phone, email, customer_name, notes, event_id, items_json, total_kobo, paystack_reference,
       payment_status, order_status, view_token, created_iso, expires_at, fulfilment, pickup_point, points_used, points_kobo, voucher_code, voucher_kobo)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'AWAITING_PAYMENT', ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(id, ref, pickup ? '' : seat, pickup ? null : stand || null, phone, email, name, notes || null, eventId, JSON.stringify(orderItems), pay.totalKobo, ref,
    token, created.toISOString(), expires.toISOString(), pickup ? 'pickup' : 'seat', pickup ? pickupPoint : null, pay.pointsUsed, pay.pointsKobo, pay.voucherCode, pay.voucherKobo).run();
  await env.DB.prepare(`UPDATE food_orders SET venue_id = ?, delivery_code = ?, deal_kobo = ? WHERE id = ?`).bind(venueId, newDeliveryCode(), dealKobo, id).run();
  await setDelivery(env.DB, id, b.when, eventId);
  await setSlot(env.DB, id, slot.slot, slot.at);

  const origin = new URL(request.url).origin;
  // Staff alert "New order – awaiting payment" (in the admin; push/email only if switched on).
  const alert = raiseFoodAlert(env, 'unpaid', { id, ref, seat, stand, fulfilment: pickup ? 'pickup' : 'seat', pickup_point: pickupPoint, customer_name: name, notes, items_json: JSON.stringify(orderItems), total_kobo: pay.totalKobo }, { waitUntil, origin })
    .catch(err => console.error('[food] unpaid alert', err));
  if (waitUntil) waitUntil(alert); else await alert;
  try {
    const p = await initializeFood(env, {
      // Paystack needs an address; without one the club's orders address is used (the buyer gets no email).
      email: email || String(env.FOOD_ORDERS_EMAIL || 'food-orders@lobistarsfc.com'), amountKobo: pay.totalKobo, reference: ref,
      callbackUrl: `${origin}${b.returnTo === 'kitchen' ? '/kitchen/' : '/food/order/'}?ref=${encodeURIComponent(ref)}&t=${encodeURIComponent(token)}`,
      metadata: { kind: 'food', orderId: id, ref, seat, stand },
      // Pay by bank transfer (when switched on): Paystack gives a one-time account number and confirms it automatically.
      ...(b.payBy === 'transfer' && (await payTransferOn(env.DB)) ? { channels: ['bank_transfer'] } : {}),
    });
    return Response.json({ authorizationUrl: p.authorization_url, ref, orderId: id, totalKobo: pay.totalKobo });
  } catch (err) {
    await releaseCheckout(env, ref);
    return Response.json({ error: `Payment could not be started: ${err.message}`, ref }, { status: 502 });
  }
}
