// The homepage match bar: the next Lobi Stars match as one slim strip under
// the hero (src/components/news/MatchBar.astro), not a second hero. Built on
// the server for every homepage request (functions/index.js). The match is
// matchBarMatch() (rules.js), the same next match as the programme strip.
//   [HOME · MATCHDAY 1] [crest] Lobi Stars FC VS Bichi First FC [crest]
//   McCarthy Stadium, Makurdi, Benue State   (under the names)
//   | Sun 8 Nov | 4:00 PM | Kick-off in 25d 05h 42m 10s | [Buy ticket from ₦1,000] [More ▾]
// One main button: Buy ticket (home match on sale), Listen live (live match),
// otherwise Match Centre. The other actions are in the "More" menu.
// In the middle (since 6 Dec 2026): "Live commentary & live stream" with two
// buttons, Live commentary and Watch live (home games are streamed on YouTube
// and Facebook), each with a badge: STARTS <time> (grey), LIVE (red) or
// FULL-TIME / REPLAY. The server draws the safe "starts" state; MatchBar.astro
// then reads /api/live-status: Live commentary is LIVE only when Aeson Sports
// Radio's studio is on air (Go live), never from the date; Watch live is LIVE
// while the match is live in Live Match Control.
import { WEB_LOGOS as TEAM_LOGOS } from './teamLogos.js'; // WebP copies for web pages
import { matchSlug } from './matchSlug.js';
import { matchBarMatch, naira } from './tickets/rules.js';
import { crestHtml, lagosParts, esc } from './fixtureCard.js';
import { jsonLd } from './tickets/upcomingHtml.js';
import { KITCHEN_OPENING_SOON } from './launchFlags.js';
import { PARTNER_LISTEN_URL } from './commentary.js';

const isLobi = n => /lobi stars/i.test(n || '');
const t12 = ms => new Date(ms).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Lagos' });
const COMMENTARY_LEAD_MS = 30 * 60_000; // commentary normally starts 30 minutes before kick-off
const lagosDay = ms => new Date(ms).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Africa/Lagos' });

/** The heading over the two buttons: "Live commentary starts today by 3:30 PM", "Live now · commentary & stream", "Full-time · catch the replay". */
export function followHeading({ live, over, start, now, listen = true }) {
  if (over) return { state: 'ended', title: 'Full-time · catch the replay' };
  if (live) return { state: 'live', title: 'Live now · commentary & stream' };
  const what = listen ? 'Live commentary' : 'Live stream';
  return { state: 'soon', title: lagosDay(start) === lagosDay(now) ? `${what} starts today by ${t12(start)}` : `${what} starts on ${lagosDay(start)} by ${t12(start)}` };
}

/** The badge and the small line of the two buttons, before anything is known to be on air. */
export function followStates(m, { now = Date.now() } = {}) {
  const ko = Date.parse(m.event_date);
  const over = m.status === 'full-time';
  const playing = LIVE.includes(m.status);
  const start = ko - COMMENTARY_LEAD_MS;
  const listen = over ? { state: 'ended', badge: 'Full-time', sub: 'Commentary has ended' }
    : start > now ? { state: 'soon', badge: '', sub: `Commentary starts by ${t12(start)} ${lagosDay(start) === lagosDay(now) ? 'today' : `on ${lagosDay(start)}`}` }
    : { state: 'soon', badge: '', sub: 'Commentary about to start' };
  const watch = playing ? { state: 'live', badge: 'Live', sub: 'Watch now · YouTube & Facebook' }
    : over ? (m.has_stream ? { state: 'ended', badge: 'Replay', sub: 'Watch the replay' } : { state: 'ended', badge: 'Full-time', sub: 'YouTube & Facebook' })
    : { state: 'soon', badge: '', sub: 'YouTube & Facebook' };
  const heading = followHeading({ live: playing, over, start: m.commentary === false ? ko : start, now, listen: m.commentary !== false });
  return { listen, watch, heading };
}
const LIVE = ['live', 'half-time', 'half_time'];

const team = (name, side) => `<span class="mb-team mb-team--${side}">${crestHtml(name, TEAM_LOGOS[name] || null, 44)}<span class="mb-name">${esc(name)}</span></span>`;

/** The countdown (same markup hooks as the match cards, so src/lib/fixtureCards.ts runs it). */
function countdown(iso) {
  const tile = (u, label, hidden = false) => `<span class="mb-tile" data-u="${u}"${hidden ? ' hidden' : ''}><b class="fx-num">--</b><small>${label}</small></span>`;
  return `<div class="mb-cd" data-fx-cd="${esc(new Date(Date.parse(iso)).toISOString())}">
<div class="fx-cd-live" hidden><span class="mb-live"><span class="mb-pulse" aria-hidden="true"></span>LIVE</span></div>
<div class="fx-cd-js" hidden><span class="mb-cd-h">Kick-off in</span><span class="fx-tiles mb-tiles" role="timer" aria-live="off">${tile('d', 'Days')}${tile('h', 'Hrs')}${tile('m', 'Min')}${tile('s', 'Sec')}</span></div>
<span class="fx-cd-plain"></span></div>`;
}

/** "Live commentary & live stream": the two buttons with their badges (match card). '' when not offered. */
export function followBlock(m, { now = Date.now() } = {}) {
  const home = typeof m.is_home === 'boolean' ? m.is_home : isLobi(m.home_team);
  const slug = m.slug || matchSlug(m);
  const postponed = m.status === 'postponed';
  // How to follow the match: Live commentary (when the match has it) and Watch live (home games).
  const canListen = m.commentary !== false, canWatch = home;
  const follow = !postponed && (canListen || canWatch);
  const ICON_LISTEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="2.5" y="13.5" width="5.5" height="8" rx="2" fill="currentColor"/><rect x="16" y="13.5" width="5.5" height="8" rx="2" fill="currentColor"/></svg>';
  const ICON_WATCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></svg>';
  const fs = followStates(m, { now });
  const badge = s => `<span class="mb-fbadge mb-fbadge--${s.state}" data-badge${s.badge ? '' : ' hidden'}>${esc(s.badge)}</span>`;
  if (!follow) return '';
  return `<div class="mb-follow" data-state="${fs.heading.state}" data-match="${esc(m.id)}" data-ko="${esc(new Date(Date.parse(m.event_date)).toISOString())}" data-status="${esc(m.status || 'scheduled')}" data-has-stream="${m.has_stream ? '1' : ''}">
<p class="mb-follow-h"><span class="mb-follow-dot" aria-hidden="true"></span><span data-follow-title>${esc(fs.heading.title)}</span></p>
<div class="mb-follow-btns">${canListen ? `<a class="mb-fbtn mb-fbtn--listen" href="${PARTNER_LISTEN_URL}" target="_blank" rel="noopener" data-club-href="${home ? `/matches/${esc(slug)}/live/#commentary` : '/commentary/'}" data-mb-listen data-match="${esc(m.id)}" data-track="commentary_click" data-track-label="${esc(slug)}">${badge(fs.listen)}<span class="mb-fbtn-i">${ICON_LISTEN}</span><span class="mb-fbtn-t">Live commentary<small data-sub>${esc(fs.listen.sub)}</small></span></a>` : ''}${canWatch ? `<a class="mb-fbtn mb-fbtn--watch" href="/matches/${esc(slug)}/live/#watch" data-mb-watch data-track="watch_click" data-track-label="${esc(slug)}">${badge(fs.watch)}<span class="mb-fbtn-i">${ICON_WATCH}</span><span class="mb-fbtn-t">Watch live<small data-sub>${esc(fs.watch.sub)}</small></span></a>` : ''}</div>
</div>`;
}


/** The bar's inside (escaped), or '' when there is no match left (the bar stays hidden). */
export function matchBarHtml(matches, { now = Date.now() } = {}) {
  const m = matchBarMatch(matches, now);
  if (!m) return '';
  const home = typeof m.is_home === 'boolean' ? m.is_home : isLobi(m.home_team);
  const live = LIVE.includes(m.status);
  const postponed = m.status === 'postponed';
  const slug = m.slug || matchSlug(m);
  const p = lagosParts(m.event_date);
  const t = m.ticket || { state: m.on_sale ? 'on_sale' : 'not_on_sale' };
  const title = `${m.home_team} VS ${m.away_team}`;

  const centre = `/matches/${esc(slug)}/`;
  const listen = (cls, role) => `<a class="${cls}" href="/commentary/"${role} data-track="commentary_click" data-track-label="${esc(slug)}" aria-label="Listen live to ${esc(title)} on Lobi Stars FC Live">${cls.includes('mb-btn') ? '<span class="mb-live-dot" aria-hidden="true"></span>' : ''}Listen live</a>`;
  // No commentary for this match: promote Watch Live (Matchday Live) instead of Listen Live.
  const watch = (cls, role) => `<a class="${cls}" href="/matches/${esc(slug)}/live/"${role} data-track="watch_click" data-track-label="${esc(slug)}" aria-label="Watch ${esc(title)} live">${cls.includes('mb-btn') ? '<span class="mb-live-dot" aria-hidden="true"></span>' : ''}Watch live</a>`;
  const liveLink = m.commentary === false ? watch : listen;
  const followHtml = followBlock(m, { now });
  const follow = !!followHtml;
  let primary;
  if (live && !follow) primary = liveLink('mb-btn mb-btn--primary', '');
  else if (home && !postponed && t.state === 'on_sale') primary = `<a class="mb-btn mb-btn--primary" href="/tickets/?event=${encodeURIComponent(m.id)}">${t.free ? 'Get free ticket' : 'Buy ticket'}${t.fromKobo ? ` <small>from ${esc(naira(t.fromKobo))}</small>` : ''}</a>`;
  else primary = `<a class="mb-btn mb-btn--primary" href="${centre}">Match Centre</a>`;
  const item = html => `<li role="none">${html}</li>`;
  const more = [];
  if (!primary.includes(`href="${centre}"`)) more.push(item(`<a role="menuitem" href="${centre}">Match Centre</a>`));
  if (!postponed && p) more.push(item(`<a role="menuitem" href="/api/calendar?match=${encodeURIComponent(slug)}">Add to calendar</a>`));
  more.push(item(`<button type="button" role="menuitem" data-fx-share data-url="${centre}" data-title="${esc(title)}">Share</button>`));
  if (!live && !follow) more.push(item(liveLink('', ' role="menuitem"')));

  const mid = live && Number.isInteger(m.home_score) && Number.isInteger(m.away_score)
    ? `<span class="mb-score" aria-label="Score ${esc(m.home_score)} to ${esc(m.away_score)}">${esc(m.home_score)}<span aria-hidden="true">–</span>${esc(m.away_score)}</span>`
    : '<span class="mb-vs" aria-hidden="true">VS</span>';
  let status;
  if (live) status = `<div class="mb-cd"><span class="mb-live"><span class="mb-pulse" aria-hidden="true"></span>${m.status === 'live' ? 'LIVE' : 'Half time'}</span></div>`;
  else if (postponed) status = '<div class="mb-cd"><span class="mb-pp">Postponed – date to be confirmed</span></div>';
  else status = p ? countdown(m.event_date) : '';
  const when = postponed || !p
    ? '<dl class="mb-when"><div><dt class="mb-sr">Date</dt><dd>Date to be confirmed</dd></div></dl>'
    : `<dl class="mb-when"><div><dt class="mb-sr">Date</dt><dd><time datetime="${p.iso}">${esc(p.shortDate)}</time></dd></div><div><dt class="mb-sr">Kick-off</dt><dd><time datetime="${p.iso}">${esc(p.time)}</time></dd></div></dl>`;

  return `<div class="mb-card${live ? ' is-live' : ''}" role="group" aria-label="Next match: ${esc(title)}">
<div class="mb-main"><div class="mb-meta"><span class="mb-ha mb-ha--${home ? 'home' : 'away'}">${home ? 'Home' : 'Away'}</span>${m.matchday ? `<span class="mb-md">Matchday ${esc(m.matchday)}</span>` : `<span class="mb-md">${esc(m.competition || 'Next match')}</span>`}</div>
<div class="mb-teams">${team(m.home_team, 'h')}${mid}${team(m.away_team, 'a')}</div>
<p class="mb-venue"><span class="mb-sr">Venue: </span>${esc(m.venue || 'Venue to be confirmed')}</p></div>
${followHtml}
${when}
${status}
<div class="mb-acts">${primary}${home && !postponed && !KITCHEN_OPENING_SOON ? '<a class="mb-btn mb-btn--food" href="https://matchdaykitchen.com.ng/kitchen/" data-track="kitchen_click" data-track-label="match_bar">Order food to your seat</a>' : ''}<div class="mb-more"><button type="button" class="mb-btn mb-btn--more" aria-haspopup="true" aria-expanded="false" aria-controls="mbMenu">More <span aria-hidden="true">&#9662;</span></button><ul class="mb-menu" id="mbMenu" role="menu" aria-label="More for ${esc(title)}" hidden>${more.join('')}</ul></div></div>
${jsonLd(m)}</div>`;
}
