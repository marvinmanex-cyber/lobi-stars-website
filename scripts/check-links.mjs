// Link checker (Dec 2026): crawls the public website from the homepage, follows every internal link
// (same site, public pages only) and reports any address that does not answer 200 (after redirects).
//   npm run check:links                      (checks https://lobistarsfc.com)
//   node scripts/check-links.mjs http://127.0.0.1:8788 --max=400
// Staff areas (/admin, /staff, /media-centre...), API addresses and downloads are not crawled.
const args = process.argv.slice(2);
const base = new URL(args.find(a => !a.startsWith('--')) || 'https://lobistarsfc.com').origin;
const max = Number((args.find(a => a.startsWith('--max=')) || '--max=600').slice(6));
const SKIP = /^\/(admin|staff|media-centre|matchday-kitchen|scores-centre|gate-control|scan|helper|api|cdn-cgi|fans\/account|tickets\/(success|lookup)|payment|unsubscribe)(\/|$)|\.(ics|pdf|zip|jpg|jpeg|png|webp|svg|mp3|mp4|xml|json|txt)$/i;

const seen = new Map();          // path -> status
const from = new Map();          // path -> first page that linked to it
const queue = ['/'];
const norm = (href, page) => {
  try {
    const u = new URL(href, base + page);
    if (u.origin !== base) return null;
    if (SKIP.test(u.pathname)) return null;
    return u.pathname;           // query strings and #parts are the same page
  } catch { return null; }
};

async function fetchPage(path) {
  for (let i = 0; i < 2; i++) {
    try {
      const res = await fetch(base + path, { redirect: 'follow', headers: { 'User-Agent': 'LobiLinkCheck/1.0' } });
      return res;
    } catch (e) { if (i) throw e; }
  }
}

while (queue.length && seen.size < max) {
  const batch = queue.splice(0, 8);
  await Promise.all(batch.map(async path => {
    if (seen.has(path)) return;
    seen.set(path, 'pending');
    let res;
    try { res = await fetchPage(path); } catch (e) { seen.set(path, 'error: ' + e.message); return; }
    seen.set(path, res.status);
    if (res.status !== 200 || !(res.headers.get('content-type') || '').includes('text/html')) return;
    // Links written inside page scripts (templates like href="' + x + '") are not real links: skip them.
    const html = (await res.text()).replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<template\b[\s\S]*?<\/template>/gi, '');
    for (const m of html.matchAll(/<a\b[^>]*\shref="([^"#][^"]*)"/gi)) {
      if (/\$\{|' ?\+|\+ ?'/.test(m[1])) continue;
      const p = norm(m[1].replace(/&amp;/g, '&'), path);
      if (p && !seen.has(p) && !queue.includes(p)) { queue.push(p); if (!from.has(p)) from.set(p, path); }
    }
  }));
}

const bad = [...seen].filter(([, s]) => s !== 200);
console.log(`Checked ${seen.size} pages on ${base}${queue.length ? ` (stopped at --max=${max}; ${queue.length} not checked)` : ''}.`);
if (!bad.length) console.log('No broken links found.');
else {
  console.log(`${bad.length} link(s) did not answer 200:`);
  for (const [p, s] of bad) console.log(`  ${s}  ${p}   (linked from ${from.get(p) || '?'})`);
  process.exitCode = 1;
}
