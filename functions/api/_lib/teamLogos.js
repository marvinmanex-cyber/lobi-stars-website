// Team name -> crest image lookup (transparent files: see logoFiles.js;
// Wikki Tourists still has its white background until the club sends a
// transparent file), used wherever a team is shown (match
// countdown, ticket cards, ticket stub, verification page, ticket email).
// Mirrors the client-side copies in src/pages/index.astro,
// src/pages/tickets/index.astro, src/pages/tickets/success.astro and
// src/pages/programme/index.astro -- keep them in sync. Unmapped teams
// fall back to the club's initials.
export const TEAM_LOGOS = {
  // Lobi Stars
  'Lobi Stars FC': '/images/lobi-stars-fc-transparent-256.png',
  'Lobi Stars': '/images/lobi-stars-crest.png',

  // 2026/27 NNL Conference D
  'ABS FC': '/images/abs-illorin-transparent.png',
  'Bichi First FC': '/images/bichi-first-transparent.png',
  'Bichi First': '/images/bichi-first-transparent.png',
  'Kada Warriors FC': '/images/kadawarriors-kaduna-transparent.png',
  'Kada Warriors': '/images/kadawarriors-kaduna-transparent.png',
  'Mighty Jets': '/images/mighty-jets-jos-transparent.png',
  'Mighty Jets Feeder / Bida Lions': '/images/mighty-jets-jos-transparent.png',
  'Sokoto United FC': '/images/sokoto-united-transparent.png',
  'Sokoto United': '/images/sokoto-united-transparent.png',
  'Wikki Tourists FC': '/images/wikki-tourists-transparent.webp',
  'Wikki Tourists': '/images/wikki-tourists-transparent.webp',
  'Yobe Desert Stars FC': '/images/yobe-desert-stars-transparent.png',
  'Yobe Desert Stars': '/images/yobe-desert-stars-transparent.png',

  // Other Nigerian sides
  'Kano Pillars': '/images/kano-pillars-logo.png',
};
// A team saved with or without "FC" (e.g. "Mighty Jets FC" and "Mighty Jets") gets the same badge.
for (const [name, file] of Object.entries(TEAM_LOGOS)) {
  const other = / FC$/i.test(name) ? name.replace(/ FC$/i, '') : `${name} FC`;
  if (!TEAM_LOGOS[other]) TEAM_LOGOS[other] = file;
}

export function teamLogo(name) {
  return TEAM_LOGOS[name] || null;
}

// The same logos as WebP (every one has a .webp copy in public/images, made by scripts/optimize-images.mjs): for web
// pages only, which load them faster (SEO Scanner "Image not in WebP", Nov 2026). Emails, ticket PDFs, accreditation
// cards and share pictures keep TEAM_LOGOS (PNG/JPG), which every email program and PDF tool can show.
export const WEB_LOGOS = Object.fromEntries(Object.entries(TEAM_LOGOS).map(([k, v]) => [k, v.replace(/\.(png|jpe?g)$/i, '.webp')]));
