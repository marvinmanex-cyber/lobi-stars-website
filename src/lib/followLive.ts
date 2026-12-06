// "Follow live" buttons for a match day: Listen live (Lobi Stars FC Live commentary
// on Aeson Sports Radio), Watch on YouTube, Watch on Facebook. Used by the homepage
// Matchday block (MatchdayHero.astro) and the Matchday Live page, so fans see at a
// glance how to follow the game. Styles: src/styles/follow-live.css.
import { fmtTime } from './matchUi';

export type FollowMatch = { id: string; slug: string; home_team: string; away_team: string; event_date: string; status?: string; is_home?: boolean; commentary?: boolean };
export type FollowStream = { youtube: { url: string } | null; facebook: { url: string } | null } | null | undefined;
/** /api/live-status (or /api/commentary): `live` is true only when Aeson says it is on air. */
export type FollowComm = { state?: string; live?: boolean; fixture?: { id: string; status?: string; commentaryStart?: string | null } | null; upcoming?: { id: string; commentaryStart?: string | null }[]; listenUrl?: string | null; listenPage?: string | null; streamUrl?: string | null } | null;

const ICONS = {
  listen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><rect x="2.5" y="13.5" width="5.5" height="8" rx="2" fill="currentColor"/><rect x="16" y="13.5" width="5.5" height="8" rx="2" fill="currentColor"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9 .5 12 .5 12s0 3 .5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.8.5-4.8.5-4.8s0-3-.5-4.8zM9.7 15.2V8.8l5.9 3.2-5.9 3.2z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.6 22v-8.4h2.8l.5-3.4h-3.3V8.1c0-1 .3-1.6 1.7-1.6H17V3.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.6H7.5v3.4h2.8V22h3.3z"/></svg>',
};

/**
 * The commentary for this match:
 * - onNow (LIVE): only when Aeson's studio is on air (`live` from /api/live-status), never from the date;
 * - href: Aeson's listen page while the commentary window is open (its pre-show view before Go live);
 * - start: when the commentary starts. No answer from the server = not live.
 */
export function commentaryFor(m: FollowMatch, comm: FollowComm) {
  const forThis = !!comm && comm.fixture?.id === m.id;
  const windowOpen = forThis && comm!.state === 'live' && !!(comm!.listenUrl || comm!.streamUrl);
  const onNow = windowOpen && comm!.live === true && m.status !== 'full-time';
  const start = (forThis ? comm!.fixture?.commentaryStart : comm?.upcoming?.find(u => u.id === m.id)?.commentaryStart) || null;
  return { onNow, windowOpen, start, href: windowOpen ? (comm!.listenUrl || '/commentary/') : null, external: windowOpen && !!comm!.listenUrl };
}

type Opts = {
  m: FollowMatch; stream: FollowStream; comm: FollowComm;
  channels: { youtube?: string; facebook?: string };
  /** On the Matchday Live page: before commentary starts, Listen opens the Commentary tab. */
  onCommentaryTab?: () => void;
  /** Where Listen goes before commentary starts (homepage). */
  commentaryPage?: string;
};

export function followLive({ m, stream, comm, channels, onCommentaryTab, commentaryPage }: Opts): HTMLElement {
  const live = m.status === 'live' || m.status === 'half-time';
  const over = m.status === 'full-time';
  const ko = fmtTime(m.event_date);
  const box = document.createElement('div');
  box.className = 'fl';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', `Follow ${m.home_team} vs ${m.away_team} live`);

  const add = (o: { kind: 'listen' | 'youtube' | 'facebook'; title: string; sub: string; href?: string | null; external?: boolean; onClick?: () => void; isLive?: boolean; track?: [string, string] }) => {
    const el = o.href ? document.createElement('a') : document.createElement('button');
    el.className = `fl-btn fl-${o.kind}${o.isLive ? ' is-live' : ''}`;
    if (el instanceof HTMLAnchorElement) {
      el.href = o.href!;
      if (o.external) { el.target = '_blank'; el.rel = 'noopener'; }
    } else { el.type = 'button'; el.addEventListener('click', () => o.onClick?.()); }
    if (o.track) { el.dataset.track = o.track[0]; el.dataset.trackLabel = o.track[1]; }
    const icon = document.createElement('span'); icon.className = 'fl-icon'; icon.innerHTML = ICONS[o.kind]; // fixed SVG only
    const text = document.createElement('span'); text.className = 'fl-text';
    const t = document.createElement('strong'); t.textContent = o.title;
    const s = document.createElement('span'); s.className = 'fl-sub'; s.textContent = o.sub;
    text.append(t, s);
    const go = document.createElement('span'); go.className = 'fl-go'; go.setAttribute('aria-hidden', 'true'); go.textContent = o.external ? '↗' : '→';
    el.append(icon, text, go);
    el.setAttribute('aria-label', `${o.title}: ${o.sub}${o.external ? ' (opens in a new tab)' : ''}`);
    box.append(el);
  };

  // Listen live: Lobi Stars FC Live on Aeson Sports Radio.
  if (m.commentary !== false && !over) {
    const c = commentaryFor(m, comm);
    if (c.onNow) add({ kind: 'listen', title: 'Listen live', sub: 'Live commentary · Aeson Sports Radio', href: c.href, external: c.external, isLive: true, track: ['commentary_play', m.id] });
    else if (c.windowOpen) add({ kind: 'listen', title: 'Listen live', sub: 'Commentary about to start · Aeson Sports Radio', href: c.href, external: c.external });
    else {
      const sub = `Live commentary from ${c.start ? fmtTime(c.start) : ko}`;
      if (comm?.listenPage) add({ kind: 'listen', title: 'Listen live', sub, href: comm.listenPage, external: true });
      else if (onCommentaryTab) add({ kind: 'listen', title: 'Listen live', sub, onClick: onCommentaryTab });
      else add({ kind: 'listen', title: 'Listen live', sub, href: commentaryPage || '/commentary/' });
    }
  }

  // Watch: home games are streamed on the club's YouTube and Facebook.
  if (m.is_home !== false) {
    const watch = (kind: 'youtube' | 'facebook', name: string) => {
      const own = stream?.[kind]?.url || null;
      const href = own || channels[kind];
      if (!href) return;
      const sub = over ? (own ? 'Watch the replay' : `On our ${name} page`) : live ? (own ? 'LIVE NOW' : `Live now on our ${name} page`) : `Live from ${ko}`;
      add({ kind, title: `Watch on ${name}`, sub, href, external: true, isLive: live && !!own, track: ['watch_play', m.slug] });
    };
    watch('youtube', 'YouTube');
    watch('facebook', 'Facebook');
  }
  return box;
}
