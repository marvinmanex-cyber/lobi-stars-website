// Homepage hero buttons (functions/api/_lib/heroActions.js): chosen from the fixture list, Nigerian time.
// No server needed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heroActions, heroActionsHtml } from '../functions/api/_lib/heroActions.js';

const m = o => ({ id: 'e1', home_team: 'Lobi Stars FC', away_team: 'ABS FC', is_home: true, event_date: '2026-12-13T15:00:00Z', status: 'scheduled', ...o });
const labels = (ms, now) => heroActions(ms, Date.parse(now)).buttons.map(b => b.label);

test('home match days away with tickets on sale: Buy Tickets first, then the date', () => {
  assert.deepEqual(labels([m({ ticket: { state: 'on_sale' } })], '2026-12-07T12:00:00Z'), ['Buy Tickets', 'Next match: Sun 13 Dec', 'Club Shop']);
});
test('match day: "Match today: kick-off 4PM" (Lagos time)', () => {
  assert.deepEqual(labels([m({})], '2026-12-13T09:00:00Z'), ['Match today: kick-off 4PM', 'Club Shop', 'Become a member']);
});
test('away match: no Buy Tickets', () => {
  assert.ok(!labels([m({ is_home: false, home_team: 'Kwara United', away_team: 'Lobi Stars FC' })], '2026-12-07T12:00:00Z').includes('Buy Tickets'));
});
test('in play: "Live now"; after the final whistle the same day: Club Shop first and "Full time: see result"', () => {
  assert.equal(labels([m({ status: 'live' })], '2026-12-13T15:30:00Z')[0], 'Live now: follow the match');
  assert.deepEqual(labels([m({ status: 'full-time' })], '2026-12-13T17:30:00Z'), ['Club Shop', 'Full time: see result', 'Become a member']);
});
test('no match: Club Shop, Fixtures, Become a member; first button filled, others outline', () => {
  assert.deepEqual(labels([], '2026-12-07T12:00:00Z'), ['Club Shop', 'Fixtures', 'Become a member']);
  const html = heroActionsHtml([], Date.parse('2026-12-07T12:00:00Z'));
  assert.match(html, /^<a class="btn-p" href="\/shop\/">Club Shop<\/a><a class="btn-o hh-o"/);
});
