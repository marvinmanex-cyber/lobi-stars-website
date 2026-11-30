// Task 2: writes the club's food data for MatchDay Kitchen to a folder OUTSIDE this project (it holds customers' phones).
// READ ONLY: only SELECTs, nothing is changed. Usage: node scripts/export-food-for-mdk.mjs --out "../../lobistars-export"
// Needs wrangler signed in to the club's Cloudflare account.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const at = args.indexOf('--out');
const out = path.resolve(at >= 0 ? args[at + 1] : path.join('..', '..', 'lobistars-export'));
const repo = path.resolve('.');
if (out.startsWith(repo + path.sep) || out === repo) { console.error('Choose a folder outside this project: it has personal data.'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });

const env = { ...process.env }; delete env.CLOUDFLARE_API_TOKEN; delete env.CLOUDFLARE_ACCOUNT_ID;
const sel = sql => {
  if (!/^\s*SELECT\b/i.test(sql)) throw new Error('read-only: SELECT only');
  const o = execFileSync(process.execPath, ['node_modules/wrangler/bin/wrangler.js', 'd1', 'execute', 'lobi-stars-tickets', '--remote', '--json', '--command', sql], { env, encoding: 'utf8', maxBuffer: 1e8 });
  return JSON.parse(o.slice(o.indexOf('[')))[0].results;
};
const naira = k => Math.round((Number(k) || 0) / 100);
const json = t => { try { return JSON.parse(t); } catch { return null; } };
const site = 'https://lobistarsfc.com';
const ph = p => { const d = String(p || '').replace(/\D/g, ''); return d ? `+${d.startsWith('0') ? `234${d.slice(1)}` : d.startsWith('234') ? d : `234${d}`}` : ''; };
const photo = (id, fid) => (fid ? `${site}/api/food/photo/${fid}` : fs.existsSync(`public/images/kitchen/menu/${id}.webp`) ? `${site}/images/kitchen/menu/${id}.webp` : null);
const write = (name, data) => fs.writeFileSync(path.join(out, name), JSON.stringify(data, null, 1));

// Menu
const cats = sel('SELECT id, name, sort FROM food_categories ORDER BY sort, name');
const items = sel('SELECT * FROM food_items ORDER BY sort, name');
write('menu.json', { categories: cats, items: items.map(i => ({ id: i.id, name: i.name, description: i.description || '', category: i.category_id, price: naira(i.price_kobo), on: !!i.available && !i.archived, soldOut: !!i.sold_out, alcohol: !!i.adult, image: photo(i.id, i.photo_id) })) });

// Orders, customers
const orders = sel('SELECT * FROM food_orders ORDER BY created_iso');
const fixture = new Map(sel('SELECT id, home_team, away_team, event_date FROM events').map(e => [e.id, e]));
const bySeen = new Map();
const outOrders = orders.map(o => {
  const list = json(o.items_json) || [];
  const c = ph(o.phone);
  const key = c || (o.email || '').toLowerCase();
  if (key) { const p = bySeen.get(key) || { name: o.customer_name || '', phone: c, email: (o.email || '').toLowerCase(), first: o.created_iso, last: o.created_iso }; p.name = o.customer_name || p.name; if (o.created_iso < p.first) p.first = o.created_iso; if (o.created_iso > p.last) p.last = o.created_iso; if (o.email) p.email = o.email.toLowerCase(); bySeen.set(key, p); }
  const f = fixture.get(o.event_id);
  return {
    reference: o.ref || o.id, date: o.created_iso || null, fixtureId: f ? `lsfc-${f.id}` : null, customer: { name: o.customer_name || '', phone: c, email: (o.email || '').toLowerCase() },
    fulfilment: o.fulfilment === 'pickup' ? { type: 'collect', collectPoint: o.pickup_point || '' } : { type: 'seat', stand: o.stand || '', seat: o.seat || '' },
    items: list.map(i => ({ id: i.id, name: i.name, qty: Number(i.qty) || 0, price: naira(i.priceKobo) })), total: naira(o.total_kobo),
    paymentStatus: o.payment_status, paystackReference: o.paid_reference || o.paystack_reference || null, finalStatus: o.order_status, channel: o.channel || 'paystack', notes: o.notes || '',
  };
});
write('orders.json', outOrders);
write('customers.json', [...bySeen.values()].map(p => ({ name: p.name, phone: p.phone, email: p.email, firstOrder: p.first, lastOrder: p.last })));
// Staff: names and roles only. Never passwords or login codes.
write('staff.json', sel('SELECT staff_id, full_name, role, is_active, phone FROM mk_staff').map(s => ({ staffId: s.staff_id, name: s.full_name, role: s.role, active: !!s.is_active, phone: ph(s.phone) })));
const manifest = { madeAt: new Date().toISOString(), counts: { menuItems: items.length, categories: cats.length, orders: outOrders.length, customers: bySeen.size, staff: sel('SELECT COUNT(*) AS n FROM mk_staff')[0].n }, orderTotal: outOrders.reduce((n, o) => n + o.total, 0), paidTotal: orders.filter(o => o.payment_status === 'paid').reduce((n, o) => n + naira(o.total_kobo), 0) };
write('manifest.json', manifest);
console.log(JSON.stringify(manifest, null, 1));
console.log('Written to', out, '(private: has names and phone numbers; do not copy it into the project, email it or commit it)');
