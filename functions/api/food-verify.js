import { ensureFoodSchema, confirmFoodPayment } from './_lib/foodOrders.js';

// GET /api/food-verify?reference=xxx -- older return address (/food/success) for payments started before the order
// status page existed. Confirms the payment with Paystack on the server. It never gives out the order's private link
// or anything about the order: order numbers run in sequence, so anyone could ask for anyone's.
export async function onRequestGet({ request, env, waitUntil }) {
  const noStore = { 'Cache-Control': 'no-store' };
  const reference = new URL(request.url).searchParams.get('reference');
  if (!reference) return Response.json({ error: 'Missing reference' }, { status: 400, headers: noStore });
  await ensureFoodSchema(env.DB);
  const order = await env.DB.prepare(`SELECT * FROM food_orders WHERE paystack_reference = ?`).bind(reference).first();
  const recently = order?.last_verify_at && Date.now() - Date.parse(order.last_verify_at) < 8000;
  if (order && order.payment_status !== 'paid' && order.channel !== 'whatsapp' && !recently) {
    try { await confirmFoodPayment(env, order, { waitUntil, origin: new URL(request.url).origin }); } catch (err) { console.error('[food] verify', err); }
  }
  // The same answer whether or not there is such an order.
  return Response.json({ ok: true }, { headers: noStore });
}
