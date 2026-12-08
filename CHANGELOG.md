# Lobi Stars FC website: change log

A dated record of every change to the website and the admin, newest first.
Each entry says what changed, who it affects and anything staff need to do.
How to use each feature is in the staff handbook (STAFF-GUIDE.md, and
STAFF-MATCHDAY-GUIDE.md for match days). Things the club still has to do are
in HANDOVER-TODO.md.

---

## 2026-12-08: "Buy online" ticket line hidden until online sales start

- The line "Buy online and skip the ticket office queue: your QR ticket comes by
  email, ready to scan at the gate." no longer shows under the homepage hero or on
  the Tickets page, because online ticket buying is not switched on yet.
- To bring it back once online sales are live: CMS › Site Settings › *Ticket and
  WhatsApp nudges* › type the line again in the tickets line and save.

## 2026-12-08: Legal pages final, 1,000 seats per stand, Super Admins kept when unused

- **Terms of Use and Privacy Policy are final:** the club's lawyer approved them (with Predict & Win terms, the
  player and staff profiles section and the refund rules). The DRAFT notices are gone, both pages show "Last
  updated 8 December 2026", and Google can now list the Terms page.
- **1,000 seats per stand:** VIP Sitting, Grand Stand and Popular Stand each sell up to 1,000 tickets for the 4
  upcoming home matches (13 Dec, 31 Jan, 21 Feb, 7 Mar), and Lobi Gate Control's stand sizes are 1,000 each.
  **Home matches added later** start with no limit: set them in Admin › Commerce › Match Tickets › Apply to all
  home matches (1,000 per stand).
- **Website Health:** Super Admin accounts are no longer listed as "unused for 30+ days" (owner's decision: they
  stay even when not used for a long time). Other staff accounts are still checked.
- **Search Console:** the website's access is granted (HANDOVER A36 done).

## 2026-12-08: Public league table moves during games

- "Count live matches in the table" is now on (Admin › League › Table & Rules), at the owner's request. The public
  table now changes while a match is being played, not only at full time. Untick it there to go back.

## 2026-12-08: Bichi First crest on dark backgrounds, Website Health fixes, faster match pages

- **Bichi First crest:** a thin white edge now outlines it, so its black laurels show on dark backgrounds (match
  bar, Match Centre, dark mode). On white it looks the same as before. The old file is kept in
  design-sources/logo-originals.
- **Website Health, three false warnings fixed:**
  - "Commentary stream": since 5 Dec the Listen buttons open Aeson's listen page, so no stream address is needed.
    The check now passes in that mode.
  - "Old aesonsports.com links": the Lobi Stars listen page (aesonsports.com/listen/) is now allowed on every page.
  - "Description missing" on a news story: the page had a description, but its apostrophe ("It's") confused the
    check. Fixed for every page.
- **Match pages** (/matches/...) build faster when nobody has opened them for a while: the page, the match and its
  share picture now load at the same time instead of one after another.
- **Fixtures page:** the Google title, description and main heading now say "Fixtures & Results" (the SEO Scanner's
  target phrase "Lobi Stars results").
- **Database check:** all 15 database update files (migrations) are already in the live database. Nothing is
  waiting to be run. One AI checklist table is created by itself the first time it is used.

## 2026-12-07: Grand Stand badge, Wikki Tourists crest without the white square, outside uptime check

- **Grand Stand badge:** Grand Stand tickets now show a round GRAND STAND badge (same style as VIP Sitting and
  Popular Stand) on the My Tickets page, the ticket success page and the ticket email. It was hidden before because
  the only badge read "COVER STAND".
- **Wikki Tourists crest:** now has a transparent background, so it no longer shows a white square on the fixtures,
  match bar, table, programme and tickets.
- **Outside uptime check:** GitHub now checks lobistarsfc.com every 5 minutes, outside Cloudflare, and emails the
  owner of the website's GitHub account if the site stops answering (STAFF-GUIDE › Website Health). Replaces the
  UptimeRobot step (HANDOVER-TODO A23), which is now optional.
- Club history: a draft from public sources was prepared for the club to check (not on the website).

## 2026-12-07: Refund rules published, ticket and WhatsApp notes, Telegram kitchen link removed

- **Refunds & Returns (/refunds) is now live** (no longer a draft, and Google can list it). Rules written to common
  good practice and Nigerian consumer law: no refunds for a change of mind on tickets; postponed match = ticket
  valid for the new date or a refund if you can't go (ask within 14 days); cancelled match = full refund without
  asking; match moved or played without fans = refund on request; abandoned before half-time = valid for the
  replay; double charges refunded. Season tickets and membership: 14-day cooling-off if not used yet. Faulty or
  wrong items: replaced or refunded (tell us within 7 days). Personalised shirts, Jumia orders, MatchDay Kitchen
  and Star Points explained. How to ask, a 2-working-day reply, refunds to the card/account used within 7 working
  days of approval, and a review by a senior official.
- The Help page refund answer and the Rewards page now point to these rules (merchandise is refunded only if
  faulty or wrong).
- **Short notes** (CMS › Site Settings › Ticket and WhatsApp nudges): under the homepage buttons and on Tickets,
  "Buy online and skip the ticket office queue: your QR ticket comes by email, ready to scan at the gate."; on the
  WhatsApp card, "Get kick-off times, team news and ticket releases first, free on your phone."
- **Telegram kitchen link removed** (owner's decision): kitchen alerts are now push notifications to the Kitchen
  Screen devices only. The Telegram switch, the Telegram rows on Kitchen Alerts, the Telegram button and "Telegram
  updates" tile in MatchDay Kitchen, the Telegram setting, the webhook and its health check are gone. The Share
  Hub's posts to the club's public Telegram channel are separate and unchanged.

---

## 2026-12-07: Old headlines cleaned

- 6 older stories saved in Facebook "fancy" letters now use plain letters in the saved file (titles and
  story text). Three stories where the 🆚 sign was removed with the emojis now read "VS" again.

---

## 2026-12-07: Match bar: start time shown once

- Before a match, the line "Live commentary starts on … by 3:30 PM" above the buttons is hidden: the
  Live Commentary button already says when it starts. "Live now" and "Full-time" still show.
- The button now reads "Commentary Starts by 3:30 PM on Matchdays".
- The two lines of writing on the Live Commentary and Watch Live buttons are centred under each other.

---

## 2026-12-07: No emojis on the website, and matches read "VS"

- **No emojis anywhere** (owner's rule): every emoji was taken off the public pages, the admin, the Media Centre, the
  Statistics Center, the scanners and the alerts/notifications the website sends. Where an emoji was the only
  sign of something it is now a word or a plain mark (goal ●, cards ▮ in yellow/red, scan result ✓ / ✕ / !,
  admin "Alerts" and "Dark"/"Light" buttons).
- Emojis typed into stories, headlines, summaries or captions are removed automatically when saved and when
  the site is built. A build check (tests/no-emoji.test.mjs) stops new emojis being added to the code.
- **"VS" between team names**: "Lobi Stars FC v ABS FC" / "vs" now reads "Lobi Stars FC VS ABS FC" everywhere
  (match pages, tickets, programme, calendar entries, share text, alerts, admin lists, old news stories, page titles).
  Text staff type with "v" or "vs" is changed to "VS" by itself.
- The commentary page on aesonsports.com (Listen) has the same changes: no pin/headphones/football emojis, "VS".
- Staff: nothing to do. Please don't add emojis to posts; write the words instead.

---

## 2026-12-07: 10-part quality round (speed, accessibility, buttons, trust, SEO)

- **Hero buttons follow the fixtures** (Nigerian time): before a home match with tickets on sale, *Buy Tickets*
  is the red button, next to "Next match: Sun 13 Dec" or "Match today: kick-off 4PM". During a match: "Live now:
  follow the match". After the final whistle the same day: *Club Shop* first and "Full time: see result".
- **Faster pages:** phones no longer download the hero photo twice; club crests in the table and match cards use
  small 5 KB copies (were 12-20 KB); the hero slideshow stops for visitors who ask for less motion or use data saver.
  Homepage news shows 6 stories (was 12).
- **/tickets:** the "Next home match" card appears at once (no grey placeholder). A "Secure payment by Paystack"
  line and a *Refunds & returns* link sit under the Pay button.
- **Newsletter forms:** no "Confirm email"; phone number optional (a typed number must still be a Nigerian mobile).
- **Accessibility:** low-contrast text fixed on /tickets, news stories and /squad; a gold keyboard-focus ring on
  every link and button; the hero slideshow pauses on hover and keyboard focus; on touch screens buttons and links
  are at least 44px tall. Automatic check (axe): no problems on the main pages.
- **Footer:** stadium address, email, phone and WhatsApp (from Site Settings), and a *Refunds & Returns* link.
- **New page /refunds** (marked DRAFT and hidden from Google until the club confirms the full rules).
- **Headlines:** emojis are removed when a story is saved (the Media Centre warns while typing).
- **Shop:** Product details for Google (price only where an item has one); secure-payment line.
- **Nudges (optional):** CMS › Site Settings › *Ticket and WhatsApp nudges*: a short ticket line (homepage + Tickets
  page) and a WhatsApp line (Stay connected). Empty = hidden. Only write what is true.
- **Analytics** (only after a fan presses Accept): clicks on Buy Tickets, Shop, Order Food and Become a Member are
  counted, with where on the site they were. They show in Admin › Analytics.
- **Add to calendar** file is now named after the match (e.g. 2026-12-13-lobi-stars-fc-vs-abs-fc.ics).
- **404 page** links to Tickets and Shop too. **Link checker:** `npm run check:links` (live site: no broken links).
- **Page-speed measurement fixed:** on the homepage and news stories the news strip nudged itself by 2px while
  loading, which made Chrome stop measuring the main paint (Lighthouse scored performance 0, "no LCP"). Fixed.
  The header's invisible background blur was removed (less drawing work on phones).
  Match pages no longer jump when the match details load (layout shift 0.15 -> about 0).
- **Design:** one tokens file for colours, fonts, spacing, corners and shadows (src/styles/tokens.css) and a short
  brand guide (BRAND.md).

---

## 2026-12-07: tidier homepage, menu, pictures, faster pages, smaller phone cookie bar

- **Homepage order (10 sections):** hero and match card, upcoming matches, latest news,
  league table, MatchDay Kitchen, club shop, membership, **Stay connected**, partners.
  "Stay connected" puts the WhatsApp channel and the free email newsletter side by side,
  with a link to turn on match alerts. It replaces the separate match alerts, WhatsApp,
  weekly newsletter and "club at a glance" blocks. Fan Zone and media accreditation are
  still in the menus and footer. The footer now has a small "sign up" newsletter link
  instead of a second form.
- **Desktop menu:** News, Matches, MatchDay Kitchen (green), Squad, Tickets, Shop, Club.
  Video and Membership are now under Club; Help is in the footer and the phone "More"
  menu. The phone menu still has everything.
- **Hero photo:** put a wide photo named `hero.jpg` in `public/images/hero/` and the homepage
  uses it (with a darker shade so the words stay readable). Without it, the CMS hero
  slides are used as before.
- **Pictures:** the first news picture loads at once; smaller copies are never listed
  bigger than the original. The Media Centre warns when a cover photo is narrower than
  1200 pixels (it is still added).
- **Speed:** the homepage copy is fresh for 60 seconds and then shown instantly while a new
  one is made in the background; database answers behind it are kept for 60 seconds.
  Site files (styles, scripts, fonts, Media Centre uploads) are kept by browsers for a year;
  other pictures for a week. Live status is never cached.
- **Phone cookie bar:** one short sentence with Privacy, Reject and Accept side by side,
  sitting above the bottom tab bar. Same choices as before.
- **Back bar labels** are short: "Shop", "Squad", "News", "Tickets" and so on.

---

## 2026-12-07: plain letters in news headlines (no more 𝗟𝗢𝗕𝗜 𝗦𝗧𝗔𝗥𝗦)

- Headlines pasted from Facebook in "fancy" bold/italic letters now show as normal
  letters everywhere: news cards, story pages, browser tab titles, search and share
  previews, sitemap. Stray "*" at the end of a headline and double spaces are removed.
- Stories saved from the Media Centre (and AI drafts) are cleaned when saved; their
  web address now keeps every letter (before, "Lobi Stars" became "obi-tars").
- Headlines written all in capitals show in Title Case on news cards.
- **One-off clean-up of older stories:** `node scripts/clean-news-text.mjs` (preview),
  then `node scripts/clean-news-text.mjs --write`, commit and push. Web addresses
  are not changed. (The site already shows them clean without it.)

---

## 2026-12-07: match card heading tells the truth; commentary starts 30 minutes before kick-off

- **Commentary now starts 30 minutes before kick-off** by default (was 15).
  A time typed in *Commentary starts* (Admin → Match Tickets & Settings) still wins.
  For a 4:00 PM kick-off the button says "Commentary starts at 3:30 PM".
- **The heading over the two buttons changes with the match** (Lagos time):
  - before: "Live commentary starts on Sun 13 Dec by 3:30 PM", or "… starts today by 3:30 PM" on match day;
  - live (Aeson on air, or the match being played): "Live now · commentary & stream";
  - after End Match: "Full-time · catch the replay".
  The pulsing red dot shows only while live. The grey "Starts 4:00 PM" badge on
  *Live commentary* is gone (the heading already gives the time); LIVE / FULL-TIME stay. If the status can't be read, the
  "starts … by …" heading stays (never "Live now").
- **Who it affects:** fans; staff only if they want a start time other than 30 minutes before.

---

## 2026-12-06: one listening page everywhere; buttons only in the match card

- **Every Listen button now opens Aeson Sports Radio's Lobi Stars page**
  (`https://www.aesonsports.com/listen/lobi-stars`) at any time, on phones and
  laptops: the homepage *Live commentary* button, *Listen live* on Matchday Live,
  and the play button of the club's own player (Commentary tab, /commentary).
  Before Aeson goes live, their page shows its own off-air / starts-at view.
  Before, before 3:45 PM, phones were sent to the club's own off-air player instead.
- **Removed** the copy of the Live commentary / Watch live buttons from the top
  picture on phones (they appeared twice); they stay in the match card.
- **Who it affects:** fans. Staff: nothing to do.

---

## 2026-12-06: phones see Live commentary & Watch live on the first screen

- **Problem:** on phones and tablets the homepage's first screen was only the
  "Lobi Stars" picture; the Live commentary and Watch live buttons were below it.
- **Now:** on screens up to 900px wide, the same heading and two buttons (with
  their STARTS / LIVE / FULL-TIME badges) also sit inside the top picture, under
  "Glory to Glory". Laptops are unchanged (the buttons stay in the match card).
- **Matchday Live:** before the commentary starts, *Listen live* opens the
  Commentary tab and now scrolls down to it (on a phone nothing seemed to happen).
- **Who it affects:** fans on phones and tablets. Staff: nothing to do.

---

## 2026-12-06: LIVE badges only when actually on air

- **Problem:** the homepage match card and the commentary player showed **LIVE**
  as soon as the commentary time window opened (even with nobody on air).
- **Now:** each button on the match card has a badge with three states:
  - **Starts 4:00 PM** (grey, kick-off time) on *Live commentary* before it is on air;
    *Watch live* shows no badge until the match starts.
  - **LIVE** (red, pulsing): *Live commentary* only when Aeson Sports Radio's
    studio is on air (their **Go live**); *Watch live* only while the match is
    live in Live Match Control (**Start Match** to **End Match**).
  - **Full-time** after End Match, or **Replay** on Watch live when a stream
    link was saved.
- If the website can't read the status (no answer, error or slow), it shows
  **Starts …**, never LIVE.
- The same rule now applies to the commentary player and the Matchday Live page.
- **Who it affects:** fans. Staff: nothing changes. Aeson's **Go live** / **End**
  and our **Start Match** / **End Match** are what switch the badges.

## 2026-12-06: match day is impossible to miss (Live commentary & Watch live buttons)

- **Homepage match card** (under the hero): a new middle section, "Live
  commentary & live stream", with two buttons: **Live commentary** (opens
  Aeson Sports Radio's Lobi Stars page while commentary is on air, with a LIVE
  tag; before that, the Commentary tab of Matchday Live) and **Watch live**
  (YouTube & Facebook, on Matchday Live). The thin LIVE NOW banner is gone.
  (A big MATCHDAY block above the hero was tried the same morning and removed
  at the owner's request.)
- **Matchday Live page:** the same three buttons right under the scoreboard,
  no longer hidden behind the tabs.
- **Badges:** teams saved with or without "FC" (e.g. "Mighty Jets FC") now show
  their badge instead of initials.
- **Phones:** long breadcrumb names now shorten with "…" instead of overlapping.
- **Staff:** paste today's YouTube and Facebook live links in Live Match
  Control › Live stream (Watch Live) so the buttons open the live video itself.

## 2026-12-05: commentary is now on Aeson Sports Radio's website

- **Fans:** during a match's commentary window, the red Listen button on
  /commentary, the Matchday Live Commentary tab and the homepage **Listen
  Live** button open Aeson Sports Radio's Lobi Stars page
  (https://www.aesonsports.com/listen/lobi-stars) in a new tab. Fans press Play
  there. Our page still shows the match, score, scorers and upcoming
  commentary. Nothing plays on lobistarsfc.com, so there's no stop, volume or
  pop-out in this mode. The menu's LIVE dot still shows during the window.
- **Admin › Live Commentary:** new **Where fans listen** (Aeson's website, the
  default, or here on lobistarsfc.com with our own stream) and **Aeson listen
  page** (blank = the standard Lobi Stars page; only https aesonsports.com
  addresses are accepted).
- Each tap on Listen still counts as a listen in the Broadcast report. Listener
  numbers come from Aeson's status feed.
- **No longer needed:** the `stream` DNS record, the public stream address
  and the relay (HANDOVER-TODO A7). The webhook secret (A7a) and squad feed key
  (A47) are still useful.

## 2026-12-02: squad feed for Aeson Sports' commentary

- New `GET /api/squad/feed.json`: this season's live squad (the same people as /squad, on-loan players marked "on_loan"), with the public player-page details, age (never the date of birth), this season's stats, career and honours, the two commentary notes (career highlight, interesting fact), and live coaching staff.
- Protected by the `SQUAD_FEED_KEY` secret (header `x-feed-key`); kept for 5 minutes; browsers allowed only from aesonsports.com. The feed refuses to answer if a private detail (phone, email, date of birth, emergency or guardian details, consent, notes, evidence) ever got in.
- /squad is unchanged. Staff need to: nothing (the owner adds the key: HANDOVER-TODO A47).

## 2026-11-30: the kitchen's back office is off this website

- Owner's decision: MatchDay Kitchen runs on its own, with no shared secrets. The food order page made earlier today (below) was taken out; **/matchday-food/** opens MatchDay Kitchen.
- Food buttons, **/kitchen** and **/food** (seat QR codes too) go straight to MatchDay Kitchen. Old order-tracking links still work.
- Admin: food alerts, pop-ups and sounds, and the food card on the dashboard, are gone. The old food and kitchen staff routes answer "moved". **MatchDay Kitchen** in the menu opens the kitchen's own admin.
- Nothing was deleted: old food tables are kept. Ticket payments and logins are unchanged.

## 2026-11-30: food orders through MatchDay Kitchen (taken out later the same day, see above)

- New page **/matchday-food/**: the MatchDay Kitchen menu with its live prices; the order is sent to MatchDay Kitchen, which takes the payment, cooks and delivers. Not linked from the website and hidden from Google until the shared secrets and the kitchen's Paystack key are in (HANDOVER-TODO A46).
- Fan account: **My food orders** (only number, status and a tracking link are kept here).
- Admin: the food pages (Kitchen Screen, Live Order Board, Alerts, Orders, Analytics, Menu) are gone from the side menu; their old addresses open the same page on matchdaykitchen.com.ng. New kitchen helpers are made there; gate helpers are unchanged.
- The old food checkout and WhatsApp order on this site answer "moved". Old food orders and tables are kept; nothing was deleted. Ticket payments and logins are unchanged.
- Privacy policy: a sentence on what is shared with MatchDay Kitchen.

## 2026-11-29: website builder updated (security)

- Astro updated to 7.4.13, which closes the published security reports (0 left). Nothing changes for staff or fans.

## 2026-11-29: MatchDay Kitchen moved to its own website

- **MatchDay Kitchen is now at https://matchdaykitchen.com.ng**, its own website with its own orders, menu, staff and admin. The menu, settings, staff, order history and payment receipts were copied across (counts checked; nothing deleted here).
- Every old kitchen address forwards there by itself: lobistarsfc.com/kitchen (seat QR codes keep their section, row and seat), /food (order links) and /matchday-kitchen (staff app).
- The website's kitchen buttons, the "kitchen is open" reminder and ticket emails point to the new site.
- The club's every-minute job keeps the radio and fan alerts; the kitchen's own order alerts, half-time reminder and day report now run on the new site.
- **Staff:** kitchen staff sign in at matchdaykitchen.com.ng/matchday-kitchen with **new login codes**, and turn on order alerts again on their phones. The kitchen pages in this admin only show the past; do not open ordering here.
- **To bring it back** in an emergency: remove the four kitchen lines in `public/_redirects`, set `KITCHEN_HERE=1` in Cloudflare and redeploy.

## 2026-11-28: SEO: faster news photos, clearer speed warnings

- **News photos are 25–40% lighter** (re-saved at the website's normal quality, with no visible difference), so phones show them sooner. New uploads are lightened automatically when the website is rebuilt. Kitchen pictures are not touched.
- **Clearer speed warnings:** the SEO Scanner now records, from Google's weekly speed test, **which part of a page moves** while it loads (CLS) and **which item loads last** (LCP), and shows both in the warning. That says exactly what to fix.
- **Checked:** Google Search Console and PageSpeed Insights are both connected and sending figures.
- **Right page for the right search:** news stories now link back to the news page as **"Lobi Stars News"**, and match pages link back as **"Lobi Stars Fixtures & Results"** (in the breadcrumb and in Google's breadcrumb data). The News page also tells Google it is the club's list of news articles. This helps Google show /news/ for "Lobi Stars news" (it showed the homepage) and /fixtures/ for "Lobi Stars fixtures" and "match today". Google takes a few weeks to react.
- **Fixture data:** Mighty Jets FC v Sokoto United FC (14 Nov) is now marked Postponed, which cleared the "Fixtures or table look out of date" warning.

## 2026-11-28: Analysis Form: ten improvements

- **Half-time sheet:** one page for the dressing room. It shows the first-half score, talking points worked out from the numbers (attacking share, attempts and accuracy, our and their most dangerous spells, discipline), key moments, first-half numbers for both teams, an attacks chart and the analyst's first-half note. Print or save as PDF, **Send on WhatsApp** (as text) or copy.
- **Automatic delivery to coaches:** coach accounts see a "new" badge on Analysis Form when an analysis is marked Final, and a **New** label on it in the list.
- **Video link per block:** when the match video and its kick-off time are set in Match Setup, **Watch this block** opens the video at that moment.
- **Follow the clock:** the form moves to the current 2-minute block by itself. Choosing another block pauses it; **Go to now** turns it back on.
- **Tally mode (phones):** big + and − buttons for the current block only, with a small vibration on each tap. Choose the team at the top.
- **Keyboard keys (laptops):** a letter adds one and Shift + the letter removes one (A attack, D defense, G dangerous attack, S on target, O off target, B blocked, X crossing, C corner, F free kick, K save, L foul, W tackle won, Y offside). 1/2/3 switch team, N goes to now, T opens tally mode, ? shows the keys.
- **Sharing the work:** the form shows who is recording which team, and warns if two people record the same team, because each tap would then count twice.
- **Grouped sections:** Attack, Defence and Set pieces & discipline open and close. A totals strip (score, attempts, on target, dangerous attacks, xG) stays at the top of the data section while scrolling.
- **Definitions:** tap a measure's name to see what counts, so everyone records the same way.
- **Before kick-off checklist:** line-up, opponent, formation, kick-off time, video, internet and who is sharing, with links to fix anything missing. It can be hidden.

---

## 2026-11-28: Statistics Center button and link check

- Every button and link on every Statistics Center page was clicked by an automated test (38 pages, 500 links).
- **Fixed:** on the Analysis Form, pressing **Both** (show both teams) broke the page. It now shows both teams, with the Lobi Stars momentum chart.
- **Fixed:** the **Practice match** button on the Dashboard did nothing. It now works there, and it is also on the Matches page.
- A second full pass also watched for hidden errors behind every button: none were found.
- **Checked and working:**
  - all 500 links, including the 32 player profile links;
  - Add target, Open pack, Pick positions and save, and All players (they need their boxes filled in first; the browser asks for any missing box).

---

## 2026-11-27: Statistics Center shows the real results

- Match scores in the Statistics Center (matches list, dashboard, match headings) now show the **official result**, exactly as on the Results page (lobistarsfc.com/results). This is Match Centre's full-time score, else League › Fixtures, including awarded results. A note says "Official result".
- If the goals recorded in the Statistics Center do not add up to the official result yet, the note says so (for example "goals recorded 0–0").
- The publish checklist now stops a match whose goal events disagree with the official result, so published statistics always match the Results page.
- **Staff:** for past matches, record the goals (Live entry or Review) until they match the official result, then publish.

---

## 2026-11-27: "BST Analysis Form" is now "Analysis Form"

- The menu item, the page title, the dashboard button, the Attacks chart and the retention labels now say **Analysis Form**. The web address (/staff/statistics-center/bst-analysis/) is unchanged, so saved links keep working.

---

## 2026-11-27: Statistics Center fits every phone and tablet; VS centred

- **Nothing is cut off any more.** Every table is measured against the screen it is on. If it is too wide, it becomes one block per row, each value with its column name beside it. It is checked again when the screen turns or the page changes.
- **The menu** wraps onto more lines on phones and tablets instead of running off the edge. The header title wraps instead of being cut. Long text wraps inside its box.
- **The BST data grid** stays a grid (a wide sheet by design) and shows a "swipe sideways" hint when it is wider than the screen.
- **VS (or the score)** now sits centred between the two club names, in the same font and size as the names. The same applies on the public match stats pages and the coach share page.
- **Single club names** in opponent and head-to-head columns are also never split.

---

## 2026-11-27: Club names never split (Statistics Center and match stats pages)

- Every fixture now shows as the first club on one line, a small **VS** (or the score) under it, then the second club on one line. Club names are never broken across lines, on computers, tablets and phones.
- On phones and tablets the Matches list is one card per match: date and status, the fixture, a large score, the competition and full-width buttons.
- Same style on match headings (Setup, Review, Passes, Advanced, BST, ratings), the dashboard, fixtures to record, the BST list, the public /stats match list, each public match stats page and the coach share page.

---

## 2026-11-27: Statistics Center: "Install the app" prompt

- When the Statistics Center is opened on a phone or tablet, a card now asks to install it as an app (home-screen icon, opens full screen, keeps taps when the signal drops). Free, no app store.
- **Android (Chrome, Edge, Samsung Internet):** one tap on **Install the app**.
- **iPhone / iPad:** Apple allows no install button, so the card shows the steps: Safari › **Share** › **Add to Home Screen**.
- **Not now** hides it for 7 days. It never shows once installed. It can be opened again any time from the **Install the app** link under the sign-in form, or from Settings › Install the app.

---

## 2026-11-27: Statistics Center professional add-ons

- **Passes:** each match has a new **Passes** page for recording passes after the match (from video or notes): who passed, to whom, complete or lost, and where it started and ended. This gives completion %, progressive passes, passes into the final third and into the box, per player and per team.
- **Advanced numbers** (match **Advanced** page and Analysis › Advanced season numbers): expected points (what the chances "should" have given), game state (how we play when winning, drawing or losing), field tilt, pressing (PPDA), shot quality and big chances, plus a pass network diagram.
- **Goalkeepers:** saves, save %, **goals prevented** (quality of shots on target faced minus goals conceded), saves by area and body part, and distribution.
- **Injuries & availability:** mark players injured, ill, suspended or doubtful, with an expected return date. Suspensions from red cards and every 5th yellow card (changeable) are added automatically. Unavailable players are marked on the line-up picker.
- **Training load & wellness:** each player gets a private phone link. After every session they rate the effort (1–10) and how they feel (sleep, soreness, energy, stress, mood). The page warns when a player's load jumps too fast (over 1.5 × the usual week) or a player feels poorly. This is health information: staff only, kept 2 years.
- **Branded match report and opposition pack:** club-styled pages made for **Save as PDF / print** (score, xG timeline, shot map, expected result, players, goalkeeper and coach's notes; for opponents: results, when goals come, formations, set pieces, key players, what worked for us and the scouting notes).
- **Player development:** targets with progress bars (for example "10 goals this season"), and a radar chart against squad players in the same position.
- **Milestones & records:** found automatically when a match is published (first appearance and goal, 50/100… appearances, 10/25… goals, hat-tricks, clean sheets, club records such as wins in a row). Each has a "Copy post" button for social media.
- **Public stats hub** (lobistarsfc.com/stats/hub/): season and all-time leaders, club records, head-to-head against every club, a player-against-player comparison and recent milestones. Youth players stay hidden unless allowed.
- **Practice matches:** a "Practice match" button for training new statisticians. A practice match is never published or counted and is deleted after 30 days.
- **Versioned definitions:** stat definitions now have versions. A senior statistician can change them with a note, and every match records the version it was recorded under.
- **Coach accounts (view only):** Admin › Statistics Center can now add a **Coach** account. It sees everything and can change nothing.
- **Staff:** nothing to do. Optional: make wellness links for the players (Analysis › Training load & wellness), and coach accounts for the coaching staff (HANDOVER-TODO A44).

---

## 2026-11-27: Statistics Center data retention, archiving and privacy

- **Match history is never deleted.** Matches, events, line-ups and scores stay forever. Old seasons are **archived**: the whole season is saved (JSON and CSV files with a checksum) in the backup storage, and the season becomes read only. Public pages and career totals keep showing it. A Super Admin can unlock it with a reason.
- **How long other things are kept** is a setting (Statistics Center › Settings › Data retention). Defaults: unfinished BST drafts archived after a year and deleted a year later; line-up history in full for 3 seasons (then only the last version of each line-up); activity log 3 years; recycle bin 90 days (match history in the bin is never deleted); "who is editing" records 7 days; expired coach links after 14 days; opponent players not seen for 5 seasons are tidied; coach rating notes and event notes kept 3 seasons; scouting notes and monthly reports archived. Only a Super Admin can change a period, and the page counts what a shorter period would affect before saving.
- **Nightly clean-up:** a little at a time after 3:00am, logged with counts only. It runs in **trial mode for the first 7 days**, counting what it would do without removing anything. It can be paused, and a Super Admin can run it straight away (type RUN).
- **Backups (whole website):** now daily for 30 days, weekly up to 90 days, monthly up to a year (it was 30 days only). The page warns if there has been no backup for 36 hours.
- **Players' privacy:**
  - A player can be marked **youth / minor**. Their notes are kept 2 seasons, and they appear as "Academy player" on public statistics (match stats pages, the public feed, their player page's match list) unless "Show publicly" is ticked.
  - A **leaving date** clears their personal notes in the nightly clean-up.
  - **Anonymise** (Super Admin, with a reason, cannot be undone) removes every note about a player now. It can also replace their name with "Former player #N" in staff data. Their numbers are kept.
- **Exports** (events CSV, season JSON) now leave out staff notes unless "Include staff notes" is ticked. Notes and staff names never appear on public pages.
- **What we keep:** a new data inventory page lists every kind of information, its class and how long it is kept.
- **Staff:** nothing to do. A Super Admin should archive each season once it has ended (the page reminds after 60 days), download the archive files and keep a copy away from the website. The periods are the club's choice: confirm them with the club's data-protection adviser (HANDOVER-TODO A43, optional).

---

## 2026-11-27: One shared line-up for the Media Centre and the Statistics Center

- **One line-up, one owner:** the Media Centre's Matchday Desk and the Statistics Center (Match Setup, live entry, BST) now read and write the SAME line-up for a fixture. The Media Centre keeps its approval and publishing steps; publishing to the match page (and Man of the Match) uses the shared line-up.
- **Safe when two people edit at once:** every change is small (one player, a shirt number, the formation) and sent with the version the person saw. Changes to different players merge automatically; the same player changed by two people, a 12th starter, a player twice or a shirt number twice is refused with a clear message: "Keep theirs" or "Use mine". Nothing is overwritten silently.
- **Live on both pages:** each page checks for a newer version every 5 seconds (updated with "Line-up updated by …", or a warning if you have unsaved changes) and shows who else is editing ("Jiki Benjamin is editing this line-up (Statistics Center)").
- **Draft → Confirmed → Locked:** "Confirm line-up" on either page (about an hour before kick-off); reopen it to change anything (with a warning if team news or graphics were already published). It locks by itself at kick-off (the clock starts or the kick-off time passes); after that changes are substitutions, and a statistician or Super Admin can correct it with a reason (in the history and the activity log).
- **History:** every change is kept (who, when, what); any version can be put back (saved as a new version).
- **Published-content guard:** when the line-up changes after the Media Centre published it, both pages say so ("send it for approval again to update the match page").
- An optional 5-minute "pen" (exclusive editing; a Super Admin can override), off unless someone takes it.
- **The Media Centre's earlier line-ups were copied once** into the shared line-up (safe to run again); the report (copied, skipped, could not be matched) is on Admin › Statistics Center.
- **Staff:** nothing to do. The Matchday Desk line-up page looks the same, with a status, Confirm/Reopen and History.

---

## 2026-11-27: Statistics Center Phase 2: pitch maps, xG, video clips, set pieces, ratings, analytics, scouting, training, reports

All staff only (nothing new on the public website). New **Analysis** menu.
- **Where it happened:** an optional tap on a pitch after the player (live entry, Review); "Skip" is always there. Match Setup › "Lobi Stars attack in the 1st half" keeps maps drawn left to right for Lobi Stars. Zones are worked out.
- **Automatic xG** for every shot with a position: a simple, open formula (angle and distance to goal, header, other body part, free kick, counter-attack); penalties a fixed 0.76 (all in Analysis › xG model, with "Recalculate"). A value typed on a shot wins. **xA** is worked out (the passer gets the shot's xG). The BST grid's xG and xA rows are the sum of the shots' xG; typing over them is refused and a clash is shown in the data-quality panel.
- **Shot map, heat map, event map** (Analysis › Maps) with filters (season, team, event, player, half, minutes).
- **Set pieces:** routine and outcome with one tap each when entering a corner or free kick (optional); Analysis › Set pieces: by routine, taker, side and opponent, set-piece goals for and against, routines we faced.
- **Video clips:** Match Setup › video link and kick-off time in the video (and the 2nd half); every key moment on Review gets "Watch clip" (YouTube, Vimeo or a video file), and coach links can include them.
- **Ratings** (Review › Rate players: all players on one screen, tap 1–10, a note); **player pages** for staff (Players › Player page: ratings trend and 5-match average, per-90 figures, xG, xA, tackles or saves) and **Compare players** (2–4, per-90 table and radar chart, minimum-minutes warning, position filter).
- **Season analytics:** trends (goals, xG, shots, corners, fouls, cards, BST attacks), goals by 15 minutes, home and away, results by formation, goals by match state, top performers, discipline, and plain-language trends.
- **Opposition scouting:** a one-page report per club from our matches (results, their goals by period, formations, key players, set pieces we faced, our best formation and XI against them) with staff notes; print or save as PDF.
- **Training themes:** create themes and tag a match or an event on Review; a report by month.
- **Monthly season summary:** made automatically on the 1st (for the month before) and on demand; emailed to the Super Admins when switched on in Settings.
- Data-quality panel: shots without xG, corners/free kicks without a routine, typed xG clashing with shots, video link without a kick-off time.

---

## 2026-11-27: Statistics Center: 10 best-practice improvements with free tools

All free: no paid service, no new account.
1. **Weather filled in** (Match Setup › Weather › Fill in): conditions at kick-off from Open-Meteo (free, no key), for the venue's Nigerian town (Makurdi when unknown); forecast for the next 15 days, recorded weather for past matches. Only the town and date are sent.
2. **Match report draft** (Review › Write a draft from the events): result, scorers and assists, half-time score, shots, corners, possession, red cards, substitutions, attendance; staff edit it before saving. No AI, no cost.
3. **Stat graphic** (Review › Stat graphic (PNG)): a square Lobi Stars image with the score, scorers and key stats for social media, made in the browser.
4. **Install as an app** on phones and tablets (home-screen icon, full screen); the page also opens without a connection.
5. **Keyboard shortcuts** on the live screen for laptops: G goal, S shot, C corner, F foul, Y yellow, R red, O offside, U substitution, I injury, V save, Z undo.
6. **Public stats feed (open data)** for media partners and apps: lobistarsfc.com/api/stats/feed.json (published matches and season leaders only).
7. **Second check before publishing** (Settings, off by default): someone other than the publisher must press "I have checked this match".
8. **Share on WhatsApp** for published matches (Review page and the public match stats page).
9. **Google Sheets that update by themselves** (Exports): a private IMPORTDATA formula with a secret key; a new link switches the old one off.
10. **The screen stays on** during live entry (screen wake lock).

---

## 2026-11-27: Statistics Center Add-on 2: opponent line-ups and BST improvements

- **Opponent players saved once per club:** players typed in Match Setup are kept for that club and offered as you type next time; **"Copy line-up from our last match against them"**; warnings when a player or a shirt number appears twice. The opponent line-up stays optional (a notice, never a block).
- **BST form:** team list and grid for **Lobi Stars, the opponent, or both** (two rows per metric with the difference); goals for/against still worked out from the goal events.
- **Tag players** (from Review or the BST form): events recorded without a player (quick live entry, grid taps) get their player with one tap, with a progress bar ("34 of 52 events tagged"); no new events are created, and player stats follow.
- **Data quality panel** before Final: missing line-ups, minutes outside the half, score vs goals, possible duplicates, cards without a player, empty added-time blocks, xG/xA out of range; each with a button to the block, Review, Tag players or Match Setup.
- **Undo / redo** of the last 20 grid changes (buttons, Ctrl+Z, Ctrl+Y) with a visible list; **clock buttons** on the BST form (kick-off, pause, half-time, 2nd half, full time, extra time; stored on the server, so a refresh never loses the time).
- **Summary page** per analysis: goal attempts per half, shot accuracy, attack share, momentum chart, strongest and weakest 10 minutes, set pieces, and Lobi Stars v the opponent bars.
- **Tablet comfort:** big buttons and dark mode (remembered on the device), no double-tap zoom on buttons.
- **Coach share link:** a private read-only page of an analysis for the head coach (1–30 days, default 14), switched off at any time; staff notes only when ticked; never on Google. A WhatsApp button sends it.
- **Super Admins are emailed** when an analysis is marked Final (when the site's email is set up).
- **Recycle bin** (Settings): removed matches, events and analyses are kept and can be restored; analyses can be removed from the library. **Everything for the season (JSON)** on the Exports page.
- Backups: the Statistics Center's sign-in sessions and "who has it open" records are left out of the nightly backup; everything else is in it automatically.

---

## 2026-11-27: Statistics Center: line-up picker like the Media Centre's, and public player figures

- **Match Setup line-up** (owner's request): the whole squad from the Squad page as cards (photo, shirt number, name, position) with **Starting / Substitute / —** for each player, like the Media Centre's Matchday Desk; a live count "Starting XI: n of 11 · Substitutes: n", warnings for more than 11 starters, more than 14 substitutes or a shirt number used twice; position filters (GK, DF, MF, FW); the **starting and finishing formations** on the same card (also for the opponent).
- **Filled in from the Media Centre:** when the media team has prepared the line-up for the same fixture on the Matchday Desk (or it is already on the match page), the picker is filled in with it (and the formation); with a line-up already saved here, a "Use that line-up" button offers it. Read only: nothing changes in the Media Centre.
- **Player pages:** only public figures from published matches (appearances, starts, minutes, goals, assists, cards, clean sheets for goalkeepers, Man of the Match, match by match with links). Coach ratings, notes, analysis data and staff names are never shown (checked by a test).
- **Staff:** nothing to do.

---

## 2026-11-27: Statistics Center: Back button on every page

- A **← Back** button under the menu on every Statistics Center page except the dashboard (owner's request). It returns to the page you came from, or to the parent page when a link was opened directly (match screens → Matches; an analysis → all analyses).

---

## 2026-11-27: Statistics Center › BST Analysis Form

- **What:** the club's paper match-analysis form, on screen, inside the Statistics Center: **/staff/statistics-center/bst-analysis/** (new "BST Analysis Form" menu item and dashboard button). Staff only; never on the public website.
- **Library** of analyses (Draft/Final, last saved, prepared by) and **New analysis** from a match (one per match; everything known is filled in from Match Setup).
- **Match sheet:** match details and team list (starters 1–11, reserves 12–20) read from Match Setup with links to edit them there, and the starting and finishing formations.
- **Data collection grid** in 2-minute blocks per half with added-time blocks: Offence/Attack, Defense, Goal Attempt, Dangerous Attack, shots on/off target, blocked shots, free kicks, corners, crossing, keeper saves, fouls, tackles won, offsides, cards, xA, xG, goals for and against. Shots, set pieces, saves, fouls, tackles, offsides and cards are the match's **events** (the same list as live entry, so both always agree); goal attempts and goals are worked out. Big +/− buttons for the chosen block on phones and tablets, the full grid on computers, keyboard shortcuts.
- **Autosave** ("Saved", "Saving…", "Offline — will sync"), a warning when someone else has the analysis open, and a refused save (with a choice) instead of overwriting someone else's overview.
- **Mark as Final** after checks (11 starters, score, minutes, formations); only a Super Admin can reopen.
- **Exports:** PDF (Lobi Stars match analysis report, 2 landscape pages, "DRAFT" on drafts), Excel (grid, totals, match and line-up), CSV, and a blank form to print.
- Live entry and Review now warn (without refusing) when the same event for the same player and minute is entered twice.
- **Staff:** nothing to do. How to use it: STAFF-GUIDE §44 and docs/statistics-center.md.

---

## 2026-11-27: Lobi Stars Statistics Center (new staff page)

- **What:** a new private page, **lobistarsfc.com/staff/statistics-center/**, in the same Lobi Stars style as the IT Center and the Media Centre, where the club's statisticians record every match **event by event** (goal, shot, corner, foul, cards, offside, substitution, injury, save and more). Every total (score, team stats, minutes, goals, assists, cards, clean sheets, season and career figures, form, head-to-head) is worked out from the events, so correcting one event corrects everything.
- **Screens:** Dashboard (season figures, top scorer and assists, matches waiting), Matches, Match Setup (details and line-ups from the squad list; opponents typed), **Live entry** for phones (score and clock at the top, one big button per action, Undo last; keeps working without a connection and sends the taps when it returns), **Review & publish** (checklist, every event, minutes, coach ratings, Man of the Match, report, highlights), Players (season and career, match-by-match), Team (record, form, home/away, head-to-head), Exports (CSV, printable match report), Settings and Stat definitions.
- **Who:** statisticians with personal accounts made by a Super Admin in **Admin › Statistics Center** (temporary password, changed at first sign-in; "May publish" for the senior one). **Super Admins sign in with their own Super Admin email** and can see and change everything. Every sign-in and change is in an activity log that cannot be changed or deleted.
- **On the website when a match is published:** the /stats page and each player page (season numbers, plus a new **match-by-match** list) update by themselves, the match page gets the score, line-ups, timeline and team stats, and a new public page **/stats/matches/<match>/** shows the full match stats (team stats, timeline, line-ups with links to player pages, player table, report, highlights). Drafts and live entry are never public. For a published match the Statistics Center's numbers replace the ones typed in Match Centre (owner's decision); other matches are unchanged.
- **Staff:** a Super Admin creates the statisticians' accounts (HANDOVER-TODO A42). How to use it: STAFF-GUIDE §44 and docs/statistics-center.md.

---

## 2026-11-27: Faster news pages on phones (SEO Scanner speed warning)

- **What:** the SEO Scanner warned that /news/ takes 4.7 s on phones to show its main content (Google wants under 2.5 s). The cause was the soft blurred copy of each story photo behind the picture: phones counted that big blurred layer as the page's main content, and it was drawn late.
- **Fix 1:** the first 8 blurred fills on every page are now a tiny copy of the photo (16 px wide, a few hundred bytes) put straight into the page when the site is built. Blurred, they look the same; browsers no longer count them as the main content, and the page needs fewer downloads (integrations/postbuild.mjs).
- **Fix 2:** the cookie notice is now at the start of each page instead of the end. It looks and works the same (it floats at the bottom of the screen) but shows with the first paint instead of after a long page has been read.
- **Result (phone on slow 4G, measured locally):** /news/ main content at 3.0 to 4.3 s instead of 4.5 to 6.8 s; nothing jumps (CLS 0.003).
- **Story page jumping (CLS 0.33 on /news/2026-11-20-story/):** could not be reproduced (measured 0.001 to 0.002). The scanner tests speed once a week, so the daily list repeats last week's result: press **Check again** on the Speed card for a fresh test.
- **Staff:** nothing to do.

---

## 2026-11-25: Site re-check, Paystack confirmations, SEO Scanner tests

- **Whole live site re-checked:** all 100 pages in the sitemap and the 183 pictures, styles, scripts, PDFs and fonts they use load correctly.
- Squad player photos now also answer "HEAD" requests (used by link checkers and some crawlers); before, those tools wrongly reported every player photo as missing. Fans and Google were never affected.
- **Paystack finding:** the website has never received Paystack's signed payment confirmation (webhook) since it started recording it on 18 Oct. Payments are still confirmed when the fan returns to the site after paying, but a fan who closes the page first is only confirmed through the webhook. Set the webhook address in Paystack (HANDOVER-TODO A41). The Paystack key in Cloudflare is a **live** key (Website Health) and it confirmed 19 food payments and 2 ticket payments. Website Health now also warns when payments were taken in the last 30 days but Paystack has never sent a confirmation (before, it only looked at the last 24 hours, so it showed a pass on quiet days).
- **/news/ speed:** not re-tested yet. Google's free daily allowance is used up for everyone; the SEO Scanner uses the club's own key: press Check again on the /news/ card, or it re-tests by itself on 28 Nov.
- **SEO Scanner tests** pass again (6 of 6): the test now brings its own page with a too-long title instead of relying on a real page having one (every real title is fixed), and no longer trips over locks left by an earlier test run.

## 2026-11-25: Ticket system checks before going live

- **Ticket emails work:** all 86 paid ticket orders on the live site were emailed (the email key is set in Cloudflare).
- **Email security for lobistarsfc.com is in place:** Resend's DKIM key and its own SPF and return address on send.lobistarsfc.com, and a DMARC record. DMARC only watches today (`p=none`, no reports); tightening it is optional (HANDOVER-TODO A40).
- **Old-ticket export, dry run on the live site:** no tickets are sold yet for upcoming matches, so there is nothing to import today. Over all past matches: 95 paid orders, 124 tickets; one past order has a phone number that cannot be read and would be skipped.
- **Gate tests:** the "gates not open yet" failure seen earlier was leftover local test data; with it cleared every Gate Control test passes (14 of 14).
- **New tests:** Star Points in the outside-system mode (sent as a points line; held, taken when paid, given back when the payment fails, returned on a refund) and the alert email when a payment matches no order (at most one per hour). 23 tests in all.
- **Fix:** an offline check-in of a season pass from the outside system is now also recorded on the club's copy for that match, so every gate phone's offline list agrees.
- **Handover for the outside system's operator:** `docs/ENGINE_OPERATOR_HANDOFF.md` (what they must build, what each side sends, set-up, 13 joint tests, switching over).

## 2026-11-25: Outside ticket system: club discounts, Star Points, family bundles and season tickets work there too

- Following the owner's decision, the shared contract has a version 1.1 (`docs/INTEGRATION_CONTRACT.md` section C7): the website sends the club's discounts and Star Points as "club adjustment" lines that the outside system takes off before payment, marks each ticket adult or child, and sells season passes (one pass per person, valid once per home match).
- So, once switched over, fans keep group, early-bird and family-bundle discounts, can pay part with Star Points (held, taken and given back exactly as today, and points are still earned), get child tickets in family bundles (ADMIT CHILD at the gate), and buy season tickets on the same page with the same pass and email.
- The outside system must support version 1.1 before switching over (HANDOVER-TODO A39). Still off: the club's own system sells all tickets today.
- If the outside system's prices change while a fan is paying, the fan sees the new total first and nothing is charged (as today).
- Tests: 22 tests against the stand-in for the outside system (family bundle with child tickets, refused oversized discounts, season pass from purchase to the gate on two match days); all the club system's ticket, discount, season and Rewards checkout tests still pass.

## 2026-11-25: Ticket sales can run through an outside ticket system (built, switched off)

- **Nothing changes for fans today.** The new switch `TICKETING_BACKEND` stays on `legacy` (the club's own system). When it is set to `engine`, orders, payments, tickets and gate scans go through the outside ticket system ("the ticketing engine"), and fans still see the same pages, ticket emails (from lobistarsfc.com), PDF tickets, confirmation page and "Find my tickets". Setting it back to `legacy` works at once.
- Plan and rules: `docs/INTEGRATION_AUDIT.md` (what the site does today, what the shared contract covers and does not: club discounts, Star Points, family/child tickets and season tickets stay with the club system) and `docs/INTEGRATION_CONTRACT.md` (the shared contract: signed server-to-server calls, callbacks, idempotency).
- **Honesty rule:** the outside system only switches on once a Super Admin fills in the legal name of the company that receives the payments (Commerce › Match Tickets, Super Admins only). That name is then on every receipt ("Payments processed by …"), the Terms and the Privacy Policy.
- New: the callback address `/internal/ticketing/callback` (signature, timestamp, one-time nonce, size and rate limits; repeats ignored); QR codes of outside-system tickets hold only the ticket code; Lobi Gate Control checks those codes with the outside system after the club's own rules (banned list, wrong gate, gates closed, stand full) and shows **CANNOT VERIFY** (never admits) if it cannot be reached; offline check-ins are sent in one batch; alert emails to Super Admins for repeated problems.
- Old LS-TIX tickets keep scanning on the club system; `scripts/ticketing-legacy-export.mjs` exports them (read only, dry run first) for the outside system to import.
- Tests: 19 new tests against a stand-in for the outside system (`tests/ticketing-engine.unit.test.mjs`), and a check that runs in every build and fails if the outside system's name appears anywhere fans could see it or anywhere in this project (`tests/no-branding-leak.test.mjs`; the name itself is never written in the project).
- Still to do before switching over: HANDOVER-TODO A39.

## 2026-11-23: SEO Scanner "Check again" now re-tests speed issues

- **Why the /news/ and story speed cards never cleared:** "Check again" only re-read the page itself; it never asked Google for a new speed test, and Google's speed test only ran once a week (last on 22 Nov, before the /news/ picture fix and the story jump fix went live). So speed cards could not clear until the next weekly test, whatever was fixed.
- **Now:** "Check again" on a Speed card (Core Web Vitals poor, Slow on mobile, Speed could be better) asks Google for a new mobile and desktop test of that page (about a minute) and clears the card if the page now passes. It uses the website's own PageSpeed key (added today), so it no longer fails with "Quota exceeded".
- Checked today on a simulated phone: the 20 Nov story page jumps 0.002-0.05 (was 0.33, limit 0.1); /news/ asks for its top picture at once (fix from 22 Nov).
- Note for the developer: tests/seo-scanner.test.mjs still expects the Aeson partner page to have a 68-character title; that title was shortened on purpose earlier, so that one check is out of date (5 of 6 pass).

## 2026-11-23: "Lobi Stars match today" links, faster gallery, AI key retries

- Homepage: the big red top button now says **"Lobi Stars match today"** (was "Fixtures") and links to /fixtures/, so Google connects that search to the fixtures page rather than the homepage. The fixtures page title and heading already say "Lobi Stars Match Today". The "See all fixtures" fallback link now says "All Lobi Stars match today & fixtures".
- Gallery: the first photo loads at once (it was set to load late although it is the biggest picture on a phone), and photos download at card size instead of full width.
- AI: Anthropic has refused the club's API key since 22 Nov 2026 (it last worked 19 Nov), so AI Fix and the weekly summary stop with "The Anthropic API key was not accepted". The old key had a 30-day expiry and expired on 20 Nov; a new key was added in Cloudflare on 23 Nov 2026 (HANDOVER-TODO A38) and AI Fix worked straight after. The SEO Scanner's own PageSpeed key (PAGESPEED_API_KEY) was also added the same day, so speed tests and "Check again" no longer depend on Google's shared daily allowance (HANDOVER-TODO A36). Until then the weekly summary now waits 6 hours after a failed try instead of retrying every minute.

## 2026-11-23: Site check: no broken links, pages stop jumping, kitchen easier to use

- **Broken links:** all 218 pages and about 30,000 internal links and pictures checked. None broken on public pages (the only misses are sample draft stories listed in the admin, which have no public page by design).
- **MatchDay Kitchen no longer jumps while loading** (layout shift 0.21 down to 0.003, "good" is under 0.1): the category tabs and the turning food table keep their space while the menu loads. On match days the red "Kitchen closed" notice now turns into a green **"Kitchen open: order to your seat"** notice with the closing time, instead of disappearing.
- **Kitchen cart count** shows straight away when a fan comes back to the page (it showed 0 for a few seconds until the menu loaded; nothing was ever lost).
- **Tickets page no longer jumps** (0.08 down to 0.001): the "Next home match" box keeps its loaded size and the gold line above "Buy Tickets" stays on one line.
- **Faster main picture on the homepage and tickets page:** the WebP copy of the big top picture is now requested at once (the same fix the news pages got on 22 Nov).
- **Kitchen ease of use:** the green "Call us" / "Send an email" buttons had gold text that was almost unreadable (now dark on green); the WhatsApp and "Back to the menu" buttons are white as designed; the Contact Us / Refund Policy / Order food links and the policy's phone and email links are now big enough to tap (44px). Checked: labels on every form field, names on every button, heading order, visible focus ring on every Tab stop, Escape closes the checkout and returns to the Cart button.
- "Yusuf aFEEZ": the name comes from the squad portal records, which the website copies at each build, so it must be corrected there (HANDOVER-TODO item 10).

## 2026-11-22: MatchDay Kitchen Contact Us and Refund & Cancellation Policy pages

- New page **lobistarsfc.com/kitchen/contact/**: WhatsApp, phone (+234 708 009 4985), email (info@lobistarsfc.com), address, match-day and office hours, and a link to the refund policy.
- New page **lobistarsfc.com/kitchen/refund-policy/**: cancelling, full and partial refunds, when no refund is given, how to ask, how long it takes (reply in 1 working day, processed in 7), how the money comes back (Paystack, never cash), disputes and changes.
- The kitchen page now has a "Delivery & refunds" note above the menu, the line "By paying, you agree to our Refund & Cancellation Policy." above the Pay button, and Contact Us / Refund Policy links at the bottom. Ordering and payment are unchanged.
- The address shown is McCarthy Stadium for now (operator: Aeson Sports Management Limited). To change the phone, email, address or "Last updated" date, edit `src/data/kitchenContact.ts` only. Still to do: send the company's registered address (HANDOVER-TODO K9).

## 2026-11-22: News pages load their main picture sooner and no longer jump (Core Web Vitals)

**Who it affects:** visitors reading the news, and Google. **Nothing to do.**

- **/news/ (LCP 4.7 s on phones):** the largest thing at the top is the first story's picture with its soft
  blurred frame. The browser found that frame late (it is named in the page's styles), so it now gets an early
  "download this first" line in the page head, as does the first story picture itself. The build adds this to
  every page whose first picture uses the frame (news list, stories); the homepage keeps its own hero picture.
- **Story pages (layout shift 0.33):** the cover photo reserved a wide 16:9 space, then the real photo (often
  tall) arrived and pushed the headline and text down. Each cover now reserves its real shape, so nothing moves.
  Same design.

## 2026-11-21: MatchDay Kitchen: 3D drinks without the white base; Fanta's neck

**Who it affects:** fans ordering at lobistarsfc.com/kitchen/. **Nothing to do.**

- The 3D drinks no longer stand on a white base: the splash, shadow and white rim left under the bottles from the
  original photos are cut off, and the white puddle under the Malta Guinness group and the juice glass is removed.
- Clear plastic now looks like clear plastic: see-through with its shine (Fanta's neck, the tops of the Coca-Cola and
  Sprite bottles, the Msendo water bottle), while labels and their lettering stay solid. The white floor, shadow and
  reflection at the very bottom of each photo are removed (Coca-Cola, Sprite, the Malta group).
- Fanta's neck and clear plastic shoulder show again (the cut-out had removed them with the white background);
  see-through gaps inside any bottle are filled, and the thin white fringe around the cut-outs is gone.

## 2026-11-20: MatchDay Kitchen: real 3D drinks; Msendo water

**Who it affects:** fans ordering at lobistarsfc.com/kitchen/. **Nothing to do.**

- **The drinks are now real 3D objects.** Each bottle and can is built from its photo: the outline is read from the
  picture and turned into a solid body, the photo wraps round it as its label, with studio lighting, shine on
  plastic and a metal sheen on the can. They turn slowly round, always upright (never upside down), and float
  gently. The Malta Guinness group and the juice glass sway in 3D. Built with the browser's own 3D (WebGL): no
  extra software, no cost; a phone that cannot do 3D shows the flat picture.
- **Water** is now the Msendo Table Water bottle ("Official Water Partners of Lobi Stars FC") on the Drinks stage,
  the menu card and the food table.

## 2026-11-20: MatchDay Kitchen: the food table and the drinks always move

**Who it affects:** fans ordering at lobistarsfc.com/kitchen/. **Nothing to do.**

- On computers and phones set to show less motion (for example Windows with "Show animations in Windows"
  switched off), the food table and the drinks stood still. At the owner's request they now always turn and
  tumble, whatever that setting; each has a pause button for anyone who wants them still. The rest of the
  kitchen page still respects the setting.

## 2026-11-20: MatchDay Kitchen: the club's own drink pictures; the food table never stops by itself

**Who it affects:** fans ordering at lobistarsfc.com/kitchen/. **Nothing to do.**

- **The club's drink pictures** (Coca-Cola, Fanta, Sprite, Malta Guinness, Monster Energy, orange juice, saved in
  public/images) are now used: cut out of their backgrounds on the Drinks stage (they still drop, appear, rise,
  fizz, then turn, tumble and spin by themselves), and on white for the menu cards and the food table. They need
  no photo credit. Water keeps its drawing until a water picture is saved.
- **The food table turns on its own all the time**, a little faster: no more automatic stops to lift a plate.
  Pointing at a plate shows its name and price while the table keeps turning; it only stops while a dish is
  open or when the pause button is pressed. One tap on a plate opens the dish with Add to order.

## 2026-11-20: MatchDay Kitchen: dishes turn with the table; drinks turn 180° in every direction

**Who it affects:** fans ordering at lobistarsfc.com/kitchen/. **Nothing to do.**

- **The food table:** each dish now turns with the table as it goes round, like food on a real turning belt:
  facing you along the front, swinging round on the bends, turned the other way along the back. **One tap**
  on a plate (phone or computer) now opens the dish: its photo, description, price and **Add to order** (on
  phones it used to take two taps).
- **The drinks:** once a drink is in view, it keeps moving by itself: it turns round 180° to show its back
  label, tumbles 180° head over heels, then spins 180° upright again, over and over. Every bottle and can has a
  real back side (back label and barcode), so it never looks mirrored; the juice carton, a 3D box, does the
  same moves showing all its sides. It pauses when pointed at or with the pause button, and is still for
  visitors who prefer less motion.

## 2026-11-20: MatchDay Kitchen: the Drinks section comes alive

**Who it affects:** fans ordering at lobistarsfc.com/kitchen/. **Nothing to do.**

From the owner's design document ("Rotating 3D Drinks section", modelled on the Food Domain website):
- The Drinks section now has the drinks list (name, description, price, Add) beside a stage where the drinks
  appear one after another. In turn: the first drops from above, lands on the counter and its cap pops off
  with a fizz; the next just appears; the next is revealed, rising into view; the next has its cap popped open.
  The moment each is fully in view it turns, showing its other sides (bottles and cans turn their label round
  to the back with its barcode; the juice carton turns in 3D).
- A gold line under the drink on show fills up until the next one; tapping a drink in the list shows it at
  once; pointing at the stage holds it; a pause button stops it. The show starts when the Drinks section comes
  into view, scrolls with the page, and is still for visitors who prefer less motion.
- The drinks are drawn (not photos), in each brand's colours with its name; no logos are copied. A drink the
  drawing does not know gets a gold-labelled bottle with its own name.
- Adding a drink uses the same cart as the rest of the menu; it never restarts the show. While a supervisor is
  editing the menu, the drinks show as normal cards so names and prices can be changed.

## 2026-11-20: MatchDay Kitchen: real food photos instead of the cartoon pictures

**Who it affects:** fans ordering at lobistarsfc.com/kitchen/, and kitchen staff. **Nothing to do.**

- All 22 dishes and drinks on the menu now show a real photo (suya, chicken suya, wings, chicken quarter,
  gizzard, meat pie, chicken pie, Gala, puff-puff, small chops, plantain chips, burger, shawarma, popcorn,
  water, Coca-Cola, Fanta, Sprite, Maltina, juice, energy drink) on the menu cards, on the turning food table
  and in the dish card. Where possible the photos are Nigerian (suya, puff-puff, small chops, meat pie, Maltina).
- The photos come from free photo libraries (Wikimedia Commons and Openverse) whose licences allow use by a
  business at no cost; each photo's photographer and licence are shown in the dish card and in "Food photo
  credits" at the bottom of the menu, as the licences ask. Photos may be cropped; the food served may look
  different.
- A photo uploaded in MatchDay Kitchen › Menu and prices always replaces the built-in one (the club's own
  photos of its own food are best). New dishes without an uploaded photo keep their emoji.
- The photos are small (about 35 KB each) so the menu stays quick on phones.

## 2026-11-20: MatchDay Kitchen: the food table (dishes turning on a table)

**Who it affects:** fans ordering food at lobistarsfc.com/kitchen/. **Nothing to do.**

- At the top of the kitchen menu (under "Manage the menu"), up to 10 dishes now turn on a table, like
  a sushi-restaurant belt, based on the owner's design document ("Turning Sushi belt for restaurant").
  The most popular dishes come first.
- Point at a plate (or tap it on a phone) to stop the table and see the name and price; flick to spin;
  ‹ ⏸ › buttons and the arrow keys move plate by plate. Tapping the plate again (or Enter) lifts it into a
  card with the description, labels, price and **Add to order** (the same cart as the menu).
- Plate rings are coloured by price band, with a legend. "MatchDay Kitchen" is on the counter in the
  middle. Kitchen navy and gold.
- Sold-out dishes leave the table; while the kitchen is closed the card says ordering opens on match days.
- The table stops when it is off screen and stays still for visitors who prefer less motion. The full
  menu by category is underneath; the first menu tab is "On the table".
- Built in plain code for this website (no extra software, no cost).

## 2026-11-18: Squad titles from the SEO Scanner reach the page; richer match pages; fairer duplicate check

**Who it affects:** fans, Google and the Super Admins. **Nothing to do.**

- **Squad pages now use the titles approved in the SEO Scanner.** The squad list, player profiles and former
  players are built on the server, which replaced any approved title with its own (so the approved "Lobi Stars
  Players | First Team Squad" never showed). The default list title is now "Lobi Stars Players: First Team Squad |
  Lobi Stars FC". All four kinds of server-built page (match, Matchday Live, press releases, squad) now honour
  approved titles.
- **Homepage league table** now spans the full width like the other homepage sections (it was a narrow box in
  the middle).
- **Match pages have more facts of their own:** each team's season so far (played, won, drawn, lost, goals),
  recent form (last five league results with scores) and the opponent's home ground, all from the club's league
  records. Every match page is now clearly different from the others.
- **SEO Scanner: "Near-duplicate pages" is judged on each page's own content** (as Google does), not on the menu,
  cookie notice and other parts every page shares, which made short pages look like copies.

## 2026-11-18: "Lobi Stars match today" points to the fixtures page

**Who it affects:** fans and Google. **Nothing to do.**

Google was showing the homepage for "Lobi Stars match today" instead of /fixtures/. Now:

- The homepage link under "Upcoming Matches" reads **"Lobi Stars match today and all fixtures"** (on phones:
  "Lobi Stars match today").
- The fixtures page heading reads **"Lobi Stars Match Today & Fixtures"** and its Google title "Lobi Stars Match Today,
  Fixtures & Results | Lobi Stars FC" (it covers all three search phrases, so AI Fix has no reason to change it
  again; an AI Fix earlier today had replaced "match today" with "Fixtures 2026/27").
- Every link to the fixtures page (menu, footer, phone tab bar, homepage hero, live banner, Matches tabs) now goes
  straight to /fixtures/ without a redirect.

## 2026-11-18: SEO Scanner: AI Fix greyed out for 24 hours, honest speed results; WebP pictures; steadier homepage

**Who it affects:** the Super Admins (SEO Scanner) and every visitor. **Nothing to do**, and no extra cost.

- **AI Fix can't be pressed twice for the same fix.** Once a fix is recorded (applied, or a VS Code instruction
  or suggestion given), the AI Fix button is greyed out for 24 hours and says when it opens again. It opens
  sooner only if a check shows the issue is still there. Issues measured from Google's figures (ranking, clicks)
  keep their 28-day wait. A recorded instruction can be opened again with **Show it again** (nothing new is
  prepared). The **Top 5** cards now show the same status line and greyed-out button as the issue list (they did
  not before, so AI Fix could still be pressed there).
- **Speed "0/100" was a failed test, not a slow page.** On 10 and 16 Nov Google's phone test did not finish on two
  news stories (no main-content time recorded) and the scanner saved that as 0/100; the same stories scored
  98–100 on desktop. A test that does not finish is now never saved or reported: the page is tested again at the
  next speed test. The two "Slow on mobile" issues clear at the next speed test.
- **Homepage:** the league table is now built into the page by the server, so nothing below it jumps when it
  arrives (layout shift). The "Across the Club" and "Video" links point straight to /news/ and /video/ (no
  redirect), the first now reading "More Lobi Stars news".
- **WebP pictures:** every picture in a folder (partner photos such as Ropajo, House 43 and EXO, kitchen and gate
  logos) now gets a smaller WebP copy automatically, and team logos on web pages load the WebP copies. Emails,
  ticket PDFs and accreditation cards keep PNG, which every email program can show. The install prompt's app
  icon is WebP too.

: match story reminders, player and story titles, free AI Fix fallback

**Who it affects:** the media team, the Super Admins, fans and Google. **Nothing to do**, and no extra cost.

- **Media Centre: match preview and match report reminders.** For every Lobi Stars match, the Media Centre home
  now lists under **Upcoming deadlines** a missing **match preview** (due 2 days before kick-off) and a missing
  **match report** (due by noon the day after). The media team email is sent one reminder per match for each.
  A story counts when its Content type is Preview / Match Report, or its title says so, or it names the opponent
  and is published around the match. Setting **Match date** on a story is the surest way.
- **Titles and descriptions that fit Google** for every news story and player page, now and in future. Titles
  typed in fancy or capital letters (e.g. pasted from Facebook) are shown to Google in normal letters, and short
  descriptions are completed with a true sentence. Clearer titles on the stadium, fixtures, shop, squad and table
  pages.
- **Press releases, partner pages and story titles:** the press releases page and each release now get
  titles and descriptions of the right length; partner titles fit in 60 characters; stray * marks from pasted
  WhatsApp text are removed from story titles.
- **Player pages** now point to the same club record as the homepage in their structured data.
- **Matchday Live pages** get breadcrumbs for Google and are listed in the sitemap (home games).
- **Pages Google should not list:** the old in-seat food page (/food/, replaced by /kitchen/), the hidden
  Principal Partner page, the site search and empty History / Honours / Video pages are now "noindex" and left
  out of the sitemap.
- **News story pictures:** every gallery picture without a caption now gets alt text automatically
  ("Photo 3 of 10: story title") and a fixed size, so the page doesn't jump while it loads.
- **Pictures in folders** (e.g. the Ropajo partner photos) now always get their width and height at build time.
- **Team logos** in the programme and ticket pages load the smaller WebP copies.
- **Predict & Win:** the winners and "Predictions are open / closed" headings are now in the right order for
  Google (no change in look).
- **SEO Scanner:**
  - links to social networks (Instagram, X, Facebook, TikTok, WhatsApp…) are no longer reported as broken
    links, because those sites block automatic checks;
  - **AI Fix works without AI.** When AI is not available (not connected, or the daily or monthly AI limit is
    reached), AI Fix for titles, descriptions and alt text writes a free version from the page's own heading
    and first paragraph instead of failing. It says so on the fix ("Written without AI"). Check it, edit it if
    you like, then approve.

---

## 2026-11-16: SEO Scanner: every AI Fix says where it stands; match page title fixes now reach the page

**Who it affects:** whoever uses the SEO Scanner. **Staff need to:** nothing. Leave the page open after Approve to watch the card update.
- **Why issues stayed open:**
  1. Match pages are assembled by the server, which wrote its own title over the one approved in the SEO Scanner, so "Title too long" fixes never reached the page. Approved titles now win, and the default match titles fit in 60 characters ("Lobi Stars FC vs ABS FC | Match Centre").
  2. Ranking and click issues come from Google's figures over weeks, so they can't clear on the next scan. The homepage "keyword dropped" fix had been applied 5 times.
- **Each issue card now shows a status:** Checking (updates by itself), Still open after the fix (with the date it was checked), Waiting for Google (2 to 4 weeks), Instruction given (code), or Waiting for your approval.
- **AI Fix is locked** while a fix is being checked (about 15 minutes) or waiting for Google (28 days), and the server refuses a second fix meanwhile. A prepared fix that is waiting is shown again instead of a new one. The button shows "Preparing…" and can't be pressed twice.
- After Approve, the card explains what happens next, and the dashboard refreshes by itself every 45 seconds while a check is in progress.
- Tests added (tests/seo-scanner.unit.test.mjs).

## 2026-11-16: Free SEO improvements: club identity, match facts, faster pages, IndexNow

**Who it affects:** everyone (Google results), fans on match pages. **Staff need to:** the free steps in HANDOVER-TODO S1–S7 (Wikidata, Wikipedia, social bios, Google Business Profile, Bing, partner emails). Details are in Free-SEO-Steps-for-Lobi-Stars.docx.
- **Club identity for Google** ("Lobi Stars" had slipped to about position 12):
  - The homepage club data (SportsTeam) now lists every official account (Facebook, X, Instagram, YouTube, TikTok, WhatsApp channel), Wikipedia and Wikidata, plus other names (Lobi Stars, Lobi Stars F.C.), a description and the league.
  - New "website" data names the site "Lobi Stars FC" in Google results, with the site search.
  - The founding year is left out until confirmed (Wikidata 1981 vs footer 1969).
- **Match facts on every match page:** a short section under the match, sent in the HTML: competition and matchday, kick-off (Nigeria time), venue, both teams' league positions and points, the other meeting this season (result or date), tickets for home games, and links (Matchday Live, fixtures, table). All from the club's own records, nothing invented, so each match page has its own useful text.
- **Faster pages (free):** news stories (not members-only) are kept at Cloudflare's edge for 3 minutes and match pages for 1 minute, so most visits skip the database. The match list is kept in memory for 20 seconds. The SEO Scanner's own checks always see the newest page.
- **IndexNow:** when the SEO Scanner sees a new or changed page in sitemap.xml, it tells Bing and the other IndexNow search engines at once (free). Key file: /adcccba31ce26c7e0ce2200c59295eab.txt.

## 2026-11-16: "Lobi Stars news": the homepage points Google to /news/; SEO Scanner link advice fixed

**Who it affects:** fans (wording), staff using the SEO Scanner. **Staff need to:** press **Check again** on "For 'Lobi Stars news' Google shows / instead of /news/".
- The SEO Scanner suggested "add a link to /news/ from its section page (/news/)", which would be the page linking to itself. In fact all 109 pages already link to /news/ through the main menu.
- The real issue is that Google shows the homepage for "Lobi Stars news". So the homepage's Latest News link now says **"All Lobi Stars news"** (was "View all news") and goes straight to /news/ without a redirect, and the /news/ page's main heading is **"Lobi Stars News"** (was "News"), matching its title. The wording is honest and short, and the design is the same.
- **Scanner:** link suggestions never point a page at itself. For "Google shows the wrong page" it now advises on the wording of the existing link and the page's title and heading, and when a page is already linked from every page it says so instead of asking for a new link.

## 2026-11-16: Faster homepage on phones; Matchday Live pages get a main heading

**Who it affects:** everyone. **Staff need to:** press **Check again** on "Speed could be better" (/) and the "No main heading" issues for the /matches/…/live/ pages.
- **Homepage slideshow:** only the first photo loads with the page. Each next photo loads a few seconds before it is shown (the second about 2.5 s after the page has loaded), so the first photo isn't competing with 250 KB of photos nobody has seen yet. The slideshow looks and times exactly the same.
- **MatchDay Kitchen logo** on the homepage and the kitchen page: an 18 KB copy at the size shown, instead of 50 KB.
- **Matchday Live pages (/matches/…/live/):** the main heading ("Matchday Live: Lobi Stars FC vs ABS FC") is now in the HTML itself, so Google sees it without running scripts. It's the same screen-reader heading as before, and there is still exactly one. A test (tests/match-pages-h1.unit.test.mjs) keeps both match pages that way.

## 2026-11-16: Faster /tickets/ and news stories on phones; match pages get a main heading; SEO Scanner stays where you are

**Who it affects:** everyone; staff using the SEO Scanner. **Staff need to:** press **Check again** on the four issues (Core Web Vitals /tickets/, Slow on mobile for the Ropajo story, No main heading on the two match pages).
- **/tickets/ (Core Web Vitals, LCP):**
  - The big picture at the top loads straight away (it was set to "load later"). The build now always loads a page's main picture (`fetchpriority="high"`) at once, on every page.
  - The human check (Cloudflare Turnstile, about 220 KB of script) loads when the fan starts using the page, not with it, so the page opens and answers taps sooner. It's ready long before "Continue".
  - A page-wide style rule that made the browser re-check the whole page on every change is replaced by a simple class.
  - Club crests use their small WebP copies; the MatchDay Kitchen logo there is a 12 KB copy instead of 50 KB.
- **News stories (Slow on mobile):**
  - Pictures uploaded through the Media Centre now get 240/480/960px copies at build time, and phones get the right size (srcset). For example, the Ropajo story's top picture is 22 KB on a phone instead of 117 KB.
  - The story's top picture loads first, and the blurred fill behind pictures uses the tiny 240px copy.
  - New uploads get the same treatment automatically.
  - The story's bold text weights are fetched straight away, so the text doesn't jump when they arrive (layout shift).
- **Match pages (No main heading):** the page now sends its main heading ("Kada Warriors FC vs Lobi Stars FC") in the HTML itself, so Google sees it without running scripts. It's the same screen-reader heading as before (the team names are already shown big on the scoreboard), and there is still exactly one.
- **SEO Scanner page:** after Check again, Ignore, Undo and the other actions, the page stays exactly where you were. Messages now appear as a notice at the bottom of the screen instead of scrolling the page up to them. The Critical/High/Medium/Low buttons still take you to the issue list.
- The look of all these pages is unchanged.

## 2026-11-16: SEO Scanner: redirects are no longer reported as "Canonical points to another page"

**Who it affects:** whoever reads the SEO Scanner. **Staff need to:** press **Check again** on the issue.
- /matchday/ is a shortcut that redirects (302) to the next home match's Matchday Live page, so it has no page or canonical tag of its own. The scanner followed the redirect and compared the match page's canonical with "/matchday/", raising a false "Canonical points to another page (High)".
- An address that redirects is now checked as the page it lands on, under that page's address, and only once (skipped when that page is checked anyway). Redirect loops and chains are still reported. /matchday/ stays out of the sitemap, as before.
- The website's pages and design are unchanged. Unit test added (tests/seo-scanner.unit.test.mjs).

## 2026-11-15: No bars floating over the page (News and match tabs)

**Who it affects:** everyone, mostly on phones. **Staff need to:** nothing.
- On phones the site header hides when you scroll down. The News category bar (All, Team News, Features, Tickets…) and the match page tabs (Preview, Line-ups, Live…) stayed stuck at a fixed distance from the top, so they floated over the stories with the picture showing above them. Both now scroll with the page like the rest of the content. Only the main site header behaves as a header.
- **So it doesn't happen again:** a check (tests/no-floating-bars.test.mjs) runs in every website build. If any bar on a public page is made to stick to the screen without being approved, the build stops and names it. Approved exceptions (each with its reason in the test): bars that follow the header (MatchDay Kitchen ordering, programme reader), side panels on wide screens, a table's name column, and the staff apps.

## 2026-11-15: News pictures: never cropped (heads and logos stay in)

**Who it affects:** everyone. **Staff need to:** nothing (any picture shape works, now and in future).
- News pictures used to be cut to a wide box, so tall posters lost players' heads, badges and text. Now the whole picture always shows: in news cards (homepage "Latest News", News, Video, Community), the news slider and its thumbnails, the featured story banner and at the top of each story. Any space the picture doesn't fill is a soft blurred copy of the same picture, not empty bars.
- On a story page, the picture keeps its own shape (a tall poster shows tall), up to 80% of the screen height.
- It's one shared style (`fitpic` in the main layout), so new news pictures follow it automatically. The Media Centre's story preview uses it too.

## 2026-11-15: Homepage: Share moved into the header (no extra white strip)

**Who it affects:** everyone. **Staff need to:** nothing.
- The white strip under the header on the homepage ("The official website of Lobi Stars FC · Pride of B…" and Share) is gone.
- Share is now an icon in the header, in the same row and style as search, shop and account (homepage only). It opens the same menu: WhatsApp, Facebook, X, Telegram, Email, Copy link (the phone's own share sheet on phones).
- Other pages keep their Back / trail bar with Share, as before.

## 2026-11-15: App icons: badge large on a white background (owner's choice)

**Who it affects:** anyone who installs a Lobi Stars app. **Staff need to:** nothing (reinstall an app to see the new icon at once).
- Following the owner's example, every app icon (website app, MatchDay Kitchen fans' app, install prompt, iPhone icon, Scores Update Centre) is now the club badge large on a plain white background. The blue icons from earlier today are replaced, and the Scores Update Centre no longer has a small white square on blue.
- The badge comes from the official see-through file, so its edges are clean. Icon links are now version 3, so phones refresh them.

## 2026-11-15: App icons: no white box behind the badge

**Who it affects:** anyone who installs a Lobi Stars app on a phone or computer. **Staff need to:** nothing. Already-installed apps pick up the new icon when the phone next refreshes it; reinstall to see it at once.
- The website app, the MatchDay Kitchen fans' app, the "Install the app" prompt, the iPhone home-screen icon and the Scores Update Centre app now show the see-through club badge on the club's blue, with no white square behind it.
- The icon links have a new version number so phones fetch the new icons.
- The website build (scripts/optimize-images.mjs) now makes these icons on the club blue from the official see-through badge (lobi-stars-fc-transparent.png), so the white box can't come back. The small header and footer badge and the social-share picture use it too, with cleaner edges.
- Rule from now on: the badge is never shown on a white box in app icons, headers or new pages. The white copy (lobi-stars-badge-print.jpg) is only used in printed PDFs.

## 2026-11-10: Scores Update Centre: Lobi Stars scorers from the squad, into player statistics

**Who it affects:** whoever updates scores; fans viewing player profiles. **Staff need to:** choose the scorer from the list for Lobi Stars goals.
- In **Goals, cards, more**, the team list starts on Lobi Stars, and for Lobi Stars the player is a dropdown of the squad (number, name, position). For the other team, it is a name box.
- A Lobi Stars goal, penalty or red card chosen from the squad is saved in that player's match statistics (the same records as Live Match Control › Stats), so it shows in the player's profile (2026/27: Goals, Red cards; also counted as played), on /stats and in his career milestones. Removing it takes it off. Own goals don't count to a player.
- The page warns if a Lobi Stars match isn't linked to the club's match record (all current fixtures are linked).
- Tests: tests/scores-centre.test.mjs (12).

## 2026-11-10: Scores Update Centre: new design

**Who it affects:** whoever updates scores. **Staff need to:** nothing (everything works the same way).
- **Header:** a stadium-style header with live figures for the week: matches live, finished, goals, and Lobi Stars' position and points.
- **Match cards:** each is a scoreboard. Team crests in white circles, large gold score digits, green **+** and **−** buttons, and the clock and badges on top. Lobi Stars matches have a gold "Lobi Stars" tab. The status buttons are a single segmented control (four per row on phones).
- **League table:** dark header, position badges (gold for first), Lobi Stars highlighted, points in large figures. **Recent updates** is now a timeline.
- **No matches today:** a friendly card with the next fixtures (crests, date, venue) and a button to open that week.
- **Sign-in:** floodlights and a pitch.

## 2026-11-10: Fix: a verified "Live" score no longer blocks full time

**Who it affects:** whoever updates scores. **Staff need to:** nothing (Matchday 1 corrects itself).
- A score set as **Live** in the Scores Update Centre is a staff-verified score. A later **Full time** saved in Other Games with the same score didn't count, because Full time needed two sources and the verified score still said Live. Now a verified in-play score with the same score takes that later full-time status.
- The scores timer now also re-checks any match still showing Live or Half-time, so old matches stuck on Live (Matchday 1) correct themselves.
- Test added to tests/scores-centre.test.mjs.

## 2026-11-09: Whole-site check on phone, tablet and laptop; less empty space

**Who it affects:** everyone. **Staff need to:** nothing.
- Every public page was checked at phone (390px), tablet (820px) and laptop (1366px) size: no page scrolls sideways, no script errors, and every page in the sitemap loads. The only failures were the forms' anti-spam check refusing the automated browser, which is expected.
- **Less empty space:**
  - The gap above the footer is smaller on every page (page bottom space 90px → 48px; footer top space 70px → 32px).
  - Page titles have less space above and below; "nothing here yet" boxes are shorter.
  - Short pages no longer stretch to 60% of the screen (now 45%).
  - Homepage sections are tighter on phones.
- **Match pages:** the match area no longer forces a full screen of height, which left a big white area below the tabs.
- **Press releases:** an inner page area was a second "main" area, which is invalid HTML and doubled the top space and height. Fixed, so Media contact now sits under the list.
- **Exo Sports:** the four "Photos coming soon" boxes are short banners instead of tall photo frames (real photos keep their shape).
- The main-area spacing rule now applies only to the site's own main area, so pages with their own layout no longer get extra space.

## 2026-11-09: Scores Update Centre: safer updates, goals, clock, history and more

**Who it affects:** whoever updates scores; Super Admins. **Staff need to:** set the three Matchday 1 results that are still Live to Full time (HANDOVER-TODO L1); tick "Count live matches in the table" if the public table should move during games (L3).
- **Fix:** pressing **+** on a match that kicked off more than 2½ hours ago now sets it to Full time, not Live (Matchday 1 results had been saved as Live, so they didn't count in the public table). Saving Live or Half-time more than 3 hours after kick-off asks first.
- **Checks:** confirm before taking a goal away, setting Full time, changing a finished match, or updating a match someone else is covering.
- **No overwriting:** a match changed by someone else after you opened it isn't replaced without asking (who changed it and what it is now).
- **Weak network:** updates made with no signal wait on the phone and are sent when it returns; "Saved ✓" or "⏳ Waiting for network" on each match.
- **History** per match with **Undo last change**.
- **Goals, penalties, own goals and red cards** with player and minute; scorers also show on the public table's scoreboard.
- **Match clock** (12', 45+2', HT, 67', FT) with **Kicked off now** and **Second half started**.
- **Live now** view (today's matches, live first); **Online now**; **I'm covering this match**.
- **Match notes** (e.g. "Kick-off delayed 30 min").
- Screen stays on while the page is open; installs as an app (manifest and a small offline copy of the page).
- New **Admin › Matchday › Scores Update Centre** (Super Admins): who is signed in, sign one or everyone out, change the access code (only a hash kept), wrong-code attempts.
- Tests: tests/scores-centre.test.mjs (10).

## 2026-11-09: Scores Update Centre

**Who it affects:** whoever updates scores on match days. **Staff need to:** sign in at lobistarsfc.com/scores-centre with your name and the access code; enter the Matchday 1 results there (HANDOVER-TODO L1).
- New page **/scores-centre**: NNL Conference D fixtures week by week (Week 1, Week 2 …). For each match: **+** / **−** for each score, the status (Not started, Live, Half-time, Full time, Postponed, Abandoned, Cancelled) and **Update**. The league table beside it changes at once, with ▲▼ movement and the last updates with who made them.
- Sign-in: the shared access code (a Cloudflare secret, SCORES_CENTRE_CODE; not in the code, as the repository is public) plus the person's name. Signed in until 2 hours without activity. 5 wrong codes per connection, or 60 overall, block sign-in for 15 minutes.
- Each update is a staff-verified score (the same as Other Games › Set verified result), so it goes through score verification and League History. Only the newest update from the centre for a match stays active. **Clear** withdraws it.
- For the public table to move during games, tick **Count live matches in the table** in Admin › League › Table & Rules (HANDOVER-TODO L3). The centre's own table always counts live matches.
- Tests: tests/scores-centre.test.mjs.

## 2026-11-09: MatchDay Kitchen extras: transfer, half-time slots, prep guide, goal deals, sponsors, collection board, labels

**Who it affects:** fans, kitchen supervisors, Super Admins. **Staff need to:** choose the settings in MatchDay Kitchen › Menu and prices; put the collection board on the pickup-point TV; switch on Pay by bank transfer once Paystack has turned on Transfer (HANDOVER-TODO K5–K8).
- **Pay by bank transfer:** a second pay button. Paystack gives the fan a one-time account number and confirms the payment automatically, so the order goes to the kitchen with no manual check. Off until switched on in Menu and prices.
- **Half-time slots:** start (45'), middle (50') and end (55') of half-time, each with a limit (40 to begin with, 0 = no limit). Full slots are refused and fans are offered the next one.
- **How much to prepare:** top of Sales reports. A suggestion per item for the next home match, from the last 5 saved reports (most recent counts most) plus 15%, never below paid pre-orders; with half-time slot counts.
- **Goal deals:** a Lobi Stars home goal starts money off (5–50%, for 3–20 minutes) once per goal, shown on the menu and in the goal alert. Saved on each order (deal_kobo). Off to begin with.
- **Sponsored dishes:** a partner's logo and "Sponsored by" on a dish (MatchDay Kitchen › Labels, or Admin › Food › Menu).
- **Collection board:** new TV page /kitchen/board/ with Preparing and Ready to collect numbers only, a chime when an order is ready, and ?point= for one pickup point.
- **Labels:** Halal, Vegetarian and Kids' portion badges on dishes.
- Tests: tests/kitchen-ideas.test.mjs.

## 2026-11-09: MatchDay Kitchen: everyone is asked for the fan's delivery code

**Who it affects:** kitchen supervisors, Super Admins, delivery staff. **Staff need to:** ask the fan for their 4-digit code before pressing Delivered.
- Supervisors and Super Admins are now asked for the code too (before, only delivery staff were). They can leave it empty only by giving a reason, which is recorded on the order. Delivery staff can't skip it.

## 2026-11-09: MatchDay Kitchen is open for orders

**Who it affects:** fans, kitchen staff. **Staff need to:** keep the kitchen staffed while ordering is open; check prices in Menu and prices.
- The "Opening soon" notice is gone. Ordering follows the kitchen's own setting (MatchDay Kitchen › ordering: currently Open), so fans can order now. The "Kitchen is open" bar, the homepage food buttons and kitchen alerts to fans are back.

## 2026-11-09: Homepage partners: no Zeva logo

**Who it affects:** everyone. **Staff need to:** nothing.
- The Zeva (Principal Partner) logo is no longer in "Our Official Partners" on the homepage. It was already off the footer and the Partners page. Zeva's partner record is kept.

## 2026-11-08: Exo Sports is the Official Kit Partner

**Who it affects:** everyone. **Staff need to:** nothing (the real Exo Sports logo was added the same day).
- Exo Sports replaces Play as Official Kit Partner (Play is switched off, not deleted).
- New partner page /partners/exo-sports/: hero with both badges and a shirt in Exo's colours, the partnership highlights, "The Kit" (the orange and grey training kits by Exo Sports), "Together" (photo placeholders until photos arrive) and a partner card. Until the logo file is added, an "EXO SPORTS" word mark is shown.

## 2026-11-08: Predict & Win winner card; homepage promotes Watch Live when there is no commentary

**Who it affects:** fans. **Staff need to:** press End Match and enter the final score (that decides the winner).
- The Predict & Win page shows the result as soon as the final score is entered: the final score, the winner (first name, surname initial, masked phone), the score they predicted and the exact time, "predicted first of N correct predictions", the prize, the sponsor line, everyone who predicted the exact score in order, and this season's winners. Before that it says predictions are closed; the page checks every minute and shows the winner by itself.
- Homepage: when a match has no commentary, the match bar and the LIVE NOW banner say "Watch live" (Matchday Live) instead of "Listen live". The "Order food to your seat" button is hidden while MatchDay Kitchen is "Opening soon".

## 2026-11-08: Staff stay signed in for at least 2 hours

**Who it affects:** all staff. **Staff need to:** nothing.
- Website admin, the Squad & staff data portal and MatchDay Kitchen now sign you out only after 2 hours without activity (were 30 minutes, 60 minutes and 20 minutes). The Media Centre already was 2 hours; Gate Control stays 24 hours.
- Squad portal links opened from WhatsApp or email keep you signed in.

## 2026-11-08: Watch Live: the Lobi Stars Facebook page and YouTube channel

**Who it affects:** fans. **Staff need to:** nothing.
- "Watch on Facebook" on Matchday Live and the Watch page now opens the official Lobi Stars page (facebook.com/LobiStars) instead of the Aeson Football Podcast page.
- "Watch on YouTube" now opens the official Lobi Stars channel (youtube.com/@lobistarsfootballclub4809) instead of the Aeson Football Podcast channel. A match's own Facebook live link, when set in Live Match Control, still comes first.

## 2026-11-08: Predict & Win sponsor: Prime Beverages & Logistics Ltd

**Who it affects:** fans, Super Admins. **Staff need to:** optionally upload the sponsor's logo.
- The Predict & Win page, the Predict tab in Matchday Live and each result now show "Predict & Win, sponsored by Prime Beverages & Logistics Ltd".
- New admin page **Admin → Matchday → Predict & Win Sponsor** (Super Admins): logo or photo upload, display name, sponsor line and a Show switch. With no picture, only the name shows. Changes are logged.
- The Man of the Match and Predict & Win sponsor pages now share one editor (settings records motm_sponsor and predict_sponsor).

## 2026-11-08: Man of the Match: accounts made any time before kick-off count

**Who it affects:** fans. **Staff need to:** nothing.
- Fans can create an account any time before the game starts and their Man of the Match vote counts (was: 24 hours before). Only accounts created after kick-off are held. Predict & Win already allowed this (predictions close at kick-off, or 4:00 pm if no kick-off time is set).
- Rules page: voting "closes at 5:50 pm, about 5 minutes before the end of the match", matching the Man of the Match page.

## 2026-11-08: Predict & Win 4:00 pm fallback; MOTM wording; terms no longer marked DRAFT

**Who it affects:** fans. **Staff need to:** nothing.
- Predict & Win closes at kick-off; if a match has no kick-off time set (saved as midnight), kick-off is taken as 4:00 pm Nigerian time. Man of the Match voting uses the same rule.
- Man of the Match page and rules: "Pick your player: choose one Lobi Stars player that is performing the most on the field"; "The Man of the Match is announced 5 minutes to the end of the match"; voting "closes at 10 minutes to full time"; the top 3 votes and percentages are shown at 5:50 pm.
- The Predict & Win terms no longer show the DRAFT notice (and can now appear in search results).

## 2026-11-08: Man of the Match: automatic announcement, top 3, sponsor

**Who it affects:** fans, matchday staff, Super Admins. **Staff need to:** record substitutions in the Live timeline.
- At 5:50pm (kick-off + 110 minutes) the Man of the Match is announced automatically on /man-of-the-match/: photo (from the squad list) or name with the club badge, message, how the top 3 were voted, total fans, and this season's winners.
- Votes count only from verified accounts made 24 hours or more before kick-off; substitutes count from the time they come on; level on votes goes to whoever got there first.
- New admin page **Man of the Match Sponsor** (Super Admins): Mr. Moses Orkuma's photo, name, line and a Show switch.
- New: GET /api/motm/current.json and POST /api/motm/vote (Matchday Live uses them). Checks: npm run test:motm, npm run check:motm:live.

## 2026-11-08: MatchDay Kitchen "Opening soon"; no commentary for Lobi Stars v Bichi First

**Who it affects:** fans, kitchen staff, commentary team. **Staff need to:** nothing.
- MatchDay Kitchen isn't taking orders yet: fans see **MatchDay Kitchen is opening soon** on the kitchen and food pages and can look at the menu. The "Kitchen is open" bar and kitchen alerts to fans are off. Staff can still use MatchDay Kitchen to prepare. To open it, the website team sets `KITCHEN_OPENING_SOON` to false in functions/api/_lib/launchFlags.js and redeploys.
- Live commentary is switched off for Lobi Stars FC v Bichi First FC (8 November): "Live commentary available for this match" is unticked in Match Tickets & Settings.

## 2026-11-08: Ropajo partner page: signing-day photos

**Who it affects:** everyone. **Staff need to:** nothing.
- The "See us together" section on the Ropajo page now shows 5 photos from the partnership signing and the new Ropajo training kits, under the title "Lobi Stars FC and Ropajo Hotels Seal the Partnership". No captions are shown.
- To change them: edit `gallery` and `galleryTitle` in the Ropajo partner file (photos in public/images/ropajo/).

## 2026-11-08: Media Centre: stay signed in for 2 hours

**Who it affects:** Media Centre users and approvers. **Staff need to:** nothing.
- You're only signed out after 2 hours without activity (was 30 minutes), so approving no longer asks you to sign in again.
- Media Centre links opened from WhatsApp, email or Telegram keep you signed in, and open the sign-in page instead of an error if you are signed out.

## 2026-11-08: Predict & Win: everyone with the exact score shown; final-score reminder

**Who it affects:** fans, Super Admins. **Staff need to:** enter the final score after each home game (End Match).
- After the final score is entered, fans see the winner and everyone who predicted the exact score, in order, with the exact time. The first one wins.
- If no final score is entered by 1 hour 55 minutes after kick-off (5:55pm), Super Admins get a red, blinking, beeping alert on every admin page until it is entered or dismissed.

## 2026-11-08: Man of the Match: automatic fixed times, players on the field only

**Who it affects:** fans, matchday staff. **Staff need to:** add substitutions for players coming on.
- Voting opens by itself at the scheduled kick-off and closes 1 hour 50 minutes later (4:00pm to 5:50pm for a 4pm kick-off), whatever happens in the match. Fans see the result 5 minutes after it closes.
- Fans can only vote for players on the field: the starting XI, and a substitute once a substitution brings them on.
- The Media Centre line-up feeds voting from kick-off (even as a draft) and fills an empty squad in Live Match Control. Nothing is shown before kick-off.

## 2026-11-07: MatchDay Kitchen: choose your own login code

**Who it affects:** kitchen staff, supervisors, Super Admins. **Staff need to:** nothing (optional).
- Staff can choose their own 8-number login code under **My login code** on the home page.
- Whoever adds staff, or edits an account, can type a chosen code instead of getting a random one.
- Easy codes (repeats, counting, birthdays) are refused.

## 2026-11-07: Partner order: House 43 after Msendo

**Who it affects:** everyone. **Staff need to:** nothing.
- House 43 now shows between Msendo Table Water and Aeson Sports Management in the footer, and after Msendo on the partners pages.

## 2026-11-07: Footer: no Principal Partner

**Who it affects:** everyone. **Staff need to:** nothing.
- Zeva and the "Principal Partner" block are no longer in the footer; the other partner logos stay.
- Less empty space between the footer links, the partners and the bottom line.

## 2026-11-07: News stories: wider text, shorter headlines

**Who it affects:** fans reading news. **Staff need to:** nothing.
- A story's text is now as wide as its cover picture, and justified.
- Headlines are smaller and never take more than two lines: a long one shrinks to fit.

## 2026-11-07: MatchDay Kitchen: the "runner" role is now called "Delivery"

**Who it affects:** kitchen staff and fans. **Staff need to:** nothing.
- The staff role "Delivery / runner" is now just **Delivery**. Screens say "Delivery: <name>" and "Change delivery person".
- Fans are told to give their delivery code to "our delivery staff".

## 2026-11-07: MatchDay Kitchen: saved sales reports

**Who it affects:** kitchen supervisors and Super Admins. **Staff need to:** nothing: reports save by themselves.
- A sales report now saves by itself 4 hours after kick-off of each home match: total sales, orders and items sold, online and WhatsApp payments shown apart, every item ranked from most sold, and a pie chart.
- **Download report** in Word or PDF.
- Tick any reports, such as 1, 4 and 7, to combine them into one report.
- Reports are kept. A Super Admin sees **Delete** only from a year after a report's date, and nothing is deleted by itself.

## 2026-11-07: MatchDay Kitchen order workflow, Phase 3

**Who it affects:** kitchen staff, supervisors, Super Admins and fans ordering food. **Nothing changes until the club uses it:** zones are optional.
- **Delivery zones:** group stands into zones, and runners get only their zone's ready orders. Overdue orders still go to every runner on duty.
- **Take all:** a runner can take several ready orders for one stand in one tap.
- **Kitchen tickets:** a printable ticket for each order, with no prices or phone number.
- **Customer ratings:** fans score food, speed and service after delivery.
- **Reports:** a new page with match-day figures, time at each step, best sellers, reasons for rejections and cancellations, staff performance and ratings, all with CSV.
- **Test alerts:** one press sends a test to every device and shows who it reached.
- **Weak connections:** the app retries by itself without doing an action twice.

## 2026-11-06: MatchDay Kitchen order workflow, Phase 2

**Who it affects:** all kitchen staff, and fans ordering food. **Staff need to:** press **Start shift** whenever a supervisor has started the match-day shift, and runners ask fans for their delivery code.
- **Match-day shift:** while it runs, only people clocked in hear alerts. If nobody starts it, everyone in the role hears them.
- **Escalation:** orders left too long at a step alert the right people once. Each venue can set its own times.
- **Runners take orders:** two runners can't take the same order, and only the runner or a supervisor finishes it. A supervisor can change the runner.
- **Delivery code:** fans get a 4-digit code, and runners type it to confirm delivery. A supervisor can confirm without it, and that is recorded.
- **Kick-off and half-time orders** stay quiet until 30 minutes before they are due.
- **Pause and capacity:** **Pause new orders**, or stop by itself at a set number of open orders, with a message for fans.
- **Sold-out per venue:** a dish can be off at one venue and on at another.
- **Refunds:** a new page. Refunds can now be sent through Paystack from the kitchen; above ₦20,000 they need a Super Admin.
- **Backup alerts:** a message to supervisors when nobody opens a new order after 60 seconds. Built, but it needs Meta or Termii connected, and a phone number on the supervisor's account.

## 2026-11-06: MatchDay Kitchen order workflow, Phase 1

**Who it affects:** all kitchen staff, Super Admins and fans ordering food. **Staff need to:** add any runners as the new **Delivery / runner** role, and Super Admins now need their two-step code to sign in to the kitchen.
- **Order steps:** Confirm order, Start cooking, **Food ready** (new), Take for delivery, Delivered. Orders only move forward. New side steps: **Rejected**, and **Delivery failed** (a supervisor then tries again or cancels).
- **Reasons:** rejecting or cancelling now needs a reason. A paid order that is rejected or cancelled goes on a refund list. The refund itself is still done by hand in Paystack.
- **Who does what:** only supervisors and Super Admins confirm, reject and cancel. The "Who can cancel" setting is gone, so order handlers can no longer cancel. Cooks start cooking and mark food ready, and can flag **Something is missing**. Runners take and deliver.
- **What each person sees:** cooks and runners no longer see totals, payment details or sales figures. The kitchen screen shows each role its own orders.
- **Alerts by role:** new orders ring for supervisors and Super Admins, start-cooking for cooks, ready for runners. Cooks no longer hear new unconfirmed orders.
- **Super Admin alerts:** Everything, Urgent only or Off, in Staff accounts. You can't switch off if that would leave nobody alerted. Nobody else can mute.
- **Fans:** the tracking page shows Ready, and the reason and refund note if an order isn't accepted. Emails go out when an order is accepted, on its way or rejected. No WhatsApp message goes out on rejection.
- **Automatic WhatsApp updates** are built but switched off until a Meta account is connected.
- **Venues:** the site can now hold more than one venue; the existing one is the first. Everything is recorded with who, when and before and after.

## 2026-11-06: MatchDay Kitchen: three fixes from the error check

**Who it affects:** kitchen staff.
- **Food orders** search: searching by order number or name now finds the order on any day, not only the selected date.
- An online order that was never paid no longer says "Paid online" on its page.
- The "Waiting" time no longer shows on delivered, cancelled or expired orders.
- The kitchen poster page now fits a phone screen. Printing it is unchanged.

## 2026-11-06: One WhatsApp number for kitchen orders and replies; no message on rejection

**Who it affects:** all kitchen staff and website admins handling food orders. **A Super Admin needs to:** approve the kitchen's WhatsApp device (HANDOVER-TODO A4e). Until then, nobody can reply from MatchDay Kitchen.
- Rejecting an order no longer opens WhatsApp or prepares a message.
- All food orders go to 0708 009 4985. The number is fixed: it is no longer a setting.
- Reply buttons and fans' numbers in WhatsApp links now appear only on a device a Super Admin has approved. Every other device, including supervisors' phones and the website admin, sees the orders only.
- The payment message now names the number, so receipts go to the right place.

## 2026-11-05: Kitchen alerts blink red; only supervisors confirm orders; start-cooking alarm

**Who it affects:** all kitchen staff. **Staff need to:** have a supervisor or Super Admin on duty whenever ordering is open.
- Every alert now blinks red, in the top bar and on the button or tab of the page it comes from.
- Only supervisors and Super Admins can confirm or reject an order, or record a WhatsApp payment and see its evidence. Other staff see the orders and hear the alarm. "Accept order" is now **Confirm order**, with **Reject order** beside it.
- An order keeps beeping until it is confirmed or rejected.
- New: once an order is confirmed and paid, **🍳 Start cooking** beeps until someone presses Start cooking, and devices with order alerts on are told. A WhatsApp order confirmed but not paid stays quiet until the payment is recorded.
- The website admin's own screens and the Telegram Accept button are unchanged.

## 2026-11-05: WhatsApp food orders: fans are told how to pay straight away

**Who it affects:** fans ordering on WhatsApp, kitchen order handlers.
- The account is now set: Aeson Sports Management Limited, Fidelity Bank: 4011459917 (change it in Ordering settings).
- How to pay is added to the fan's own WhatsApp order message, shown on their order screen and emailed if they gave an email.
- **Confirm order** on the Live order board opens the fan's chat with the new message ready: "Hi {name}, this is MatchDay Kitchen. We have received your food order…". Staff press send.

## 2026-11-05: Kitchen staff are alerted about new WhatsApp orders

**Who it affects:** all kitchen staff. **Staff need to:** press **Turn on order alerts** once on each device.
- A new WhatsApp order used to make no sound in MatchDay Kitchen, because the alarm only covered paid orders. It now shows a green bar and rings every 10 seconds until someone confirms it or records the payment.
- **Confirm order** is now on the WhatsApp order's card on the Live order board.
- New: **Turn on order alerts** on the Home screen gives a phone or tablet alerts for new orders even when the app is closed. Until now only devices set up on the old admin Kitchen Screen could get these.
- Signing out with the button, being switched off or getting a new login code stops alerts on that person's devices. The 20-minute idle sign-out does not.
- The food order form now asks for the fan's **WhatsApp number** instead of "Phone", so staff can reach them there.

## 2026-11-05: MatchDay Kitchen can have its own Paystack account

**Who it affects:** the website manager and whoever handles the kitchen's money. Fans see no change.
- Food payments can now go to a separate Paystack business, with the kitchen's own bank account, reports and refunds. Tickets, membership and shirts stay on the main account.
- **Nothing changes until the club adds the kitchen's key** (`PAYSTACK_KITCHEN_SECRET_KEY`, HANDOVER-TODO A4b). Until then food payments use the main account.
- The kitchen has its own webhook address, which can only confirm food orders. Orders in progress at the moment of the switch still confirm.
- Website Health has a new check under Payments, and adding or changing the kitchen's key sends a security alert.

## 2026-11-05: WhatsApp food orders: record the payment with evidence

**Who it affects:** kitchen order handlers and supervisors, fans ordering on WhatsApp.
- **Record payment** on the Live order board and on the order's page: upload the fan's receipt (photo, screenshot or PDF), check the amount, press **Mark order paid**, then **Tell the fan on WhatsApp**.
- The order then goes on exactly as if paid online: kitchen alarm, kitchen screen, stock, rewards, tracking and email. Until now, a WhatsApp order marked paid skipped the kitchen alarm, rewards and email; that is fixed for the website admin's **Payment received** button too.
- Evidence is required, kept with the order and open only to order handlers, supervisors and Super Admins. Cooks can't record payments. A receipt already used on another order is refused unless a supervisor allows it.
- A fan who paid after the order ran out of time can still be recorded (marked as a late payment).

## 2026-11-05: MatchDay Kitchen: drink offer, half-time reminder, delivery by stand, food report

**Who it affects:** fans ordering food, kitchen staff and runners, management.
- **Add a drink?** The cart offers one drink when a fan has food but no drink or combo. 18+ drinks are never offered.
- **Half-time reminder:** about 30 minutes into a home match, while ordering is open, a phone alert to fans with alerts on, once per match, and matching words on the website's MatchDay Kitchen bar. There is a new alert choice for fans, and an off switch in Admin › Fan alerts.
- **Delivery by stand:** a new kitchen page for runners: orders on the way grouped by stand, in seat order, with **Delivered** and **Mark all delivered**.
- **Match-day food report:** emailed once, 4 hours after kick-off (Staff accounts › Match-day food report: addresses, Preview today, Send now). No customer details.

## 2026-11-05: Food menu: rename any dish

**Who it affects:** kitchen supervisors, Super Admins, fans.
- Every dish now has a name box and **Save name**, on **lobistarsfc.com/kitchen** (Manage the menu) and in MatchDay Kitchen › **Menu and prices**. Supervisors and Super Admins only.
- Fans see the new name when their menu next refreshes (within a minute). Orders already placed keep the name they were placed with. Each rename is recorded in the activity log.

## 2026-11-05: Food menu: add, delete and change prices from the menu itself

**Who it affects:** kitchen supervisors, Super Admins.
- On **lobistarsfc.com/kitchen**, a supervisor or Super Admin signed in to MatchDay Kitchen on that device sees **Manage the menu**, **+ Add menu item**, a price box and **Delete** on each item. Fans never see them.
- The same options are on MatchDay Kitchen › **Menu and prices**.
- In the kitchen area, only supervisors and Super Admins can change prices, add dishes or delete dishes. **Who can change prices** was removed from Settings. A price must be above ₦0.

## 2026-11-05: Food: an ON / OFF switch on every item, Ready / Not ready for fans

**Who it affects:** kitchen staff, supervisors, fans ordering food.
- MatchDay Kitchen › **Menu and prices**: every item has a green **ON** / grey **OFF** switch (replaces Mark sold out / Back on). Anyone in the kitchen can use it.
- Fans see a green **Ready** tag on items that are ON, and **Not ready** on items that are OFF (they can't be added or ordered). An item whose stock count runs out still says **Sold out**.
- Supervisors and Super Admins also have **Turn all ON** and **Turn all OFF**.
- The website admin's sold-out switch now says **Off (not ready)**. It is the same setting.

## 2026-11-05: MatchDay Kitchen: buttons to open and close food ordering

**Who it affects:** kitchen supervisors, Super Admins, kitchen staff.
- The MatchDay Kitchen home screen shows whether food ordering is open or closed for fans, and everyone in the kitchen can see it.
- Kitchen supervisors and Super Admins have **Open ordering**, **Close ordering** and **Automatic** buttons. Each asks for confirmation and is recorded in the activity log.

## 2026-11-05: MatchDay Kitchen: login codes for staff; supervisors get the back end

**Who it affects:** kitchen staff, kitchen supervisors, Super Admins.
- Kitchen staff now sign in with a personal **8-number login code**: no email, Staff ID or password to type. It is shown once when made, with **Send on WhatsApp** and **Copy**, and works until a new one is given.
- **Add staff** only asks for a name and role; the website makes the Staff ID and the code.
- **Kitchen supervisors** now have the kitchen's back end: everyone's activity and the CSV, **Staff accounts** (add and manage cooks and pass staff, give new codes) and **Settings**. Only a Super Admin adds or changes a supervisor. Supervisors still cannot open the website admin.
- Super Admins still use their website email and password (a link on the sign-in page).

## 2026-11-04: House 43 page: Lobi colours on the table card, menu and photos

- 5 Nov: no full stop after "The Perfect Line-Up"; on phones both heading lines are centred.

- Later still: the menu heading is two lines on every screen ("The Perfect
  Line-Up." then "Four Plates, One Winning Menu" in red, no dash), and the House 43
  logo section at the bottom is a white band from edge to edge of the page.

- Later: the table card is milk white (red "Reserved" pill, red "for the", navy
  "Pride of Benue", red "43" with a blue shadow, blue and navy bands, gold edge);
  both logos the same size, filling their plates; on phones the heading reads
  "The Perfect Line-Up." with "Four Plates, One Winning Menu" on one line below,
  and the House 43 card at the bottom runs edge to edge.

- The "Reserved for the Pride of Benue" table card is now in Lobi Stars colours:
  red with fine stripes, a royal-blue top band with three gold stars, a gold
  edge, ticket notches, a white "43" with a blue shadow between two gold stars,
  a navy footer and a blue card behind it (also on the share picture).
- The two logos are the same size on their plates.
- Phones and tablets: "Official Hospitality Partner" is centred and the
  paragraph under it is justified.
- The Abuja & Jos map has no white square around it.
- The menu is now "The Perfect Line-Up — Four Plates, One Winning Menu".
- "Behind the scenes" now shows two players relaxing by a hotel pool at sunset
  (instead of the kitchen).

## 2026-11-04: Header without Zeva; Prime Beverages; House 43 "table for two"

- The Principal Partner (Zeva) is no longer shown in the site header. To bring it
  back: `SHOW_PRINCIPAL = true` in src/components/SiteHeader.astro.
- Prime Beverages is now the **Official Beverage Distribution Partner**: "Stocked,
  delivered, dependable. Prime Beverages is the Official Beverage Distribution
  Partner of Lobi Stars FC."
- House 43 page and share picture: both blue logos keep their own shape and
  colour, each on a white dinner plate with a gold rim, a gold "&" coin between
  them and a fork and knife either side (a table for two).

## 2026-11-04: Partners page tidied

- House 43 page on phones: the two logos, "Lobi Stars FC & House 43" and the
  big "HOUSE 43" are centred (the rest stays as it was). The "LOBI STARS" name
  on the unveiling shirt picture now fits on the shirt.

- /partners/ no longer shows the Principal Partner (Zeva) or Official Kit Partner
  (Play) sections, or "Why partner with Lobi Stars" and its four cards. Zeva and
  Play stay partners everywhere else (header, footer, their own pages).
- Official Club Partners now sit in two even rows of three: Novus MFB, Ropajo
  Hotels, House 43; Prime Beverages, Msendo Table Water and Aeson Sports
  Management (Official Media & Broadcast Partner) on the same row.
- House 43 shows its house mark without the white card, the same height as the
  other logos.
- Msendo's category is now "Water", so "Official Water Partner" is no longer
  listed as available under Partnership Opportunities.
- A partner page with its own designed share card (public/og/partners-<slug>.jpg)
  keeps it at build time (House 43).

## 2026-11-04: House 43, Official Hospitality Partner

- Later the same day: new hero wording ("Lobi Stars FC’s hospitality home in
  Abuja and Jos…"), no "Official Club Partners" line above it; colour pictures
  for the three highlights (a serving cloche, a map with two pins for Abuja
  and Jos, a coffee cup and a cocktail); the menu is now "The Matchday Menu —
  Picked Like a Starting XI" with new wording.
- The four "Together" tiles now show colourful drawn scenes (the squad at a
  long table, the stadium under floodlights, a shirt unveiling on stage, the
  kitchen) until real photos arrive.

- **House 43** (https://www.house43.org/) added as an Official Club Partner,
  right after Ropajo Hotels on /partners/.
- New page **/partners/house-43/**: dark hero with the two logos and a
  "reserved table card", three highlights, **The Matchday Menu** (a team sheet
  of four House 43 dishes), **Together** (photo tiles, "Photos coming soon"
  until photos arrive) and a closing partner card; its own link-card picture
  for sharing.
- The House 43 logo is on the card, the page (a cream version on the dark
  hero) and the link-card picture. See HANDOVER-TODO P4 for photos.

## 2026-11-04: Lobi Gate Control: running the gates like a professional stadium

Admin › Commerce › Lobi Gate Control and the scanner app now have:
- **Gates open / closed:** automatic (a set time before kick-off) or by hand;
  stewards can't check anyone in while the gates are closed (a Gate Supervisor
  can make an exception, recorded).
- **Scanner readiness:** a Ready? column (camera, offline list, gate, battery,
  screen awake) and a count of scanners ready; the phone shows what to fix.
- **Screen kept awake** while the app is open.
- **Stand capacity:** stand sizes, live bars, a message at 90% and when full,
  then STAND FULL for that stand.
- **Queue speed** per gate (fans a minute, seconds per fan, SLOW warning).
- **Banned list:** by ticket, email or phone; DO NOT ADMIT at every gate and an
  incident for the supervisors.
- **Message one scanner** (or one gate, or every gate) from the admin.
- **Battery** of each Android scanner on the admin page.
- **Practice mode** with printable practice tickets: nothing checked in or
  counted.
- **Match-day report** emailed to management after the gates close, with the
  CSV of every scan; preview and send now.
- **Staff & media passes** (new page): QR passes with zones for players'
  guests, staff, officials, stewards, security, medical, VIP guests and
  contractors, printed as ID cards; Media Centre accreditation cards scan at
  the gates too.

## 2026-11-04: Lobi Gate Control: stewards at one gate, supervisors at all gates

- A **Ticket Steward** works at one gate. Set it when adding the scanner, or
  change it any time in the scanners list (Admin › Commerce › Lobi Gate
  Control). A steward given a gate cannot change it on the phone; **They
  choose** lets them pick.
- A **Gate Supervisor** has access to **all gates**: no gate to choose, never
  shown WRONG GATE, sees every gate's messages; the phone shows **All gates**.
- The role can also be changed in the scanners list; the phone picks it up
  within seconds.

## 2026-11-04: Lobi Gate Control: scanners with one-time passcodes, live in the admin

- Gate Control is now **Lobi Gate Control** (new logo, app name, and the link
  lobistarsfc.com/lobi-gate-control).
- No more email / Staff ID and password: each phone or laptop is a **scanner**,
  added in **Admin › Commerce › Lobi Gate Control (scanners)** with a one-time
  8-number passcode (Send on WhatsApp / Copy). The phone types it once and the
  scanner stays on until revoked. No sign-out button on the scanner.
- The admin page shows, live every 5 seconds: **scanners active now**, each
  scanner's status, gate, phone type, checked in / refused today and last
  scan, every scan at every gate, the watch list, and gates and stands.
  **Revoke** stops a scanner at once; **New passcode** moves it to a new phone
  or switches it back on.
- The old Staff accounts in Gate Control are no longer used.

## 2026-11-04: Gate Control stays signed in for 24 hours

- A Gate Control sign-in now lasts 24 hours on that phone or computer, with no
  sign-out for being idle (it was 75 minutes idle / 14 hours), so stewards are
  not asked to sign in again with a queue at the gate. Switching a steward off
  or changing their password still signs them out at once.

## 2026-11-04: Ticket scanners fixed on phones

- The phone camera scanner in Gate Control (and the older /scan page) showed a
  black box on some phones, especially iPhones, so nothing scanned. It now
  uses the phone's camera directly (shown in the page, muted, inline as
  iPhones need) and reads QR codes with the phone's own reader where it has
  one (Android Chrome) or the jsQR reader kept on our website (all phones).
- Torch and camera switch still appear where the phone allows. If the camera
  is blocked, the message says where to allow it (iPhone: Settings › Safari ›
  Camera; Android: the lock next to the address › Permissions › Camera).
- Phones that installed Gate Control as an app get the new scanner the next
  time it opens with a signal.

## 2026-11-03: Free tickets "Click to download"; human check always visible

- Free orders: the button says **Click to download** (no "Pay ₦0 with
  Paystack"), with the note that a copy is sent to the fan's email. After
  booking, the ticket pictures download by themselves (iPhone: one tap).
- The human check (Cloudflare Turnstile) on /tickets is now always visible
  (it usually ticks itself), and the form waits for it for a few seconds
  instead of saying "Please complete the human check" straight away.

## 2026-11-03: Ticket discounts in naira; download and email buttons; free stand banner

- Admin › Match Tickets: a **Discount ₦** box for each stand of each match
  (and in "Apply to all"). Fans pay the price minus the discount and see the
  old price crossed out with "Save ₦…". It must be less than the price.
- The tickets screen after booking has **Download to my phone** (every ticket
  saved as a picture to the phone's photos / gallery; the PDF is a small link
  underneath) and **Email my tickets** (sent again to the email on the
  order only).
- The /tickets banner now names the free stand: "Free Popular Stand tickets
  are open now".

## 2026-11-03: Free stands and "Opening soon" for match tickets

- Admin › Match Tickets: each stand of each home match is **Paid**, **Free**
  or **Opening soon** ("Apply to all" can set it for every home match).
- **Free** stands: fans book online as usual (name, email, phone) and press
  **Get my free tickets**. No payment: the tickets are issued at once, shown
  to download, emailed (PDF, "Free ticket"), and scan at the gate as normal.
  At most "Most per order" free tickets per person (email or phone) per match.
- **Opening soon** stands show but can't be booked.
- While online payment is paused, Free stands stay open and paid stands show
  "Opening soon"; the /tickets banner says "Free tickets are open now".
- Homepage, fixtures and match pages say **Get free ticket** when the
  cheapest open stand is free.

## 2026-11-03: Ropajo page: colour highlight cards

- The three highlights (Official hotel, Club guests, Shared standards) are now
  colour cards: Lobi red, sunset gold and palm green, each with a white icon
  badge and a faint palm frond. Side by side on laptops, one under the other
  on phones.

## 2026-11-03: Ropajo page wording

- The line under the title now reads "Where Lobi Stars FC welcomes its
  distinguished guests. The Official Hotel Partner of the Pride of Benue."
- No "×" between Lobi Stars FC and Ropajo anywhere: the key card and the
  Together heading use "&".

## 2026-11-03: Ropajo partner page redesigned (Lobi Stars off-white, resort style)

- Back to the Lobi Stars off-white and red, with a resort touch: warm sun glow
  and palm fronds.
- The two logos now sit on a co-branded **hotel room key card** (Lobi Stars
  badge and Ropajo logo, gold chip, red and gold stripe) instead of two circles.
- Hotel name and the red "Official Hotel Partner" label are centred on phones
  and tablets.
- Far fewer words: one line, three short highlights (Official hotel, Club
  guests, Shared standards), then **Together: Lobi Stars & Ropajo**, a photo
  space for joint activities. Until photos arrive it shows four designed
  panels marked "Photos coming soon". Photos are added in the Ropajo partner
  file (`gallery`), or sent to the website manager.
- A one-line note about Ropajo with a link to ropajo.com closes the page.

## 2026-11-03: Gate Control: offline mode, app, wrong gate, messages, incidents, watch list, report

Free additions based on how large stadiums run their gates:
- **Offline mode:** each phone keeps today's ticket list (no phone numbers or
  emails) and carries on scanning when the mobile data drops; offline
  check-ins are sent when the signal returns, and anyone let in twice is
  flagged as a **double entry**.
- **Install as an app:** Gate Control can be added to the home screen and
  opens without a signal.
- **Wrong gate:** Super Admins set which stands each gate is for; other
  tickets are sent to the right gate (with "Admit here anyway").
- **Supervisor messages** to every steward's screen, or to one gate.
- **Incident log** (medical, lost child, crowding, aggression, fan removed,
  fake tickets / tout, lost property, safety hazard, other); supervisors close
  them.
- **Watch list** on Today: bursts of fake tickets at a gate, double entries,
  tickets tried more than once.
- **Torch and camera switch**, **my last scans**, and an **end-of-day report
  (CSV)** for supervisors.

## 2026-11-03: Gate Control: counts per steward and gate, charts, wireless scanners

- **Scan screen:** three live numbers at the top: **You today**, **your gate**
  and **All gates** (fans checked in today, counted on the server so every
  phone agrees).
- **Today:** "Together today" total; bar charts of fans checked in **by each
  steward** (ranked, "You" marked) and **by each gate**; a **check-ins through
  the day** chart (15-minute steps, busiest time).
- **Wireless / USB barcode scanners** on a laptop or tablet: just scan, nothing
  to tap. Gate Control tells a scanner from a person typing by its speed,
  shows "Scanner connected", clears a green result after 2.5 seconds, and
  records the scan as "scanner". Phones and laptops can be used together.

## 2026-11-03: Gate Control: the ticket stewards' area (/gate-control)

- **New:** lobistarsfc.com/gate-control, a separate area for matchday ticket
  stewards (like MatchDay Kitchen and the Media Centre). Stewards have their
  own Staff ID and password and never get into the website admin. Roles:
  **Ticket Steward** and **Gate Supervisor**; Super Admins sign in with their
  website email and add the stewards and the list of gates.
- Each person chooses their gate. **Scan ticket** opens the phone camera; a
  ticket that won't scan can be typed. The answer fills the screen with a
  sound: ADMIT / ADMIT CHILD, ALREADY USED (when, which gate, by whom), FAKE
  TICKET, NOT A LOBI STARS TICKET, WRONG MATCH, CANCELLED, NOT PAID, or CHECK
  THE NUMBER. It shows the buyer, stand, adult or child, price paid, when and
  where it was bought, the order and part of the phone and email.
- Any number of phones can scan at once; a ticket is checked in once only.
  **Look up only** shows a ticket without checking it in. Gate Supervisors can
  **re-admit** a fan who stepped out, with a reason. **Today** shows check-ins
  per stand and gate, refusals, fake attempts and who is on duty, live.
  Everything is recorded in an activity log that cannot be changed.
- The camera scanner is kept on our own website (no outside scripts), and only
  this page may use the camera.
- **Fixed:** the old gate scanner (lobistarsfc.com/scan) had a coding mistake
  that stopped its page script from running; it now works and points
  stewards to Gate Control.
- Admin › Commerce has a new **Gate Control (ticket stewards)** link.
- To do: HANDOVER-TODO T1–T3 (add the stewards, name the gates, a practice run).

## 2026-11-03: Ropajo partner page: Lobi Stars and Ropajo styles blended

- The page now mixes both brands: Lobi Stars red and gold, Bebas Neue and
  Barlow (the club's fonts) with Ropajo's espresso brown, cream, burgundy and
  serif headings. A red-gold-burgundy stripe runs between the sections, the
  "Official Hotel Partner" title sits on a Lobi red label, the buttons are in
  club red and the cards use red, gold and burgundy.
- The "x" between the logos was replaced by two round crests (Lobi Stars with a
  red and gold ring, Ropajo with a cream and burgundy ring) joined by a
  red-to-cream line, and "Lobi Stars FC / Ropajo Hotels" underneath. (A
  handshake emblem on the line was tried and removed the same day.)

## 2026-11-03: Ropajo partner page: new wording, no website photos

- The Ropajo page text was rewritten: Ropajo is presented as the club's chosen
  hotel for its distinguished guests (dignitaries, partners, invited officials
  and delegations). The three cards are now Official Hotel Partner, Hosting
  distinguished guests and Shared standards. Makurdi and Lobi Quarters are no
  longer mentioned on the page.
- The photos taken from ropajo.com were removed. Until the club's own photos
  arrive, three designed panels (Rooms & Suites, Fine Dining, Leisure) in
  Ropajo's colours fill the picture spaces.

## 2026-11-03: Ropajo partner page redesigned as a partnership page

- /partners/ropajo/ now follows the same layout as the other partner pages
  (logo, tier, name, official title, description, Visit website button) and is
  about the partnership: the Lobi Stars badge beside the Ropajo logo, a "The
  partnership" section (Official Hotel Partner, Rooted in Lobi Quarters, A base
  for visiting fans) and a short "About our partner" note with three photos
  and a link to ropajo.com. It keeps a touch of Ropajo's style (espresso brown,
  cream, their serif headings) next to the club's own fonts. The hotel-style
  sections, phone numbers and email were taken off.
- The partnership text is in the Ropajo partner file; send the website
  manager what the club and Ropajo are doing together to fill it in.

## 2026-11-03: Partners page: new "Why partner with Lobi Stars" design

- The four reasons to partner on /partners now each have their own club colour
  (red, gold, navy and green), an icon, a large number and clearer text, with
  a short line under the heading. The text still comes from Admin › Partners
  (Why partner), so editing it there works as before; a new reason gets the
  next colour and a star icon.

## 2026-11-03: Ropajo Hotels joins as Official Hotel Partner; three partners removed

- **Ropajo Hotels & Apartments** (Lobi Quarters, Makurdi) is now the
  **Official Hotel Partner**, listed with the Official Club Partners (second,
  after Novus MFB). Its logo links to https://ropajo.com/ everywhere it shows:
  homepage, footer, /partners and its own page.
- **Its own page, /partners/ropajo/, is designed in Ropajo's brand style** so it
  flows with ropajo.com: espresso brown and cream with a deep burgundy accent,
  their serif font (Abhaya Libre, hosted on our site), spaced capitals,
  outlined buttons and large photos of the rooms, pool, restaurant and food
  (taken from ropajo.com). It has Book your stay buttons, the address with a
  Google Maps link, their phone numbers and email, and a note for fans coming
  to Makurdi for a home match. The logo shows in cream on their brown, as on
  their own website.
- **Removed as partners:** Benue Links (Transport), Jumia (E-commerce) and BIPC
  (Institutional Partner). They are switched off (Active unticked), not
  deleted, so any of them can be brought back by ticking Active again. Their
  old pages now go to /partners. Transport and E-commerce are now listed as open
  categories for new sponsors.
- **Shop:** the note "Official sales are powered by Jumia Nigeria" was taken
  off the Club Shop. The Shop on Jumia buttons on products still work for now
  (see HANDOVER-TODO D1).

## 2026-11-03: Live Ticket Sales dashboard

**Who it affects:** admins (Commerce).
- New page **Commerce › Ticket Sales (live)**, updated every 15 seconds:
  - money raised online, tickets sold, people who paid, and checkouts paid vs
    started;
  - a ring chart of VIP Sitting, Grand Stand and Popular Stand (tickets, %
    and money);
  - money by match, and a table for every home match with totals;
  - where buyers came from, where they are, their device and sales by day;
  - the latest purchases.
- From now on every ticket order records where the buyer came from:
  - the link's tracking tag or the outside site, remembered for 30 days on
    their phone;
  - their city and state (from their connection);
  - their device.

  Older orders show "Before tracking".

## 2026-11-03: "Pause all online ticket sales" switch

**Who it affects:** fans buying tickets, admins.
- **Commerce › Match Tickets** has one switch to pause online ticket sales for
  every home match, with a message for fans. The default is "Online tickets
  open soon. We're getting online payment ready…".
- **While paused:**
  - the tickets page shows a banner with the message;
  - fixtures say "Tickets not on sale yet";
  - checkout is refused with the message.
- **Resume** restores each match's own settings.
- **Paused on 3 Nov 2026** until Paystack is ready (A4).

## 2026-11-03: Ticket categories and prices

**Who it affects:** fans buying tickets, admins.
- Every upcoming home match is priced **VIP Sitting ₦1,500, Grand Stand ₦800,
  Popular Stand ₦400**. Six matches were still at ₦500 / ₦200 / ₦100 and were
  updated. Tickets already sold keep the price that was paid.
- Admin › Match Tickets & Settings now uses the same names as the tickets page:
  VIP Sitting, Grand Stand and Popular Stand (no more "Premium" and "Regular").
- New matches start with these prices filled in.

## 2026-11-03: Delete accreditation applications (Super Admins)

**Who it affects:** Super Admins in the Media Centre.
- Every application in Accreditation › Applications has a **Delete** button
  for Super Admins, for example to remove test applications. It asks first and
  cannot be undone.
- A deleted card's number is not reused, and its QR code shows NOT FOUND.
  Media staff can't delete; they revoke instead.

## 2026-11-03: Cloudflare Workers Paid plan is active

**Who it affects:** everyone.
- The club upgraded to Cloudflare Workers Paid (US$5/month). Checked live:
  requests using 47–71 ms now complete, where the free plan cut them off at
  10 ms.
- The free plan's limits no longer apply:
  - 10 ms of computing per request (the cause of the 2 Nov outage);
  - 5 million database reads a day (the cause of the 22 Oct outage).
- The compressed server build stays: it also makes pages start faster.

## 2026-11-03: Kitchen app: "Awaiting payment" box

**Who it affects:** kitchen staff.
- The kitchen app's live order board shows orders placed but **not paid yet**
  in a separate yellow box, with the fan's name, items, total and how long ago.
  Paid orders move to New by themselves.
- A **Did not pay** list shows payments that failed or ran out of time in the
  last 12 hours.
- Every card has **Chat on WhatsApp**, with a message ready to ask the fan if
  they need help paying.

## 2026-11-03: WhatsApp receipts as a picture (not text)

**Who it affects:** kitchen staff and fans.
- After **Mark delivered**, or from a delivered order's page, the kitchen app
  makes a **receipt picture** (logo, order number, items, total, PAID stamp)
  and sends it in two steps:
  1. Open the fan's WhatsApp chat.
  2. Share the picture into it.

  On laptops the picture is downloaded so it can be dragged into the chat.
- The PDF receipt can still be downloaded. Email receipts already carry the
  PDF.

## 2026-11-02: Easier, faster food ordering for fans; new orders blink red

**Who it affects:** fans ordering food, kitchen staff, the media team (posters).
- **Order ahead:** **At kick-off** or **At half-time**, saved with the time
  the order is due.
  - The kitchen sees a yellow "⏱ HALF-TIME · due …" badge.
  - The late warning starts from the time it is due.
- **Order again:** one tap repeats the fan's last order on that phone.
- **Popular now:** the most ordered dishes at the top of the menu.
- **Fan alerts:** **Tell me when it's on the way** sends a phone notification
  for "cooking now" and "on the way" (or "ready to collect"). The order page
  also chimes when the status changes.
- **Pickup collection numbers** (when pickup points are set): a big number such
  as #0004, and an alert when it is ready.
- **Promotion:**
  - A "MatchDay Kitchen is open" bar on every page on match days.
  - An **Order food to your seat** button in ticket emails.
  - A link on Find my tickets.
  - Printable posters at /kitchen/poster/ (A4 and big screen, with a QR code).
- **New orders blink red** on the kitchen app (kitchen screen and live board)
  and on the admin Live Order Board, until someone accepts or starts them.

## 2026-11-02: MatchDay Kitchen sign-in without the two-step code

**Who it affects:** Super Admins using the kitchen app.
- Super Admins now sign in to MatchDay Kitchen with their **website email and
  password only**. There is no authenticator code.
- A kitchen sign-in opens only the kitchen, never the website admin. The admin
  (/admin) still asks for the two-step code.
- 5 wrong passwords still lock the email for 15 minutes, and the attempt
  limits stay.

## 2026-11-02: MatchDay Kitchen order alarms, accept step, late warning, receipts

**Who it affects:** kitchen staff and fans who order food.
- **Steps:** New → **Accept order** → Received → **Start cooking** → Preparing
  → **Food on the way** → On the way → **Mark delivered** → Delivered.
- **New order alarm:**
  - A loud beep every 3 seconds and a flashing red bar, plus vibration, a
    notification and the tab title.
  - It keeps going until someone taps **Accept order**.
  - It works in every open kitchen app, whatever page is open.
- **Late order warning:** an order not delivered within **5 minutes** of
  payment gets an amber bar and a beep once a minute until delivered. A Super
  Admin can change the 5 minutes in Settings.
- **Receipts on delivery:**
  - The receipt with its PDF is emailed automatically when the fan gave an
    email.
  - **Send receipt on WhatsApp** opens WhatsApp with the receipt written to the
    fan's number (one tap to send). Each send is recorded.

## 2026-11-02: MatchDay Kitchen: "Food on the way" step

**Who it affects:** kitchen staff.
- The kitchen app now uses the same words as the fan's order page:
  New → **Start cooking** → Preparing → **Food on the way** → On the way →
  **Mark delivered** → Delivered.
  - Before, the button said "Mark ready", and the step was called "Ready".
  - Pickup orders say **Ready for pickup** instead.
- Orders on the way now stay on the kitchen screen until someone taps
  **Mark delivered**. Before, they disappeared from it.

## 2026-11-02: Website outage (about 16:00–17:10 Nigerian time) fixed

**Who it affects:** everyone.
- **What happened:** from about 4 pm Nigerian time, every page that runs the
  website's server code showed "Error 1102 – Worker exceeded resource limits":
  - the home page, tickets, food ordering and sign-ins;
  - the MatchDay Kitchen app and the Media Centre.

  Pictures and plain files still loaded.
- **Why:** on Cloudflare's free plan, each request may use only 10 ms of
  computing time. Starting the website's server code (3.2 MB) had grown to
  more than that, so each fresh server failed straight away.
- **Fix (live 17:10):** the server code is now built in a compressed
  ("minified") form (2.2 MB) that starts within the limit. Every build does
  this automatically, including Cloudflare's own builds from GitHub.
- **Still to do:** upgrade to **Workers Paid (US$5/month, HANDOVER A33)**. The
  website keeps growing, and on the free plan this can happen again, for
  example on a busy match day.

## 2026-11-02: MatchDay Kitchen staff app; whole-site phone/tablet/laptop check

**Who it affects:** kitchen staff, fans on phones.
- **MD Kitchen app:** the kitchen staff area
  (lobistarsfc.com/matchday-kitchen) can now be installed as its own app on
  phones, tablets and laptops. It is separate from the Lobi Stars app and only
  opens the kitchen staff area (never the public site or the admin). It has:
  - its own icon;
  - an **Install the Kitchen app** button on the sign-in screen and in the top
    bar (iPhone/iPad: Share › Add to Home Screen);
  - shortcuts on the app icon: Kitchen screen, Live orders, All orders, Menu;
  - a **Fan menu** button that opens the public ordering page in the browser;
  - a "No connection" screen instead of a browser error.

  Fans keep ordering at lobistarsfc.com/kitchen.
- **Whole-site check:** about 100 pages checked on phone, tablet and laptop (on
  the live site and locally).
  - No sideways scrolling, no broken pictures, no header covering content and no
    script errors.
  - **Fixed:** the bare /match-centre/ address (a template) now goes to Fixtures
    instead of showing "Match not found".
  - **Fixed:** tick boxes and round options are at least 22 px on touch screens,
    easier to tap.

## 2026-11-02: Phones: menus no longer float over forms while typing

**Who it affects:** everyone on a phone or tablet.
- On iPhones, opening the keyboard (for example in the newsletter sign-up in
  the footer) made the bottom menu (Home, Matches, News, Shop, More) float in
  the middle of the page, over the form.
- Now, while you type on a phone or tablet:
  - The bottom menu, the MatchDay Kitchen cart bar and the food cart bar are
    hidden.
  - The top header slides away to give more room.
  - Everything comes back when the keyboard closes.
- Laptops are unchanged.
- The automatic layout check (tests/kitchen-layout.test.mjs) now also checks
  this.

## 2026-11-02: New back for the media accreditation card

**Who it affects:** the media team (printing cards) and journalists.
- The back of the card follows the club's design:
  - Holder details: **name, accreditation number, match and special needs**.
    The **phone number and email are no longer printed**.
  - The access zone key.
  - The conditions of use.
  - "If found, please return to" with the club address.
- Cards printed from now on use it (View card / Print all approved cards).
  The front is unchanged.

## 2026-11-02: Review page before approving accreditation; "Settings saved" messages visible

**Who it affects:** the media team and Super Admins.
- **Accreditation (Media Centre):** each new application has a **Review
  application** button. The page shows:
  - the photo;
  - the organisation's ID card (on the page, photo or PDF);
  - every detail and earlier applications.

  Approve, Reject and Ask for more are only there. The website refuses an
  approval or rejection for an application that has not been opened (or has
  changed since).
- **Admin messages:** "Settings saved" (and any error) was hidden under the
  top bar. It now pops up at the bottom of the screen on six pages:
  - Media Centre › Users & settings;
  - Media Centre › Approval Queue;
  - SEO settings;
  - Squad approvals, roles and suggestions.

  The Save settings button also shows "Saving…" and then "Saved ✓".
  WhatsApp channel links with extra text after a "?" are accepted, and an
  error now names the field to check.
- The Accreditation and Press List menu icons now show on every device.

## 2026-11-02: MatchDay Kitchen seat bar fixed for good; interview and accreditation forms redesigned; confirm email

**Who it affects:** fans ordering food, journalists.
- **MatchDay Kitchen (/kitchen):** on phones and tablets, the "Your seat" bar
  and the category tabs now stay right under the site header as it slides
  away and comes back. Before, the menu scrolled through a gap above them.
  - The seat bar is solid, so nothing shows through it.
  - Its height is re-measured whenever it changes.
  - The Section hint is shorter on phones.
  - **To stop it breaking again,** an automatic layout check
    (tests/kitchen-layout.test.mjs) opens the page in a real browser at phone,
    small phone, tablet and desktop sizes. It fails if the bars drift, the
    page scrolls sideways or the order drawer does not fit.
- **Interview request page** (/media/interview-request) redesigned:
  - A dark "studio" header.
  - Quick picks for who to interview.
  - The format chosen with tiles.
  - A how-it-works panel and the media contact.
- **Accreditation form** redesigned:
  - Five numbered sections.
  - Staff / freelance tiles.
  - Upload boxes.
  - A larger send button.
- **Confirm email:** applicants now type their email twice. The form shows
  whether the two match, and the website refuses the application if they
  differ.

## 2026-11-02: Press List and "Send to press list"; share buttons removed

**Who it affects:** the media team and journalists.
- **New: Media Centre › Press List.** It lists every media contact, with:
  - search and filters (media type, role, subscribed, applied for a match);
  - select all, and add, edit, delete, import or export (CSV).
- **Send to press list** sends four kinds of message:
  - a club statement or press release (with its PDF);
  - a matchday accreditation link (with an Apply button for that match);
  - an accreditation notice;
  - a general message.

  It has a preview, a test email and a progress bar. Each person gets their
  own email from media@lobistarsfc.com with a one-click unsubscribe link.
  **Sent messages** keeps a record of every send.
- **The accreditation form** has a new box (unticked) to join the press list.
  Everyone who applied before is on the list as **not subscribed** (they
  never agreed).
- **Press releases** are now emailed automatically only to **subscribed**
  people (before: everyone in the media contacts).
- **The "Share with media houses" button** is removed from the Press Room and
  the accreditation page. The Share button at the top of each page stays.
- **Media contacts** (under Accreditation) is now the Press List.

## 2026-11-02: New media accreditation system, colourful press releases page

**Who it affects:** journalists, the media team, stewards at the gate.
- **Accreditation (Media Centre › Accreditation)** is rebuilt:
  - **Match settings** per home match: opponent and logo, competition,
    matchday, kick-off, venue, card collection time, accept applications on
    or off, the card colour design (5 designs or your own colours), and the
    approving officer's name, title and signature.
  - **Approve** with access zones 1 to 5 (ticked from the role). Numbers run
    LSFC/MED/0020 onwards and are never reused.
  - **Send approval emails (N)** emails everyone approved and not yet
    emailed, once each, from media@lobistarsfc.com.
  - **Print all approved cards** prints 4 × 6 inch cards, front and back, in
    the match's colours.
  - **Revoke** and **Restore** from the Media Centre.
  - The approval letter (PDF) is gone: journalists collect the card at the
    stadium from the collection time.
- **Public form:** new roles (Journalist, Photographer, Camera / Broadcast,
  Radio, Digital / Social Media). The equipment question is removed. The
  thank-you message now gives the email address we will write to.
- **QR check page** moved to lobistarsfc.com/media/verify/… and shows
  APPROVED / EXPIRED / NOT VALID / NOT APPROVED / NOT FOUND. Cards printed
  earlier still work.
- **Press releases page** (/media/press-releases) redesigned in club colours:
  - Newsroom header.
  - Each release is a dated card (red for press releases, blue for
    statements).
  - Sidebar with the media contact and journalist links.
  - Each release has a club letterhead.
- The **share** menus at the top of the accreditation page, the Press Room
  and the homepage media band now open upwards, so the section below no
  longer covers them.
- **Staff to do:** fill in **Match settings** (approving officer and
  signature) for Lobi Stars FC vs Bichi First FC before approving.
  See HANDOVER-TODO M7.

## 2026-11-01: Links to the Press Room and accreditation, with share buttons

**What changed**
- Homepage: a "Journalists & media houses: get accredited" band (names the next
  home match open for applications) with Apply, The Press Room and **Share with
  media houses**.
- Main menu › Club: **Press Room (Media)** and **Media Accreditation**; footer:
  "Media accreditation".
- The accreditation hub and the Press Room have their own **Share with media
  houses** button (WhatsApp, Facebook, X, Telegram, email, copy link).

## 2026-11-01: Media Centre: media desk code, Media Inbox; Press Room page

**What changed**
- **Media desk code** (replaces the approval password): typed in the Media Centre,
  it unlocks the **Approval Queue** and the new **Media Inbox** until sign-out.
- **Media Inbox:** read and reply to emails sent to media@lobistarsfc.com and send
  new emails from it (signed "Lobi Stars FC Media"). Everyone sees the unread count;
  only people with the code can open them. All logged.
- **lobistarsfc.com/media** redesigned as **The Press Room** (newsroom look, different
  from the accreditation hub): featured latest statement, match-week strip, four
  service tiles, club facts, newsroom list, contact band.
- Accreditation: "press ID" is now "your organisation's ID card" (or a letter from
  your organisation).

**To do:** HANDOVER-TODO M5 (set the media desk code).

## 2026-11-01: Accreditation: approval letter, laminated card at the media desk

**What changed**
- Approved journalists are emailed an **approval letter** (A4 PDF) instead of the
  card. They print it and bring it, with photo ID, to the media desk at McCarthy
  Stadium to collect a **laminated accreditation card**.
- Media Centre › Accreditation: **Card for lamination (PDF)** (for the media desk
  to print and laminate) and **Approval letter (PDF)** for each approved request.
- The accreditation page's steps and "What you need" explain the new process.

**Staff to do:** before each home match, print and laminate the cards of the
approved journalists and have them at the media desk.

## 2026-11-01: Media page redesigned as the Press & Media Hub

**What changed**
- lobistarsfc.com/media now matches the accreditation hub: club-colours header,
  the next home match with both crests and the accreditation countdown ("Apply to
  cover this match"), three service tiles with icons (accreditation, press
  releases, interview requests), the latest press releases and the media contact.

## 2026-11-01: Media accreditation page redesigned as a hub

**What changed**
- lobistarsfc.com/media/accreditation is now the **Media Accreditation Hub** in the
  club colours: the next home match with both crests, date, kick-off and venue,
  a live countdown to when applications close (or "closed" / "opened again"),
  how it works in 4 steps, access zones, what you need, media rules, other
  upcoming home matches, then the application form.

## 2026-11-01: Match Checklist: deadlines say how long before the match

**What changed**
- Each task's date now reads "Do by Sun 1 Nov, 16:00 (7 days before the match)"
  instead of "Due …", so a deadline isn't mistaken for the match date; the
  "Before the match" heading shows the match date (e.g. Sun 8 Nov).

## 2026-11-01: Admin match lists: next match first

**What changed**
- Match Tickets & Settings (and the match pickers in Live Match Control and
  Predictions) list the **next match first**, then the other upcoming matches by
  date, then past matches. The first card is labelled **Next match**. (The matches
  were already the club's 14 real fixtures; they were listed last-first.)
- The green "Live" label on each card is now **On the website** (it meant the
  match is shown on the website, not that it is being played).

## 2026-11-01: Admin menu items open in their own browser tabs

**What changed**
- Tapping an item in the admin menu opens that page in its own browser tab; the
  page you were on stays open, so you can tap another item. Tapping the same item
  again brings back its tab instead of opening another copy.

## 2026-11-01: Admin menu keeps its place

**What changed**
- The admin menu on the left no longer jumps back to the top when you open a page:
  it stays where you scrolled it, the open page's item is always in view, and the
  menu appears straight away on each page.

## 2026-11-01: Fix: admin login blocked while signed in to the Media Centre

**What changed**
- The admin login was refused ("The Media Centre login only opens the Media
  Centre") when the same browser was signed in to the Media Centre. Signing in to
  the admin now always works; admin pages send anyone without an admin login to the
  admin login page. A Media Centre or IT Centre login still never opens the admin.

## 2026-11-01: Media Centre: website live-score page removed

**What changed**
- Matchday Desk: the website live-score page (Kick-off / Goal / Card buttons) was
  removed; **Live updates** opens the club's WhatsApp channel. The match score on
  the website is still updated in the admin's Live Match Control.
- The name in the Media Centre top bar no longer shows "(Super Admin)" twice.

## 2026-11-01: Super Admins: one email login for the Media Centre, IT Centre and MatchDay Kitchen

**What changed**
- Website Super Admins sign in to the Media Centre, the IT Centre (Squad Data
  Portal) and MatchDay Kitchen with their website email, password and two-step
  code. Each area keeps its own session (never the admin session).
- Media Centre: Super Admins see every section and the Approval Queue.
- IT Centre: no shared username or "Your name" needed for Super Admins.

## 2026-11-01: Media Centre: newsletter name, accreditation 6 hours, WhatsApp channel, no press kit, media approver

**What changed**
- The newsletter is now called the **Lobi Stars Weekly Newsletter** everywhere
  (Media Centre, sign-up page, footer, emails, reminders).
- Accreditation applications close **6 hours** before kick-off (was 48); media
  officers can **Open applications** again for a match from the Media Centre.
- Matchday Desk: **Live updates** opens the club's WhatsApp channel (link set in
  Admin › Media Centre › Users & settings); **Website score** keeps the match page
  score updates.
- The **Press Kit** was removed from the website, the menus and the Media Centre.
- **Media approver:** a designated media staff member signs in with the approval
  password (Approver sign-in) and approves, returns or rejects; recorded as
  "Media approver". The Media Centre no longer shows who approved anything.

**To do:** HANDOVER-TODO M5 (approval password) and M6 (WhatsApp channel link).

## 2026-11-01: MatchDay Kitchen: icons on every button, WhatsApp button, tabs on their own row

**What changed**
- Every home-screen button, open tab and page title has a picture of what it does
  (WhatsApp and Telegram with their own logos).
- A green **WhatsApp** button is always in the top bar: it opens the kitchen's chats
  in WhatsApp Web in another tab of the same browser (WhatsApp does not allow its
  chats inside another website).
- A blue **Telegram** button sits next to it (the Telegram channel link is set in
  Staff accounts › Settings).
- Open pages (tabs) have their own row under the top bar, so each shows in full;
  the signed-in name / email takes less room.

## 2026-11-01: MatchDay Kitchen staff area (/matchday-kitchen)

**What changed**
- New: **lobistarsfc.com/matchday-kitchen**, the kitchen staff's own area, separate
  from the admin (own Staff IDs and passwords, own sign-in; kitchen staff can never
  open /admin). Super Admins sign in with their website email.
- Ticket-rail home screen; pages open as tabs: Kitchen screen, Live order board,
  Kitchen alerts, Food orders, one order, Menu and prices, Food analytics, My shift,
  Handover notes, Activity log, Staff accounts, Kitchen WhatsApp, Telegram updates.
- Changes the website's real orders and menu at once; roles (cook, pass, supervisor,
  Super Admin); everything recorded under the person's name (log can't be changed).
- "Still there?" sign-out after 20 minutes without a tap on shared tablets.
- Admin › Commerce › MatchDay Kitchen staff area: read-only view for admins.

**Who it affects:** kitchen staff and Super Admins. **To do:** HANDOVER-TODO K1–K3.

## 2026-11-01: Food order WhatsApp messages: "Hello MatchDay Kitchen", no exclamation marks

**What changed**
- The order message fans send now starts "Hello MatchDay Kitchen," (no waving
  hand) and ends "Please confirm my order. Thank you."
- No exclamation marks in any food WhatsApp message: the order, the receipt
  ("Thank you and enjoy the match.") and the staff replies (confirmed, paid,
  ready, cancelled). A "!" in a reply already saved in Ordering settings is
  sent as ".".
- Kitchen Screen: the "coming in, don't cook yet" list now shows the newest
  60 unpaid orders (it showed only the oldest 30, so on a busy day new orders
  could be missing).

## 2026-11-01: No human check on food orders

**What changed**
- MatchDay Kitchen and /food: the "Verify you are human" check was removed
  from food orders (it could block fans with "Please complete the human
  check"). Order limits per phone and per connection still stop abuse.

## 2026-11-01: Bottom menu stays at the bottom on iPhones

**What changed**
- On some iPhones (Safari and in-app browsers) the bottom menu (Home, Matches,
  News, Shop, More) and the Kitchen's "View cart" bar moved with the page
  while scrolling. They now stay fixed at the bottom of the screen.

## 2026-11-01: The old admin code is retired

**What changed**
- The **Admin code (owner)** option was removed from the staff login page.
  Everyone signs in with their own email, password and two-step login.
- The code itself no longer signs anyone in (typed or sent by a script),
  whatever the Security page setting says. Anyone trying it is refused and
  the Super Admins are emailed.
- Login & Security: the "switch the admin code on/off" buttons were removed.
- The old Matches page asks you to log in with your staff account instead of
  a code.

**Who it affects:** staff; nothing to do. Keep the ADMIN_CODE secret in
Cloudflare (the website still uses it to sign login sessions; deleting or
changing it signs everyone out).

## 2026-11-01: PDF tickets: club crests without white boxes

**What changed**
- The PDF ticket (download and email attachment) now uses the same
  see-through crests as the website, so both logos sit straight on the navy
  background. The price shows the ₦ sign.

**Who it affects:** fans; no staff action needed.

## 2026-11-01: News page tabs simplified; Tickets page badges removed

**What changed**
- **/news tabs:** All, Team News, Features, Tickets. "First Team" (same as
  Team News), "Club" and "Media Watch" were removed. Older First Team stories
  are under Team News; older Club and Media Watch stories are under All.
- **Media Centre:** every news category now points at one of these tabs, so
  a story approved by a Super Admin appears in the right tab on the News page.
- **/tickets:** the "QR tickets by email" and "Secure Paystack payment"
  badges were removed (only "Find my tickets" is left).
- Homepage "All club news" link now opens all news.
- The **Tickets** tab on /news opens the Buy Tickets page (/tickets).

## 2026-11-01: "Verify you are human" no longer repeats

**What changed**
- Admin login: the human-check pass was sent twice (password step, then the
  6-digit code step). Cloudflare passes work only once, so it was refused and
  the box came back, again and again. Fixed.
- All forms: once you pass the check, you are remembered for 30 minutes on
  that browser and network (tickets, hospitality, contact, food orders, fan
  sign-in, score reports, squad portal).
- The box now only appears when Cloudflare really needs a click.

**Who it affects:** staff logging in and fans using forms; no action needed.

## 2026-11-01: Designed tickets on the website, PDF ticket in the email, "Add to calendar" opens the calendar

**What changed**
- **Website tickets** (after paying, and on Find my tickets): designed like
  the email ticket (navy and gold, both crests, date / kick-off / venue,
  QR code, stand, ADULT/CHILD, price) instead of a plain QR box.
- **Save to phone (picture)** and **Download PDF** under every ticket, plus
  **Download all tickets (PDF)**. New address: /api/tickets/pdf.
- **Ticket email:** the tickets are also attached as a PDF, one page per
  ticket.
- **Add to calendar** (tickets, fixtures, homepage, match bar, ticket email):
  iPhone/Mac open the Calendar app; Android/Windows open Google Calendar
  with the match filled in. No more confusing file download.

**Who it affects:** fans buying tickets; no staff action needed.

## 2026-11-01: News tags and AI facts for squad profiles (Approved live squad, phase 7 parts 1 and 2)

**What changed**
- Names found in published stories become tag suggestions (Matchday ›
  Squad: Tag suggestions; also a "Mentioned in the story" box in the Media Centre
  news editor). Staff pages now show their tagged news.
- Claude suggests short dated facts from tagged stories; Super Admins approve
  them in Squad: Approvals. Approved facts go only to the media partner.
- Data Package is now schemaVersion 1.5 (adds `verifiedFacts`). Tell the
  media partner's developers.

**Who it affects:** Super Admins, news editors, the media partner.

---

## 2026-10-31: Squad pages: tabs, careers, awards, milestones (Approved live squad, phases 5 and 6)

**What changed**
- **/squad:**
  - tabs (All, Goalkeepers, Defenders, Midfielders, Forwards, Coaching
    Staff);
  - this season's highlight badges on the cards ("5 goals", "2× MOTM", clean
    sheets).
- **Player pages:** new tabs:
  - **Lobi Stars career:** totals, debut, first goal, shirt numbers by
    season, a season-by-season table;
  - **Awards & honours:** Man of the Match and the monthly and season
    awards, added automatically;
  - **Milestones:** debut, first goal, 50 appearances, hat-tricks and more.
  - Everything comes from the official match records and updates itself
    when a result or stat is corrected: "Stats updated automatically from
    official match records".
- **Coach pages:** the Head Coach and Assistant Coach have a **Record at
  Lobi Stars** (matches, wins, draws, losses).
- **New milestones** become **draft story suggestions** in the Media Centre
  for the media team to write (never published automatically).
- **Partner Data Package 1.4:** verified milestones, upcoming milestones (for
  the partner only) and availability.
- **What the website shows (brief's data rules):**
  - Hometown/LGA and the interesting fact are now **media only** (the media
    team and partner, not the website);
  - a new media-only **Availability** question (Available / Unavailable;
    never a medical reason);
  - coaches' and staff ages are hidden unless a Super Admin switches them on.

**Staff:** see STAFF-GUIDE section 38 "The public Squad pages". **Partner:**
the format is now schemaVersion 1.4 (section 39).

---

## 2026-10-31: Media Centre: fixes from the QA audit

**What changed**
- **Returning journalists' privacy:** their saved details only fill in the
  accreditation form after a 6-digit code emailed to them (or from an
  invitation emailed to them). Before, typing a known email filled in the
  name and organisation for anyone.
- **Public forms** (accreditation, interview requests) now carry a signed
  form token. Forms sent within 3 seconds of loading (bots) or with an
  old or forged token are refused.
- **Media Centre page:** a stricter security policy (scripts only from the
  website itself).
- **Gallery:** Media Centre albums show as albums, under their name, with
  their video links.
- **Matchday Desk:** the live screen refreshes only the score, timeline and
  waiting list, so what you are typing is kept.
- **Approval Queue:** "Edit, then approve" has a formatting editor for the
  story text instead of code.
- **Newsletter reminders:** automatic tests now check the Monday and Tuesday
  reminders at set times.
- **Documentation:** the README records password hashing (PBKDF2-SHA256)
  as an accepted exception to the bcrypt/Argon2 brief, and HANDOVER M2 now
  says the email service is already set up.

**Staff:** nothing to do.

---

## 2026-10-31: Media Centre, phase 5: press releases, Matchday Desk, library, interviews, press kit, calendar

**What changed**
- **Press Releases & Statements:**
  - a fixed layout: FOR IMMEDIATE RELEASE, quote, media contact and ENDS;
  - always approved by a Super Admin;
  - a new public page, /media/press-releases (permanent archive), with a
    branded PDF;
  - emailed to the media contacts list.
- **Matchday Desk:**
  - line-ups prepared in advance, approved and published at a set time;
  - quick live updates (kick-off, goal, card, substitution, half-time,
    full-time) on the match page and the homepage live score;
  - Super Admins can grant chosen people pre-approved live updates for a
    match; everything is logged.
- **Photo & Video Library:**
  - albums with captions, photographer credits, player tags and video
    links;
  - approved albums go into the public Gallery;
  - pictures can be reused in stories and newsletters.
- **Interview Requests:**
  - a new public form, /media/interview-request;
  - approve, decline or propose another time, with emails, status tracking
    and the media contacts history.
- **Press Kit:** a new public page, /media/press-kit, managed from the Media
  Centre with Super Admin approval.
- **Content Calendar:** match days, newsletter Wednesdays and planned items
  with the person, due date and status. Your items show on your Media
  Centre home.
- The **Media** page now links to all of these.

**Staff:** see STAFF-GUIDE section 41.

---

## 2026-10-31: Media Centre, phase 4: Lobi Stars Weekly

**What changed**
- **Media Centre › Lobi Stars Weekly:**
  - the 15-section template (masthead, welcome, last match report, match
    analysis, Player of the Match, league table, squad update, next match
    preview, coming fixtures, spotlight, club news, fans' corner, partner
    spotlight, photo of the week, sign-off);
  - required, optional and automatic sections, with hints;
  - a "No match this week" switch;
  - fill-in buttons from the fixtures, and a live preview of the email and
    the web version.
- It can't be sent until the required sections are complete.
- **Deadline Tuesday 6 PM:**
  - Monday reminder to the media team if nothing has been started;
  - Tuesday-evening reminder to the Super Admins if one is waiting.
- **Once approved,** it publishes on Wednesday at 8 AM (or straight away if
  approved later) through the existing newsletter: emailed to confirmed
  subscribers in batches with the unsubscribe link and a plain-text version,
  logged per address, and added to the newsletter archive.

**Staff:** see STAFF-GUIDE section 41 "Lobi Stars Weekly".

---

## 2026-10-31: Media Centre, phase 3: media accreditation

**What changed**
- New public **Media** page (/media, linked in the footer) and an
  **accreditation form** (/media/accreditation).
  - It offers upcoming Lobi Stars home matches only, one match per
    application, and closes 48 hours before kick-off.
  - It asks for: name, phone, email, organisation, staff or freelance, role,
    press ID or letter upload, a passport photo (with crop and preview),
    equipment, special needs and agreement to the media rules.
  - It has spam protection.
  - Upcoming home match pages link to it.
- **Media Centre › Accreditation:**
  - requests per match with the photo and documents;
  - Approve (with the access zone), Reject with a reason, or Request more
    info (any media staff member);
  - the per-match limit is enforced;
  - invitation links that pre-select the match;
  - a media contacts list (returning journalists are recognised by email).
- **On approval:** the ID-card-sized PDF card (badge, match, date,
  kick-off, McCarthy Stadium, photo, name, organisation, role, zone, number,
  QR code, "Signed: <approver>", "Valid for this match only") is emailed and
  can be downloaded. The QR code opens a public check page (VALID / REVOKED
  / EXPIRED; no phone or email).
- **Super Admins** can see and revoke every accreditation (Admin › Media
  Centre › Users & settings).

**Staff:** see STAFF-GUIDE section 41 "Media accreditation". Emails need Resend
(HANDOVER-TODO).

---

## 2026-10-31: Media Centre, phase 2: Latest News

**What changed**
- **Media Centre › Latest News:** media staff write stories with a live
  preview in the website's own article design (phone/desktop), with
  autosave. The editor has the 17 categories, a headline counter (warns
  above 70 characters), summary, main photo with caption and credit, rich
  text (headings, quotes, lists, links, pictures), photo gallery,
  YouTube/Facebook video, tags (players, staff, match), a request for
  breaking news, and publish now or at a set time.
- **Publishing:** approved stories appear automatically (about 3 minutes
  later) on the News page, homepage latest news, tagged match pages
  ("Stories about this match") and tagged players' Squad pages ("Latest
  news"). Breaking news (a Super Admin switches it on) shows the homepage
  banner. Scheduled stories publish themselves.
- **Corrections:** the live story stays until the correction is approved.
  Unpublishing hides a story (never deleted).
- **News pages:** a main photo caption and credit can show under the photo,
  and Facebook video links play on news pages. Existing stories look the
  same.

**Staff:** see STAFF-GUIDE section 41 "Latest News".

---

## 2026-10-31: Media Centre, phase 1: users, sign-in, activity log, Approval Queue

**What changed**
- New private **Media Centre** for the media staff at /media-centre (club
  badge, blue and red, works on phones). Sign-in is a Login ID (name + 2–4
  digits, e.g. Iorbee68) and the person's own password. A temporary password
  must be changed at the first sign-in. Five wrong passwords lock the account
  for 15 minutes; 30 minutes without activity signs the person out.
- A Media Centre login has no access to the admin. Every admin page and API
  refuses it on the server.
- New admin menu **Media Centre** (Super Admins only):
  - **Users & settings:** add users, reset passwords, change Login IDs,
    disable/enable; news categories; accreditation and newsletter settings.
  - **Approval Queue:** preview, compare versions, approve, edit then
    approve, return with comment, reject, unpublish. The count shows on the
    menu and in the bell.
  - **Activity log:** filters and CSV download. It cannot be changed or
    deleted.
- Media Centre home: returned to me (with comments), waiting for approval, my
  drafts, deadlines, recently published.

**Staff:** Super Admins create the Media Centre users (HANDOVER-TODO M1). See
STAFF-GUIDE section 41 and README.md "Media Centre".

---

## 2026-10-31: Squad & staff data portal is the "IT Center"

**What changed**
- The portal (/staff/squad-data) now carries the name **IT Center**: a badge on
  the sign-in screen, "Lobi Stars FC · IT Center" in the blue header, and a short
  note at the top of the home page saying it is for the IT department of Lobi
  Stars FC. The browser tab reads "IT Center: Squad & staff data portal".
- The counters above the profile list now read Players, Staff, Drafts, Awaiting
  approval, Live, Changes requested, On loan and Former (one of them showed
  "undefined Verified" since the phase 4 update).

**Staff:** nothing to do.

---

## 2026-10-31: Leaving, loans, deleting and former players (Approved live squad, phase 4)

**What changed**
- Portal users can ask for **Left the club** (reason, date, new club), **Out on
  loan** (club, start, expected return), **Return from loan** and **Delete
  permanently** (type the name to confirm) on a live profile. Each is a request
  that only a Super Admin approves (Squad: Approvals shows the details).
- Approved leavers go off /squad at once; their old address goes to /squad/
  (or to the Former Players & Legends page when switched on). Their data is kept.
- Players on loan show in a new **Out on Loan** section of /squad, with "On loan
  at [club] until [date]" on their page.
- Deleted profiles can be restored by a Super Admin for 30 days, then the daily
  job erases them.
- The portal search finds former people and forgives small spelling slips;
  new filters: Awaiting approval, Live, On loan, Former.
- Starting a profile for someone who left offers "Restore previous profile"
  (history kept; approved by a Super Admin).
- Super Admins see when a former person's private details will be erased (2
  seasons after leaving).
- Optional public **Former Players & Legends** page (/squad/former/), off by
  default (switch on Squad: Profile Submissions).
- Data Package and partner feed: **schemaVersion 1.3**. Statuses "on_loan" and
  "former"; new "leaving" and "loan" details; former people stay in the partner
  feed.

**Staff:** see STAFF-GUIDE section 38 "Leaving, loans and deleting".
**Partner:** tell the media partner's developers about schemaVersion 1.3
(section 39).

---

## 2026-10-31: "Cover Stand" is now "Grand Stand"

**What changed**
- The three stands are **VIP Sitting, Grand Stand and Popular Stand**. "Cover
  Stand" is renamed "Grand Stand" everywhere on the website: the Tickets page,
  ticket emails, the ticket check (verify) page, the ticket success page, season
  tickets, Rewards ticket prizes, Admin › Commerce › Match Tickets (prices and
  seats), and the in-seat food "Section" drop-down (the saved list in Admin ›
  Food was updated too).
- Prices, seat limits and tickets already bought are unchanged (only the name
  changed). Old Cover Stand tickets now show as Grand Stand.
- The old round "COVER STAND" badge picture no longer shows on Grand Stand
  tickets and emails (VIP and Popular Stand keep theirs) until a Grand Stand
  badge is made (HANDOVER-TODO C31).

- The name is two words, **Grand Stand** (it first went live as "Grandstand"
  and was corrected the same day).

**Staff:** nothing to do. Say "Grand Stand" to fans from now on.

---

## 2026-10-23: Squad roles: coaching staff and club staff (Approved live squad, phase 3)

**What changed**
- "Position at the club" is now a list kept in **Matchday › Squad: Roles**
  (Super Admins): Coaching staff (Head Coach, Assistant Coach, Goalkeeper Coach,
  Fitness Coach, Technical Adviser, Performance Analyst) and Club staff (Team
  Manager, Team Doctor, Physiotherapist, Kit Manager, Media Officer, Welfare
  Officer, Team Secretary, Driver). "Goalkeeper Trainer" is now "Goalkeeper
  Coach" (profiles moved).
- Only coaching staff are on the Squad page; club staff have no public page (an
  old link goes to /squad).
- "Other" asks for the role and whether it is a coaching role; an existing role
  with the same words is reused, a new one goes to Squad: Approvals.
- Super Admins can rename, merge, re-order, move between the groups and switch
  roles off; the Squad page follows within about 10 seconds.

**Staff need to do:** nothing. Guide: STAFF-GUIDE §38 (Roles).

## 2026-10-23: Squad approvals by the Super Admins; Squad pages update within seconds (Approved live squad, phase 2)

**What changed**
- New **Matchday › Squad: Approvals** for the three Super Admins only (with a
  red count in the menu): new profiles with a preview of the page as it will
  look, changes with before / after (changed answers highlighted, old and new
  photo), Approve, Request changes (with a note), Reject (requests) and Approve
  selected new profiles. The Website & Data Officer can no longer approve.
- The portal button is now **Submit for approval**; afterwards: "Submitted for
  approval. It will appear on the website once approved by the club."
- The Super Admins get an email digest at most every 30 minutes while something
  new is waiting (removals at once) and a reminder after 48 hours, instead of
  one email per profile.
- The Squad list and profile pages are now filled from the approved profiles
  when they are opened, so an approval shows within about 10 seconds; old
  addresses forward to new ones; the sitemap lists the live profiles.
- Activity Log lines for approvals say what changed, e.g. "shirt number 19 → 9".
- The breadcrumb bar shows its › separators on pages served from a shared
  template (squad profiles, match pages).

**Staff need to do:** nothing. Super Admins: approvals are now in Squad:
Approvals. Guide: STAFF-GUIDE §38.

## 2026-10-23: Squad pages from the portal only; live versions (Approved live squad, phase 1)

**What changed**
- The Squad & Staff Data Portal is now the only source of the Squad pages. New
  statuses: Draft, Awaiting approval, Live, Changes requested (On loan, Former
  and Deleted follow). Earlier statuses were converted automatically
  (Submitted → Awaiting approval, Verified → Live, Left the club → Former).
- A live profile keeps its approved version on the website, answers and photo,
  while a change is made, sent and approved. Every approved version is kept;
  Super Admins can see them and restore an earlier one (through approval), or
  discard a change.
- Web addresses are fixed at approval, change only with the name (the old one
  forwards), get -2 for a second person with the same name and never reuse a
  former person's address.
- New "Old squad files" box (Super Admins): lists the people still kept as
  hand-made files (currently only placeholders) to move into the portal, then
  switches the old files off. Until then the placeholder "Head Coach" card can
  still show on /squad.
- A new season's carry-over keeps people live (no blank Squad page at the start
  of a season).

**Staff need to do:** Super Admins: HANDOVER-TODO A37 (go through the Old squad
files box). Media team: nothing new; a change to a live profile now has to be
sent with Submit for review. Guide: STAFF-GUIDE §38.

## 2026-10-23: SEO Scanner (Super Admins)

**What changed**
- New **Settings › SEO Scanner** (next to Website Health), for the three Super
  Admins only: a 0–100 score with trend, target keywords on Google (Search
  Console average position, or a licensed rank tracker if switched on), top 5
  opportunities, every issue with **AI Fix / Set up AI to fix this next time /
  Fix it myself**, fixes waiting for approval, page details, history with
  Google figures before and after and one-click **Undo**, alerts, a Monday
  email report and a PDF report.
- Our own polite checker reads every public page each night at 03:00 (titles,
  descriptions, headings, alt text, canonical, noindex, structured data,
  sitemap, robots.txt, broken links, redirects, mixed content, mobile, sharing
  tags, thin or duplicate pages, orphan pages, news not linking to players,
  stale fixtures) and checks new pages within about 10 minutes. Private areas
  (admin, staff portal, helpers, scanner, fan accounts) are checked to stay
  hidden from Google.
- AI fixes are previewed before and after and applied only after approval (or
  by an automation rule, for safe types only), saved in the site's content
  files and reversible; code problems get a VS Code instruction instead.
- **SEO basics for Lobi Stars**: a plain-English guide for staff.
- The website build now applies approved alt text (src/data/image-alt.json),
  redirects (src/data/redirects.json) and extra structured data (seo.json).

**Staff need to do:** Super Admins: see HANDOVER-TODO A36 (Search Console,
PageSpeed key, confirm the keyword list). Guide: STAFF-GUIDE §40.

## 2026-10-23: Data forms and portal in club colours, sentence case

**What changed**
- The printable forms are now called **Players data form** and **Staff data
  form**, in blue, red and white, with the club crest on the blue header (no
  white box around it). Headings are in sentence case.
- The Squad & staff data portal (/staff/squad-data) uses blue, red and white
  (blue panels and header with a red stripe, red and blue buttons) and
  sentence case everywhere; names of players and staff are shown in capital
  letters (the name boxes type in capitals; the website keeps the normal
  spelling).

**Staff need to do:** nothing.

## 2026-10-23: Printable player and staff forms in the portal

**What changed**
- The Squad & Staff Data Portal home page has **Printable forms**: a
  **Player form (PDF)** and a **Coach & staff form (PDF)** with every question,
  tick boxes for choices, tables for previous clubs, international career and
  honours, the documents to attach, signatures, a parent/guardian section
  (players) and a "For club use" box.
- They are made from the same question list as the online form, so editing a
  question updates the printed forms automatically.
- Hints no longer say what appears on the website, and the consent tick no
  longer mentions "details marked Public".

**Staff need to do:** nothing.

## 2026-10-23: Squad data exports: Super Admins only, sent by email

**What changed**
- The **Export data** card is removed from the Squad & Staff Data Portal
  (/staff/squad-data), and the portal can no longer fetch export data.
- In the admin (Matchday › Squad: Profile Submissions), exports and the
  export log are **Super Admins only**; the Website & Data Officer still
  reviews profiles but cannot export.
- A Super Admin's export is **emailed** to dkakaan@lobistarsfc.com and the
  admins ticked in Settings › Squad & Staff Data Portal (admin accounts
  only), or saved on their own computer if they choose "Download to this
  computer". Every export is logged with the recipients.

**Staff need to do:** a Super Admin may tick other admins who should also
receive exports (Settings › Squad & Staff Data Portal).

## 2026-10-23: Squad portal: name fields, question wording, name migration

**What changed**
- **Names:** Surname (hint "As it appears on official documents."), First
  name, and Middle name (optional, now **Private**: never on the website, in
  the partner API or the Data Package). The website name is always "First
  name Surname"; official name "SURNAME, First name".
- **"Interesting fact"** reads "…about the player", "…about the coach"
  (coaching roles: Head Coach, Assistant Coach, Goalkeeper Trainer, Fitness
  Coach) or "…about the staff member" (other club staff), on the form and
  the website.
- **"Football role model"** removed from the questions (old answers kept,
  not used).
- **Old names** are filled in automatically (Nigerian order "Surname First
  Middle" only where the old full name clearly used it, otherwise the old
  display name as "First Surname") and marked **Please check name order** in
  the portal and on the review page until a Super Admin confirms.
- **Duplicate person** warning: surname + first name + date of birth
  (capitals ignored).
- **Changed web addresses** (after a name correction) redirect from the old
  address (301); news tags, match stats and Man of the Match wins follow.
- **"Buy [Surname]'s shirt"**: when no shop link is set and shirt
  personalisation is on, it opens the shop's personalisation with the
  SURNAME in capitals and the shirt number filled in.
- **No "Public / Media / Private" labels** on the portal form any more.
- **International career and national team need evidence:** an Evidence box
  and a photo/PDF upload in the portal; shown on the website, the partner
  feed and the Data Package only after a Super Admin ticks "International
  career checked (evidence seen)". A later change in the portal unticks it.
- **Data Package schemaVersion 1.2:** no middle name; `pronunciation` and
  `pronunciationAudio` present as null; `roleModel` removed; README updated.

**Staff need to do:** a Super Admin checks the profiles marked "Please check
name order" (Matchday › Squad: Profile Submissions).

## 2026-10-23: Profile pages show every "Public" answer

**What changed**
- The details panel on player and coach pages now also shows **Nickname**,
  **State of origin**, **Hometown** and (players) **Other positions**; the
  coach's **Career** tab shows their **Playing career**. Each appears only
  when it has been filled in.
- So every question the portal marks **Public** now appears on the website.
  Media notes (career highlight, role model, coaching philosophy) stay for the
  media partner only.

**Staff need to do:** nothing.

## 2026-10-23: Squad profiles: every detail on the pages checked

**What changed**
- Checked that every detail shown on the player and coach profile pages (41
  in all) is collected in the portal form, the Super Admin Edit panel or Live
  Match Control, and appears on the built pages; private details never do.
- Super Admin **Edit** can now also change **Preferred foot** (shown on player
  pages).
- A coach without a bio no longer gets a "Biography" box that only repeated
  their licence.

**Staff need to do:** nothing.

## 2026-10-22: Website down for database reads — fewer rows read

**What happened:** from the evening of 22 Oct the parts of the website that use
the database (food menu, Man of the Match, league table, portal sign-in…)
answered with errors. Cloudflare's free plan allows **5 million database rows
read per day** for the whole site, and that was used up. It resets at
midnight UTC (1 a.m. Lagos).

**What changed:** most of the reads (about 3.7 million a day) came from the
uptime percentages, which the admin bell and Website Health worked out by
reading every 5-minute check of the last 30 days on each refresh. They now come
from small hourly totals (about 10 times fewer rows), and the Website Health
run lookups use indexes. Same numbers on screen.

**Staff need to do:** HANDOVER-TODO.md A33 (the Workers Paid plan, US$5 a
month, also raises this database limit to 25 billion rows a month).

## 2026-10-22: Squad names, new player and coach profile pages

**What changed**
- **Portal form:** "Full name" is now **Surname**, **First name** and
  **Middle name** ("Enter your names exactly as they appear on your passport
  or official ID"). **Display name** and **Name pronunciation** (including the
  recorder) are removed; old answers and recordings are kept, never deleted,
  but no longer used. New questions: place of birth, second nationality,
  national team, position group (Goalkeeper / Defender / Midfielder / Forward)
  plus specific position, international career (level, caps, goals,
  tournaments), country of each previous club, Instagram / X / TikTok.
  Countries come from a list (ISO codes). "An interesting fact about them" is
  now "...about the player" / "...about the coach" and shows on the website.
- **Name check (Super Admins):** profiles with an old single name wait at the
  top of Matchday › Squad: Profile Submissions with a proposed split and a
  confidence ("High" / "Needs review"); nothing is saved until a Super Admin
  confirms. CSV download of the list. They cannot be verified before that.
- **Edit (Super Admins):** names, Name on website, shirt number (warning if
  used twice), debut date, bio and headline, shirt shop link, hide from the
  website, and three photos (profile, wide header, action).
- **Draft bio with Claude:** a preview from the public facts only, never
  saved until a Super Admin uses it and presses Save. Budget guard as for
  every AI feature (AI Settings › "Squad bios").
- **Names everywhere** come from one set of helpers: website name ("First
  Surname" or the Name on website), official name ("SURNAME, First Middle")
  and short name (surname).
- **Website:** new **/squad** "First Team Squad" page (Goalkeepers,
  Defenders, Midfielders, Forwards, Coaching Staff; big shirt numbers on club
  red; 4/3/2 cards a row) and new **player** (/squad/firstname-surname/) and
  **coach** (/squad/staff/firstname-surname/) pages: wide header, quick facts
  with flags, "Buy [Surname]'s shirt", bio, interesting fact, details panel,
  tabs (this season's stats from Live Match Control, Before Lobi Stars,
  International career / Career, Honours), social links, other players,
  sharing. Own share image (photo, name and number), title, description and
  schema.org data; in the sitemap.
- **Public from age 18:** the full date of birth and middle name; under-18s
  show the age only. Phone, email, emergency and guardian contacts are never
  published. Privacy Policy section updated (draft for legal review).
- **Live Match Control › Player stats:** new **Minutes** column.
- **Media Partner Data Package: schemaVersion 1.1** (name parts, countries,
  place of birth, national team, international career, debut, bio, hero
  photo, social links; pronunciation removed).

**Staff need to do:** HANDOVER-TODO.md A35 (name check, then debut, bio,
shirt link and photos for each player).

## 2026-10-22: Squad & Staff Data Portal: choose your own password; forgotten password emailed to Super Admins

**What changed**
- Settings › Squad & Staff Data Portal › Login: **Or choose your own
  password** (type it twice; at least 12 characters with letters and numbers,
  not containing the username). It signs everyone out, like Generate.
- **Forgot the password?** now makes a new password straight away and emails
  it **only to the three Super Admins**, who give it to the staff member. The
  portal shows "Contact your admin for your new password." People already
  signed in stay signed in. If the email cannot be sent, the password is not
  changed and the request waits on the settings page and the bell.

**Staff need to do:** nothing. Staff guide §38 updated.

## 2026-10-22: Squad & Staff Data Portal: "Forgot the password?"

**What changed**
- The portal sign-in page has a **Forgot the password?** link. The person
  enters their name and WhatsApp number or email and presses **Ask for a new
  password**.
- The three Super Admins get an email and a bell alert, and a **New password
  requested** box appears on Settings › Squad & Staff Data Portal with
  **Generate new password** and **Ignore this request**. Making a new
  password clears the request. Every request is in the Activity Log.
- The password is never sent out automatically (it is shared by everyone who
  uses the portal). Requests are limited to 3 an hour per connection and 10 a day.

**Staff need to do:** nothing. Staff guide §38 explains changing the
username and password and answering a request.

## 2026-10-22: Squad & Staff Data Portal, Phase 7 (privacy, backups, health checks, guides)

**What changed**
- **Privacy Policy:** new section "Player and staff profiles" (/privacy/#squad-profiles),
  a **draft for legal review**: what is collected, what is public, sharing
  with the media partner for match coverage, legal basis, who sees private
  details, and erasing private details 2 seasons after someone leaves. It is
  linked from the portal footer (the policy itself never shows the portal address).
- **Keeping private details:** every day, the private details of people
  marked "Left the club" more than 2 seasons ago are erased automatically,
  also from earlier seasons' copies of their profile; the public profile stays
  as club history. Super Admins can change the period (1–5 seasons) in
  Settings › Squad & Staff Data Portal. Each erasure is in the Activity Log.
- **Backups:** squad profiles are in the nightly encrypted backup; the photos
  and recordings are now copied weekly (Sundays) too. The portal password,
  sessions and devices are left out.
- **Website Health:** five new checks: the portal stays private (not linked,
  not in the sitemap, hidden from search engines; password made), repeated
  wrong portal passwords, answers refused or stuck on a device, the Data
  Package matches schemaVersion 1.0, and every submitted or verified profile
  has its photo. The storage check now includes the squad photo storage.
- The portal now tells the club when an answer or photo is refused, or stays
  waiting on a device for more than 30 minutes while online (Activity Log,
  without the answer).
- Fixed: people marked "Left the club" were not hidden from a hand-made
  Squad entry with the same name.
- Staff guide: new sections 38 (Squad & Staff Data Portal) and 39 (Data
  Package format). HANDOVER-TODO: A34 (switch the portal on) and E2 (legal review).

**Staff need to do:** HANDOVER-TODO.md A34 and E2.

## 2026-10-22: Squad & Staff Data Portal, Phases 5–6 (review, publishing, exports, partner feed)

**What changed**
- **Review (Matchday › Squad: Profile Submissions):** the Website & Data
  Officer and Super Admins see every submitted profile, with all answers,
  photos and the recording. Buttons: Verify, Request changes (a note is
  required, and the portal shows it), Left the club, Restore. Super Admins can
  also remove a profile. The bell shows how many profiles are waiting, and
  reviewers get an email when one is submitted.
- **Publishing:** when a profile is verified, the website rebuilds (at most
  every 2 minutes, once PAGES_DEPLOY_HOOK is set) and the person appears on
  /squad with **public details only**: age instead of date of birth, never the
  legal name, phone, email or emergency contact. A verified portal profile
  replaces a hand-made squad entry with the same name. "Left the club" takes
  them off the website.
- **Exports (portal and review page):** PDF, Word, Excel, CSV, JSON and the
  **Media Partner Data Package** (ZIP with data.json, CSVs, photos, recordings,
  team details), schemaVersion 1.0. Every download is checked before it is
  saved and is written to the export log. Private details are never in them.
- **Full club records:** only Super Admins, with their sign-in code, can
  download the version with private details (Excel or PDF). It is logged.
- **Partner feed:** /api/partner/squad for the media partner, with a key
  (LOBI_PARTNER_API_KEY), the same structure as data.json, `?since=` for
  changes only, and photo and audio links that stop working after 24 hours.
- **New season:** "Carry over" copies last season's verified profiles as
  drafts for the new season.

**Staff need to do:** nothing until the portal password is generated (see
HANDOVER-TODO.md).

## 2026-10-22: Squad & Staff Data Portal, Phases 2–4 (screens, autosave, photos, recordings)

**What changed**
- **Portal home:** season, how it works, ADD A PLAYER / ADD A COACH / STAFF
  MEMBER, live counts, and saved profiles with search (name or number),
  filters, season, status badges, and Continue / View / Edit / Delete draft.
- **Profile form:** Player or Coach / Staff Member (switching keeps the shared
  answers), every field marked Public / Media / Private, career rows (add,
  remove, drag or arrows), 300-character notes, live shirt-number and
  "this person may already exist" warnings, and the under-18 guardian section
  appears automatically.
- **Saving:** every answer saves by itself. Changes are kept on the device if
  the network or power goes off and are sent when the connection returns.
  If two people edit one profile, the later answer wins and the other is told.
- **Photos:** take or choose a photo; it is straightened, cropped 4:5,
  location data removed, made in 3 sizes, and named after the person
  (e.g. 09-musa-adeyemi.webp), with quality warnings.
- **Name pronunciation:** record up to 10 seconds (an MP3 copy is made).
- **Submit:** checks every required answer, the photo, the shirt number and
  under-18 consent, highlights what is missing, then sends the profile for
  club review. Submitted profiles are view-only; only drafts can be deleted.
- Every change is in the Activity Log in plain English (private details are
  never written there).

## 2026-10-22: Squad & Staff Data Portal, Phase 1 (private link, login, access)

**What changed**
- New private **Squad & Staff Data Portal** at /staff/squad-data (not linked
  anywhere, never indexed). Its own login: one shared username and password,
  plus "Your name", which is recorded with every action.
- Locked for 15 minutes after 5 wrong passwords, human check after 3, signed
  out after 60 minutes without activity (2-minute warning). The portal login
  opens nothing else: every admin page and API answers "no access".
- New **Settings › Squad & Staff Data Portal** (Super Admins): copy the link,
  set the username, generate a new password (shown once; signs everyone out),
  open/close the portal, current season, who is signed in (sign out all), and
  devices used. A sign-in from a new device appears on the bell.

**Staff to do**
- A Super Admin generates the portal password and sends the link and login
  to the admin in charge (STAFF-GUIDE "Squad & Staff Data Portal").

## 2026-10-22: Receipts saved with the customer's name; WhatsApp on computers

**What changed**
- Receipt PDFs are saved with the customer's name, e.g.
  `Achigbe-George-Alexander-Receipt-FD-20261022-0004.pdf`.
- **WhatsApp on a computer:** Windows' Share window often doesn't offer
  WhatsApp, so the board now saves the PDF and shows **Open WhatsApp chat
  with …**; attach the saved receipt (📎 › Document › Downloads) and send.
  On phones and tablets the PDF itself still goes through the Share sheet.

## 2026-10-22: "Request failed" on the Live Order Board: less load on the server

**What happened**
- Cloudflare's free plan allows 10 ms of computing per request; the website
  normally uses 15–70 ms. After a busy spell (several admin tabs open, each
  checking every 8 seconds, plus the live connections) Cloudflare cut every
  admin request off at 10 ms: "Request failed" and "Reconnecting…".

**What changed**
- Admin tabs you are not looking at no longer ask the server anything; they
  catch up the moment you switch back. Phone push notifications still arrive.
- The live connections of the Live Order Board and the Kitchen Screen are
  shorter and lighter, close while the tab is hidden, and no longer flash
  "Reconnecting…" on every routine reconnect.

**Staff to do**
- Move Cloudflare to the **Workers Paid plan (US$5/month)** before the first
  home match: HANDOVER-TODO A33. This is the real fix.

## 2026-10-22: The notification settings box can be closed

**What changed**
- The "On this device" notification box (Kitchen Alerts, Food Orders) now
  has a **✕ Close** button, and closes when you click outside it, press Esc,
  or after **Save choices**.

## 2026-10-22: Receipt buttons fixed: PDF saves to Downloads, WhatsApp sends only the PDF

**What changed**
- **PDF** now saves the receipt straight into the Downloads folder (it opened
  a blank tab before).
- **WhatsApp** now sends **only the PDF file** through the device's Share
  window (choose WhatsApp, then the customer): no message text. On a Windows
  computer this needs the WhatsApp app. Without file sharing, the PDF is
  saved and a button opens the customer's chat to attach it. No more blank
  tabs.

## 2026-10-22: Food receipts are now a compact PDF

**What changed**
- The buyer's receipt is now a **PDF**: one compact page (no empty space)
  with the MatchDay Kitchen logo and only the payment details.
- **WhatsApp:** on a phone the PDF file itself is shared to WhatsApp (choose
  the buyer); on a computer the chat opens with the receipt and a PDF link.
  The broken characters (�) in the WhatsApp message are fixed (no emojis).
- **Email:** the PDF is attached. New **PDF** button on delivered orders.
- The receipt page has **Download the receipt (PDF)**.

## 2026-10-22: Kitchen Screen shows incoming orders and updates at once; buyer email optional

**What changed**
- The **Kitchen Screen** now shows a grey strip **"Coming in, NOT PAID yet:
  don't cook yet"** with WhatsApp orders waiting for payment and card payments
  in progress, so the kitchen sees every order as soon as it is placed. Paid
  orders still go to NEW as before.
- The Kitchen Screen now updates **instantly** (the same live connection as
  the Live Order Board) instead of every 10 seconds.
- Why it looked dead before: it only shows paid orders, and WhatsApp orders
  only become paid when staff press "Payment received" on the Live Order
  Board; delivered orders leave the screen.
- The buyer's **email is now optional** on the food order form and the
  MatchDay Kitchen page ("only if you want your receipt by email"), also for
  Pay Online. Paystack gets the club's orders address when the buyer gives
  none.

## 2026-10-22: Food receipts by WhatsApp and email; board links open in a new tab

**What changed**
- On the **Live Order Board**, delivered orders have **Receipt to the buyer:
  WhatsApp | Email**. WhatsApp opens a chat with the buyer with the receipt
  ready to send; Email sends a receipt with the **MatchDay Kitchen logo**
  (needs Resend). Each shows a ✓ with the time once sent.
- New receipt page for buyers (from the link in the message): logo, items,
  total, seat, payment, and **Print or save as PDF**.
- **Notifications**, **Kitchen Screen** and **Orders list** on the board now
  open in a new tab, so the board stays open. Notifications opens Kitchen
  Alerts with this device's notification settings.

**Staff to do**
- Nothing. Email receipts start working once Resend is set up (HANDOVER-TODO).

## 2026-10-22: Website Health: three AI buttons on every problem

**What changed**
- Every problem on **Settings › Website Health** now has three buttons:
  **1. Fix it for me** (runs the website's safe fix, no AI cost),
  **2. Teach AI to fix this next time** (switch the safe fix to run by itself
  whenever the problem appears, or Claude's one-time setup steps and a
  request for the developer), and **3. Show me how to fix it myself**
  (numbered steps written by Claude for that exact problem).
- **Fix everything I can** at the top runs every safe fix at once.
- Lowest cost: Claude only when you press 2 or 3, the cheapest model, and
  each answer is saved and reused while the problem is the same. AI usage
  shows as "Website Health steps" in AI Settings.
- Switched-on automatic fixes run from the every-minute health job (at most
  every 6 hours per problem) and are written in the Activity Log.

## 2026-10-22: Score verification, Phase 7 (summary email, health checks, tests)

**What changed**
- **Matchday summary email** to the Data Officer and Super Admins once the
  day's conference matches are confirmed (or 4 hours after the last
  kick-off): results, sources, what is still open, the top of the table and
  Lobi Stars' position.
- **Website Health** checks the every-minute score check, automatic score
  sources, and old conflicts or reports waiting for review.
- Tests cover the whole flow: two sources agree → table; one source → no
  change; conflict alert; verified override; official correction; the same
  submitter counts once; message formats read by rules or Claude; team-name
  aliases and unmatched names; postponed / abandoned / awarded; points
  deductions; tie-breakers; the live table arrows; the missing-result
  reminder; and that prohibited websites can never be fetched.
- Score verification is now complete (Phases 1 to 7). The STAFF-GUIDE section
  37 explains every screen.

## 2026-10-22: Score verification, Phase 6 (licensed data API)

**What changed**
- The website can now check a **licensed football data API** (API-Football
  or Sportmonks) by itself: every 2 minutes on matchdays, every 6 hours
  otherwise. It is one source and stays off until a Super Admin confirms the
  licence with a note and the key is added.
- **Coverage test** on League › Score Sources now really checks the service
  (today's matches, recognised team names).
- Each automatic source shows a status (working / not working / waiting /
  off), last checked and last success.
- The legal rule is built in and tested: no request is ever made to a source
  that is off, has no confirmed licence, uses a non-secure address, or is a
  prohibited website (Soccerway, Sofascore, Flashscore…).

**Staff to do**
- Only if the club buys a data plan: see HANDOVER-TODO A32 item (4).

## 2026-10-22: Score verification, Phase 5 (the table everywhere)

**What changed**
- **/table** now has a **mini scoreboard** of the round being played, and a
  **Live table** mode (when "count live matches" is on): confirmed scores of
  matches in play count as they stand, and the arrows show places gained or
  lost since kick-off.
- The **homepage** (under the next matches) and **Matchday Live** now show a
  small league table: the same data as /table.
- The table after each completed round is **saved** (Other Games › Saved
  tables); a later correction saves a new version with the reason.
- The table still can't be typed in by hand, and League › Results now goes
  through score verification (Phase 4), so nothing bypasses the rules.

**Staff to do**
- Check the official NNL tie-breaker order and points in League › Table &
  Rules (HANDOVER-TODO A32).

## 2026-10-21: Score verification, Phase 4 (the two-source rule now decides the table)

**What changed**
- A result now counts in the league table only when **two independent sources
  agree**, or staff mark it **official** or **verified**. One source alone is
  "Unconfirmed" and is not shown or counted (a setting can show unconfirmed
  scores; they still never count).
- **This includes Lobi Stars' own matches.** Live Match Control is one source;
  enter the final score in Other Games too (second source), or set a verified
  result.
- Full-time results typed in **League › Results** still update the table at
  once: they are saved as verified results.
- **Conflicts:** when sources disagree for more than 3 minutes, the match card
  turns red with each source's score side by side (**Accept this score**,
  **Enter correct score**, **Open match**). The Data Officer and Super Admins
  get a bell notification and an email.
- **Official corrections** replace any earlier result; the table is worked out
  again and the Super Admins are told.
- **Missing-result reminder** 115 minutes after kick-off (adjustable).
- New **Settings** at the bottom of League › Score Sources.
- Every decision is written in plain English in League History.
- The commentary partner's system can now send scores (Commentary Assist,
  needs `COMMENTARY_ASSIST_SECRET`).
- Fix: the "All Conference D" fixtures page no longer fails if a match has no
  valid kick-off date.

**Staff to do**
- On matchday, enter our own final score in Other Games as well as Live Match
  Control (see STAFF-MATCHDAY-GUIDE section 3a).

## 2026-10-21: Score verification, Phase 3 (score emails and WhatsApp messages)

**What changed**
- New **Matchday › Score Messages** (Website & Data Officer and Super Admins).
  - Paste a WhatsApp message and say who sent it.
  - Emails to **scores@lobistarsfc.com** arrive here automatically once that
    address is switched on.
- The website reads the scores itself for the usual formats (several matches
  per message). Only unclear messages go to Claude (AI), which reads but never
  decides. Every original message is kept.
- Unknown senders, unrecognised teams and anything the website isn't sure
  about wait under **Waiting for you** (bell notification and email to the
  Data Officer): **Approve** (choose the match) or **Reject** (with a reason).
- AI usage for this appears as "Reading score messages" in AI Settings.

**Staff to do**
- Switch on the scores@ address (HANDOVER-TODO A32). Optional: the commentary
  partner's email address for `COMMENTARY_SCORE_EMAILS`.

## 2026-10-21: Score verification, Phase 2 (Other Games, club network, official results)

**What changed**
- New **Matchday › Other Games** (Website & Data Officer and Super Admins):
  every conference match of the round as a phone-friendly card, with the
  confirmed score, every report received and a light (🟢 agreed, 🟡 one
  source, 🔴 disagree).
  - Quick entry: **−** / **+** for goals, status buttons, minute.
  - **Mark as official result** (note required) and **Set verified result**
    (reason required). Both are logged and can be withdrawn with a reason.
- New **Matchday › Club Network Submitters**: add trusted club officers; each
  gets a private link and an 8-digit PIN (shown once), with renew and remove,
  and each one's number of reports and accuracy.
- New public form **lobistarsfc.com/scores/submit/** for those officers:
  made for phones, with a human check and limits on wrong links/PINs and on
  how often a person can send.
- **Points adjustments** now have an optional **official reference** (NNL
  letter, date or link), shown with the reason under the public table. New
  shortcut **Matchday › Points Adjustments**.
- Nothing on the public table changes yet: the two-source rule that updates
  the table comes in Phase 4.

**Staff to do**
- Send the list of club officers who may send scores (HANDOVER-TODO A32).

## 2026-10-21: Score verification, Phase 1 (sources, score reports, team names)

**What changed**
- New **League › Score Sources** (Website & Data Officer and Super Admins):
  the seven places results can come from, each with on/off, priority and
  description.
  - The licensed data API and any other licensed source stay off until a
    Super Admin confirms a licence or written permission, with a note.
  - Soccerway, Sofascore, Flashscore and similar websites can never be read
    automatically without that.
- New **League › Unmatched Team Names**: team names from score reports that
  match no team. Link a name once and it is saved as one of that team's names.
- Behind the scenes:
  - every score report from every source is now stored and never overwritten;
  - "two independent sources" is defined (the same person twice counts once;
    the licensed API counts once).
- Nothing changes on the public site yet. The matchday screen, club network
  form, AI reading of score messages, the two-source rule and the automatic
  table follow in the next phases.

**Who it affects:** the Website & Data Officer and Super Admins.

**What staff need to do:** nothing yet.

---

## 2026-10-21: Phone header gets out of the way when scrolling

**What changed**
- On phones and tablets, the white header (logo, partner, search, basket,
  account) now slides away while you scroll down the page and comes back as
  soon as you scroll up a little. It is always shown at the top of a page,
  when the menu is open and when using a keyboard. The computer view is
  unchanged. Match Centre tabs and the programme reader bar move up with it.

**Who it affects:** fans on phones and tablets.

**What staff need to do:** nothing.

---

## 2026-10-21: AI Fix completed (everything from the audit)

**What changed**
- **Analytics** has a button on each recommendation:
  - **Click to fix** for Super Admins, **Prepare fix** for the other report
    roles (Head of Media, CRM Manager);
  - **Fix with my input** when Claude needs a few words.

  Those roles can now open AI Fix and prepare fixes; applying stays with the
  Super Admins.
- **Proposals**:
  - the old and new wording are shown side by side, with the new words
    highlighted;
  - **✎ Edit** before applying (checked again);
  - **Try again with a note**;
  - a **check the facts** warning on texts with facts;
  - Claude **asks for missing facts** instead of guessing.
- **Fix all**:
  - shows the fixes grouped by type, with the **estimated cost**, before
    sending;
  - an email when they are ready;
  - a **Ready to apply** list with tick boxes (Apply selected / Discard
    selected).
- **Fix history** page (every step, every AI email, with filters) and **Fix
  results** page (the figure each fix was meant to improve, at 0, 14 and 30
  days: better / worse / no change).
- **Applied fixes are checked daily:**
  - **verified** when Analytics no longer flags the problem;
  - **failed** if the change never went live, or the problem is still there
    after 30 days.
  - Undo asks first if the item was changed again since.
- **Weekly check-up**: up to 20 automatic fixes at half price, and a summary
  email with the month's spend. It runs once a week only.
- **Match Checklist › Draft with Claude** on the five writing tasks:
  - the match details are filled in automatically;
  - the draft is saved as a Draft in News or as posts to copy;
  - the task moves to *Submitted for review*.
- **Code proposals** (Super Admins, layout problems): saved on a separate
  GitHub branch for a developer, never live by themselves; download or email.
- **Safety and cost**:
  - emails and phone numbers typed by staff are removed before anything goes
    to Claude;
  - the advanced (dearer) model can only be chosen for long writing and code;
  - a mock mode (`CLAUDE_MOCK`) and a dry-run command for testing without AI;
  - the budget warning email is recorded even if email isn't set up.
- **Match Checklist**:
  - optional separate **home** and **away** templates;
  - broken task links are reported to the Super Admins every day.
- The base database file (`schema.sql`) now works on a brand-new database.

**Who it affects:** Super Admins; Head of Media and CRM Manager (prepare
fixes); content editors (Draft with Claude in the checklist).

**What staff need to do:** nothing.

Optional:
- add "Pull requests: Read and write" to the GitHub token so code proposals
  open a pull request automatically (HANDOVER-TODO.md A31);
- enter the model prices on AI Settings (A30).

---

## 2026-10-21: Delete messages in the Inbox

**What changed**
- **🗑 Delete** on any Inbox conversation moves it to a new **Deleted** tab,
  where **↩ Restore** brings it back. Deleted conversations are removed for
  good after 30 days, with the original form message.
- **Delete forever** (Super Admins only) removes one straight away.
- A fan's reply to a deleted conversation brings it back. Deleted
  conversations don't count as unread or waiting anywhere (dashboard,
  notifications, daily summary, Website Health, search).

**Who it affects:** staff who answer the Inbox; Super Admins for Delete forever.

**What staff need to do:** nothing. See STAFF-GUIDE.md, "Deleting a conversation".

---

## 2026-10-21: Content editor changes go live by themselves again

**What changed**
- Cloudflare's automatic build (after every save in the content editor or
  push to GitHub) had been failing, because the website now needs Node.js 22
  and Cloudflare was using an older default. The project now tells Cloudflare
  to use Node 22 (`.node-version`); the first automatic build succeeded on
  21 Oct 2026.

**Who it affects:** everyone who edits News, Squad, Gallery or other pages in
the content editor: changes appear about 2 minutes after saving, without
waiting for the website manager.

**What staff need to do:** nothing.

---

## 2026-10-21: AI Fix (Settings › AI Fix and AI Settings, Super Admins)

**What changed**
- New **AI Fix** page: the Analytics recommendations sorted into what Claude
  can prepare, what needs a few words from staff first, and what only a person
  can do. Claude prepares (better Google titles and descriptions, news drafts
  saved as Draft, social media posts, a newsletter sign-up line); a Super
  Admin checks and presses **Apply**. Everything can be undone.
- New **AI Settings** page: monthly AI budget (default $10) with a warning
  email at 80% and a stop at 100%, this month's spend by feature, the model
  per feature (cheap by default), prices, the weekly scan and **Test
  connection**.
- Lowest cost: the cheap model everywhere, short answers, nothing sent twice,
  bulk work at half price (Message Batches). Claude only ever gets totals and
  page text, never fans' details, and cannot change the website itself.
- The weekly Analytics summary now counts towards the AI budget.
- Analytics › Recommendations has a **Fix with AI** button (Super Admins).
- **Prepare all automatic fixes** shows how many fixes it will send, confirms
  your click in a blue line under it ("Sending…", then "Received…"), and says
  when there is nothing automatic to prepare.
- Pages can now take a Google title and description from `src/data/seo.json`
  (empty for now, so nothing changed on the public site).

**Who it affects:** the three Super Admins.

**What staff need to do:** to let **Apply** change pages and save news
drafts, add the GitHub token (HANDOVER-TODO.md, A29). Optionally enter the
model prices on AI Settings (A30).

---

## 2026-10-21: Weekly summary by Claude switched on

**What changed**
- The optional weekly summary in **Admin › Analytics › Recommendations** is
  now on (Anthropic key and `AI_SUMMARY` added in Cloudflare). Claude writes
  a short plain-English report every Monday from the website's totals only (no
  names, emails, phones or orders). **Write a new summary now** makes one at
  any time.
- Headings in the summary show in bold instead of with stars around them.

**Who it affects:** staff who read Analytics.

**What staff need to do:** nothing. The key uses prepaid credit at
console.anthropic.com (a few US cents a week); top it up if the summary stops.
To switch it off, delete `AI_SUMMARY` in Cloudflare.

---

## 2026-10-21: Match Checklist (Matchday › Match Checklist)

**What changed**
- New **Match Checklist** in the Matchday menu: every upcoming Lobi Stars
  match gets its own list of tasks (31 for a home match, 25 for an away match),
  grouped Before / During / After the match, made by itself from a master
  template as soon as the match is in the fixtures. Due times follow kick-off
  if it moves.
- Every staff login (except gate and kitchen helpers) can see it, add notes,
  upload files (PDF, JPG, PNG, DOCX, XLSX, up to 10 MB) and set a task to
  *Submitted for review*. **Only Super Admins tick tasks as done**, choose
  owners and close checklists; the website refuses anyone else.
- **Go to task →** buttons open the right admin page for the match (19 of the
  33 tasks; the rest happen outside the website). A **Checklist task** bar on
  that page has *Back to checklist* and *Mark as submitted for review* /
  *Mark as done*.
- **Download PDF**, **Print view** (empty tick boxes) and **Email PDF**.
- A daily reminder email at 08:00 (Lagos time), from 3 days before kick-off:
  one email per person listing what is overdue, due today and due in the next
  3 days. Super Admins can change the time, days and recipients, and send a
  test.
- Super Admins edit the master list in **Templates** (with task links and a
  *Test link* button) and see closed checklists in **Archive**.
- Signing in from a link in an email now brings you back to that page (only
  pages of the admin are allowed). The "no access" page has a *Back to
  checklist* button when you came from a checklist task.
- The website sets some tasks to *Submitted for review* by itself when it
  sees the work done in Live Match Control or the Matchday Programme
  (line-ups, squad, stats, photos, full-time result, match report, programme).
  A Super Admin still ticks them done.
- Fix: **Live Match Control** and **Match Tickets & Settings** no longer
  send you to the login page when opened in a new tab while you are signed in
  (for example from a link in an email).

**Who it affects:** all admin staff; Super Admins for ticking off tasks.

**What staff need to do:** nothing to set up. Super Admins: look through
**Templates** once and add owners; see HANDOVER-TODO.md (G1) for links to
add to the tasks that have no page on the website.

---

## 2026-10-21: Lobi Stars FC Live connected to Aeson Sports Radio's on-air status

**What changed**
- **Admin → Commentary** has a **Broadcast partner: Aeson Sports Radio** box:
  Aeson's status address, the primary and backup listen addresses (the same
  fields as before), and a webhook secret saved encrypted and never shown again.
- The commentary player (on /commentary, Matchday Live and the homepage
  banner) now shows **Live now** only while Aeson is on air during a match's
  commentary window, **Starting soon** when the window is open but Aeson isn't
  on air yet, and **Off air – next match: …** otherwise. While live it shows
  the score, the minute, the goal scorers and the commentators' names. The
  score and scorers come from Live Match Control first.
- If the primary listen address fails, the player switches to the backup
  straight away (before: after two failures), and alternates if needed.
- Aeson can push on-air / off-air changes to the website (signed with the
  shared secret), so the player updates within seconds; otherwise the website
  reads Aeson's status every 15 seconds. If Aeson's status can't be read, fans
  see "Off air" outside match windows and can still listen during them.
- **Test stream** and **Website Health** now also check Aeson's status feed.
- Nothing on the public pages names Aeson or links to it (white-label).

**Staff need to:** agree a webhook secret with Aeson and save it in the
Broadcast partner box; give Aeson the webhook address shown there. The stream
address itself still waits for Aeson's server (handover A7).

**Handbook:** STAFF-GUIDE.md › 9 (Broadcast partner; What fans see on the
player); STAFF-MATCHDAY-GUIDE.md › 11; technical: COMMENTARY-STREAM-SETUP.md ›
Status feed and webhook; audit: docs/radio-audit.md.

---

## 2026-10-20: Faster, sturdier site: only dynamic addresses run the website code

**What changed**
- Cloudflare was running the website's code for every single request,
  including every font, picture and script (because the site has more than
  100 dynamic addresses, Cloudflare's automatic setting falls back to "all").
  Two consequences: in busy moments some requests were cut off for using too
  much processing time (the Website Health "Request failed", and occasionally a
  font, logo or match list), and the free plan's 100,000 requests a day would
  have run out at around 3,000 page views, a real risk on a match day.
- A routing file now sends only the dynamic addresses (data, admin, short
  links, match pages and so on) through the code; pages, fonts, pictures
  and scripts are served directly, faster, without using the daily allowance.
  The build checks the file stays complete.
- Website Health checks 3 pages per step instead of 8, so each step stays
  within Cloudflare's per-request time limit (more, shorter steps).

**Staff need to:** nothing.

---

## 2026-10-20: Website Health: "Request failed" fixed; Telegram and shop wording

**What changed**
- Pressing **Run full check now** could show "Request failed" when one step
  of the check took longer than Cloudflare allows for a single request. The
  check itself always finished in the background, but the page stopped
  following it. The page now retries a slow step ("A slow step is being
  retried…") and carries on to "Check finished".
- "Social media links work" no longer warns about a missing Telegram address
  while the club has no public Telegram channel connected (handover A12).
  Once one is connected, its t.me link is used and checked.
- Shop product names in Website Health now show the season ("2026/27 Away
  Jersey") instead of "{season} Away Jersey", as on the shop page.

**Staff need to:** nothing.

---

## 2026-10-20: Backup restore tested (passed)

**What changed**
- The newest automatic backup was unlocked with the club's backup key and
  rebuilt into a separate test database (never the live one), following the
  disaster-recovery steps. All 105 tables and 7,115 rows came back exactly,
  and key tables matched the live site. The key file, the backup file and the
  test database were deleted afterwards.
- Recorded in DISASTER-RECOVERY.md › Restore tests.

**Staff need to:** a Super Admin presses **Mark restore tested** in
Admin › Website Health (the next test is due within 90 days, by mid-January
2027).

---

## 2026-10-20: Homepage group photo fixed on phones; full phone/tablet/desktop check

**What changed**
- The group photo slide (six fans in club shirts) on the homepage no longer
  shows black above and dark red below on phones. The whole group is shown
  across the screen, slightly larger, with its top and bottom edges fading
  into a soft, blurred copy of the same photo. Tablets held upright get the
  same treatment.
- Each hero slide in the CMS has a new setting **On phones and tablets**:
  "Fill the screen" (default) or "Show the whole photo" (for wide group
  photos).
- Every public page (80 pages) was checked on a phone, a tablet and a
  computer screen: no sideways scrolling, broken pictures or page errors.

**Staff need to:** nothing.

**Handbook:** STAFF-GUIDE.md › Homepage hero photos.

---

## 2026-10-20: TikTok connected (all social accounts now linked)

**What changed**
- The club's TikTok account (https://www.tiktok.com/@lobistarsfc) is
  connected: the TikTok icon in the footer, the Contact page, the "Follow us"
  links, the newsletter footer and the Share Hub now open it.
- All six accounts are now live: Facebook, X, Instagram, YouTube, TikTok and
  the WhatsApp Channel. Nothing is shown as "coming soon" any more.

**Staff need to:** nothing. To change an address later: Content CMS ›
Site Settings › Social links.

---

## 2026-10-20: Analytics charts and downloads (Excel, PowerPoint, PDF, PNG, CSV)

**What changed**
- More charts on Admin › Analytics:
  - **pie charts:** Google search by device and by country, GA4 visits by
    device (next to "How visitors arrived");
  - **bar charts:** top search phrases (clicks and appearances), top pages
    (search clicks, GA4 sessions and page views), key events this period
    against the period before, top 10 pages and top states.
- **Download & present** buttons at the top of the page:
  - **Excel (all data):** one file, one sheet per section (21 sheets:
    Summary, daily visits, sources, devices, pages, states, matchday,
    commentary, partners, Google daily, search phrases, pages from all
    sources, countries, GA4 channels and devices, key events, at a glance,
    recommendations with their steps);
  - **PowerPoint slides:** a ready-made deck in club colours: title,
    key figures, at a glance, one slide per chart, one slide per
    recommendation with its steps;
  - **Print / PDF:** a clean printable report (no menus or buttons, every
    "How to do it" guide open). Choose "Save as PDF" in the print window.
- Under every chart a **Chart (PNG)** button (a picture with its title and
  period, for WhatsApp or slides), and under every table a **Table (CSV)**
  button (opens in Excel).
- Downloads use the period chosen at the top. The fan sign-up list (names)
  is never included in any download.

**Staff need to:** nothing.

**Handbook:** STAFF-GUIDE.md › Charts, downloads and presentations.

---

## 2026-10-20: Recommendations box on the Analytics page (analytics intelligence, Phase 4)

**What changed**
- Admin › Analytics has a **Recommendations** box near the top. The website
  analyses the last 28 days (Google search, GA4 and its own counting, compared
  with the 28 days before) and shows:
  - **At a glance:** a few plain-English sentences on how things are going;
  - **recommendations**, each with a priority (Do this first / Worth doing /
    When you have time), what was found (with the figures), a **"How to do it"
    step-by-step guide** and a button to the right place (Search Console, News,
    Newsletter, Share Hub…).
- What it looks for: pages Google shows often but few people click (with a
  suggested new title), search phrases just below the top of Google, busy
  pages that don't appear in Google, a drop in Google clicks, phone visitors
  leaving sooner than computer visitors, pages people leave quickly, ticket and
  food checkouts started but not finished, few newsletter sign-ups, few visits
  from WhatsApp and social media, supporters abroad, and a stopped sync.
- **Mark as done** hides a recommendation for 30 days (recorded in the
  Activity Log); **Show again** brings it back.
- Optional **weekly summary written by Claude** (Mondays after 06:00). It is
  **off** and costs nothing unless switched on (handover A28). It receives
  only totals, never names, emails, phone numbers or orders.
- Only staff with "All reports" analytics access see the box.

**Staff need to:** nothing. To switch on the Claude summary, see handover A28.

**Handbook:** STAFF-GUIDE.md › Recommendations.

---

## 2026-10-19: "Google & Search" on the Analytics page (analytics intelligence, Phase 3)

**What changed**
- Admin › Analytics has a new **Google & Search** section, using the same
  period buttons (Today, 7 days, 30 days, This season, Custom) and comparing
  with the period before:
  - Google search: clicks, appearances in Google, click rate, average
    position (lower is better: "2.8 places higher" is good news);
  - GA4: sessions, users, engagement rate, average session length;
  - one day-by-day chart with the website's own page views, GA4 sessions and
    Google search clicks and appearances;
  - top search phrases, GA4 channels (how visitors arrived), the 10 key
    events, Google search by country;
  - one table per page joining search clicks, appearances, click rate,
    position, GA4 sessions and the website's own page views.
- **Sync now** fetches the last 4 days from Google straight away (with
  progress), and the section shows when the last sync ran and any problem.
- Only staff with "All reports" analytics access see it; other roles that can
  open Analytics (broadcast, partner reports) don't.

**Staff need to:** nothing. GA4 figures appear 24–48 hours after GA4 was set
up (19 Oct); search figures are already there from 30 Sep.

**Handbook:** STAFF-GUIDE.md › Google & Search data.

---

## 2026-10-19: Daily Search Console and GA4 sync (analytics intelligence, Phase 2)

**What changed**
- The website can now copy Google Search Console figures (clicks,
  impressions, click rate, position: in total and by page, search phrase,
  country and device) and GA4 figures (sessions, users, engagement by page,
  channel and device, plus the 10 key events) into its own database, once a
  day. Nothing is shown on screen yet: the "Google & Search" part of
  Admin › Analytics comes in Phase 3.
- The first sync takes the last 90 days; after that a daily sync from 05:00
  Nigeria time re-reads the last 4 days (Search Console figures arrive 2–3 days
  late). It works in small steps, retries when Google is busy, and records any
  failure in the Activity Log without stopping the rest.
- Staff with "All reports" analytics access can press **Sync now** (Phase 3
  page; the address is /api/admin/analytics-sync).
- Only totals come from Google; no names, emails, phone numbers or orders.
- The timer Worker (lobistars-kitchen-cron) calls the new sync job.

**Staff need to:** set up the Google service account and give it access
(handover A27). Until then the sync does nothing.

**Handbook:** STAFF-GUIDE.md › Google & Search data.

---

## 2026-10-19: Google Analytics 4 with consent (analytics intelligence, Phase 1)

**What changed**
- Google Analytics 4 can be switched on with the `GA4_MEASUREMENT_ID` setting.
  It loads **only after a visitor presses Accept** in the cookie banner
  (Consent Mode: everything denied by default; only analytics granted after
  Accept; advertising features off). Before that nothing is sent to Google;
  choosing Reject later switches it off and removes its cookies.
- Ten key events with no personal data: ticket_purchase_start,
  ticket_purchase_complete, kitchen_order_start, kitchen_order_complete,
  newsletter_signup, membership_signup, watch_live_click,
  whatsapp_channel_join_click, social_click (platform) and
  prediction_submitted. Page addresses are sent without their ?query part
  (order and sign-in links carry private tokens).
- Fixed: pages reached with the menu's quick (in-page) navigation were not
  counted by the website's own visitor counting either; they now are.
- The cookie banner mentions Google Analytics and links to the Privacy Policy;
  the Privacy Policy (section 4) explains Google Analytics.

**Staff need to:** create the GA4 property and add the Measurement ID in
Cloudflare (handover A26). Until then GA4 stays off.

**Handbook:** STAFF-GUIDE.md › Google Analytics 4.

---

## 2026-10-19: MatchDay Kitchen menu, stand drop-down; VIP tickets ₦500

**What changed**
- **Ticket prices:** every home match still to be played is now Popular Stand
  ₦100, Cover Stand ₦200, **VIP ₦500** (VIP was ₦300). Tickets already bought
  keep the price paid. Change any match in Commerce › Match Tickets.
- **MatchDay Kitchen seat:** "Section" is a drop-down with **Popular Stand,
  Cover Stand and VIP Seating** (it was free text, so fans didn't know what to
  write). The phone number was already asked for (and required) at checkout,
  next to the name, for both Pay Online and WhatsApp orders.
- **New menu:** 39 items in 5 categories: MatchDay Combos (shown first),
  Meals, Suya & Grills, Snacks, Drinks. Every item states its portion (for
  example "3 skewers, about 300 g"), spice level and badges (Best Seller, New,
  Spicy). Every combo is cheaper than buying its items separately. The old
  sample items are archived (kept for past orders).
- Until the kitchen uploads its own photos, each item shows a large food emoji
  instead of initials.
- **Brand promise** under the MatchDay Kitchen title: "Great Food. Every Match.
  Order online. Enjoy from your seat."

**Staff need to:** upload real photos of each dish and confirm prices and
portions with the caterer (Admin › Food › Menu; handover D6).

**Handbook:** STAFF-GUIDE.md › MatchDay Kitchen (stands list).

---

## 2026-10-19: Phones: the footer no longer lifts when scrolling to the end

**What changed**
- On phones, scrolling past the end of a page no longer bounces the page and
  shows a white strip under the black footer (which made the footer look as if
  it was moving up). The elastic bounce at the page edges is switched off on
  phones, and the area behind and below the footer is the footer's dark colour.
  (On Android, this also turns off "pull down to refresh" on the website.)
- Checked every page at phone, tablet and desktop width: no sideways
  scrolling, broken pictures or failed files. The only messages came from
  Cloudflare's anti-robot box itself (not the website).

**Staff need to:** nothing.

---

## 2026-10-19: WhatsApp food orders go to 0708 009 4985

**What changed**
- "Order on WhatsApp" (MatchDay Kitchen) now sends fans' orders to
  **0708 009 4985** (+234 708 009 4985) instead of 0903 039 9416. Changed in
  the live kitchen settings (Admin › Food › Menu › Order on WhatsApp) and as the
  built-in default; the programme editor's "Order food on WhatsApp" preset uses
  it too.
- The club management number 0903 039 9416 on the Contact and Help pages is
  unchanged.

**Staff need to:** make sure someone answers 0708 009 4985 on WhatsApp on
matchdays (handover D7).

---

## 2026-10-19: WhatsApp Channel changed

**What changed**
- The website's WhatsApp Channel links now open the "Lobi Stars (Yes Father
  Channel)" channel (https://whatsapp.com/channel/0029VaeAqYI8qIzwLEdy3E1o)
  instead of the channel connected earlier today: the homepage card, the footer
  icon, the channel strips, the Contact page and the Share Hub.

**Staff need to:** nothing.

---

## 2026-10-19: YouTube connected; Facebook and Instagram confirmed

**What changed**
- The club's YouTube channel (https://www.youtube.com/@lobistarsfootballclub4809)
  is connected: the footer YouTube icon, the Contact page and the Share Hub
  open it.
- Facebook (https://www.facebook.com/LobiStars) and Instagram
  (https://www.instagram.com/lobistarsfc) were confirmed by the club; the
  website already linked to these exact pages.
- Only TikTok is still "coming soon".

**Staff need to:** send the TikTok address (handover C5).

---

## 2026-10-19: WhatsApp Channel connected

**What changed**
- The club's WhatsApp Channel (https://whatsapp.com/channel/0029VbDjpp55Ejxt1yY0g33E)
  is connected: the homepage "Join WhatsApp Channel" button, the footer
  WhatsApp icon, the "Join our WhatsApp Channel" strips on Watch Live and news
  articles, the Contact page and the Share Hub now open it (in a new tab).
- YouTube and TikTok are still shown as "coming soon" until their addresses
  are sent.

**Staff need to:** send the YouTube and TikTok addresses (handover C5).

---

## 2026-10-19: Homepage membership: clearer heading

**What changed**
- The small gold line above "Official 2026/27 Membership" on the homepage now
  reads "Join Lobi Stars Football Club Membership" (was "Join the Red & Gold
  family"), so fans know it is the club's own membership.

**Staff need to:** nothing.

---

## 2026-10-19: Phones: no big empty space above the footer

**What changed**
- On phones, every page now ends with a short, even space (about 32 px)
  before the black footer, instead of 120 to 400 px of empty space. Short pages
  are no longer stretched to 60% of the screen height, the footer's 70 px top
  margin is removed on phones, and the extra bottom padding of the page
  containers (standard pages, legal pages, partners, Stats, Awards, Predict &
  Win, Man of the Match, Commentary, Rewards, Hospitality, Season Tickets) is
  the same 32 px. The Match Alerts box no longer keeps a blank line under its
  button until there is a message.
- Tablets and computers are unchanged.

**Staff need to:** nothing.

---

## 2026-10-19: Footer tagline: Makurdi removed

**What changed**
- The footer tagline on every page now reads "The Pride of Benue. Proudly
  representing Benue State since 1969." (was "...representing Makurdi and
  Benue State..."). It can be edited in the Content CMS (Site Settings & Shop ›
  Season, Homepage Stats & Footer Text).

**Staff need to:** nothing.

---

## 2026-10-19: Footer social icons: even spacing on phones; new Instagram icon

**What changed**
- On phones the six social icons spread evenly across the full width (the
  first at the left edge, the last at the right, equal gaps). Computers and
  tablets are unchanged.
- A new Instagram icon: a clean camera glyph on Instagram's own colours,
  filling the circle to its edge (the old one showed a band at the top, so it
  looked cut).

**Staff need to:** nothing.

---

## 2026-10-19: WhatsApp Channel card on phones: green background

**What changed**
- On phones, the homepage "Join the Lobi Stars WhatsApp Channel" card sits on
  a full-width WhatsApp-green band (bright green fading lighter to the right),
  with the white card floating on it and green showing all round, instead of a
  white box with a green stripe. The green box has rounded corners that follow
  the card's curve and ends at its green edge: around it is the same dark as
  the sections above and below (no white). Tablets and computers are unchanged.

**Staff need to:** nothing.

---

## 2026-10-19: Homepage hero: line removed

**What changed**
- The small gold line "Pride of Benue · Makurdi, Nigeria" above "Lobi Stars"
  in the homepage hero is removed. The hero now starts with the club name.
  ("Pride of Benue" elsewhere, such as the footer tagline, is unchanged.)

**Staff need to:** nothing.

---

## 2026-10-19: Footer: "Follow us on social media"

**What changed**
- The footer's social icons have one heading, **"Follow us on social media"**
  (in gold), covering every account. The separate "Follow us on WhatsApp" line
  is gone: the WhatsApp icon is with the others.

**Staff need to:** nothing.

---

## 2026-10-19: YouTube, TikTok and WhatsApp Channel shown before their links

**What changed**
- The YouTube, TikTok and WhatsApp Channel icons (footer), the "Follow us on
  WhatsApp" link, the homepage "Join the Lobi Stars WhatsApp Channel" card and
  the WhatsApp Channel strips (Watch Live, news articles) are now **visible**.
  Until the club sends each address they are **not clickable** (nothing
  happens; "Coming soon" on hover); the Contact page lists them as text.
- When an address is put in (Content CMS › Social links, replacing the
  `REPLACE_WITH_…` placeholder), that item becomes a working link with no other
  change. Facebook, X and Instagram work as before.

**Staff need to:** send or enter the three addresses (handover C5).

---

## 2026-10-19: Homepage on phones: shorter match section

**What changed**
- On phones (up to 767 px wide) the homepage "Upcoming Matches" section shows
  only its heading and a full-width **See all matches** button (to /fixtures),
  followed straight by MatchDay Kitchen. The next match is still the featured
  match bar above it, chosen automatically as before.
- Tablets and computers are unchanged (checked: identical screenshots). The
  match cards stay in the page, only hidden on phones, so countdowns, share
  buttons and search engines are unaffected.

**Staff need to:** nothing.

---

## 2026-10-19: WhatsApp button removed; one social links list; WhatsApp Channel card

**What changed**
- The floating green "Chat on WhatsApp" button is gone from every page. The
  management number 0903 039 9416 is shown on the Contact page (next to
  WhatsApp) and the Help page ("Still need help?"). MatchDay Kitchen WhatsApp
  ordering is unchanged.
- One shared list of the club's social links (src/data/social.ts), filled from
  the Content CMS social links. YouTube, TikTok and WhatsApp Channel hold
  `REPLACE_WITH_…` placeholders until the club sends the addresses; a
  placeholder or empty address is never shown.
- Footer social icons come from that list: "Lobi Stars on …" labels, open in
  a new tab, 44 px touch targets; plus a "Follow us on WhatsApp" link once the
  channel address is set.
- Homepage: a new "Join the Lobi Stars WhatsApp Channel" card just above the
  newsletter (Official channel, a green Join WhatsApp Channel button, "Free to
  join. Your phone number stays private."), shown only once the channel
  address is real.

**Staff need to:** put the YouTube, TikTok and WhatsApp Channel addresses in
the Content CMS (handover C5).

**Handbook:** STAFF-GUIDE.md › Social links and the WhatsApp Channel.

---

## 2026-10-19: Social links entered once

**What changed**
- The Share Hub uses the club's social links from the Content CMS (Site
  Settings › Social links) when a platform has no address of its own, so each
  address is entered once (footer icons, Share Hub and Website Health). Facebook,
  X and Instagram now show in the Share Hub.
- Website Health's "Social media links work" check counts those links too.

**Staff need to:** add the YouTube, TikTok and WhatsApp Channel addresses in
the Content CMS (handover C5).

---

## 2026-10-18: Data Backup: clear confirmation when sending

**What changed**
- **Send one now** shows "Sending…" and can't be pressed again while it works,
  then a green confirmation right under it (time, address, the email subject)
  and a notice at the bottom of the screen. Pressing it again within 2 minutes
  asks first. Every other message on the Data Backup page also appears as a
  notice at the bottom, so it is seen wherever you are on the page.

**Staff need to:** nothing.

---

## 2026-10-18: Website Health (Super Admins only)

**What changed**
- Settings › Website Health is rebuilt: about 55 read-only checks in 9 groups
  (pages and content, fan journeys, payments, email, matchday and broadcast,
  background tasks, security, outside services, speed). Each problem says what
  is wrong, why it matters, numbered fix steps and who should fix it, with
  Check again, Fix it (safe fixes only, confirmed and logged), Copy details
  for developer, Mark as acknowledged and History. A score card, group cards,
  "Run full check now" with progress, and a printable PDF report.
- A **🩺 Website Health** button at the top of the Dashboard with a green /
  amber / red dot and the number of problems.
- Only the three Super Admins can open it (a new permission, refused to every
  other role on the server; Head of Media no longer sees it).
- Automatic: a full check every hour, a quick check every 15 minutes on home
  matchdays, an email and a bell alert when something breaks (to
  dkakaan@lobistarsfc.com; not repeated for 6 hours unless worse; "Resolved"
  when fixed), a daily summary of warnings at 08:00, 90 days of history and the
  30-day uptime.
- New public address `/health/ping` (answers "ok") for an outside uptime
  monitor. The website now records when Paystack last sent a payment
  confirmation, so a missing webhook is noticed.

**Staff need to:** nothing. Super Admins: set up the free outside monitor once
(handover A23).

**Handbook:** STAFF-GUIDE.md › 29. Website Health.

---

## 2026-10-18: Weekly encrypted backup by email (and into Google Drive)

**What changed**
- Every Monday morning (after that night's backup) the website emails the
  encrypted backup to the address set in Settings › Data Backup (set to
  **dkakaan2@gmail.com**); **Send one now** sends one straight away. A failed
  send is alerted like a failed backup.
- New scripts/google-drive-backup-saver.gs: a free Google script for
  dkakaan2@gmail.com that saves each emailed copy into the Drive folder "Lobi
  Stars website backups" and keeps the newest 12.

**Staff need to:** set up the Google script once (DISASTER-RECOVERY.md, Part 1).

**Handbook:** STAFF-GUIDE.md › Data backup; DISASTER-RECOVERY.md.

---

## 2026-10-18: Disaster recovery: encrypted copies outside Cloudflare

**What changed**
- Settings › Data Backup › Automatic backups: **Download encrypted copy** for
  each day: the whole backup, still locked with the backup key, as one file to
  keep in Google Drive or on a USB stick. The page shows when the last copy was
  kept and turns red after a month.
- Each nightly backup now also holds the database structure, so a brand-new,
  empty database can be rebuilt from it.
- New tool scripts/decrypt-backup.mjs unlocks an encrypted copy with the key;
  scripts/restore-backup.mjs now rebuilds the tables, loads them in the right
  order, fills the "no password set" marker where passwords were left out, and
  adds the indexes and the Activity Log protection after the rows.
- New DISASTER-RECOVERY.md: the monthly habit for the club and step-by-step
  recovery for every situation, up to losing the Cloudflare account. Tested:
  an empty database was rebuilt and every table matched.

**Staff need to:** a Super Admin downloads the encrypted copy once a month
(handover A22).

**Handbook:** STAFF-GUIDE.md › Data backup; DISASTER-RECOVERY.md.

---

## 2026-10-18: Clear the Recent security events list

**What changed**
- Settings › Login & Security › Recent security events has a **Clear this
  list** button, shown only to the Super Admin who receives the security
  emails (dkakaan@lobistarsfc.com). The list then shows only newer events.
- Nothing is deleted: the Activity Log keeps the full history (it can't be
  changed, so nobody who broke into an account could hide what they did), and
  "list cleared" is itself recorded.
- If someone changes who receives the security emails, the previous person is
  emailed.

**Staff need to:** nothing.

**Handbook:** STAFF-GUIDE.md › Login & Security.

---

## 2026-10-18: Security emails to one chosen Super Admin

**What changed**
- New setting in Settings › Login & Security › Security alerts: **Send
  security emails to** every Super Admin, or only one of them. Set to
  **dkakaan@lobistarsfc.com**. It covers the alerts, the weekly security
  summary, warnings about changed payment/email keys and the monthly access
  review. Every Super Admin still sees the alerts in the 🔔 bell.
- Emails about a person's own account still go to them, and
  dkakaan@lobistarsfc.com now gets a copy (marked "Copy:") of: password
  changed, two-step login turned on or off, a backup code used (a new device
  and a lockout already reach them as alerts). Sign-in codes and password
  links are never copied, so nobody else can use them.
- Approval requests (new staff, big points changes and so on) go to the
  Super Admins who can approve **and** to dkakaan@lobistarsfc.com.

**Staff need to:** nothing.

**Handbook:** STAFF-GUIDE.md › Activity Log and security alerts; Login & Security.

---

## 2026-10-18: Staff access plan, Phase 7: data protection and backups

**What changed**
- Fans' emails and phone numbers are **partly hidden in every list**
  (`a***@gmail.com`, `0803****21`); the full details are only on the fan's own
  page, for roles allowed to see fan accounts.
- **Downloads of fans' details need a fresh two-step code** at the moment of
  downloading (plus download rights), and file names include the date and the
  downloader's initials. The ticket orders download now also needs download
  rights and is logged.
- **Deleting a fan's data** now also clears season-ticket and ticket-shop
  orders bought with their email.
- **Automatic encrypted backups every night** (02:00) to separate storage, kept
  30 days; programme files copied weekly; a **Last backup** card on the
  dashboard; alerts if a backup fails or is late; **Start a backup now** and
  **Download for restoring**; a restore tool for the developer
  (scripts/restore-backup.mjs) and steps in the handbook.
- **New role: Contractor:** temporary access (at most 14 days) without fans'
  data, downloads, staff or logs; every sign-in is reported to the Super Admins.

**Staff need to:** nothing. The developer switches the automatic backups on
(handover A22).

**Handbook:** STAFF-GUIDE.md › Protecting fans' data; Data backup (section 25);
Staff roles (Contractor).

---

## 2026-10-18: Staff access plan, Phase 6: Activity Log and alerts

**What changed**
- **Activity Log** shows who, what, when and from where (device and country;
  network address for Super Admins only), with filters for person, type and
  dates, and "Show older". League, Rewards and ticket changes (refunds, points
  adjustments) now appear there too, plus score and match status changes.
- Entries **can't be changed or deleted** (enforced by the database) and are
  kept for at least 12 months.
- **Security alerts** to the Super Admins by email and in the bell: fan-data
  downloads and backups, role and permission changes, emergency code use,
  two-step login resets, lockouts, new-device sign-ins by Super Admins and CRM
  Managers, and more than 10 failed sign-ins in 10 minutes.
- **Weekly security summary** email every Monday from 08:00.
- The Export Log also lists backups.

**Staff need to:** nothing.

**Handbook:** STAFF-GUIDE.md › Activity Log and security alerts.

---

## 2026-10-18: Staff access plan, Phase 5: matchday helper accounts

**What changed**
- New **Commerce › Matchday Helpers** page (Matchday Operations Manager and
  Super Admins): make a temporary **Gate** or **Kitchen** helper for one match
  (name, phone, match). Each gets a username, a 6-digit PIN and a one-time QR
  login link, with **Share on WhatsApp**.
- Helpers sign in at **lobistarsfc.com/helper** (or with the link) and see only
  their one screen: the gate ticket scanner or the Kitchen order board. No menu
  or other pages; the gate shows only the fan's first name.
- Their login lasts the whole match day on that device (no 30-minute timeout,
  no two-step login) and stops at 23:59 on match day (or a set finish time; at
  most 06:00 the next morning). **New PIN**, **Later finish** and **Switch off**
  (signed out at once). Five wrong PINs lock it for 15 minutes.
- Every ticket scan records the helper's (or staff member's) name; kitchen steps
  already did. The gate scanner now also accepts a staff login with scanner
  access, and shows only the fan's first name.

**Staff need to:** the Ops Manager makes helper logins before each home match.
Later: remove the old shared gate code (handover A21).

**Handbook:** STAFF-GUIDE.md › Creating matchday helper accounts;
STAFF-MATCHDAY-GUIDE.md › Gate and kitchen helpers.

---

## 2026-10-18: Staff access plan, Phase 4: approvals for sensitive actions

**What changed**
- New **Settings › Approvals** page (Super Admins). These wait for another
  Super Admin's approval: inviting new staff; giving someone Super Admin or a
  role that can download fan data; adding "Download fan contact data" to a
  role; adjusting Rewards points by more than 1,000; news articles ticked
  **Official statement** (optionally every article). Each can be switched off.
- Nobody approves their own request; rejecting needs a reason; the person
  asking is emailed the decision; approvers get an email and a 🔔 notice; all
  recorded in the Activity Log.
- **Official statements:** a new tick in the Content CMS. The article stays off
  the website until approved, and an edit needs approving again. The News
  screen shows "Waiting for approval".
- If nobody else could approve, the action goes ahead and is recorded (the club
  is never stuck).
- The season Prediction League prize (CMS) can only be changed by Super Admins.
  The Predict & Win prize per game is fixed in the code.
- Paystack and email keys (in Cloudflare): any change is noticed within a
  minute, recorded and emailed to the Super Admins (keys never shown).

**Also today:** the Live Order Board and Kitchen Screen always show the newest
open orders (a limit could hide the newest on a very busy day).

**Staff need to:** nothing. Optional: a Cloudflare deploy hook so approved
statements appear within 2 minutes (handover A20).

**Handbook:** STAFF-GUIDE.md › Approvals; section 1 (Official statements).

---

## 2026-10-18: Website Health project, Phase 1: the three Super Admins

**What changed**
- Only three people can be Super Admins: dkakaan2@gmail.com,
  dkakaan@lobistarsfc.com and marvinmanex@gmail.com. The list is the
  `SUPER_ADMIN_EMAILS` server setting in Cloudflare and can't be changed from
  the website. Emails are matched ignoring capitals and spaces.
- Full Super Admin access needs all three: the Super Admin role, an email on
  the list, and the email proven by accepting the invite. A fourth Super Admin
  can't be made, and listed Super Admins can't be given another role.
- Their accounts are made automatically from the list (an existing account is
  upgraded, never duplicated). **Send the Super Admin invites** on Login &
  Security emails their invites. Super Admins must set up two-step login before
  they can open anything (no 7-day grace).
- A change to the list is recorded in the Activity Log and emailed to everyone
  on the old and new list. If a Super Admin is disabled, the other two are
  emailed.
- **New role: Head of Media.** All content, matchday, broadcast, fans and
  Inbox, Rewards, partners, commerce, reports and site settings; not staff,
  approvals, logs, security settings, Website Health or service keys. Anyone
  holding the Super Admin role who isn't on the list gets Head of Media rights
  and is moved to Head of Media.
- The @lobistarsfc.com email rule (when switched on) exempts only the three
  Super Admin emails.
- **The old emergency admin code** keeps working until the Super Admins are set
  up. Once two of the three have signed in with two-step login, **Switch off the
  admin code** retires it. After that it's refused, recorded and reported, and
  the three Super Admins are each other's backup.
- Super Admins with a Gmail address see a one-time reminder to switch on Google
  2-Step Verification. Their confirmation is recorded.

**Who it affects:** the three Super Admins. There were no staff accounts on
the live site, so nobody had to be moved to Head of Media.

**Staff need to:** the three Super Admins accept their invites (handover A19).

**Handbook:** STAFF-GUIDE.md › Staff roles (Super Admin, Head of Media); Adding
and removing staff (the three Super Admins, the old emergency admin code);
section 25 (Gmail notice, Login & Security).

---

## 2026-10-18: Staff access and security: staff account management, roles matched to the plan, login security gaps closed

**Roles now follow the club's staff access plan exactly.** The permission
names and what each role includes were rebuilt from the plan (for example
`fans.inbox.reply`, `rewards.points.adjust`, `commerce.gate_scan`). Main
differences from the version of earlier today:
- Fan Support can edit fan accounts, manage memberships and mark Predict &
  Win prizes paid (still no downloads).
- Tickets, food and the kitchen belong to the Matchday Operations Manager
  (not Commercial).
- Media Editor is the social media and video role; Media Contributor uploads
  only.
- Commentary belongs to the Broadcast Operator; fan match alerts to the Media
  Editor and Matchday Admin.
- Only the Super Admin and CRM Manager can download fan data (the old
  per-person "Can export fan data" switch no longer grants downloads).
- Three extra permissions: general fan messages, the media@ mailbox, and
  "Newsletter: send" (Content Editors write the newsletter; the CRM Manager and
  Super Admins send it).
- Live Match Control and Match Tickets & Settings save only the parts your
  role may change (score and status, squad, stats, stream links, preview,
  prices, commentary); other parts are kept as they were.
- The content CMS shows each person only the sections their role can edit.

**Staff account management (new)**
- **Invites:** Super Admins invite staff by email; the person chooses their
  own password and sets up two-step login with a one-time link (48 hours). No
  admin ever chooses or sends a password. Status shows Active, Pending invite
  or Disabled.
- **Forgot password** on the login page (a reset link, 2 hours) and **Send
  password reset** on the Staff page.
- **Leaver process:** **Disable (leaver)** needs a reason; the account stops at
  once and is signed out everywhere; who and why are recorded; accounts are
  never deleted. **Re-enable** sends a new password link.
- **Role emails:** each person can have a role email (e.g. media@), and the
  club's role email directory (media@, news@, social@, design@, web@,
  broadcast@, fans@, info@, partnerships@, tickets@) is edited in the CMS.
  The contact page, partners page, Rewards page and season tickets show the
  right one, but only once its mailbox is marked ready; until then they show
  info@.
- **Monthly access review:** on the 1st of each month the Super Admins and club
  management get an email listing every account (unused for 30+ days
  highlighted) with a link to **Keep** or **Disable** each one.
- **Emergency (break-glass) account:** the owner admin code; every use emails
  the Super Admins and club management straight away and is marked 🚨 in the
  Activity Log.
- Role changes are emailed to the Super Admins and recorded.

**Login security gaps closed**
- A 2-minute warning before the 30-minute idle sign-out ("Stay signed in").
- **Email me a code:** a 6-digit code by email as a fallback for two-step
  login (10 minutes, works once).
- Generic error messages: "Email or password is incorrect." and a lockout
  message that doesn't say whether the address has an account.
- Sign-ins from a new device are emailed to the Super Admins as well as the
  person; lockouts and two-step resets are emailed to the Super Admins.
- IP allowlist option for "Super Admins and CRM Managers".

**Who it affects:** all staff. New staff are invited by email from now on.

**Staff need to:** nothing straight away. Club to-dos: create the role
mailboxes or forwarders and tick "Mailbox ready" for each (handover A17);
decide who keeps the emergency admin code sealed (A18); add club management
emails in Login & Security.

**Handbook:** STAFF-GUIDE.md › Before you start (your first time, forgot
password, security rules for all staff); Staff roles and what each can do;
Adding and removing staff; section 25 (what to do if you lose your phone,
emergency account, Login & Security).

---

## 2026-10-18: Staff access and security, Phase 2: login security

**What changed**
- **Login sessions:** each sign-in is now recorded on the server. "Log out"
  really ends it (a copied cookie stops working), and staff can see every
  device they're signed in on and **Log out of all other devices** (My
  account). Super Admins see everyone signed in (Settings › Login & Security).
- **Signed out automatically** after 30 minutes without activity and after 12
  hours at most. Automatic page refreshes don't count as activity. The Kitchen
  Screen and the Live Order Board stay signed in while open (12 hours at most).
- **Passwords:** at least 12 characters (was 10). Very common passwords, your
  own email or name, and passwords that have leaked from other websites
  (checked with Have I Been Pwned, which never sees the password itself) are
  refused. Existing passwords keep working until they're changed.
- **Temporary passwords:** new staff (and anyone whose password a Super Admin
  resets) must choose their own password before they can do anything else.
- **Lockout:** after 3 wrong attempts a "not a robot" check appears; after 5
  the account is locked for 15 minutes and the person is emailed. Super
  Admins can **Unlock** it.
- **Two-step login backup codes:** 10 single-use codes when two-step login is
  turned on, for a lost phone. New codes can be made at any time.
- **Two-step login can be made compulsory** (Settings › Login & Security),
  with 7 days for each person to set it up. It can only be switched on once a
  Super Admin has a personal account with two-step login and has signed in
  with it, so nobody gets locked out.
- **Security emails:** sign-in from a new device, backup code used, password
  changed, two-step login on/off, account locked. Every use of the owner admin
  code is emailed to the Super Admins.
- **Optional IP allowlist:** limit where Super Admins (or all staff) can sign
  in from. It can't be saved in a way that signs out the person saving it; the
  owner admin code always works.
- **Optional rule:** new staff emails must end with @lobistarsfc.com (off).
- **Leavers:** deactivating someone signs them out on every device straight
  away. Super Admins can also **Sign out everywhere** for a person, and can't
  deactivate themselves or change their own role.
- **Protection against other websites:** changes to the admin must come from
  the admin's own pages, and admin pages can't be shown inside another website
  or load scripts from unknown sites.
- The owner admin code is no longer kept in the browser after logging in.

**Who it affects:** all staff. Everyone is signed out once when this goes
live (the sign-in system changed), so log in again.

**Staff need to:** nothing straight away. Super Admins: create a personal
staff account with two-step login, sign in with it once, then decide whether
to require two-step login for everyone (handover list A16).

**Handbook:** STAFF-GUIDE.md › Before you start: logging in; Staff accounts;
section 25 (My account, backup codes, where you're signed in, Login &
Security). STAFF-MATCHDAY-GUIDE.md › If something goes wrong.

## 2026-10-18: Staff access and security, Phase 1: roles and permissions

**What changed**
- Staff roles are now built from permissions (for example "See the fan
  database", "Edit fans", "Download fan contact data", "Run Live Match
  Control"). There are 12 roles: Super Admin, Content Editor, Media Editor,
  Media Contributor, Matchday Admin, Broadcast Operator, CRM Manager, Fan
  Support, Commercial Manager, Matchday Operations Manager, Gate Staff and
  Kitchen Staff.
- A Super Admin can change what any role includes (Settings › Staff Users &
  Roles › Roles and what they include). Changes apply within a minute, can be
  undone with "Back to the default" and are recorded in the Activity Log.
  Only Super Admins can manage staff and roles.
- Some roles can look at a screen but not change it (for example Fan Support
  can look up fans but not edit or download them; Media sees Live Match
  Control but cannot change the match).
- The Inbox shows each role only its own messages: Fan Support the contact
  form, Commercial Manager sponsorship and hospitality, Media the media@
  emails; CRM Manager and Super Admin everything.
- Opening a screen outside your role shows a "You don't have access to this
  section" page with a button back to the Dashboard (before, you were sent
  to the Dashboard). The website checks every request, so typing a link
  directly doesn't get round it.
- The sidebar shows only the links you can open.

**Who it affects:** all staff accounts. The owner admin code is still a
Super Admin. Old role names still work and now mean the new role (Media →
Media Editor, Matchday Operator → Matchday Admin, Commercial → Commercial
Manager, Fan Relations → Fan Support, Kitchen → Kitchen Staff). "Analyst"
and "All areas" can no longer be given to new accounts.

**Staff need to:** nothing. When creating staff logins, pick from the new
role names.

**Handbook:** STAFF-GUIDE.md › Roles; Inbox (who sees what); Newsletter
(who can use it); Fan Match Alerts.

---

## Earlier changes (summary)

### 2026-10-17
- Newsletter: schedule a send for a date and time (or send now); send to all
  subscribers or only to chosen people; searchable subscriber list.
- Newsletter sender news@news.lobistarsfc.com; weekly on Wednesday by 9 pm,
  written by the media team.
- media@lobistarsfc.com: emails go to the media Gmail and into the admin
  Inbox for the Media role (end-to-end test still to do: HANDOVER-TODO F10).
- Fans' replies to Inbox emails come back into the Inbox.
- Cloudflare: timer Worker (kitchen alerts, scheduled newsletters), media-mail
  Worker, phone-alert keys and Matchday Programme storage set up.
- Google Search Console verified and sitemap submitted.

### 2026-10-16
- Emails sent as "Lobi Stars FC" from noreply@lobistarsfc.com, replies go to
  info@.
- Turnstile human check switched on for public forms.
- New admin login code and session secret.
- Membership form example names changed to "Tever" / "Adakole".

### 2026-10-15
- Lobi Stars Rewards: My Rewards, Wallet and Points History pages, member
  card QR, badges, header balance, points expiry, notifications, Rewards
  Reports with checks for suspicious accounts, pay with Star Points.
- Privacy Policy: Rewards sections (approved and published).
- Msendo Table Water added as Official Water Partner.
- Ticket prices: Popular ₦100, Cover ₦200, VIP ₦300.
- MatchDay Kitchen page: Share button.
- Personalised shirts: no-refund agreement at checkout.
- Navigation fixes on phones and tablets; accessibility and speed fixes;
  fixtures, results and table cached for 30 seconds.

### 2026-10-14
- Lobi Stars Rewards built (earning, tiers, catalogue, redeeming; hidden
  until launch).
- Ticket discounts (group, early bird, family bundle; all off by default).
- MatchDay Kitchen: order food to your seat at /kitchen/.
- Tickets page redesign; homepage hero and slim next-match bar.
- Zeva Premium Lager as Principal Partner.
