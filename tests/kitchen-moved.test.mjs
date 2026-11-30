// The kitchen runs on its own website: nothing of it answers here any more, and every old address opens MatchDay Kitchen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
const BASE = process.env.BASE || 'http://127.0.0.1:8790';
const H = { 'x-admin-code': process.env.ADMIN_CODE || 'test-code-123', 'Content-Type': 'application/json' };
test('old kitchen and food routes answer "moved" (410), even for staff', async () => {
  for (const p of ['/api/admin/food-orders', '/api/admin/food-menu', '/api/admin/food-analytics', '/api/admin/food-alerts', '/api/admin/kitchen/orders', '/api/admin/matchday-kitchen', '/api/matchday-kitchen/session', '/api/matchday-kitchen/orders']) assert.equal((await fetch(BASE + p, { headers: H })).status, 410, p);
  for (const p of ['/api/matchday-kitchen/login', '/api/food-checkout', '/api/food/whatsapp-order']) assert.equal((await fetch(BASE + p, { method: 'POST', headers: H, body: '{}' })).status, 410, p);
});
test('the shared-secret link is gone', async () => {
  for (const p of ['/api/matchday-food/data', '/api/matchday-food/checkout', '/api/matchday-kitchen/webhook', '/api/matchday-kitchen/fixtures?upcoming=1']) {
    const r = await fetch(BASE + p); const t = await r.text();
    assert.ok([404, 410].includes(r.status) || !/"fixtures"|"available"/.test(t), `${p} ${r.status}`);
  }
});
test('old food addresses open MatchDay Kitchen and keep what they carry (the seat in a QR code, an order link)', async () => {
  const to = async p => { const r = await fetch(BASE + p, { redirect: 'manual' }); assert.equal(r.status, 301, p); return r.headers.get('location'); };
  for (const p of ['/kitchen', '/kitchen/', '/matchday-food', '/matchday-food/', '/matchday-food/thanks/']) assert.equal(await to(p), 'https://matchdaykitchen.com.ng/kitchen/', p);
  for (const p of ['/kitchen', '/kitchen/']) assert.equal(await to(p + '?seat=B12&stand=VIP'), 'https://matchdaykitchen.com.ng/kitchen/?seat=B12&stand=VIP', p);
  assert.ok(/^https:[/][/]matchdaykitchen[.]com[.]ng[/]food[/]order[/]?[?]ref=FD-1&t=abc$/.test(await to('/food/order/?ref=FD-1&t=abc')));
});
test('the home page and tickets still work, with food buttons going to MatchDay Kitchen', async () => {
  for (const p of ['/', '/tickets/', '/fans/account/']) { const r = await fetch(BASE + p); assert.equal(r.status, 200, p); assert.ok(!(await r.text()).includes('/matchday-food'), p); }
});
