// The squad feed for Aeson Sports' live match commentary (GET /api/squad/feed.json).
// The same people as the public /squad page (this season's approved LIVE and ON_LOAN
// profiles, not hidden; coaching staff only), with the fields the player page shows,
// plus two commentary notes (careerHighlight, interestingFact: "media" fields).
// Never: contact details, the full date of birth, emergency or guardian details,
// consent, internal notes, who entered the data, evidence files (checked by
// privateKeysIn, which the endpoint and tests/squad-feed.unit.test.mjs both use).

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2025-08" (or "2025-08-14") → "August 2025". */
export const monthYear = v => { const m = /^(\d{4})-(\d{2})/.exec(String(v || '')); return m && MONTHS[Number(m[2]) - 1] ? `${MONTHS[Number(m[2]) - 1]} ${m[1]}` : null; };

/** Keys that must never be in the feed, at any depth. */
export const BANNED = /phone|e-?mail|^dob$|dateofbirth|birthdate|emergency|guardian|consent|^notes?$|internal|enteredby|createdby|updatedby|submittedby|verifiedby|reviewby|evidence|address|^middlename$|password|token|secret|leave|reason/i;
/** Every banned key found in a value (with its path), [] when clean. */
export function privateKeysIn(value, path = '') {
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([k, v]) => [...(BANNED.test(k) && !Array.isArray(value) ? [`${path}${k}`] : []), ...privateKeysIn(v, `${path}${k}.`)]);
}

const abs = (origin, p) => (p ? (/^https?:\/\//.test(p) ? p : `${origin}${p}`) : null);
const n0 = v => Number(v) || 0;
const STATS = s => ({ appearances: n0(s?.apps), starts: n0(s?.starts), goals: n0(s?.goals), assists: n0(s?.assists), cleanSheets: n0(s?.cleanSheets),
  minutes: n0(s?.minutes), yellowCards: n0(s?.yellow), redCards: n0(s?.red), manOfTheMatch: n0(s?.motm) });

/**
 * Pure: builds the feed. squad = publicSquad(env); notes = Map(id → { careerHighlight, interestingFact });
 * career = Map(id → careerFor result); origin = the site address.
 */
export function buildSquadFeed({ squad, notes = new Map(), career = new Map(), origin, now = new Date() }) {
  const season = squad.season;
  const player = (p, status) => {
    const c = career.get(p.id) || null, n = notes.get(p.id) || {};
    const thisSeason = c?.seasons?.find(s => s.season === season);
    return {
      id: p.id, slug: p.slug, status, shirtNumber: p.number ?? null, firstName: p.firstName || null, surname: p.surname || null, nickname: p.nickname || null,
      positionGroup: p.positionGroup || null, primaryPosition: p.position || null, otherPositions: p.secondaryPositions || [], preferredFoot: p.preferredFoot || null,
      heightCm: p.heightCm ?? null, nationality: p.nationality || null, secondNationality: p.nationality2 || null,
      placeOfBirth: { town: p.birthTown || null, country: p.birthCountry || null }, stateOfOrigin: p.stateOfOrigin || null,
      age: Number.isFinite(p.age) ? p.age : null, joined: monthYear(p.joined), lobiStarsDebut: p.debutDate || c?.debut?.date?.slice(0, 10) || null,
      nationalTeam: p.nationalTeam || null, careerHighlight: n.careerHighlight || null, interestingFact: n.interestingFact || null,
      career: { previousClubs: p.previousClubs || [], internationalCareer: p.internationalCareer || [], honours: p.honours || [], lobiStarsTotal: c ? STATS(c.total) : STATS(null) },
      seasonStats: STATS(thisSeason),
      socials: p.socials || {},
      photoUrl: abs(origin, p.photoSmall), profileUrl: `${origin}/squad/${p.slug}/`, updatedAt: p.updatedAt || null,
    };
  };
  const staff = (s, status) => ({ id: s.id, slug: s.slug, status, name: s.name, role: s.role || null, photoUrl: abs(origin, s.photoSmall), profileUrl: `${origin}/squad/staff/${s.slug}/`, updatedAt: s.updatedAt || null });
  const loans = squad.loans || [];
  return {
    club: 'Lobi Stars FC', season, generatedAt: now.toISOString(),
    players: [...(squad.players || []).map(p => player(p, 'live')), ...loans.filter(x => !x.role).map(p => player(p, 'on_loan'))],
    staff: [...(squad.staff || []).map(s => staff(s, 'live')), ...loans.filter(x => x.role).map(s => staff(s, 'on_loan'))],
  };
}
