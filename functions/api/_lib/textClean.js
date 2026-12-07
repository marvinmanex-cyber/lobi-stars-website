// Text pasted from Facebook often uses Unicode "mathematical" letters for bold or
// italic (𝗟𝗢𝗕𝗜 𝗦𝗧𝗔𝗥𝗦, 𝘿𝘼𝙔). They look odd in our fonts, break search and web
// addresses, and cutting them in half shows "�". These helpers turn them back into
// plain letters. Used when a story is saved (Media Centre, squad tags, AI drafts),
// when it is shown (src/content.config.ts; story text in integrations/postbuild.mjs)
// and by scripts/clean-news-text.mjs for stories saved before.

// Mathematical alphanumerics (U+1D400–1D7FF) and full-width letters/digits (not ™, ℹ️ etc.).
const FANCY = /[\u{1D400}-\u{1D7FF}\u{FF10}-\u{FF19}\u{FF21}-\u{FF3A}\u{FF41}-\u{FF5A}]+/gu;

/** Titles, summaries, captions: NFKC, no stray trailing "*", single spaces, trimmed. */
export function cleanText(str) {
  if (str == null) return str;
  return String(str)
    .normalize('NFKC')
    .replace(/[ \t]*\*+\s*$/g, '')   // "IT'S MATCHDAY!*" -> "IT'S MATCHDAY!"
    .replace(/[ \t ]{2,}/g, ' ')
    .trim();
}

/**
 * Story text (Markdown): only the fancy letters are made plain, so Markdown
 * itself (emphasis *…*, line breaks, lists) is left exactly as written.
 */
export function cleanBody(str) {
  if (str == null) return str;
  return String(str).replace(FANCY, m => m.normalize('NFKC'));
}

const KEEP_UPPER = new Set(['FC', 'NNL', 'NPFL', 'NFF', 'CAF', 'FIFA', 'MOTM', 'VS', 'TV', 'ICYMI', 'U17', 'U20', 'U23', 'AFCON', 'WAFU', 'II', 'III', 'BSUTH', 'BSU', 'MD']);
const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'vs', 'v']);

/** An all-capitals title in Title Case for cards ("LOBI STARS BEAT BIC" -> "Lobi Stars Beat Bic"); other titles unchanged. */
export function displayTitle(str) {
  const t = cleanText(str) || '';
  const letters = t.replace(/[^A-Za-z]/g, '');
  if (letters.length < 4 || letters !== letters.toUpperCase()) return t;
  let first = true;
  return t.replace(/[A-Za-z][A-Za-z'’]*/g, w => {
    const up = w.toUpperCase();
    const out = KEEP_UPPER.has(up.replace(/['’]S$/, '')) ? w
      : !first && SMALL.has(w.toLowerCase()) ? w.toLowerCase()
      : w.charAt(0) + w.slice(1).toLowerCase();
    first = false;
    return out;
  });
}

// Headlines never carry emojis (Dec 2026 content guideline): "🔥 LOBI STARS WIN ⚽" -> "LOBI STARS WIN".
// Removes pictographs, flags, keycaps, skin tones and the joiners between them, then tidies spaces.
const EMOJI = /(?:(?![©®™])\p{Extended_Pictographic}|\p{Regional_Indicator}|[\u{1F3FB}-\u{1F3FF}‍️⃣])/gu;
export function headlineText(str) {
  if (str == null) return str;
  return cleanText(String(str).replace(EMOJI, ' '));
}
