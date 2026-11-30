// MatchDay Kitchen (https://matchdaykitchen.com.ng): the link between the two websites. This file only holds the
// signing rules (Shared contract) and reading its public menu and status; the secrets live in Cloudflare, never here.
export const MDK_API = env => String(env.MDK_API_BASE || 'https://matchdaykitchen.com.ng/api/partner/v1').replace(/\/$/, '');
export const MDK_SITE = 'https://matchdaykitchen.com.ng';

async function hmacHex(secret, text) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text)))].map(b => b.toString(16).padStart(2, '0')).join('');
}
const equal = (a, b) => {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
};
/** Headers for a signed request to MatchDay Kitchen. */
export async function signedHeaders(env, body = '', now = Math.floor(Date.now() / 1000)) {
  return { 'X-Key-Id': env.MDK_PARTNER_KEY_ID || 'lobistars', 'X-Timestamp': String(now), 'X-Signature': `sha256=${await hmacHex(env.MDK_PARTNER_SECRET, `${now}.${body}`)}` };
}
/** Checks a signed request FROM MatchDay Kitchen (the order updates). Returns true when good. */
export async function verifySigned(env, request, body, now = Math.floor(Date.now() / 1000)) {
  const ts = request.headers.get('X-Timestamp') || '', sig = request.headers.get('X-Signature') || '';
  if (!env.LSFC_WEBHOOK_SECRET || !/^\d{9,11}$/.test(ts) || Math.abs(now - Number(ts)) > 300 || !sig.startsWith('sha256=')) return false;
  return equal(sig.slice(7), await hmacHex(env.LSFC_WEBHOOK_SECRET, `${ts}.${body}`));
}

// ── The menu and the kitchen's status, read on this server and kept for a moment ──
// Fresh for 60 seconds. If MatchDay Kitchen can't be reached, the last copy is used for at most 10 minutes; after that
// nothing is shown (fans never see prices older than that).
const FRESH = 60e3, OLDEST = 10 * 60e3;
async function cached(env, name, path) {
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const key = new Request(`https://lobistarsfc.com/__mdk/${name}`);
  let kept = null;
  try { const hit = cache && await cache.match(key); if (hit) kept = await hit.json(); } catch { /* no cache */ }
  if (kept && Date.now() - kept.at < FRESH) return kept.data;
  try {
    const r = await fetch(`${MDK_API(env)}${path}`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error(`MatchDay Kitchen answered ${r.status}`);
    const data = await r.json();
    const now = { at: Date.now(), data };
    if (cache) await cache.put(key, new Response(JSON.stringify(now), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=600' } })).catch(() => {});
    return data;
  } catch (err) {
    console.error('[mdk]', name, err.message || err);
    return kept && Date.now() - kept.at < OLDEST ? kept.data : null;
  }
}
export const mdkStatus = env => cached(env, 'status', '/status');
export const mdkMenu = env => cached(env, 'menu', '/menu');

/** A signed call. body: object or null (GET). */
export async function mdkCall(env, method, path, body = null, extra = {}) {
  const raw = body ? JSON.stringify(body) : '';
  const r = await fetch(`${MDK_API(env)}${path}`, {
    method, headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(await signedHeaders(env, raw)), ...extra }, body: body ? raw : undefined, signal: AbortSignal.timeout(15000),
  });
  return { status: r.status, data: await r.json().catch(() => ({})) };
}

// ── What is kept here about a fan's food order: its number there, ours, and the latest status. Nothing else. ──
let ready = false;
export async function ensureMdkTables(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS mdk_orders (partner_ref TEXT PRIMARY KEY, reference TEXT, status TEXT NOT NULL, updated_at TEXT NOT NULL, member_id TEXT, tracking_url TEXT)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_mdk_orders_ref ON mdk_orders (reference)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_mdk_orders_member ON mdk_orders (member_id)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS mdk_events (event_id TEXT PRIMARY KEY, at TEXT NOT NULL)`),
  ]);
  ready = true;
}
