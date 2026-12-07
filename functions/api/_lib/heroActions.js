// The three homepage hero buttons, chosen from the fixture list on the server (Dec 2026).
// One filled (primary) button and two outline buttons:
//   - home match ahead, tickets on sale : [Buy Tickets] [Next match: Sun 13 Dec | Match today: kick-off 4PM] [Club Shop]
//   - other match ahead (away / not on sale): [Next match... | Match today...] [Club Shop] [Become a member]
//   - match in play                       : [Live now: follow the match] [Club Shop] [Become a member]
//   - same day, after the final whistle   : [Club Shop] [Full time: see result] [Become a member]
//   - no match in the list                : [Club Shop] [Fixtures] [Become a member]
// Dates and times are Nigerian time (Africa/Lagos).
import { matchBarMatch } from './tickets/rules.js';
import { matchSlug } from './matchSlug.js';
import { esc } from './fixtureCard.js';

const isLobi = n => /lobi stars/i.test(n || '');
const LIVE = ['live', 'half-time', 'half_time'];
const lagosDay = ms => new Date(ms).toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
// "SUN 13 DEC" and "4PM" / "4:30PM"
const shortDate = ms => new Date(ms).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Africa/Lagos' }).replace(',', '');
const koTime = ms => new Date(ms).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Lagos' }).replace(':00', '').replace(' ', '');

/** { state, buttons: [{ label, href, primary }] } for the hero. */
export function heroActions(matches = [], now = Date.now()) {
  const shop = { label: 'Club Shop', href: '/shop/' };
  const member = { label: 'Become a member', href: '/membership/' };
  const today = lagosDay(now);
  const lobi = matches.filter(m => isLobi(m.home_team) || isLobi(m.away_team));

  // Finished earlier today: point fans to the result, sell the shop.
  const ft = lobi.find(m => m.status === 'full-time' && lagosDay(Date.parse(m.event_date)) === today);
  const next = matchBarMatch(matches, now);
  if (next && LIVE.includes(next.status)) {
    const slug = next.slug || matchSlug(next);
    return { state: 'live', buttons: [{ label: 'Live now: follow the match', href: `/matches/${slug}/live/` }, shop, member] };
  }
  if (ft && !(next && lagosDay(Date.parse(next.event_date)) === today && next.status !== 'full-time')) {
    const slug = ft.slug || matchSlug(ft);
    return { state: 'full-time', buttons: [shop, { label: 'Full time: see result', href: `/matches/${slug}/` }, member] };
  }
  if (!next || next.status === 'postponed') return { state: 'none', buttons: [shop, { label: 'Fixtures', href: '/fixtures/' }, member] };

  const ko = Date.parse(next.event_date);
  const slug = next.slug || matchSlug(next);
  const matchBtn = { label: lagosDay(ko) === today ? `Match today: kick-off ${koTime(ko)}` : `Next match: ${shortDate(ko)}`, href: `/matches/${slug}/` };
  const home = typeof next.is_home === 'boolean' ? next.is_home : isLobi(next.home_team);
  const onSale = (next.ticket && next.ticket.state === 'on_sale') || next.on_sale === true;
  if (home && onSale) {
    return { state: 'tickets', buttons: [{ label: next.ticket?.free ? 'Get free tickets' : 'Buy Tickets', href: `/tickets/?event=${encodeURIComponent(next.id)}` }, matchBtn, shop] };
  }
  return { state: 'match', buttons: [matchBtn, shop, member] };
}

/** The buttons as HTML (first one filled, the others outline), for the server to put in the hero. */
export function heroActionsHtml(matches, now = Date.now()) {
  const { buttons } = heroActions(matches, now);
  return buttons.map((b, i) => `<a class="${i === 0 ? 'btn-p' : 'btn-o hh-o'}" href="${esc(b.href)}">${esc(b.label)}</a>`).join('');
}
