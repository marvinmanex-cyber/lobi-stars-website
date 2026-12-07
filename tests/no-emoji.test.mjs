// Guard (owner's rule, 7 Dec 2026): no emoji anywhere on the website, public pages and staff areas alike.
// Text marks that are not emoji (✓ ✗ ★ ▶ ● and similar) are allowed. Story text, titles and captions typed
// in the CMS or the Media Centre are cleaned automatically (functions/api/_lib/textClean.js, used when saving
// and again in integrations/postbuild.mjs), so this check only looks at the website's own code.
// No server needed; runs in `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIRS = ['src', 'functions', 'public', 'integrations'];
const SKIP_DIR = /[\\/](node_modules|content|images|flags|fonts|_astro)([\\/]|$)/;
const EXT = /\.(astro|ts|tsx|js|mjs|css|html|json|yml|yaml)$/;
const SKIP_FILE = /[\\/]image-sizes\.json$|\.min\.js$/;
// Typographic marks that are fine (they are not shown as colour pictures).
const ALLOWED = new Set([...'©®™‼↔↕↖↗↘↙↩↪▪▫▶◀◻◼◽◾✓✔✗✕✖✱✳✴❇❯❮❝❞★☆☐☑❚✎☰✦✧⇄●•▮']);
const EMOJI = /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u{FE0F}|\u{20E3}/gu;

function files(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = path.join(dir, n);
    if (SKIP_DIR.test(p)) continue;
    const s = statSync(p);
    if (s.isDirectory()) files(p, out);
    else if (EXT.test(n) && !SKIP_FILE.test(p)) out.push(p);
  }
  return out;
}

test('no emoji in the website code', () => {
  const found = [];
  for (const d of DIRS) {
    for (const f of files(path.join(ROOT, d))) {
      readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
        const bad = [...line.matchAll(EMOJI)].map(m => m[0]).filter(c => !ALLOWED.has(c));
        if (bad.length) found.push(`${path.relative(ROOT, f)}:${i + 1}  ${[...new Set(bad)].join(' ')}`);
      });
    }
  }
  assert.deepEqual(found, [], `Emoji found (the club's rule is no emoji on the website; use words instead):\n${found.join('\n')}`);
});
