// Short-lived copies of public pages in Cloudflare's own cache (free), so a page that is the same for every
// visitor isn't rebuilt from the database on each visit (faster first byte, fewer database reads; Nov 2026).
// Only for GET pages that never differ per visitor. Tracking parameters (utm_*, fbclid, gclid) share one copy.
// Live details on these pages refresh themselves in the browser, so a copy a minute or two old is fine.
//
// Stale-while-revalidate (Dec 2026): a copy is fresh for `ttlSeconds`, then kept for another STALE seconds.
// A visitor who arrives during that extra time still gets the copy at once, and a fresh one is built in the
// background for the next visitor, so nobody waits for the database after the first build.
const STALE = 300;
const BROWSER_CC = (ttl) => `public, max-age=0, s-maxage=${ttl}, stale-while-revalidate=${STALE}`;
const refreshing = new Set(); // keys being rebuilt in this worker right now (one rebuild at a time per page)

async function store(cache, key, res, ttlSeconds) {
  const body = await res.arrayBuffer();
  const headers = new Headers(res.headers);
  headers.set('X-Cached-At', String(Date.now()));
  // How long Cloudflare keeps the copy: the fresh time plus the stale time.
  headers.set('Cache-Control', `public, s-maxage=${ttlSeconds + STALE}`);
  const kept = new Response(body, { status: 200, headers });
  const out = new Response(body, { status: 200, headers: new Headers(headers) });
  out.headers.set('Cache-Control', BROWSER_CC(ttlSeconds));
  out.headers.delete('X-Cached-At');
  return { kept, out };
}

const cacheable = (res) => res.status === 200 && !/no-store|private/i.test(res.headers.get('Cache-Control') || '');

// options.key: cache under this address instead of the page's own (the homepage uses "/" for every query string).
export async function edgeCached(request, waitUntil, ttlSeconds, build, options = {}) {
  // Not cached for the SEO Scanner's own checks ("Check again" must see the newest page).
  if (request.method !== 'GET' || /SEOScanner/i.test(request.headers.get('User-Agent') || '')) return build();
  let keyUrl;
  if (options.key) keyUrl = new URL(options.key, request.url).toString();
  else {
    const u = new URL(request.url);
    for (const k of [...u.searchParams.keys()]) if (/^(utm_|fbclid$|gclid$|mc_)/i.test(k)) u.searchParams.delete(k);
    keyUrl = u.toString();
  }
  const key = new Request(keyUrl);
  const cache = caches.default;
  const later = (p) => { try { if (waitUntil) waitUntil(p); } catch { /* ignore */ } };

  let hit = null;
  try { hit = await cache.match(key); } catch { /* no cache: build the page */ }
  if (hit) {
    const age = (Date.now() - Number(hit.headers.get('X-Cached-At') || 0)) / 1000;
    if (age > ttlSeconds && !refreshing.has(keyUrl)) {
      // Stale: answer with the copy now, rebuild in the background.
      refreshing.add(keyUrl);
      later((async () => {
        try {
          const res = await build();
          if (cacheable(res)) { const { kept } = await store(cache, key, res, ttlSeconds); await cache.put(key, kept); }
        } catch (err) { console.error('[edgeCache] refresh', keyUrl, err); }
        finally { refreshing.delete(keyUrl); }
      })());
    }
    const headers = new Headers(hit.headers);
    headers.set('Cache-Control', BROWSER_CC(ttlSeconds));
    headers.delete('X-Cached-At');
    return new Response(hit.body, { status: hit.status, headers });
  }

  const res = await build();
  if (!cacheable(res)) return res;
  const { kept, out } = await store(cache, key, res, ttlSeconds);
  try { const put = cache.put(key, kept); if (waitUntil) waitUntil(put); else await put; } catch { /* serving still works */ }
  return out;
}
