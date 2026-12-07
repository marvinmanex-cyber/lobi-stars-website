// Ticket sales on top of the existing ticket system (events, orders, tickets,
// Paystack, QR emails, the gate scanner):
//  - league_ticket_settings: per match capacity per stand, sale open/close,
//    on/off switch, most tickets per order.
//  - league_ticket_orders: one payment for several matches. Each match line
//    is an ordinary `orders` row (orders.basket_id), so tickets, /verify and
//    the gate work exactly as before.
// Seats are held atomically: the order row is only inserted if the seats
// sold plus seats held by unpaid orders (30 minutes) still fit.
import { sourceLabel, deviceOf } from './ticketSource.js';
import { lagosParts } from './fixtureCard.js';
import { randomId } from './crypto.js';
import { ensureTable, listMatches, toSummary } from './matchCentre.js';
import { ticketState, TIERS, CAP_COL, MODE_COL, OFF_COL, TIER_LABELS, naira } from './tickets/rules.js';
import { fulfillOrder } from './fulfillOrder.js';
import { sendEmail, ticketBlocksHtml } from './email.js';
import { ticketsPdf } from './ticketPdf.js';
import { basketTickets } from '../tickets/basket.js';

import { HOLD_MINUTES } from './ticketHold.js';
import { engineActive, processorName } from './ticketing/engineStore.js';
import { engineEvents, buildIndex, engineRowAndSettings, fixRemaining } from './ticketing/engineCatalogue.js';

/** Engine mode: the engine's matches matched to ours (null in legacy mode). */
async function engineIndexFor(env, rows) {
  if (!(await engineActive(env).catch(() => false))) return null;
  const locals = rows.map(r => ({ ...r, is_home: toSummary(r, r).is_home }));
  return buildIndex(await engineEvents(env), locals);
}
export { HOLD_MINUTES };

let ready = false;
export async function ensureTicketShopSchema(db) {
  if (ready) return;
  await ensureTable(db);
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS league_ticket_settings (
      event_id TEXT PRIMARY KEY,
      vip_capacity INTEGER, premium_capacity INTEGER, regular_capacity INTEGER,
      sale_opens_at TEXT, sale_closes_at TEXT,
      max_per_order INTEGER NOT NULL DEFAULT 10,
      is_on_sale INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT DEFAULT (datetime('now')), updated_by TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS league_ticket_orders (
      id TEXT PRIMARY KEY,
      reference TEXT NOT NULL UNIQUE,
      buyer_name TEXT NOT NULL, buyer_email TEXT NOT NULL, buyer_phone TEXT NOT NULL,
      total_kobo INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      provider_ref TEXT,
      created_at TEXT DEFAULT (datetime('now')), paid_at TEXT, emailed_at TEXT, refunded_at TEXT)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_league_ticket_orders_email ON league_ticket_orders (buyer_email)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT, updated_at TEXT DEFAULT (datetime('now')), updated_by TEXT)`),
  ]);
  const { results } = await db.prepare(`PRAGMA table_info(orders)`).all();
  const have = new Set(results.map(c => c.name));
  if (!have.has('basket_id')) await db.prepare(`ALTER TABLE orders ADD COLUMN basket_id TEXT`).run();
  if (!have.has('refunded_at')) await db.prepare(`ALTER TABLE orders ADD COLUMN refunded_at TEXT`).run();
  // Ticket Sales dashboard: where the buyer came from, their city / state (from the connection) and device.
  for (const c of ['source', 'city', 'region', 'device']) if (!have.has(c)) await db.prepare(`ALTER TABLE orders ADD COLUMN ${c} TEXT`).run();
  // Paid / free / opening soon, per stand (Admin › Match Tickets).
  const lts = new Set((await db.prepare(`PRAGMA table_info(league_ticket_settings)`).all()).results.map(c => c.name));
  for (const col of Object.values(MODE_COL)) if (!lts.has(col)) await db.prepare(`ALTER TABLE league_ticket_settings ADD COLUMN ${col} TEXT`).run().catch(err => { if (!/duplicate column/i.test(String(err))) throw err; });
  // Amount off per stand (kobo).
  for (const col of Object.values(OFF_COL)) if (!lts.has(col)) await db.prepare(`ALTER TABLE league_ticket_settings ADD COLUMN ${col} INTEGER`).run().catch(err => { if (!/duplicate column/i.test(String(err))) throw err; });
  await db.prepare(`CREATE INDEX IF NOT EXISTS idx_orders_basket ON orders (basket_id)`).run();
  await db.prepare(`CREATE INDEX IF NOT EXISTS idx_orders_event_tier ON orders (event_id, tier, payment_status)`).run();
  // Matches already priced when this switch was added stay on sale (the club
  // had put them on sale); every other match starts switched off.
  const done = await db.prepare(`SELECT 1 FROM settings WHERE key = 'ticket_switch_initialised'`).first();
  if (!done) {
    await db.prepare(`INSERT OR IGNORE INTO league_ticket_settings (event_id, is_on_sale, updated_by)
      SELECT id, 1, 'setup' FROM events WHERE active = 1 AND (vip_price_kobo > 0 OR premium_price_kobo > 0 OR regular_price_kobo > 0)`).run();
    await db.prepare(`INSERT OR REPLACE INTO settings (key, value) VALUES ('ticket_switch_initialised', ?)`).bind(new Date().toISOString()).run();
  }
  // October 2026: the club set new matchday prices for every home match still
  // to be played: VIP Sitting N300, Grand Stand N200, Popular Stand N100.
  // Once only; later changes in Match Tickets & Settings are never overwritten.
  // Tickets already bought keep the price that was paid.
  const priced = await db.prepare(`SELECT 1 FROM settings WHERE key = 'home_prices_2026_10'`).first();
  if (!priced) {
    await db.prepare(`UPDATE events SET vip_price_kobo = 30000, premium_price_kobo = 20000, regular_price_kobo = 10000
      WHERE is_home = 1 AND event_date > ?`).bind(new Date().toISOString()).run();
    await db.prepare(`INSERT OR REPLACE INTO settings (key, value) VALUES ('home_prices_2026_10', ?)`).bind(new Date().toISOString()).run();
  }
  // 19 October 2026: the club raised VIP to N500 (Popular Stand N100 and Grand Stand N200 unchanged) for every
  // home match still to be played. Once only, like the update above.
  const vip500 = await db.prepare(`SELECT 1 FROM settings WHERE key = 'home_vip_500_2026_10'`).first();
  if (!vip500) {
    await db.prepare(`UPDATE events SET vip_price_kobo = 50000 WHERE is_home = 1 AND event_date > ?`).bind(new Date().toISOString()).run();
    await db.prepare(`INSERT OR REPLACE INTO settings (key, value) VALUES ('home_vip_500_2026_10', ?)`).bind(new Date().toISOString()).run();
  }
  ready = true;
}

/**
 * Seats sold (valid or used tickets) plus seats held by unpaid orders, per
 * event and stand. (No "IN (…)" lists: D1 allows at most 100 values per query.)
 */
export async function soldCounts(db) {
  const { results } = await db.prepare(`
    SELECT event_id, tier, SUM(n) AS n FROM (
      SELECT event_id, tier, COUNT(*) AS n FROM tickets WHERE status != 'void' GROUP BY event_id, tier
      UNION ALL
      SELECT event_id, tier, SUM(quantity) AS n FROM orders WHERE payment_status = 'pending' AND created_at > datetime('now', '-${HOLD_MINUTES} minutes') GROUP BY event_id, tier
    ) GROUP BY event_id, tier`).all();
  const out = new Map();
  for (const r of results) {
    if (!out.has(r.event_id)) out.set(r.event_id, {});
    out.get(r.event_id)[r.tier] = r.n;
  }
  return out;
}

/** Ticket settings of every match (one row per match: a small table). */
/**
 * "Pause all online ticket sales" (Admin › Commerce › Tickets): one switch for every
 * home match, with a message for fans. While paused nothing can be bought online;
 * switching it off brings back each match's own settings unchanged.
 */
export const PAUSE_DEFAULT = 'Online tickets open soon. Follow our WhatsApp channel to be told the moment tickets go on sale.';
export async function salesPause(db) {
  try {
    const { results } = await db.prepare(`SELECT key, value FROM settings WHERE key IN ('tickets_paused', 'tickets_pause_message')`).all();
    const v = Object.fromEntries(results.map(r => [r.key, r.value]));
    return { paused: v.tickets_paused === '1', message: (v.tickets_pause_message || '').trim() || PAUSE_DEFAULT };
  } catch { return { paused: false, message: PAUSE_DEFAULT }; }
}
export async function setSalesPause(db, { paused, message }, by) {
  await ensureTicketShopSchema(db);
  const put = (k, v) => db.prepare(`INSERT INTO settings (key, value, updated_at, updated_by) VALUES (?, ?, datetime('now'), ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at, updated_by = excluded.updated_by`).bind(k, v, by);
  await db.batch([put('tickets_paused', paused ? '1' : '0'), put('tickets_pause_message', String(message || '').trim().slice(0, 400))]);
  return salesPause(db);
}
/**
 * While paused (online payment off), paid stands show "Opening soon"; FREE stands stay open
 * (nothing to pay). A match with no free stand shows "not on sale" with the pause note.
 */
const PAUSABLE = ['on_sale', 'sold_out', 'not_on_sale'];
const applyPause = (t, pause) => {
  if (!pause.paused || !PAUSABLE.includes(t.state)) return t;
  const free = t.tiers.filter(x => x.free);
  if (!free.length || t.state === 'not_on_sale') return { ...t, state: 'not_on_sale', paused: true, opensAt: null, note: 'Online tickets open soon' };
  return { ...t, partial: true, tiers: t.tiers.map(x => (x.free ? x : { ...x, soon: true })), state: free.every(x => x.remaining === 0) ? 'sold_out' : t.state };
};

export async function settingsFor(db) {
  const { results } = await db.prepare(`SELECT * FROM league_ticket_settings`).all();
  return new Map(results.map(r => [r.event_id, r]));
}

/** Matchday numbers of linked league fixtures (event id -> matchday). */
async function matchdays(db) {
  try {
    const { results } = await db.prepare(`SELECT event_id, matchday, status FROM league_fixtures WHERE event_id IS NOT NULL`).all();
    return new Map(results.map(r => [r.event_id, r]));
  } catch { return new Map(); }
}

/**
 * Adds { ticket, matchday } to public match summaries (homepage, /fixtures,
 * /api/matches). Never fails the page: on error the matches come back as they were.
 */
export async function decorateMatches(env, summaries, rows = null) {
  try {
    const db = env.DB;
    await ensureTicketShopSchema(db);
    const [settings, sold, md, pause] = await Promise.all([settingsFor(db), soldCounts(db), matchdays(db), salesPause(db)]);
    const byId = new Map((rows || []).map(r => [r.id, r]));
    const eng = await engineIndexFor(env, summaries.map(m => byId.get(m.id) || m)).catch(() => null);
    return summaries.map(m => {
      const row = byId.get(m.id) || m;
      const entry = eng?.byLocal.get(m.id);
      const adj = eng ? engineRowAndSettings({ ...row, ...m }, settings.get(m.id), entry) : { row: { ...row, ...m }, settings: settings.get(m.id) };
      const t = applyPause(ticketState({ ...adj.row, is_home: m.is_home }, adj.settings, eng ? {} : (sold.get(m.id) || {})), pause);
      if (eng) fixRemaining(t, entry);
      const open = t.tiers.filter(x => !x.soon);
      const fromKobo = open.length ? Math.min(...open.map(x => x.priceKobo)) : null;
      const league = md.get(m.id);
      return { ...m, matchday: league?.matchday ?? null, league_status: league?.status || null,
        ticket: { state: t.state, fromKobo, free: fromKobo === 0, opensAt: t.opensAt || null, paused: !!t.paused, note: t.note || null, left: t.tiers.some(x => x.remaining !== null) ? t.tiers.reduce((s, x) => s + (x.remaining ?? 0), 0) : null } };
    });
  } catch (err) {
    console.error('[tickets] decorate', err);
    return summaries;
  }
}

/** Every visible match with its ticket state, for /tickets and the basket checks. `earlyMs`: the buyer's early access (Rewards tier). */
export async function catalogue(env, { earlyMs = 0 } = {}) {
  const db = env.DB;
  await ensureTicketShopSchema(db);
  const rows = await listMatches(db);
  const [settings, sold, md, pause] = await Promise.all([settingsFor(db), soldCounts(db), matchdays(db), salesPause(db)]);
  const map = new Map();
  map.pause = pause;
  // Engine mode: prices, sale times and seats left come from the ticketing engine (same rules, same page).
  const eng = await engineIndexFor(env, rows);
  map.engine = eng;
  for (const r of rows) {
    const summary = toSummary(r, r);
    const entry = eng?.byLocal.get(r.id) || null;
    const adj = eng ? engineRowAndSettings(r, settings.get(r.id), entry) : { row: r, settings: settings.get(r.id) };
    const ticket = applyPause(ticketState({ ...adj.row, is_home: summary.is_home, status: summary.status }, adj.settings, eng ? {} : (sold.get(r.id) || {}), Date.now(), { earlyMs }), pause);
    if (eng) fixRemaining(ticket, entry);
    map.set(r.id, { event: { ...r, ...summary }, ticket, settings: adj.settings || null, matchday: md.get(r.id)?.matchday ?? null, engine: entry });
  }
  return map;
}

/**
 * Holds the seats of one basket line by inserting its pending order, but only
 * if they still fit (one SQL statement, so two buyers can't both get the last seat).
 * Returns the statement (for db.batch).
 */
export function holdLineStatement(db, { orderId, basketId, eventId, tier, quantity, unitKobo, buyer, reference }) {
  const cap = CAP_COL[tier];
  return db.prepare(`INSERT INTO orders (id, event_id, buyer_name, buyer_email, buyer_phone, tier, quantity, unit_price_kobo, total_kobo, paystack_reference, payment_status, basket_id)
    SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?
    WHERE (SELECT ${cap} FROM league_ticket_settings WHERE event_id = ?) IS NULL
       OR (SELECT COUNT(*) FROM tickets WHERE event_id = ? AND tier = ? AND status != 'void')
        + (SELECT COALESCE(SUM(quantity), 0) FROM orders WHERE event_id = ? AND tier = ? AND payment_status = 'pending' AND created_at > datetime('now', '-${HOLD_MINUTES} minutes'))
        + ? <= (SELECT ${cap} FROM league_ticket_settings WHERE event_id = ?)`)
    .bind(orderId, eventId, buyer.name, buyer.email, buyer.phone, tier, quantity, unitKobo, unitKobo * quantity, reference, basketId,
      eventId, eventId, tier, eventId, tier, quantity, eventId);
}

export const newBasketIds = () => ({ basketId: randomId('LS-BSK', 10), reference: randomId('LSBAS', 12) });

/**
 * A basket was paid: marks it paid (once), issues every line's tickets (each
 * line at most once, via fulfillOrder) and sends ONE email with all of them.
 * Safe to call again (webhook retries, the success page): nothing is duplicated,
 * and a failed email is retried on the next call.
 */
export async function fulfilBasket(env, basket, waitUntil) {
  const db = env.DB;
  await db.prepare(`UPDATE league_ticket_orders SET status = 'paid', paid_at = COALESCE(paid_at, datetime('now')) WHERE id = ? AND status = 'pending'`).bind(basket.id).run();
  // Lobi Stars Rewards: Star Points used to pay are now taken (they were held).
  try { const { confirmCheckout } = await import('./rewardsCheckout.js'); await confirmCheckout(env, basket.reference); } catch (err) { console.error('[tickets] rewards confirm', err); }
  const { results: orders } = await db.prepare(`SELECT * FROM orders WHERE basket_id = ? ORDER BY rowid`).bind(basket.id).all();
  const lines = [];
  for (const o of orders) {
    const tickets = await fulfillOrder(env, o, null, { email: false });
    lines.push({ order: o, tickets });
  }
  const claim = await db.prepare(`UPDATE league_ticket_orders SET emailed_at = datetime('now') WHERE id = ? AND emailed_at IS NULL`).bind(basket.id).run();
  if (claim.meta.changes) {
    const send = sendBasketEmail(env, basket).catch(async err => {
      console.error('[tickets] basket email failed', err);
      await db.prepare(`UPDATE league_ticket_orders SET emailed_at = NULL WHERE id = ?`).bind(basket.id).run(); // retried next time
    });
    if (waitUntil) waitUntil(send); else await send;
  }
  return lines;
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** One email with every ticket of the basket (also used by "Resend email"). */
export async function sendBasketEmail(env, basket) {
  const db = env.DB;
  const { results: orders } = await db.prepare(`SELECT o.*, e.home_team, e.away_team, e.event_date, e.venue, e.competition FROM orders o JOIN events e ON e.id = o.event_id WHERE o.basket_id = ? AND o.payment_status = 'paid' ORDER BY e.event_date`).bind(basket.id).all();
  if (!orders.length) return;
  const sections = [];
  // A match can have several rows (adult/child, or more than 10 tickets): one heading per match.
  const byMatch = new Map();
  for (const o of orders) { if (!byMatch.has(o.event_id)) byMatch.set(o.event_id, []); byMatch.get(o.event_id).push(o); }
  for (const rows of byMatch.values()) {
    const o = rows[0];
    const blocks = [];
    let adults = 0, children = 0;
    for (const r of rows) {
      const { results: tickets } = await db.prepare(`SELECT id FROM tickets WHERE order_id = ? AND status != 'void'`).bind(r.id).all();
      if (!tickets.length) continue;
      if (r.ticket_type === 'child') children += tickets.length; else adults += tickets.length;
      blocks.push(ticketBlocksHtml({ order: r, event: { home_team: o.home_team, away_team: o.away_team, event_date: o.event_date, venue: o.venue, competition: o.competition }, tickets }));
    }
    if (!blocks.length) continue;
    const fx = await db.prepare(`SELECT id FROM league_fixtures WHERE event_id = ?`).bind(o.event_id).first().catch(() => null);
    const cal = fx ? `https://lobistarsfc.com/api/league/add-to-calendar?fixture=${fx.id}` : null;
    const saved = rows.reduce((t, r) => t + (Number(r.discount_kobo) || 0), 0);
    const count = children ? `${adults} adult${adults === 1 ? '' : 's'}, ${children} child${children === 1 ? '' : 'ren'}` : `${adults} ticket${adults === 1 ? '' : 's'}`;
    sections.push(`<h3 style="color:#0d1a33;margin:26px 0 8px;font-family:Arial,sans-serif;">${esc(o.home_team)} VS ${esc(o.away_team)}</h3>
      <p style="margin:0 0 12px;font-family:Arial,sans-serif;font-size:13px;line-height:1.6;color:#333;"><b>Date:</b> ${esc(lagosParts(o.event_date)?.date || 'To be confirmed')}<br><b>Kick-off:</b> ${esc(lagosParts(o.event_date)?.time || 'TBC')}<br><b>Venue:</b> ${esc(o.venue)}<br><b>Tickets:</b> ${count}${saved ? ` (you saved ${naira(saved)})` : ''}${cal ? `<br><a href="${cal}">Add to calendar</a>` : ''}</p>
      ${blocks.join('')}`);
  }
  const total = orders.reduce((s, o) => s + o.total_kobo, 0);
  const discount = Number(basket.discount_kobo) || 0;
  const priceBox = discount > 0
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;margin:0 0 14px;font-size:14px;line-height:1.7;background:#E9F8EE;border-radius:8px;"><tr><td style="padding:10px 12px;">Tickets<br><b>Discount: ${esc(basket.discount_label || 'Discount')}</b>${basket.group_name ? `<br>Group: ${esc(basket.group_name)}` : ''}<br><b>Total paid</b></td><td align="right" style="padding:10px 12px;vertical-align:top;">${naira(total + discount)}<br><b>−${naira(discount)}</b>${basket.group_name ? '<br>&nbsp;' : ''}<br><b>${naira(total)}</b></td></tr></table><p style="margin:0 0 14px;color:#0B7A2E;font-weight:bold;">You saved ${naira(discount)}.</p>`
    : '';
  const free = total === 0 && !(Number(basket.points_kobo) > 0);
  // Engine orders: the company that received the payment is named on every receipt (honesty rule).
  const processedBy = basket.backend === 'engine' && !free ? await processorName(db) : '';
  const html = `<div style="max-width:520px;margin:0 auto;font-family:Arial,sans-serif;color:#111;">
    <h2 style="color:#0d1a33;">Your ${free ? 'free ' : ''}Lobi Stars match tickets</h2>
    <p>Hi ${esc(basket.buyer_name)},</p>
    <p>${free ? 'Your <strong>free</strong> tickets are confirmed. There is nothing to pay.' : `Your payment of <strong>${naira(total)}</strong> is confirmed.`} Order reference: <strong>${esc(basket.reference)}</strong>. Below is one QR code per ticket, for each match. Your tickets are also attached as a PDF: open it and save it to your phone, or print it.</p>
    ${priceBox}
    ${orders.some(o => o.ticket_type === 'child') ? '<p style="font-size:13px;line-height:1.5;"><strong>Child tickets:</strong> children may be asked for proof of age at the gate.</p>' : ''}
    <p style="background:#f4f5f7;padding:10px 12px;border-radius:8px;font-size:13px;line-height:1.5;"><strong>At the gate:</strong> each QR code admits one person, once, and only on the day of its match. Have it ready on your phone (a screenshot works) or printed. Lost the email? Open lobistarsfc.com/tickets/lookup with your email and order reference.</p>
    ${sections.join('')}
    <p style="background:#FFF8E1;padding:10px 12px;border-radius:8px;font-size:13px;line-height:1.5;"><strong>On match day:</strong> order food and drinks to your seat from your phone at MatchDay Kitchen: <a href="https://matchdaykitchen.com.ng/kitchen/">matchdaykitchen.com.ng</a>.</p>
    <p style="font-size:12px;color:#888;">Pride of Benue &middot; Lobi Stars Football Club</p>
    ${processedBy ? `<p style="font-size:11px;color:#888;">Payments processed by ${esc(processedBy)}.</p>` : ''}
  </div>`;
  // The same tickets as a PDF attachment (one page per ticket), to save on the phone or print.
  const pdf = await ticketsPdf(env, await basketTickets(db, basket)).catch(err => { console.error('[tickets] pdf attachment', err); return null; });
  const attachments = pdf ? [{ filename: `Lobi-Stars-tickets-${basket.reference}.pdf`, content: b64(pdf) }] : undefined;
  await sendEmail(env, { to: basket.buyer_email, subject: `Your ${free ? 'free ' : ''}Lobi Stars tickets (${orders.length} match${orders.length === 1 ? '' : 'es'}) – ${basket.reference}`, html, attachments });
}

const b64 = bytes => { let x = ''; for (let i = 0; i < bytes.length; i += 0x8000) x += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(x); };

export { TIERS, TIER_LABELS };

// ── Where ticket buyers come from (Ticket Sales dashboard): names in ticketSource.js ──
/** Tags a basket's order lines with where the buyer came from, city / state and device. */
export async function tagBasket(db, basketId, request, src) {
  const cf = request.cf || {};
  await db.prepare(`UPDATE orders SET source = ?, city = ?, region = ?, device = ? WHERE basket_id = ?`)
    .bind(sourceLabel(src || {}), String(cf.city || '').slice(0, 60) || null, String(cf.region || '').slice(0, 60) || null, deviceOf(request.headers.get('User-Agent') || ''), basketId).run();
}
