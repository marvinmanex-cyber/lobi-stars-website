import { renderPage, publicMatches } from '../api/_lib/ssr.js';
import { onSaleEvents } from '../api/_lib/onSale.js';
import { WEB_LOGOS } from '../api/_lib/teamLogos.js';
import { smallCrest } from '../api/_lib/crestThumbs.js';
import { esc } from '../api/_lib/fixtureCard.js';

const TZ = 'Africa/Lagos';
const short = n => String(n || '').replace(/\s+FC$/i, '');
const isLobi = n => /lobi stars/i.test(n || '');

// The "Next home match" card in the page itself (Dec 2026), so it shows at once instead of a grey
// placeholder while the ticket list loads. The page's own script replaces it with the same card plus
// the live countdown once the ticket list arrives. Display only: nothing here touches prices or payment.
function nextHomeHtml(matches, now = Date.now()) {
  const m = matches
    .filter(x => (typeof x.is_home === 'boolean' ? x.is_home : isLobi(x.home_team)) && Date.parse(x.event_date) > now && !['postponed', 'full-time', 'cancelled'].includes(x.status))
    .sort((a, b) => Date.parse(a.event_date) - Date.parse(b.event_date))[0];
  if (!m) return '';
  const when = new Date(m.event_date);
  const d = when.toLocaleDateString('en-GB', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long' });
  const t = when.toLocaleTimeString('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' });
  const badge = name => {
    const src = WEB_LOGOS[name] || WEB_LOGOS[short(name)];
    if (src) return `<img class="tk-badge" src="${esc(smallCrest(src))}" alt="" width="56" height="56" decoding="async">`;
    const ini = short(name).split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
    return `<span class="tk-badge tk-badge--mono" style="width:56px;height:56px" aria-hidden="true">${esc(ini || '?')}</span>`;
  };
  const cell = u => `<span><b>--</b><small>${u}</small></span>`;
  return `<p class="tk-next-k">${m.matchday ? `Matchday ${esc(m.matchday)} · ` : ''}Next home match</p>`
    + `<div class="tk-next-teams"><span class="tk-next-team">${badge(m.home_team)}${esc(short(m.home_team))}</span><span class="tk-next-vs">VS</span><span class="tk-next-team">${badge(m.away_team)}${esc(short(m.away_team))}</span></div>`
    + `<p class="tk-next-when"><time datetime="${esc(when.toISOString())}">${esc(d)} · ${esc(t)}</time><br>${esc(m.venue || '')}</p>`
    + `<div class="tk-next-cd" role="timer" aria-label="Time to kick-off">${['Days', 'Hrs', 'Min', 'Sec'].map(cell).join('')}</div>`;
}

// "/tickets" -- the matches on sale are embedded so the page doesn't show "Loading…".
export async function onRequestGet({ request, env }) {
  let events = [], matches = [];
  [events, matches] = await Promise.all([onSaleEvents(env.DB).catch(() => []), publicMatches(env).catch(() => [])]);
  const next = nextHomeHtml(matches);
  return renderPage(request, env, '/tickets/', next ? [['#tkNext', { element(el) { el.setInnerContent(next, { html: true }); } }]] : [], { 'ssr-events': { events } });
}
