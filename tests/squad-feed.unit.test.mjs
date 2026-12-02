// The squad feed for Aeson Sports (/api/squad/feed.json): the shape, and that no private key can get in.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSquadFeed, privateKeysIn, monthYear } from '../functions/api/_lib/squadFeed.js';

const player = { id: 'p1', slug: 'ada-obi', number: 9, firstName: 'Ada', surname: 'Obi', nickname: 'Tank', positionGroup: 'Forward', position: 'Striker', secondaryPositions: ['Winger'],
  preferredFoot: 'Right', heightCm: 180, nationality: 'NG', nationality2: null, birthTown: 'Makurdi', birthCountry: 'NG', stateOfOrigin: 'Benue', age: 24, dob: '2002-01-01',
  joined: '2025-08', debutDate: '2025-09-14', nationalTeam: null, previousClubs: [{ club: 'X FC' }], internationalCareer: [], honours: [{ title: 'Top scorer' }],
  socials: { instagram: 'ada' }, photoSmall: '/api/squad/photo/p1/profile/w400.webp?v=1', updatedAt: '2026-11-01T00:00:00Z', email: 'x@y.z', phone: '080' };
const squad = { season: '2026/27', players: [player], loans: [{ ...player, id: 'p2', slug: 'b-c' }], staff: [{ id: 's1', slug: 'coach', name: 'The Coach', role: 'Head Coach', photoSmall: null, dob: '1970-01-01' }] };
const career = new Map([['p1', { total: { apps: 30, goals: 12 }, seasons: [{ season: '2026/27', apps: 5, starts: 4, goals: 3, assists: 1, cleanSheets: 0, minutes: 400, yellow: 1, red: 0, motm: 2 }], debut: null }]]);
const notes = new Map([['p1', { careerHighlight: 'Hat-trick v Y', interestingFact: 'Plays the drums' }]]);
const doc = buildSquadFeed({ squad, notes, career, origin: 'https://lobistarsfc.com', now: new Date('2026-12-02T10:00:00Z') });

test('top level, players (live and on loan) and staff', () => {
  assert.equal(doc.club, 'Lobi Stars FC'); assert.equal(doc.season, '2026/27'); assert.equal(doc.generatedAt, '2026-12-02T10:00:00.000Z');
  assert.deepEqual(doc.players.map(p => [p.id, p.status]), [['p1', 'live'], ['p2', 'on_loan']]);
  const p = doc.players[0];
  assert.equal(p.joined, 'August 2025'); assert.equal(p.age, 24); assert.equal(p.lobiStarsDebut, '2025-09-14');
  assert.deepEqual(p.placeOfBirth, { town: 'Makurdi', country: 'NG' });
  assert.equal(p.photoUrl, 'https://lobistarsfc.com/api/squad/photo/p1/profile/w400.webp?v=1');
  assert.equal(p.profileUrl, 'https://lobistarsfc.com/squad/ada-obi/');
  assert.deepEqual(p.seasonStats, { appearances: 5, starts: 4, goals: 3, assists: 1, cleanSheets: 0, minutes: 400, yellowCards: 1, redCards: 0, manOfTheMatch: 2 });
  assert.equal(p.careerHighlight, 'Hat-trick v Y'); assert.equal(p.interestingFact, 'Plays the drums');
  assert.equal(doc.players[1].seasonStats.appearances, 0, 'no match data: zeros');
  assert.deepEqual(doc.staff[0], { id: 's1', slug: 'coach', status: 'live', name: 'The Coach', role: 'Head Coach', photoUrl: null, profileUrl: 'https://lobistarsfc.com/squad/staff/coach/', updatedAt: null });
});
test('no private key ever reaches the feed (even if the source had one)', () => {
  assert.deepEqual(privateKeysIn(doc), []);
  const s = JSON.stringify(doc);
  for (const bad of ['x@y.z', '2002-01-01', '1970-01-01', '"080"']) assert.ok(!s.includes(bad), bad);
  for (const k of ['phone', 'email', 'dob', 'dateOfBirth', 'emergencyContact', 'guardianName', 'guardianPhone', 'consentPhotos', 'internalNotes', 'notes', 'enteredBy', 'createdBy', 'evidenceFiles', 'leaveReason']) {
    assert.deepEqual(privateKeysIn({ players: [{ x: { [k]: 1 } }] }), [`players.0.x.${k}`], k);
  }
});
test('month and year', () => { assert.equal(monthYear('2024-01-15'), 'January 2024'); assert.equal(monthYear(''), null); assert.equal(monthYear('2024-13'), null); });
