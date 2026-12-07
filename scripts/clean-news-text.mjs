// One-off clean-up of news stories saved before 7 Dec 2026: fancy Unicode bold/italic
// letters pasted from Facebook (𝗟𝗢𝗕𝗜 𝗦𝗧𝗔𝗥𝗦) become plain letters, stray trailing "*"
// and double spaces go. Touches title, summary, imageAlt, coverCaption and the story
// text in src/content/news/*.md. Web addresses (file names) are NOT changed, so no
// links break.
//
//   node scripts/clean-news-text.mjs          preview: lists what would change, writes nothing
//   node scripts/clean-news-text.mjs --write  makes the changes (then commit and push)
//
// Running it twice is safe: already-clean stories are left alone.
import fs from 'node:fs';
import path from 'node:path';
import { cleanText, cleanBody } from '../functions/api/_lib/textClean.js';

const DIR = 'src/content/news';
const FIELDS = ['title', 'summary', 'imageAlt', 'coverCaption'];
const write = process.argv.includes('--write');

/** A one-line YAML value -> its text, or null if it isn't one we can safely rewrite. */
function readValue(raw) {
  const v = raw.trim();
  if (!v || /^[>|]/.test(v)) return null; // block styles: leave alone
  if (v.startsWith('"')) { try { return JSON.parse(v); } catch { return null; } }
  if (v.startsWith("'")) return v.endsWith("'") ? v.slice(1, -1).replace(/''/g, "'") : null;
  return v;
}

let changed = 0;
for (const file of fs.readdirSync(DIR).filter(f => f.endsWith('.md')).sort()) {
  const full = path.join(DIR, file);
  const text = fs.readFileSync(full, 'utf8');
  const nl = text.includes('\r\n') ? '\r\n' : '\n';
  const m = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) { console.log(`skipped (no front matter): ${file}`); continue; }
  const notes = [];
  const head = m[1].split('\n').map(line => {
    const f = line.match(/^(\w+):(.*)$/);
    if (!f || !FIELDS.includes(f[1])) return line;
    const before = readValue(f[2]);
    if (before == null) return line;
    const after = cleanText(before);
    if (after === before) return line;
    notes.push(`  ${f[1]}: ${[...JSON.stringify(before)].slice(0, 80).join("")}\n  ${' '.repeat(f[1].length)}  -> ${[...JSON.stringify(after)].slice(0, 80).join("")}`);
    return `${f[1]}: ${JSON.stringify(after)}`;
  }).join('\n');
  const body = cleanBody(m[2]);
  if (body !== m[2]) notes.push('  story text: fancy letters made plain');
  if (!notes.length) continue;
  changed++;
  console.log(`${write ? 'cleaned' : 'would clean'}: ${file}\n${notes.join('\n')}`);
  if (write) fs.writeFileSync(full, `---\n${head}\n---\n${body}`.replace(/\n/g, nl));
}
console.log(`\n${changed} ${changed === 1 ? 'story' : 'stories'} ${write ? 'cleaned' : 'to clean'}.${!write && changed ? ' Run again with --write to save the changes.' : ''}`);
