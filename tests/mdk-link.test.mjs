// The link with MatchDay Kitchen on this site: the fixtures feed (token), the order updates (signature) and the food page's
// own server routes. Run with the local server (BASE) and the test values in .dev.vars.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';

const BASE = process.env.BASE || 'http://127.0.0.1:8790';
const TOKEN = 'local-fixtures-token-0123456789abcdefghijklmnop';
const HOOK = 'local-webhook-secret-0123456789abcdef';
const hook = (o, { secret = HOOK, ts = Math.floor(Date.now() / 1000) } = {}) => {
  const body = typeof o === 'string' ? o : JSON.stringify(o);
  return fetch(`${BASE}/api/matchday-kitchen/webhook`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Key-Id': 'matchdaykitchen', 'X-Timestamp': String(ts), 'X-Signature': `sha256=${createHmac('sha256', secret).update(`${ts}.${body}`).digest('hex')}` }, body });
};
const event = (over = {}, order = {}) => ({ event: 'order.status_changed', eventId: `evt_${Math.random().toString(36).slice(2)}`, occurredAt: new Date().toISOString(), order: { reference: `mdk_${'0'.repeat(32)}`, partnerRef: `LSFC-TEST${Math.random().toString(36).slice(2, 6).toUpperCase()}`, status: 'preparing', total: 5300, trackingUrl: 'https://matchdaykitchen.com.ng/food/order/?ref=x', ...order }, ...over });

test('fixtures feed: without the token or with a wrong one: 401; with it: the contract', async () => {
  assert.equal((await fetch(`${BASE}/api/matchday-kitchen/fixtures?upcoming=1`)).status, 401);
  assert.equal((await fetch(`${BASE}/api/matchday-kitchen/fixtures?upcoming=1`, { headers: { Authorization: 'Bearer wrong' } })).status, 401);
  const r = await fetch(`${BASE}/api/matchday-kitchen/fixtures?upcoming=1`, { headers: { Authorization: `Bearer ${TOKEN}` } });
  assert.equal(r.status, 200);
  const { fixtures } = await r.json();
  assert.ok(Array.isArray(fixtures) && fixtures.length <= 20);
  for (const f of fixtures) {
    assert.match(f.fixtureId, /^lsfc-/);
    assert.match(f.kickoff, /\+01:00$/);
    assert.ok(['scheduled', 'postponed', 'live', 'finished', 'cancelled'].includes(f.status), f.status);
    assert.equal(typeof f.isHome, 'boolean');
  }
  const at = fixtures.map(f => f.kickoff);
  assert.deepEqual(at, [...at].sort(), 'soonest first');
});
test('order updates: wrong signature or old time: 401; a good one is kept; repeated: nothing changes', async () => {
  assert.equal((await hook(event(), { secret: 'x'.repeat(40) })).status, 401);
  assert.equal((await hook(event(), { ts: Math.floor(Date.now() / 1000) - 400 })).status, 401);
  assert.equal((await fetch(`${BASE}/api/matchday-kitchen/webhook`, { method: 'POST', body: '{}' })).status, 401);
  assert.equal((await hook({ event: 'x' })).status, 400);
  const e = event();
  const first = await hook(e);
  assert.equal(first.status, 200);
  const again = await (await hook(e)).json();
  assert.equal(again.repeated, true);
  assert.equal((await hook({ ...e, eventId: e.eventId + 'b', order: { ...e.order, status: 'delivered' } })).status, 200);
});
test('a late update never replaces a newer one', async () => {
  const pr = 'LSFC-LATE' + Date.now().toString(36).toUpperCase(), ref = 'mdk_' + [...Array(32)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
  const at = s => new Date(Date.now() + 3600e3 - s * 1000).toISOString().replace(/[.][0-9]{3}Z$/, '+01:00');
  assert.equal((await hook(event({ occurredAt: at(10) }, { partnerRef: pr, reference: ref, status: 'delivered' }))).status, 200);
  assert.equal((await hook(event({ occurredAt: at(600) }, { partnerRef: pr, reference: ref, status: 'preparing' }))).status, 200);
  const r = await (await fetch(`${BASE}/api/matchday-food/order?ref=${ref}`)).json();
  assert.equal(r.kept, true); assert.equal(r.order.status, 'delivered');
});
test('the kitchen staff guard still protects the rest; only the two new addresses are open', async () => {
  for (const p of ['session', 'menu', 'orders', 'fixtures2', 'webhook2']) assert.equal((await fetch(`${BASE}/api/matchday-kitchen/${p}`)).status, 401, p);
});
test('food page server routes: a bad order number is refused; the menu answer never breaks the page; the old food checkout is off', async () => {
  const d = await (await fetch(`${BASE}/api/matchday-food/data`)).json();
  assert.equal(typeof d.available, 'boolean');
  const bad = await fetch(`${BASE}/api/matchday-food/checkout`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ partnerRef: 'nope', items: [{ id: 'a', qty: 1 }] }) });
  assert.equal(bad.status, 400);
  assert.equal((await fetch(`${BASE}/api/food-checkout`, { method: 'POST', body: '{}' })).status, 410);
  assert.equal((await fetch(`${BASE}/api/matchday-food/order?ref=mdk_${'f'.repeat(32)}`)).status, 404);
});
