# Lobi Stars FC brand guide (website)

A short guide for anyone designing or writing for lobistarsfc.com. The design values live in one file,
[src/styles/tokens.css](src/styles/tokens.css). Use those names in new styles instead of typing colours.

## The crest

- Use the official crest files only: `public/images/lobi-stars-badge.png` (website header and footer) and
  `public/images/lobi-stars-fc-transparent-256.png` (transparent background, for match cards and tables).
- Show it on white or on a plain dark background. Never put it in a small white square on a coloured background,
  never recolour, stretch, rotate or crop it, and keep clear space around it of at least a quarter of its width.
- App icons: the crest large on a plain white background.
- Minimum size on screen: 22px high (league table). Below 48px use the small copies (`*-96.webp`).

## Colours

| Token | Colour | Use |
|---|---|---|
| `--brand-red` | #E31E24 | Primary buttons, highlights, the red line under titles |
| `--brand-red-dark` | #C11A1F | Hover, and red text on light backgrounds |
| `--brand-red-deep` | #4D0B0D | Deep red bands and gradients |
| `--brand-blue` | #10224A | Navy from the crest: dark bands, date blocks |
| `--brand-gold` | #FFC72C | Gold from the crest, **on dark backgrounds only** (too light on white) |
| `--brand-gold-text` | #865C08 | Gold text on white or light grey |
| `--color-ink` | #15181D | Main text |
| `--color-muted` | #5B6472 | Secondary text (still passes contrast on white) |
| `--color-border` | #E3E6EA | Card and table lines |

Text must pass WCAG AA contrast: 4.5 to 1 for normal text, 3 to 1 for large titles. White text over photos always
sits on a dark shade (see the homepage hero).

## Fonts

All self-hosted in `public/fonts`, loaded with `font-display: swap`.

- **Bebas Neue** (`--font-display`): big titles and scores, in capitals.
- **Barlow Condensed** (`--font-heading`): headings, buttons, labels, kickers; bold, capitals, wide letter spacing.
- **Barlow** (`--font-body`): all running text.

## Buttons and cards

- One **primary** button per section: `.btn-p` (filled red). Everything else is **secondary**: `.btn-o` (outline)
  or a plain text link.
- Cards: `.card` (white, 1px border, `--radius` corners, `--shadow` on hover).
- Keyboard focus: a gold ring with a thin dark edge on every link and button (set once in Layout.astro).

## Tone of voice

- Proud, warm and clear: "the Pride of Benue". Short sentences, plain English, no jargon.
- Facts only: never invent numbers, prices, dates or quotes. If something is not confirmed, say so or leave it out.
- Headlines in sentence case or Title Case, no emojis, no "fancy" Facebook letters (the website removes both).
- Partner names are joined with "&" or "and", never "×".
- Dates and kick-off times are Nigerian time (WAT), written like "Sun 13 Dec, 4:00 PM".
