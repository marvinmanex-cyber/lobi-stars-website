// A tiny in-memory store for database answers that are the same for every visitor (Dec 2026).
// Each Cloudflare worker keeps an answer for `ttlSeconds`, so busy moments don't repeat the same
// database reads. Errors are never kept, and two visitors at the same moment share one read.
const store = new Map();

export function memo(name, ttlSeconds, load) {
  const now = Date.now();
  const got = store.get(name);
  if (got && got.until > now) return got.value;
  const value = Promise.resolve().then(load);
  store.set(name, { until: now + ttlSeconds * 1000, value });
  value.catch(() => { if (store.get(name)?.value === value) store.delete(name); });
  return value;
}
