// Sends transactional email via Resend (https://resend.com) using plain
// fetch -- no SDK needed. Requires RESEND_API_KEY; RESEND_FROM is the sender
// (default "Lobi Stars FC" <noreply@lobistarsfc.com>).

import { lagosParts, splitVenue } from './fixtureCard.js';
import { TEAM_LOGOS } from './teamLogos.js';

const TIER_LABELS = { VIP: 'VIP Sitting', Premium: 'Grand Stand', Regular: 'Popular Stand' };
const TIER_BADGES = { VIP: '/images/vip-siting.png', Premium: '/images/grand-stand.png', Regular: '/images/popular-stand.png' };
const SITE_ORIGIN = 'https://lobistarsfc.com';
// Automatic emails (receipts, codes, alerts). Conversations use info@ (Inbox).
export const DEFAULT_FROM = 'Lobi Stars FC <noreply@lobistarsfc.com>';
/** "noreply@lobistarsfc.com" -> "Lobi Stars FC <noreply@lobistarsfc.com>" (a sender with a name is kept). */
export const withName = addr => (/</.test(addr) ? addr : `Lobi Stars FC <${String(addr).trim()}>`);

/**
 * Optional extras (used by the Inbox): `from` (a different sender name or
 * address), `replyTo`, `text`, `headers` and `attachments`
 * ([{ filename, content: base64 }]).
 */
export async function sendEmail(env, { to, subject, html, from, replyTo, text, headers, attachments }) {
  const sender = withName(from || env.RESEND_FROM || DEFAULT_FROM);
  const payload = { from: sender, to, subject, html };
  // Automatic emails come from noreply@ but a fan's reply should reach a person:
  // Reply-To info@ unless the email already says where replies go.
  const reply = replyTo || (/info@/i.test(sender) ? '' : (env.REPLY_TO_EMAIL || 'info@lobistarsfc.com'));
  if (reply) payload.reply_to = reply;
  if (text) payload.text = text;
  if (headers) payload.headers = headers;
  if (attachments?.length) payload.attachments = attachments;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend send failed (${res.status}): ${body}`);
  }
  return res.json();
}

const escHtml = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** The ticket cards (one per ticket, each with its QR code) for one match. */
export function ticketBlocksHtml({ order, event, tickets }) {
  const when = lagosParts(event.event_date);
  const dateStr = when?.date || 'To be confirmed';
  const timeStr = when?.time || 'TBC';
  const venue = splitVenue(event.venue);
  const lbl = t => `<div style="font-size:9px;letter-spacing:1px;font-weight:bold;color:#5a6270;padding-bottom:3px;">${t}</div>`;
  const tierLabel = TIER_LABELS[order.tier] || order.tier;
  const tierBadge = TIER_BADGES[order.tier];
  const tierPriceKobo = order.total_kobo / order.quantity;
  const homeCrest = TEAM_LOGOS[event.home_team];
  const awayCrest = TEAM_LOGOS[event.away_team];
  const crestCell = (name, src) => src
    ? `<img src="${SITE_ORIGIN}${src}" width="48" height="48" alt="${name}" style="display:block;width:48px;height:48px;object-fit:contain;border:0;"/>`
    : `<span style="display:inline-block;width:48px;height:48px;line-height:48px;text-align:center;color:#fff;font-size:20px;font-weight:bold;">${name.charAt(0)}</span>`;

  // Table-based layout throughout -- flexbox/grid is unreliable in Outlook
  // and other older email clients, tables are the one thing that renders
  // consistently everywhere.
  const ticketBlocks = tickets.map((t, i) => `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;margin:0 auto 18px;border-radius:12px;overflow:hidden;border:2px solid #C9A227;">
      <tr>
        <td style="background:linear-gradient(160deg,#0d1a33,#0a1226);padding:22px;font-family:Arial,sans-serif;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr><td align="center" style="color:rgba(255,255,255,.55);font-size:9px;letter-spacing:2px;text-transform:uppercase;padding-bottom:4px;">Nigeria National League</td></tr>
            <tr><td align="center" style="color:#C9A227;font-size:15px;letter-spacing:2px;font-weight:bold;padding-bottom:16px;">OFFICIAL MATCH TICKET</td></tr>
            <tr>
              <td align="center" style="padding-bottom:10px;">
                <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                  <td>${crestCell(event.home_team, homeCrest)}</td>
                  <td style="color:#C9A227;font-size:13px;font-weight:bold;padding:0 14px;">VS</td>
                  <td>${crestCell(event.away_team, awayCrest)}</td>
                </tr></table>
              </td>
            </tr>
            <tr>
              <td align="center" style="color:#ffffff;font-size:19px;font-weight:bold;line-height:1.3;padding-bottom:14px;">
                ${escHtml(event.home_team)} <span style="color:#C9A227;font-size:12px;">VS</span> ${escHtml(event.away_team)}
              </td>
            </tr>
            <tr>
              <td style="background:rgba(255,255,255,.92);border-radius:8px;padding:12px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
                  <td align="center" valign="top" style="color:#0d1a33;font-size:11px;font-weight:bold;padding:0 4px;">${lbl('DATE')}${escHtml(dateStr)}</td>
                  <td align="center" valign="top" style="color:#0d1a33;font-size:11px;font-weight:bold;padding:0 4px;border-left:1px solid #d5d9df;border-right:1px solid #d5d9df;">${lbl('KICK-OFF')}${escHtml(timeStr)}</td>
                  <td align="center" valign="top" style="color:#0d1a33;font-size:11px;font-weight:bold;padding:0 4px;">${lbl('VENUE')}${escHtml(venue.name)}${venue.place ? `<br/><span style="font-weight:normal;color:#5a6270;">${escHtml(venue.place)}</span>` : ''}</td>
                </tr></table>
              </td>
            </tr>
            <tr><td align="center" style="color:rgba(255,255,255,.5);font-size:10px;letter-spacing:1px;font-family:monospace;padding-top:10px;">TICKET NO: ${t.id}</td></tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="background:rgba(255,255,255,.94);padding:20px;text-align:center;">
          <div style="color:#0d1a33;font-family:Arial,sans-serif;font-size:12px;letter-spacing:2px;font-weight:bold;margin-bottom:10px;">MATCH TICKET</div>
          <img src="${SITE_ORIGIN}/api/qr/${t.id}" width="150" height="150" alt="QR code for ticket ${t.id}" style="background:#fff;border:1px solid #e2e6ed;padding:6px;border-radius:6px;"/>
          <div style="color:#5a6270;font-size:10px;line-height:1.5;margin:10px 0;">
            <strong style="display:block;color:#0d1a33;font-size:10px;letter-spacing:1px;text-transform:uppercase;">&#128274; Verify Ticket</strong>
            Scan the QR code to confirm this ticket is genuine.
          </div>
          ${tierBadge ? `<img src="${SITE_ORIGIN}${tierBadge}" width="40" height="40" alt="${tierLabel}" style="margin-bottom:4px;"/><br/>` : ''}
          <span style="color:#0d1a33;font-size:12px;font-weight:bold;text-transform:uppercase;">${tierLabel}</span><br/>
          ${order.ticket_type === 'child' ? '<span style="display:inline-block;margin:4px 0;padding:2px 8px;border-radius:4px;background:#FFC72C;color:#0d1a33;font-size:11px;font-weight:bold;letter-spacing:1px;">CHILD</span><br/>' : order.ticket_type === 'adult' ? '<span style="display:inline-block;margin:4px 0;color:#5a6270;font-size:11px;font-weight:bold;letter-spacing:1px;">ADULT</span><br/>' : ''}
          <span style="color:#0d1a33;font-size:16px;font-weight:bold;">&#8358;${(tierPriceKobo / 100).toLocaleString()}</span>
          <div style="color:#5a6270;font-size:9px;margin-top:12px;">Ticket ${i + 1} of ${tickets.length}</div>
        </td>
      </tr>
    </table>
  `).join('');
  return ticketBlocks;
}

export function ticketEmailHtml({ order, event, tickets }) {
  const ticketBlocks = ticketBlocksHtml({ order, event, tickets });
  return `
  <div style="max-width:520px;margin:0 auto;font-family:Arial,sans-serif;color:#111;">
    <h2 style="color:#0d1a33;">Your Lobi Stars Match Tickets</h2>
    <p>Hi ${escHtml(order.buyer_name)},</p>
    <p>Your booking for <strong>${escHtml(event.home_team)} VS ${escHtml(event.away_team)}</strong> (${escHtml(event.competition)}) is confirmed. Order reference: <strong>${order.id}</strong>.</p>
    <p>Present each QR code below at the gate &mdash; one scan per ticket. Screenshots work fine, or download the ticket image from your confirmation page on the website.</p>
    ${ticketBlocks}
    <div style="margin:18px 0;padding:16px;border-radius:12px;background:#0E7A26;color:#fff;text-align:center;">
      <p style="margin:0 0 4px;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#FFE27A;font-weight:bold;">On match day · MatchDay Kitchen</p>
      <p style="margin:0 0 12px;font-size:15px;line-height:1.5;">Order food and drinks from your phone and we bring them to your seat. Order ahead for kick-off or half-time and skip the queue.</p>
      <a href="https://matchdaykitchen.com.ng/kitchen/?utm_source=ticket_email&amp;utm_medium=email" style="display:inline-block;background:#fff;color:#0E7A26;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:16px;">Order food to your seat</a>
    </div>
    <p style="font-size:12px;color:#888;">Pride of Benue &middot; Lobi Stars Football Club</p>
  </div>`;
}

export function foodOrderEmailHtml({ order, items, trackUrl = '' }) {
  const itemRows = items.map(i => `
    <tr>
      <td style="padding:6px 0;">${i.name} &times; ${i.qty}</td>
      <td style="padding:6px 0;text-align:right;">&#8358;${((i.priceKobo * i.qty) / 100).toLocaleString()}</td>
    </tr>
  `).join('');

  return `
  <div style="max-width:520px;margin:0 auto;font-family:Arial,sans-serif;color:#111;">
    <h2 style="color:#D4202B;">Lobi Stars FC &mdash; Food Order Confirmed</h2>
    <p>Your payment has been received and your order is being sent to the kitchen.</p>
    <p>
      <strong>Seat:</strong> ${order.seat}${order.stand ? ' &middot; ' + order.stand : ''}<br/>
      <strong>Order Reference:</strong> ${order.ref || order.id}
    </p>
    ${trackUrl ? `<p><a href="${trackUrl}" style="display:inline-block;background:#D4202B;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none;font-weight:bold;">Track your order</a></p>` : ''}
    <table style="width:100%;border-collapse:collapse;margin-top:12px;">
      ${itemRows}
      <tr style="border-top:1px solid #ddd;font-weight:bold;">
        <td style="padding:8px 0;">Total</td>
        <td style="padding:8px 0;text-align:right;">&#8358;${(order.total_kobo / 100).toLocaleString()}</td>
      </tr>
    </table>
    <p style="font-size:12px;color:#888;margin-top:20px;">Pride of Benue &middot; Lobi Stars Football Club</p>
  </div>`;
}
