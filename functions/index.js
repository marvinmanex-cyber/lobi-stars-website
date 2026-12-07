import { renderPage, fill, publicMatches, nextMatchesHtml, fullTimeBannerHtml, previewSlugs } from './api/_lib/ssr.js';
import { programmeStripData, programmeStripHtml } from './api/_lib/programmeStrip.js';
import { matchBarHtml } from './api/_lib/matchBar.js';
import { miniTableFor } from './api/_lib/miniTable.js';
import { maybeRunScheduledNewsletters } from './api/_lib/newsletterSend.js';
import { edgeCached } from './api/_lib/edgeCache.js';
import { memo as memoStore } from './api/_lib/memo.js';
import { heroActionsHtml } from './api/_lib/heroActions.js';

// "/" -- the homepage, with the next-match bar under the hero, the Match Day
// Programme strip (next opponent), "Upcoming Matches" and the 24-hour
// "FULL TIME" banner filled in on the server. The page is the same for every visitor, so
// it is kept in Cloudflare's cache: fresh for 60 seconds, then served while a new copy is
// built in the background (stale-while-revalidate). The database answers behind it are
// also kept in memory for 60 seconds. Live details on the page refresh themselves in the browser.
const TTL = 60;

async function build(request, env) {
  // The local test server (test clock) always reads fresh data.
  const memo = (name, ttl, load) => (env.ALLOW_TEST_CLOCK === '1' ? Promise.resolve().then(load) : memoStore(name, ttl, load));
  const [matches, banner, previews, table] = await Promise.all([
    memo('home:matches', TTL, () => publicMatches(env)),
    memo('home:banner', TTL, () => fullTimeBannerHtml(env)),
    memo('home:previews', TTL, () => previewSlugs(request, env)),
    memo('home:table', TTL, () => miniTableFor(env)),
  ]);
  const stripData = await memo('home:strip', TTL, () => programmeStripData(env, matches))
    .catch(err => { console.error('[home] programme strip', err); return null; });
  const strip = programmeStripHtml(stripData);
  return renderPage(request, env, '/', [
    // Hero buttons follow the fixture list (next match date, match today, full time, Buy Tickets before a home match).
    ['[data-hero-acts]', fill(heroActionsHtml(matches))],
    ['#matchBar', { element(el) { const bar = matchBarHtml(matches); if (bar) { el.setInnerContent(bar, { html: true }); el.removeAttribute('hidden'); } } }],
    ['[data-nm-track]', fill(nextMatchesHtml(matches, Date.now(), previews))],
    ['#ftBanner', { element(el) { if (banner) { el.setInnerContent(banner, { html: true }); el.removeAttribute('hidden'); } } }],
    // The league table in the page itself, so nothing jumps when it arrives (layout shift).
    ['[data-mini-table] [data-body]', { element(el) { if (table) el.setInnerContent(table, { html: true }); } }],
    ['#pgb', { element(el) { if (strip) { el.setInnerContent(strip, { html: true }); el.removeAttribute('hidden'); } } }],
  ], { 'ssr-matches': { matches }, 'ssr-previews': previews });
}

export async function onRequestGet({ request, env, waitUntil }) {
  // Scheduled newsletters go out on time even before the timer Worker is deployed (at most one check a minute).
  try { waitUntil(maybeRunScheduledNewsletters(env)); } catch { /* not important for the page */ }
  return edgeCached(request, waitUntil, TTL, () => build(request, env), { key: '/' });
}
