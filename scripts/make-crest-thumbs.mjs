// Small copies of the club crests (96 x 96 WebP) for the places that show them tiny: the league table
// (22px) and the match cards (44px). The full crests are 256px and 12-20 KB each; these are about 2-4 KB.
// Run once after adding a crest:  node scripts/make-crest-thumbs.mjs   (then commit public/images/*-96.webp)
// The list of crests with a small copy is functions/api/_lib/crestThumbs.js (written by this script).
import sharp from 'sharp';
import { existsSync, writeFileSync } from 'node:fs';
import { TEAM_LOGOS } from '../functions/api/_lib/teamLogos.js';

const files = [...new Set(Object.values(TEAM_LOGOS))];
const done = [];
for (const file of files) {
  const base = file.replace(/\.(png|jpe?g|webp)$/i, '');
  const src = ['.png', '.jpg', '.jpeg', '.webp'].map(e => `public${base}${e}`).find(existsSync);
  if (!src) { console.warn('missing', file); continue; }
  await sharp(src).resize(96, 96, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 82 }).toFile(`public${base}-96.webp`);
  done.push(base);
}
writeFileSync('functions/api/_lib/crestThumbs.js',
  '// Written by scripts/make-crest-thumbs.mjs: crests that have a small 96px copy (<name>-96.webp).\n' +
  `export const CREST_THUMBS = new Set(${JSON.stringify(done.sort(), null, 2)});\n` +
  '/** The small copy of a crest when there is one, else the crest itself (for crests shown 48px or smaller). */\n' +
  "export const smallCrest = src => { const base = String(src || '').replace(/\.(png|jpe?g|webp)$/i, ''); return CREST_THUMBS.has(base) ? `${base}-96.webp` : src; };\n");
console.log('made', done.length, 'small crests');
