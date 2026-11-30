// An order number alone (they run in sequence) must never give out the order's private link or anything about the order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { sql } from './media-helpers.mjs';

const BASE = process.env.BASE || 'http://127.0.0.1:8790';
// (The database command is slow: the kept-open connection may have closed meanwhile, so one more try.)
const get = u => fetch(u, { redirect: 'manual' });
const ask = async q => { const u = `${BASE}/api/food-verify${q}`, r = await get(u).catch(() => get(u)); return { s: r.status, t: await r.text() }; };

test('food-verify gives nothing away: the same answer for a known order, an unknown one and one without a link', async () => {
  const unknown = await ask('?reference=FD-20200101-9999'); // also makes the tables on a new database
  const n = Date.now(), add = (k, token) => sql(`INSERT INTO food_orders (id, seat, stand, phone, email, customer_name, items_json, total_kobo, paystack_reference, ref, payment_status, order_status, view_token, created_iso, channel)
    VALUES ('fv-${k}${n}', 'Row 4, Seat 12', 'Grand Stand', '+2348012345678', '', 'Private Fan', '[]', 100000, 'FV-${k}${n}', 'FV-${k}${n}', 'paid', 'PAID', ${token ? `'${token}'` : 'NULL'}, '${new Date().toISOString()}', 'paystack')`);
  try {
    add('A', 'secrettoken0123456789'); add('B', null);
    for (const k of ['A', 'B']) {
      const r = await ask(`?reference=FV-${k}${n}`);
      assert.deepEqual(r, unknown, k);
      assert.ok(!/secrettoken|Private Fan|Seat 12|redirect|t=/.test(r.t), r.t);
    }
    const row = JSON.parse(sql(`SELECT view_token FROM food_orders WHERE ref = 'FV-B${n}'`))[0].results[0];
    assert.equal(row.view_token, null, 'asking never makes a link');
    assert.ok(!fs.readFileSync(new URL('../src/pages/food/success.astro', import.meta.url), 'utf8').includes('d.redirect'), 'the page never forwards to an order');
  } finally { sql(`DELETE FROM food_orders WHERE id LIKE 'fv-%${n}'`); }
  assert.equal((await ask('')).s, 400);
});
