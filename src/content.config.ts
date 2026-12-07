import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
// Plain letters for text pasted from Facebook in fancy Unicode bold/italic (𝗟𝗢𝗕𝗜 -> LOBI), on every page that shows it.
import { cleanText, headlineText } from '../functions/api/_lib/textClean.js';
const clean = z.string().transform(v => cleanText(v) as string);
const cleanOpt = z.string().nullable().optional().transform(v => (v == null ? v : (cleanText(v) as string)));

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  // The file name is the article's id and URL slug (/news/<file-name>).
  schema: z.object({
    title: z.string().transform(v => headlineText(v) as string), // plain letters, no emojis
    summary: clean,
    // One of the /news tabs (First Team, Team News, Club, Features, Tickets, Media Watch), or a
    // Media Centre category (e.g. "Match Report") with the tab it is listed under in newsTab.
    category: z.string().min(1),
    newsTab: z.enum(['First Team', 'Team News', 'Club', 'Features', 'Tickets', 'Media Watch']).nullable().optional(),
    // Main photo caption and credit (shown under the photo when set).
    coverCaption: cleanOpt,
    coverCredit: z.string().nullable().optional(),
    // Set on stories approved in the Media Centre (a Super Admin approved them there).
    mcId: z.string().nullable().optional(),
    coverImage: z.string(),
    imageAlt: clean,
    publishedAt: z.coerce.date(),
    isVideo: z.boolean().default(false),
    // Sveltia CMS writes `null`/"" for empty optional fields.
    videoUrl: z.string().nullable().optional(),
    videoDuration: z.string().nullable().optional(),
    isFeatured: z.boolean().default(false),
    // Shown in the wide promo banner on the homepage (newest one wins).
    isBanner: z.boolean().default(false),
    // Drafts are hidden from the public site, sitemap and search (visible in admin).
    status: z.enum(['published', 'draft']).default('published'),
    // Official statement: hidden until a Super Admin approves it (Admin › Settings › Approvals).
    official: z.boolean().nullable().optional(),
    // Byline. Sveltia writes null/"" for empty optional fields.
    author: z.string().nullable().optional(),
    authorRole: z.string().nullable().optional(),
    authorPhoto: z.string().nullable().optional(),
    // Set when a story is edited after publishing ("Updated ...").
    updatedAt: z.coerce.date().nullable().optional(),
    // Squad players tagged in the story (player file names, e.g. "terna-akaa").
    players: z.array(z.string()).nullable().optional(),
    // Coaching staff tagged in the story (their web address, e.g. "terver-iorliam"); listed on their page.
    staff: z.array(z.string()).nullable().optional(),
    // Series tag, e.g. "Heritage" (long reads about club history and legends).
    series: z.string().nullable().optional(),
    // Free tags, e.g. "Community" (Club stories tagged Community are listed on /club/community).
    tags: z.array(z.string()).nullable().optional().transform(v => (v || []).filter(Boolean)),
    // What kind of matchday content this is (drives the admin matchday checklist).
    contentType: z.enum(['General', 'Preview', 'Team News', 'Line-ups', 'Live updates', 'Match Report', 'Highlights', 'Reaction/Interview']).nullable().optional(),
    // The match this story is about (its kick-off date, Nigerian time).
    matchDate: z.coerce.date().nullable().optional(),
    // Team News: availability of each player, shown as a colour-coded table.
    teamNews: z.array(z.object({
      player: z.string().nullable().optional(),      // squad player file name
      name: z.string().nullable().optional(),        // or a typed name
      status: z.enum(['Available', 'Doubtful', 'Injured', 'Suspended']),
      reason: z.string().nullable().optional(),
      expectedReturn: z.string().nullable().optional(),
    })).nullable().optional(),
    // Long reads: extra photos shown as a gallery.
    gallery: z.array(z.object({ src: z.string(), caption: z.string().nullable().optional() })).nullable().optional(),
    // "Shop the story": club shop product IDs shown under the article.
    products: z.array(z.string()).nullable().optional(),
    // Members-only: the story text is only sent to confirmed members
    // (title, summary and cover stay public so people can see what it is).
    membersOnly: z.boolean().default(false),
    // Legacy flag from the starter content (all sample stories are drafts now).
    isSample: z.boolean().default(false),
  }),
});

const players = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/players' }),
  // The file name is the profile URL: /squad/<file-name>. The body is the bio.
  schema: z.object({
    name: z.string(),
    position: z.enum(['GK', 'DEF', 'MID', 'FWD']),
    number: z.number(),
    nationality: z.string().default('Nigeria'),
    stateOfOrigin: z.string().nullable().optional(),
    dateOfBirth: z.coerce.date().nullable().optional(),
    height: z.string().nullable().optional(),
    preferredFoot: z.enum(['Left', 'Right', 'Both']).nullable().optional(),
    apps: z.number().nullable().default(0),
    goals: z.number().nullable().default(0),
    assists: z.number().nullable().default(0),
    cleanSheets: z.number().nullable().default(0),
    photo: z.string().nullable().optional(),
    isSample: z.boolean().default(false),
    // From the Squad & Staff Data Portal (verified profiles; scripts/fetch-squad.mjs): the age only, never the date of birth.
    portal: z.boolean().default(false),
    age: z.number().nullable().optional(),
    positionDetail: z.string().nullable().optional(),
    hometown: z.string().nullable().optional(),
    nickname: z.string().nullable().optional(),
    social: z.string().nullable().optional(),
    // 22 Oct 2026: everything public from the portal profile (names, countries, bio,
    // debut, careers, photos…), read through src/lib/squadPeople.ts.
    profile: z.record(z.string(), z.any()).nullable().optional(),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    caption: z.string(),
    photo: z.string(),
    // Photos from a Media Centre album (approved by a Super Admin): album name, credit, tagged players.
    album: z.string().nullable().optional(),
    credit: z.string().nullable().optional(),
    players: z.array(z.string()).nullable().optional(),
    // The album's video links (on the album's first photo).
    videos: z.array(z.object({ url: z.string(), caption: z.string().nullable().optional() })).nullable().optional(),
    mcId: z.string().nullable().optional(),
    // Unpublished from the Media Centre (kept, never shown).
    hidden: z.boolean().default(false),
  }),
});

const staff = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/staff' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    initials: z.string(),
    bio: z.string(),
    photo: z.string().optional(),
    order: z.number().default(0),
    // "Coaching Staff" appear on the Squad page. "Management" entries aren't shown publicly.
    group: z.enum(['Management', 'Coaching Staff']).default('Management'),
    portal: z.boolean().default(false),
    profile: z.record(z.string(), z.any()).nullable().optional(),
  }),
});

const heroSlides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/hero-slides' }),
  schema: z.object({
    photo: z.string(),
    order: z.number().default(0),
    // Wide group/lineup photos crop too tightly in the tall, narrow mobile
    // hero under the default "cover" fit (the outer people fall off the
    // edges) -- set to "contain" to show the whole photo on phones instead,
    // letterboxed on the hero's dark background.
    mobileFit: z.enum(['cover', 'contain']).default('cover'),
  }),
});

export const PARTNER_TIERS = [
  'Principal Partner',
  'Official Kit Partner',
  'Official Club Partners',
  'Official Suppliers',
  'Media & Broadcast Partners',
  'Institutional & Community Partners',
] as const;

const partners = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/partners' }),
  // The file name is the partner's slug: /partners/<file-name>. The body is
  // the longer description shown on the detail page.
  schema: z.object({
    name: z.string(),
    tier: z.enum(PARTNER_TIERS),
    category: z.string(),
    officialTitle: z.string(),
    logo: z.string().nullable().optional(),
    logoDark: z.string().nullable().optional(),
    // Card background behind the logo, only for logos on a dark background
    // (e.g. "#000000"), so the logo blends in. Default: white.
    cardColor: z.string().regex(/^(#[0-9a-fA-F]{6})?$/).nullable().optional(),
    // true when the logo file is a transparent cut-out that already has its own
    // shape (e.g. Zeva's label): shown without the white card, a little larger.
    logoNoCard: z.boolean().default(false),
    // A partner page designed in the partner's own brand style (e.g. "ropajo" -> RopajoFeature).
    theme: z.enum(['ropajo', 'house43', 'exo']).nullable().optional(),
    // Photos of joint activities (club and partner together), shown on a themed partner page.
    gallery: z.array(z.object({ src: z.string(), caption: z.string().default(''), alt: z.string().optional() })).default([]),
    galleryTitle: z.string().optional(),
    website: z.string().nullable().optional(),
    shortDescription: z.string().default(''),
    since: z.coerce.number().int().nullable().optional(),
    displayOrder: z.number().default(10),
    active: z.boolean().default(true),
    ageRestricted: z.boolean().default(false),
  }),
});

export const collections = { news, players, gallery, staff, heroSlides, partners };
