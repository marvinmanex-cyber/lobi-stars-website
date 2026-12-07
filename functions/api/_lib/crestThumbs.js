// Written by scripts/make-crest-thumbs.mjs: crests that have a small 96px copy (<name>-96.webp).
export const CREST_THUMBS = new Set([
  "/images/abs-illorin-transparent",
  "/images/bichi-first-transparent",
  "/images/kadawarriors-kaduna-transparent",
  "/images/kano-pillars-logo",
  "/images/lobi-stars-crest",
  "/images/lobi-stars-fc-transparent-256",
  "/images/mighty-jets-jos-transparent",
  "/images/sokoto-united-transparent",
  "/images/wikki-tourists",
  "/images/wikki-tourists-transparent",
  "/images/yobe-desert-stars-transparent"
]);
/** The small copy of a crest when there is one, else the crest itself (for crests shown 48px or smaller). */
export const smallCrest = src => { const base = String(src || '').replace(/.(png|jpe?g|webp)$/i, ''); return CREST_THUMBS.has(base) ? `${base}-96.webp` : src; };
