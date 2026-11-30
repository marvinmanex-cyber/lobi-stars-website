import { mdkStatus, mdkMenu, MDK_SITE } from '../_lib/mdk.js';

// GET /api/matchday-food/data -- the menu and the kitchen's status for the club's food page, read from MatchDay Kitchen on
// this server (at most once a minute). Null: MatchDay Kitchen can't be reached (or what we have is older than 10 minutes).
export async function onRequestGet({ env }) {
  const [status, menu] = await Promise.all([mdkStatus(env).catch(() => null), mdkMenu(env).catch(() => null)]);
  if (!status || !menu) return Response.json({ available: false, site: MDK_SITE }, { status: 200, headers: { 'Cache-Control': 'no-store' } });
  return Response.json({ available: true, status, menu, site: MDK_SITE }, { headers: { 'Cache-Control': 'public, max-age=30' } });
}
