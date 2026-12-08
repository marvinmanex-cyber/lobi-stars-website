# Lobi Stars FC website: what we still need from the club

Everything below is built and live, but waits for information, accounts or
decisions from the club. Send the details in any order (batches are fine);
each item says exactly what to send. Never send passwords or secret keys by
plain email or chat: add secret keys yourself in Cloudflare (Workers & Pages
› lobi-stars-website › Settings › Variables and Secrets) and just tell the
website manager they are in.

Last checked: 12 October 2026 (209 automated tests, all passing).

**One action unlocks several items:** signing in to the Cloudflare account
that runs lobistarsfc.com (about 2 minutes, in a private browser window, with
the website manager) lets these be finished together: A5 push keys, A10
kitchen cron Worker (the kitchen Telegram link was dropped on 7 Dec 2026),
A11 programme file storage, A12 Telegram channel secrets, and A14.

---

## Status check (7 Dec 2026)

- **8 Dec 2026:** the "Buy online and skip the ticket office queue" line is hidden (homepage hero and Tickets page) until online ticket buying is switched on. When it is, put the line back in CMS › Site Settings › Ticket and WhatsApp nudges.

Checked on the live site, in Cloudflare (key names only) and in the database:
- **Done since the list below:** 1 (no played match is missing a score), 8 PageSpeed key, 10 Yusuf Afeez's name,
  A5 phone-notification (VAPID) keys, the newsletter email keys (Resend, sender address), the cron secret,
  programme and backup file storage (R2), A38 AI key (the weekly AI summary works again), A48 old headlines,
  A49 refund rules and nudge lines, K2 dropped.
- **Now handled on matchdaykitchen.com.ng, not here:** 2 K5, 3 A4b, 7 K1/K3 (the kitchen moved on 29 Nov 2026).
- **Still open:** A12 Telegram channel secrets and the Facebook token (Share Hub automatic posts), 17 delete the
  local "Secrets" file, A48 hero photo, A36 Search Console permission and keywords, S1–S7 and A45 SEO steps,
  M5–M7, A9/M1 staff and media logins, A23 uptime monitor, newsletter sponsor details and send day (C14),
  B1–B7, C2/C3/C9, D1–D9, logo files (C19, C21, C29, C31), C22–C27 Rewards launch, E1/E2 legal review
  (now including the refund rules), L3, L7/T6, T1–T9 and the Paystack transfer/webhook items.
- **Later on 7 Dec 2026:** A23 done another way (a free GitHub uptime check, see A23); C19 Wikki Tourists
  transparent crest made; C31 Grand Stand badge made and switched on. B1–B4 and B7: a draft from public sources
  is in `Club-History-Draft-to-Check.md` in the Lobi Official Website folder (not on the site) - mark each line OK
  or correct it. Still with the owner: delete the local "Secrets" file (the safety check would not let the
  website assistant delete it); L3 tick (Admin › League › Table & Rules › Count live matches in the table › Save -
  approved by the owner, but the database change was blocked for the assistant); A48 hero photo (owner will do later).
- **8 Dec 2026 (later):** E1/E2 legal review **done** (approved by the club's lawyer; DRAFT notices removed). L7/T6 **done**: 1,000 seats per stand for the upcoming home matches and the gate stand sizes (new home matches: Commerce › Match Tickets › Apply to all home matches, 1,000 each). A36 Search Console permission **done**. Unused Super Admin accounts are kept on purpose (no longer flagged by Website Health).
- **8 Dec 2026, done at the owner's request:** the local "Secrets" file is deleted, and L3 is ticked (the public table now counts live matches as they stand; untick it in Admin › League › Table & Rules to go back).
- **8 Dec 2026:** C19 Bichi First now shows on dark (white edge added; C19 done). No database queries are waiting:
  all 15 migration files are already in the live database. Website Health warnings that need the club: **8 Inbox
  messages over 48 hours** (Admin › Inbox), **Paystack webhook** (A41), **Predict & Win result for Lobi Stars VS
  Mighty Jets** (Admin › Predict & Win › calculate the result), **16 shop products without price/link** (D1),
  **2 unused Super Admin accounts** (Dkakaan2, Marvinmanex: sign in once or disable). C29 Msendo: no official logo
  is published online, so it still has to come from Msendo.

---

## Priority list (18 Nov 2026): the 25 things to do, in order

Kept at the owner's request to work through later. Details for each code are in the sections below.
Suggested start: 1, then 2.

**Before the home match v Yobe Desert Stars (Sun 22 Nov 2026)**
1. Enter the missing result **Mighty Jets v Sokoto United (14 Nov)** in the Scores Update Centre (the table is out of date without it).
2. **K5**: tick **Transfer** in the kitchen's Paystack account (Settings › Preferences › Payment channels).
3. **A4b**: add the kitchen's own Paystack secret key in Cloudflare.
4. **L7 / T6**: seats per stand (VIP Sitting, Grand Stand, Popular Stand).
5. **T1–T9**: Gate Control: scanner phones, gate names, staff and media passes, practice run.
6. **M7**: accreditation match settings for the Yobe match.
7. **K1 / K3**: kitchen staff accounts and the Kitchen app on the tablets.

**SEO and Google (free)**
8. **A36**: ~~PageSpeed API key~~ (done 23 Nov 2026), Search Console permission, confirm the keywords.
9. **S1–S7**: free SEO steps (Free-SEO-Steps-for-Lobi-Stars.docx).
10. Squad portal: correct "Yusuf aFEEZ" to "Yusuf Afeez" (first name Yusuf, surname Afeez, short name Afeez) in his squad portal profile; the website copies it at the next update (it cannot be fixed in the website files); check Daniel Atsaka's X link (x.com/Atsakasafe01 is not found).
11. **L3**: tick "Count live matches in the table".

**Accounts and setup**
12. One Cloudflare sign-in with the website manager (about 2 minutes): unlocks A5, A10, A11, A12 and A14.
13. Newsletter: Resend key, sender address, sponsor details (C14) and the send day.
14. **A9** staff logins; **M1** Media Centre users; **M5** media desk code.
15. ~~**K2** kitchen Telegram channel link~~ (dropped 7 Dec 2026); **M6** club WhatsApp channel link.
16. **A23**: free uptime monitor (uptimerobot.com).
17. Delete the local "Secrets" file.

**Facts and content to send**
18. **B1–B7**: honours, founding year, CAF seasons, history, stadium.
19. **C2 / C3 / C9**: real news, video links, gallery photos.
20. **D1–D9**: shop prices, membership, shirt personalisation, hospitality, season tickets, Predict & Win prize.
21. Logo files: **C19** Wikki Tourists (transparent), **C21** Zeva, **C29** Msendo, **C31** Grand Stand badge.
22. **C23–C27** Rewards launch; **C22** ticket discounts.
23. **E1 / E2**: legal review.

**Waiting (nothing to do)**
24. Google rankings ("almost top", homepage shown instead of /news/ and /fixtures/): usually 2–4 weeks.
25. **A7**: stream URL, waiting for Aeson Radio's streaming service.

---

## A. Accounts and keys (the website manager adds these in Cloudflare)

| # | What | Why it matters | What to send / do |
|---|---|---|---|
| A0 | **URGENT: push the code to GitHub**  **Done (18 Oct 2026):** pushed; keep pushing after each change (VS Code bottom-left arrows). | The live site rebuilds from GitHub whenever someone saves in the Content CMS. Today's work (security, roles, Super Admins, approvals) is deployed but not yet on GitHub, so a CMS save would put back the older code. | Allow the developer's `git push` (it was blocked by a safety check), or run `git push origin main` in the lobi-stars-website folder. Until then, please don't save anything in the Content CMS. |
| A1 | **Resend email** | **Done (16 Oct 2026):** domain verified in Resend (DKIM, SPF on send.lobistarsfc.com), DMARC added (`v=DMARC1; p=none;`), `RESEND_FROM` = Lobi Stars FC <noreply@lobistarsfc.com> (automatic emails, Reply-To info@), Inbox replies from info@; info@ forwards to iorwasederekkakaan@gmail.com (Cloudflare Email Routing). Tested: an Inbox reply reached a Yahoo address. | Optional: to answer as info@ from Gmail itself, set Gmail "Send mail as" to use smtp.resend.com (port 465, user `resend`, password = a sending-only Resend API key), otherwise Yahoo blocks those emails. Later: move DMARC to `p=quarantine` after a few weeks of clean sending. |
| A2 | **Fans' replies into the Inbox** | **Done (17 Oct 2026):** reply.lobistarsfc.com verified in Resend (MX to inbound-smtp.eu-west-1.amazonaws.com, DKIM, send/rsend CNAMEs as DNS only); Resend webhook (email.received) to `/api/inbox/inbound?key=…`; `INBOX_REPLY_DOMAIN` and `INBOX_INBOUND_KEY` in Cloudflare; `RESEND_API_KEY` replaced with a Full access key ("Lobi Stars website") so incoming replies can be read. Tested: a fan's email reply appeared in its Inbox conversation. | Nothing more. Keep the Resend key on Full access. |
| A3 | **Cloudflare Turnstile** (human check) | **Done (16 Oct 2026):** widget "Lobi Stars website" (lobistarsfc.com, www, lobi-stars-website.pages.dev, Managed mode); site key in `src/data/fan-settings.json`, secret in Cloudflare as `TURNSTILE_SECRET_KEY`. | Nothing more. To change it: Cloudflare › Turnstile › Lobi Stars website. |
| A4 | **Paystack**  (⏸ online ticket sales are paused until this is done: resume them in Commerce › Match Tickets › **Resume online sales**)| Tickets (one payment for one or several matches), membership, shirts and food payments | Confirm the webhook URL `https://lobistarsfc.com/api/paystack-webhook` is set in Paystack; do the test run with **test** keys (section 16); then put the **live** secret key in Cloudflare as `PAYSTACK_SECRET_KEY`. |
| A4b | **MatchDay Kitchen's own Paystack account** (food payments only; chosen 5 Nov 2026) | Food payments go to the kitchen's own bank account; tickets, membership and shirts stay on the main account | Create the business in Paystack (e.g. "Lobi Stars MatchDay Kitchen"), get it activated and add the kitchen's bank account. Set its Live Webhook URL to `https://lobistarsfc.com/api/paystack-webhook-kitchen`, put its live secret key in Cloudflare as `PAYSTACK_KITCHEN_SECRET_KEY`, redeploy, then place one small food order and refund it there. Until then food uses the main account (A4). |
| A4c | **Kitchen order alerts on staff devices** (added 5 Nov 2026) | Staff get an alert for every new order, even with the app closed | Each kitchen staff member signs in to MatchDay Kitchen on their phone or tablet, presses **Turn on order alerts**, allows notifications and presses **Send a test alert**. On iPhone or iPad, install the app first. Telegram alerts need the bot token too (K2). |
| A4d | **Automatic greeting on the kitchen's WhatsApp** (added 5 Nov 2026, optional) | Fans get an instant reply on 0708 009 4985 | In the WhatsApp Business app: Settings › Business tools › Greeting message. It can't include the order number or amount. Use: "Hi, this is MatchDay Kitchen. We have received your order. Kindly pay the total shown in your order message to Aeson Sports Management Limited, Fidelity Bank: 4011459917 and forward the receipt here for confirmation." |
| A4e | **Official WhatsApp device** (added 6 Nov 2026; nobody can reply from MatchDay Kitchen until this is done) | Replies to fans come only from 0708 009 4985 | On the kitchen's own phone or computer, with WhatsApp signed in to 0708 009 4985: a Super Admin signs in to MatchDay Kitchen, goes to Staff accounts › **Official WhatsApp device**, presses **Make this device the official WhatsApp device**, then signs out of their own account there. To use WhatsApp Web on a computer too, link it from the kitchen's phone and approve that computer as well. |
| A4f | **Delivery staff and two-step sign-in for the kitchen** (added 6 Nov 2026) | The new workflow has a Delivery role, and Super Admins need their two-step code at /matchday-kitchen | Add each delivery person in Staff accounts (role **Delivery**). Until you do, order handlers and supervisors can do the delivery person's steps. Keep a supervisor on duty whenever ordering is open: only they and Super Admins can confirm orders. |
| A4g | **Automatic customer WhatsApp (optional)** (built 6 Nov 2026, switched off) | Fans get accepted, on-its-way and delivered updates on WhatsApp with no staff involved | Connect a Meta WhatsApp Business Platform account and add `WHATSAPP_CLOUD_TOKEN` and `WHATSAPP_PHONE_NUMBER_ID` in Cloudflare. This may take 0708 009 4985 off the normal WhatsApp app and WhatsApp Web, so plan it after the first match. |
| A4h | **Backup alerts for supervisors (optional)** (built 6 Nov 2026) | A message to supervisors when nobody opens a new order after 60 seconds | Needs Termii (`TERMII_API_KEY`, A6) or Meta (A4g), and a phone number on each supervisor in Staff accounts › Edit. |
| A5 | **Phone notifications** (VAPID keys) | **Done (17 Oct 2026):** keys generated and stored in Cloudflare (`VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`). Fans can turn on Match alerts; kitchen and staff alerts work. | Nothing more (F7: test on a phone). |
| A10 | **Kitchen alerts (cron)** (Telegram part dropped 7 Dec 2026: no bot or kitchen group needed) | Add a `CRON_SECRET` in Cloudflare and deploy the cron Worker (DEPLOYMENT.md, "Kitchen Order Alerts"). The same cron Worker also sends fans the "radio show is live" alert and finishes big match-alert sends. Plus which phone/tablet is the kitchen device and logins (role Kitchen) for the cooks. |
| A11 | **Match Day Programme file storage** (Cloudflare R2) | **Done (17 Oct 2026):** bucket `lobistars-programmes` created and connected (`PROGRAMME_BUCKET`). | Upload the first real programme PDF (C17) and decide who prints the QR posters. |
| A12 | **Share Hub: Telegram channel bot** | Automatic programme posts to the club's public Telegram channel | Create a bot with @BotFather, make it an admin of the channel (Post Messages), add `TELEGRAM_PUBLIC_BOT_TOKEN` and `TELEGRAM_PUBLIC_CHANNEL` (DEPLOYMENT.md, "Share Hub"). Also the club's **profile links** for each platform (Admin › Share › Edit platforms). |
| A13 | **Share Hub: Facebook Page token** (optional) | Automatic posts to the Facebook Page (otherwise staff use the share window) | A Page admin creates a Meta app and a Page token with `pages_manage_posts` (steps in DEPLOYMENT.md, "Share Hub"); add `FACEBOOK_PAGE_ID`, `FACEBOOK_PAGE_TOKEN`. |
| A14 | **Redeploy the cron Worker** | **Done (17 Oct 2026):** `lobistars-kitchen-cron` deployed (runs every minute) with `CRON_SECRET` on the Worker and the website: kitchen repeat alerts, radio-show alert, match-alert sends, scheduled Share Hub posts, Website Health checks, monthly partner reports, the Rewards job and **scheduled newsletters**. | Nothing more. |
| A25 | **Switch to a new Paystack account** (postponed by the club, 19 Oct 2026) | The website uses only the Paystack **secret key**, so no code changes. | When nothing is on sale: 1) new account fully activated (compliance, payout bank account); 2) new account › Settings › API Keys & Webhooks › Live Webhook URL = `https://lobistarsfc.com/api/paystack-webhook`, Save; 3) copy the Live Secret Key (`sk_live_…`, never send it to anyone); 4) Cloudflare › Workers & Pages › lobi-stars-website › Settings › Variables and Secrets › PAYSTACK_SECRET_KEY › Edit, paste, Save; 5) Website Health › Payments › Check again (both green); 6) one small real purchase to test; 7) old account: clear its webhook URL, keep it open a few months for refunds. dkakaan@lobistarsfc.com gets a "key was changed" email: expected. |
| A6 | **Termii** (optional) | SMS / WhatsApp order alerts | Decide yes or no. If yes: API key (`TERMII_API_KEY`) and approved sender ID (`TERMII_SENDER_ID`). |
| A7a | **Webhook secret for Aeson Sports Radio** | Lets Aeson switch "Live now" on the website within seconds (otherwise it updates within 15 seconds). Built 21 Oct 2026. | 1) Create a long random code (at least 24 characters; a password manager can generate one). 2) Admin › Commentary › Broadcast partner › Webhook secret › paste › Save settings. 3) Send Aeson the code **privately** (not in a group chat) with the webhook address shown under it, and the "Status feed and webhook" section of COMMENTARY-STREAM-SETUP.md. 4) After Aeson sends a test, the line under the box says "last update pushed by webhook". |
| A7 | **Commentary stream (Option A)** | **Not needed (5 Dec 2026):** the commentary now runs on Aeson Sports Radio's website, and the Listen buttons open https://www.aesonsports.com/listen/lobi-stars (Admin › Live Commentary › Where fans listen). No DNS record or stream address is needed. Kept for reference: Lobi Stars FC Live at stream.lobistarsfc.com. **20 Oct 2026:** Aeson Radio has no live streaming service yet. Setup guide sent for Aeson (Claude doc "Aeson Radio: live streaming for Lobi Stars FC Live"): AzuraCast on a small server (~US$6–12/month), BUTT at the stadium, stream on stream.lobistarsfc.com with Let's Encrypt; quick start via a hosted service (e.g. Zeno.fm) through the website relay if the server isn't ready by 7/8 Nov. | Aeson: rent the server and send its IP address → Lobi Stars adds DNS record `stream` (A, grey cloud) → Aeson issues the certificate and sends the Listen URL → Admin › Live Commentary › Public stream address › Save › Test stream (Claude will guide). |
| A8 | **Google Search Console** | **Done (17 Oct 2026):** lobistarsfc.com is a verified Domain property (DNS TXT record); sitemap `https://lobistarsfc.com/sitemap.xml` submitted (60 pages; "Couldn't fetch" at first is normal and clears within a day). | Check the Sitemaps page shows **Success** after a day; look at Performance and Pages monthly. |
| A15 | **media@lobistarsfc.com mailbox** | Emails to media@ go to lobistarsmedia@gmail.com and into the admin Inbox ("Media email"), answered by the media team from the website. Website side built (17 Oct 2026). **Done (17 Oct 2026): steps 1 and 2** (lobistarsmedia@gmail.com verified; rule media@ → Gmail; test email delivered). | **Worker deployed 17 Oct 2026** (`lobistars-media-mail`, own key `MEDIA_INBOUND_KEY`). Still to do: switch the media@ routing rule to **Send to a Worker → lobistars-media-mail**; staff login media@lobistarsfc.com (A9). Earlier list: 1) Cloudflare › lobistarsfc.com › Email › Email Routing › **Destination addresses**: add **lobistarsmedia@gmail.com** and confirm the email Cloudflare sends there. 2) **Routing rules** › Create: **media@lobistarsfc.com** → Send to an email → lobistarsmedia@gmail.com (works straight away, Gmail only). 3) During the Cloudflare sign-in (A14): deploy `workers/media-mail` (`npm install`, `npx wrangler deploy`, `npx wrangler secret put MEDIA_INBOUND_KEY`, same value as MEDIA_INBOUND_KEY on the website) and change the media@ rule to **Send to a Worker** → lobistars-media-mail (Gmail **and** Inbox). 4) Staff login (A9): media@lobistarsfc.com, role **Media**. |
| A16 | **Two-step login for everyone**  **Done (18 Oct 2026):** two-step login is required for all staff (switched on by dkakaan@lobistarsfc.com). | The admin holds fans' personal data; two-step login stops someone who learns a password getting in. It can only be required once a Super Admin has it working, so nobody is locked out. | 1) Finish A19 (the three Super Admins set up their accounts with two-step login and sign in once with the code). 2) Settings › **Login & Security** › **Require two-step login** (other staff get 7 days). Optional: add security alert addresses; turn on the @lobistarsfc.com email rule once everyone has a club email; IP allowlist if the club has a fixed office connection. Keep ADMIN_CODE secret: it is the way back in and every use is emailed. |
| A17 | **Role email mailboxes** | The website shows each team's own address (media@, news@, social@, design@, web@, broadcast@, fans@, partnerships@, tickets@) only once it receives email; until then it shows info@. | For each address: Cloudflare › lobistarsfc.com › Email › Email Routing › Routing rules › create a rule forwarding it to the right person's mailbox (media@ is already done). Then in the Content CMS: Site Settings › Role email addresses, tick **Mailbox ready** for it. |
| A18 | **Retire the old admin code**  **Done (18 Oct 2026):** the old admin code was switched off by dkakaan@lobistarsfc.com. | The three Super Admins are each other's backup; the old owner ADMIN_CODE should then stop working. | When at least two of the three Super Admins have signed in with two-step login: Settings › Login & Security › **Switch off the admin code**. Until then keep ADMIN_CODE secret (every use is emailed to the Super Admins). |
| A19 | **The three Super Admins** | Only dkakaan2@gmail.com, dkakaan@lobistarsfc.com and marvinmanex@gmail.com can be Super Admins (the SUPER_ADMIN_EMAILS setting in Cloudflare). **Done (18 Oct 2026):** all three set up with two-step login and signed in. | Still to do: 4) Switch on **Google 2-Step Verification** on dkakaan2@gmail.com and marvinmanex@gmail.com (myaccount.google.com › Security). 5) Then A16 and A18. |
| A20 | **Deploy hook for approved statements (optional)** | An official statement approved in Settings › Approvals appears at the next site update; with a deploy hook it appears within about 2 minutes. | Cloudflare › Workers & Pages › lobi-stars-website › Settings › Builds › **Deploy hooks** › Add (name: approvals, branch: main), copy the URL, then add it as a secret named **PAGES_DEPLOY_HOOK** (Settings › Variables and Secrets). Or send the URL to the developer. |
| A21 | **Retire the shared gate code** | Gate helpers now have their own logins (Commerce › Matchday Helpers), and each scan records who scanned. The old shared STAFF_SCAN_CODE still works for anyone who knows it. | After the first home match with helper logins, delete **STAFF_SCAN_CODE** in Cloudflare (Workers & Pages › lobi-stars-website › Settings › Variables and Secrets), or ask the developer to. |
| A22 | **Backup key: keep a safe copy** **Done (19 Oct 2026):** the key file was deleted from the computer after the key was saved; the weekly encrypted copy emails dkakaan2@gmail.com (first one 19 Oct). | Automatic encrypted backups run every night (switched on 18 Oct 2026). Cloudflare holds the key, so restores work from the admin; a copy is needed only if the Cloudflare project were ever lost. | Open **BACKUP-KEY-keep-safe.txt** (in the *Lobi Official Website* folder, next to the code folder), put the key in a password manager or another safe place, then **delete the file**. Never email it. The encrypted backup is **emailed to dkakaan2@gmail.com every Monday**: set up the free Google Drive saver script once (DISASTER-RECOVERY.md, Part 1) so each one lands in the Drive folder "Lobi Stars website backups" (never put the key there). Also keep the original programme PDFs in Google Drive. Once every 3 months, ask the developer to test a restore on a copy. Full steps if the Cloudflare account is ever lost: DISASTER-RECOVERY.md. |
| A23 | **Outside uptime monitor** (free) | **Done 7 Dec 2026 without UptimeRobot:** a free GitHub check (`.github/workflows/uptime.yml`) tests `/health/ping` and the homepage every 5 minutes and GitHub emails the repository owner when it fails. Optional extra, only if other Super Admins should get alerts too: | Website Health can't report the whole site being down, so an outside service checks it every 5 minutes. | 1) uptimerobot.com › sign up (free). 2) Add New Monitor › HTTP(s), friendly name "Lobi Stars website", URL `https://lobistarsfc.com/health/ping`, interval 5 minutes. 3) Alert contacts: dkakaan@lobistarsfc.com (and the other Super Admins if wanted). 4) Save. It emails when the site is down and when it is back. |
| A24 | **Look at Website Health** | The first automatic checks run hourly from now. | Open Admin › 🩺 Website Health, read the problems list and fix or acknowledge each (most are content the club still has to send, e.g. shop prices). |
| A26 | **Google Analytics 4 (free)** | **Done (19 Oct 2026):** property "Lobi Stars FC Website", web stream lobistarsfc.com, Measurement ID **G-ZWHDN4JSBM** set in Cloudflare (`GA4_MEASUREMENT_ID`) and checked live (no Google requests before consent; page view sent after Accept). The "Set up a Google tag" code shown by Google must NOT be pasted into the site (the site loads it itself, only after consent). | Data retention set to **14 months** (event and user data) on 20 Oct 2026. Earlier steps (done): 1) analytics.google.com › sign in with the club's Google account › **Start measuring** › account "Lobi Stars FC", property "lobistarsfc.com", time zone **Nigeria**, currency **NGN**. 2) Choose **Web**, address `https://lobistarsfc.com`, stream name "Website" › Create. 3) Copy the **Measurement ID** (starts with `G-`). 4) Cloudflare › Workers & Pages › lobi-stars-website › Settings › Variables and Secrets › Add `GA4_MEASUREMENT_ID` = that ID (Text). 5) In GA4 › Admin › Data retention: set **14 months**. Phase 2 (the daily data sync): see A27. |
| A27 | **Google & Search data sync (free)** | **Done (19 Oct 2026):** Google Cloud project "lobi-stars-analytics", service account website-sync@lobi-stars-analytics.iam.gserviceaccount.com (GA4 Viewer, Search Console Restricted), JSON key stored only as the Cloudflare secret GOOGLE_SERVICE_ACCOUNT_JSON; GA4_PROPERTY_ID 559692448 and GSC_SITE_URL set as secrets (the dashboard only allows secrets here). First sync OK: Search Console data from 30 Sep 2026; GA4 rows appear once Google has processed the first days (24-48 h). Delete the downloaded key file from Downloads. If the key is ever lost or leaked: Google Cloud › IAM › Service accounts › website-sync › Keys › delete it, create a new JSON key, replace the Cloudflare secret. | 1) console.cloud.google.com › sign in with the club's Google account › create a project "Lobi Stars Analytics". 2) APIs & Services › Library: enable **Google Search Console API** and **Google Analytics Data API**. 3) IAM & Admin › Service Accounts › Create: name "website-sync" (no roles needed) › open it › Keys › Add key › JSON (a file downloads; keep it private). 4) GA4 › Admin › Property access management › add the service account's email (ends in .iam.gserviceaccount.com) as **Viewer**. 5) Search Console › lobistarsfc.com › Settings › Users and permissions › Add user: the same email, **Restricted**. 6) GA4 › Admin › Property details: copy the **Property ID** (a number). 7) Cloudflare › lobi-stars-website › Settings › Variables and Secrets: add `GA4_PROPERTY_ID` (Text) = that number, `GSC_SITE_URL` (Text) = `sc-domain:lobistarsfc.com`, and `GOOGLE_SERVICE_ACCOUNT_JSON` (**Secret**) = the whole contents of the JSON file. Then delete the downloaded file. Claude will guide this one step at a time. |
| A28 | **Weekly summary by Claude** | **Done (21 Oct 2026):** `ANTHROPIC_API_KEY` and `AI_SUMMARY=on` added in Cloudflare; first summary written and checked. Runs every Monday from totals only. | Keep a little prepaid credit at console.anthropic.com (Billing). Delete the local `Secrets` file now the key is in Cloudflare. To switch off: delete `AI_SUMMARY`. |
| A29 | **GitHub connection for AI Fix** | **Done (21 Oct 2026):** fine-grained token on marvinmanex-cyber, lobi-stars-website only, Contents read/write, saved as `GITHUB_TOKEN`. AI Fix shows "GitHub connected". | Renew it before it expires (github.com › Settings › Developer settings › Fine-grained tokens), then replace `GITHUB_TOKEN` in Cloudflare. |
| A30 | **AI prices (optional)** | Makes the AI spend on AI Settings exact (until then it is estimated on the high side). | Look up the prices of the two models shown on AI Settings at anthropic.com/pricing (US$ per million input and output tokens) and type them into **AI Settings › Prices**, then Save. |
| A31 | **Optional: pull requests for AI code proposals** | Code proposals (AI Fix, Super Admins) are saved on a separate GitHub branch. With this permission the website also opens a draft pull request for the developer automatically. | github.com (signed in as marvinmanex-cyber) › Settings › Developer settings › Fine-grained tokens › the "lobistarsfc AI Fix" token › Edit › Repository permissions › **Pull requests: Read and write** › Update. Nothing to change in Cloudflare. |
| A32 | **Score verification (other conference games)** | Results for all conference games from two agreeing sources; the table worked out automatically. Built (Phases 1 to 7, 21-22 Oct 2026): it runs with manual sources now; the items here add more sources. | Later, send: (1) the official NNL tie-breaker order for the table; (2) the club media officers who may send scores (name, club, phone, email), one or two per club; (3) switch on scores@lobistarsfc.com: Cloudflare › lobistarsfc.com › Email › Email Routing › Routing rules › Create address `scores` › action **Send to a Worker** › `media-mail` (I can guide you; WhatsApp Business later); (4) optional: a paid football data API (API-Football or Sportmonks): add `LICENSED_API_KEY` (secret), `LICENSED_API_PROVIDER` and `LICENSED_API_LEAGUE_ID` in Cloudflare, then a Super Admin confirms the licence on Score Sources and runs Coverage test (I can guide you); (5) any written permission or licence for another data source (only then can it be switched on); (6) optional: redeploy the every-minute cron Worker (`workers/kitchen-cron`) so it calls the score check directly (it already runs through the kitchen check meanwhile); (7) optional: if the commentary partner can send scores automatically, a secret for them (`COMMENTARY_ASSIST_SECRET`). |
| A33 | ~~Cloudflare Workers Paid plan~~ | **Done (3 Nov 2026).** The site now has 30 seconds of computing time per request (instead of 10 ms) and 25 billion database reads a month (instead of 5 million a day). Nothing else to do. |
| A34 | **Squad & Staff Data Portal: switch it on** | The private portal (https://lobistarsfc.com/staff/squad-data) where the media team fills in every player and staff profile; verified profiles appear on /squad and go to the media partner. Built 22 Oct 2026 (STAFF-GUIDE §38–39). | (1) A Super Admin opens **Settings › Squad & Staff Data Portal**, presses **Generate new password**, copies it and sends the link, username and password to the media team by WhatsApp (never email). (2) On the same page check the season (2026/27). (3) Matchday › Squad: Profile Submissions › **Team details**: confirm the kit colours, stadium and competition used in the Data Package. (4) So verified profiles appear on /squad within minutes: add the `PAGES_DEPLOY_HOOK` secret (A20) – without it they appear at the next site update. (5) For the media partner's automatic feed: make a long random key and add it in Cloudflare as the secret `LOBI_PARTNER_API_KEY`, then give it to the partner's developer with STAFF-GUIDE §39 (I can make the key and guide you). The format is **schemaVersion 1.4** since 31 Oct 2026 (adds on-loan and former people, availability and milestones). (7) Optional: decide whether to switch on the public **Former Players & Legends** page (Squad: Profile Submissions; off by default). (6) Optional: `SQUAD_REVIEWER_EMAILS` (comma-separated) if review emails should go to other addresses than the Website & Data Officer and Super Admins. |
| A37 | **Squad: switch off the old squad files** | Since 23 Oct 2026 the Squad pages come only from the portal. Four old hand-made files are still in the website: "Sample Forward", "Sample Defender", "Sample Goalkeeper" (never shown publicly) and a "Head Coach" placeholder that still shows a card on /squad. | Matchday › Squad: Profile Submissions › box **Old squad files**: leave the placeholders unticked (tick only real people, if any) and press **Move and switch off the old files**. The Squad page then shows portal profiles only. STAFF-GUIDE §38. |
| A36 | **SEO Scanner: connect Google and confirm the keywords** (**done**: Search Console permission granted, confirmed 8 Dec 2026; PageSpeed key and keywords done earlier) | Built 23 Oct 2026 (Settings › SEO Scanner, STAFF-GUIDE §40). Without Search Console it can only check our own pages; without a PageSpeed key the weekly speed check may hit Google's tiny free limit. | (1) **Search Console:** ~~Full permission for website-sync~~ **done 23 Oct 2026**; adding the other two Super Admins was skipped (optional: dkakaan@gmail.com is the owner and gets Google's emails; dkakaan@lobistarsfc.com is not a Google account). Check the property **Domain: lobistarsfc.com** exists and is verified (TXT record in Cloudflare DNS). In Search Console › Settings › Users and permissions, give the website's service account (its email is shown in SEO Scanner › Settings & connections) **Full** permission, so it can read keyword figures and resubmit the sitemap. Make sure all three Super Admins are **owners** (Google emails owners about penalties and hacking). (2) ~~**PageSpeed key**~~ **done 23 Oct 2026** (API enabled in the Lobi Stars Analytics project, key limited to PageSpeed, Cloudflare secret `PAGESPEED_API_KEY`). (3) ~~Target keywords~~ **done 23 Oct 2026** (14 phrases confirmed, incl. jersey, match today, players). Was: Open SEO Scanner › Settings & connections › **Target keywords**: check each phrase and its page, add or remove, then **Confirm the whole list**. (4) Optional: the developer's email (for "Send to developer") and extra alert addresses. (5) Optional, costs money: a licensed rank tracker (DataForSEO `DATAFORSEO_LOGIN` + `DATAFORSEO_PASSWORD`, or SerpApi `SERPAPI_KEY`) for live positions. (6) Optional: `PAGES_DEPLOY_HOOK` (A20) so "rebuild the sitemap" is instant. (7) AI limits are US$1/day and US$5/month by default: change them in the same page. I can guide you step by step. |
| A38 | ~~**New Anthropic API key**~~ **DONE 23 Nov 2026** | The old key had a 30-day expiry (ended 20 Nov). A new key was made in the Claude Console and saved as ANTHROPIC_API_KEY in Cloudflare on 23 Nov; AI Fix worked straight after. If the new key also has an expiry date, renew it the same way before then. The Claude Console said "Your balance is low": top up at Billing if AI stops with "no credit left". |
| A39 | **Outside ticket system: before switching over** (added 25 Nov 2026) | Built and switched OFF (the club's own system sells tickets). To switch over: 1. From the outside system's operator, get its address and three keys; in Cloudflare › the website › Settings › Variables and secrets add (type **Secret**) `TICKETING_API_BASE_URL`, `TICKETING_API_KEY`, `TICKETING_API_SECRET`, `TICKETING_CALLBACK_SECRET`. 2. Give the operator the callback address `https://lobistarsfc.com/internal/ticketing/callback`. 3. Commerce › Match Tickets › **Who receives ticket payments** (Super Admins): the company's full legal name, as registered. 4. Make sure the outside system supports contract version 1.1 (docs/INTEGRATION_CONTRACT.md section C7: club discount/points lines, adult/child tickets, season passes); without it club discounts, Star Points, family bundles and season passes cannot work there. 5. Send the outside system's operator docs/ENGINE_OPERATOR_HANDOFF.md (what they must build and the joint tests). Test purchases with small real amounts on ONE match, then set `TICKETING_BACKEND` = `engine` and Retry deployment; watch the first match, then keep it. Back out at any time: `TICKETING_BACKEND` = `legacy`. 6. Old tickets: run `node scripts/ticketing-legacy-export.mjs` (dry run), then with `--out ticketing-export.json`, send the file privately to the operator, delete it after the import, then tick **Old tickets have been imported**. |
| A40 | **Optional: stricter email protection (DMARC)** (added 25 Nov 2026) | lobistarsfc.com has DMARC set to watch only (`v=DMARC1; p=none;`). Optional, at your domain's DNS (Cloudflare › lobistarsfc.com › DNS): edit the TXT record `_dmarc` to `v=DMARC1; p=none; rua=mailto:info@lobistarsfc.com` to receive weekly reports; after 2 to 4 weeks with no surprises, change `p=none` to `p=quarantine` so emails faking the club go to spam. Nothing else is needed: Resend's DKIM and SPF are already correct. |
| A41 | **Paystack webhook address (important)** (added 25 Nov 2026) | The website has never received a payment confirmation from Paystack (recorded since 18 Oct). Paystack dashboard (the account the website's key belongs to) › **Settings** › **API Keys & Webhooks** › **Live Webhook URL**: `https://lobistarsfc.com/api/paystack-webhook` › Save. If it is already there, the key in Cloudflare (PAYSTACK_SECRET_KEY) is from a different Paystack account or mode (test/live) than the webhook: both must be the same account and both live. After saving, one small real payment should show "Paystack last sent a confirmation" in Website Health. |
| A42 | **Statistics Center: create the statistician's account** (added 27 Nov 2026) | Admin › Statistics Center › Statisticians & activity › Add a statistician: full name **Jiki Benjamin**, a Login ID such as **Jiki01** (name + 2–4 digits), the temporary password you chose, and tick **May publish** if he will publish matches himself. Give him the Login ID and password; he signs in at lobistarsfc.com/staff/statistics-center/ and chooses his own password straight away. Super Admins sign in there with their own admin email. |
| A43 | **Statistics Center: confirm how long data is kept** (optional, added 27 Nov 2026) | Statistics Center › Settings › Data retention shows the periods (for example coach notes 3 seasons, activity log 3 years). Ask the club's data-protection adviser if they are right for the club; a Super Admin can change them on that page. Match history is never deleted. After each season ends, archive it there and keep a copy of the files away from the website. |
| A44 | **Statistics Center: optional set-up for the new tools** (optional, added 27 Nov 2026) | 1) Coach accounts: Admin › Statistics Center › Add, Account type **Coach** (view only) for the head coach and assistants. 2) Wellness links: Statistics Center › Analysis › Training load & wellness › **Make link** › **Send on WhatsApp** for each player (tell players it is private and only staff see it; for players under 18, tell a parent or guardian). |
| A45 | **SEO: point Facebook and Wikipedia to the website** (added 28 Nov 2026) | Google's AI summary for "Lobi Stars FC" takes its facts from Wikipedia and the club's Facebook page, and "Lobi Stars" alone is only on page 2. (1) **Facebook:** an admin of the Lobi Stars Football Club page sets About › **Website** to https://lobistarsfc.com (and can add "Official website: lobistarsfc.com" to the intro). (2) **Wikipedia:** the article has no link to the website. Post the edit request on https://en.wikipedia.org/wiki/Talk:Lobi_Stars_F.C. (Add topic) asking for the infobox line "website = URL https://lobistarsfc.com" and an "Official website" entry in External links (the exact text to paste is in the 28 Nov 2026 chat), starting with {{Edit COI}} (club staff must not edit the article directly). (3) Next: a free Google Business Profile for the club. |
| A35 | **Squad pages: names and profile details** | Since 22 Oct 2026 the portal asks for Surname / First name / Middle name and builds the new Squad, player and coach pages. | (1) Super Admin: Matchday › Squad: Profile Submissions › **Name check** box: check each proposed name against the passport or ID and press **Confirm** (only profiles saved before the change are listed). (2) For each player open the profile › **Edit**: check the shirt number, add the **Lobi Stars debut** date, the **Bio** (or press **Draft bio with Claude** and check it), the **Shirt shop link** if there is one, and a **Wide header photo** (16:9, at least 1600 px wide); press **Save changes**. (3) After every match: Live Match Control › Player stats, including **minutes**. (4) Coaches: role, licence, previous clubs and bio. STAFF-GUIDE §38. |
| A9 | **Staff logins** | Personal accounts instead of the shared owner code; Inbox alerts go to the right people | For each staff member: name, their own email and role (see the Staff guide › Staff roles and what each can do). A Super Admin then invites them from Settings › Staff Users & Roles (they set their own password and two-step login). Only Super Admin and CRM Manager can download fan data. |

**Never add these in Cloudflare** (local testing only): `FANS_DEV_LINKS`, `SOCIAL_POST_FAKE`, `PAYSTACK_FAKE`. The first shows sign-in codes on screen, the second pretends to post to social media, the third skips real payments.

## B. Facts to confirm (nothing unconfirmed is shown on the site)

| # | What | What to send |
|---|---|---|
| B1 | **Honours** | Each trophy with the seasons won. The site has *unconfirmed* entries: league titles 1998/99 and 2017/18, FA Cup 2003. Confirm or correct. |
| B2 | **Year founded** | The site says 1969 (footer and history); some sources differ. Confirm the year. |
| B3 | **CAF appearances** | Which seasons (the site has 2019, unconfirmed). |
| B4 | **History timeline** | Confirm or correct the four timeline entries (1999, 2003, 2018, 2019), or send a new list. |
| B5 | **Club stats and tagline** | Confirm the footer tagline ("The Pride of Benue. Proudly representing Benue State since 1969."; Makurdi removed at the club's request, 19 Oct 2026). |
| B6 | **Season start date** | First day of the 2026/27 season (used by "This season" in analytics). Currently 1 August 2026. |
| B7 | **Stadium** | McCarthy Stadium capacity, opening year, directions. |

## C. Content (sent to the website manager or added in the CMS)

| # | What | What to send |
|---|---|---|
| C1 | **First Team squad** | For every player: name, shirt number, position, photo (portrait, plain background), and optionally date of birth, state of origin, nationality, height, preferred foot, short bio. The site has only 3 sample players (hidden). |
| C2 | **News** | No real story is published yet (all 12 are drafts or samples). Publish the first real stories in the CMS (a matchday preview, team news, a report). |
| C3 | **Videos** | YouTube links for highlights, interviews and press conferences. |
| C4 | **Club YouTube / Facebook for match streams** | The club's own channels (the Watch Live fallback still points to the partner's). |
| C5 | **Social links** | **WhatsApp Channel: done (19 Oct 2026)**, the "Lobi Stars (Yes Father Channel)" channel: https://whatsapp.com/channel/0029VaeAqYI8qIzwLEdy3E1o. **YouTube: done (19 Oct 2026)**, https://www.youtube.com/@lobistarsfootballclub4809. Facebook (facebook.com/LobiStars) and Instagram (instagram.com/lobistarsfc) confirmed by the club. **TikTok: done (20 Oct 2026)**, https://www.tiktok.com/@lobistarsfc. All social links are now connected. Content CMS › Site Settings & Shop › Season, Homepage Stats & Footer Text › Social links: replace each `REPLACE_WITH_…` with the full https:// address and Publish. The WhatsApp Channel address switches on the homepage "Join the Lobi Stars WhatsApp Channel" card and the footer "Follow us on WhatsApp" link. |
| C6 | **Supporters' clubs** | For each: city, club name, contact person, optional phone and social link. |
| C7 | **League results** | The table is now worked out by the website. After each matchday someone enters the **other** Conference D results in Admin › League › Results (Lobi Stars' own score comes from Live Match Control). |
| C8 | **Opponent crests** | Crest images for any team not yet on the site (current crests: ABS, Bichi First, Kada Warriors, Mighty Jets, Sokoto United, Wikki Tourists, Yobe Desert Stars, Kano Pillars). |
| C9 | **Gallery photos** | Matchday and club photos (the Gallery is empty). |
| C10 | **Values** | Approve or edit the DRAFT mission and five values in the CMS (Club Values), then switch on Published. |
| C11 | **Community** | Real community projects (title, description, date, photo) and/or Club news stories tagged "Community". |
| C12 | **Transparency** (optional) | Annual reports, financial or official statements (PDF) the club wants public. |
| C14 | **Newsletter sponsors** | For each sponsor in the newsletter: the advert text or offer they want, the button text and the exact web link. Logo for **Play** (PNG, clear background); Zeva Premium Lager's logo is in (14 Oct 2026). Which sponsor goes at the top ("In partnership with"). |
| C15 | **Newsletter sender** | **Done (17 Oct 2026):** sends from **Lobi Stars FC <news@news.lobistarsfc.com>** (own subdomain, verified in Resend, `NEWSLETTER_FROM` in Cloudflare; replies go to info@). One main newsletter **every Wednesday by 9 pm**, written and sent by the **media team (media@lobistarsfc.com, received in lobistarsmedia@gmail.com)**: staff login media@lobistarsfc.com with the Media role (A9, A15). |
| C16 | **Bio links** | Put **lobistarsfc.com/p/instagram** in the Instagram bio and **lobistarsfc.com/p/tiktok** in the TikTok bio (they always open the current programme), and send the club's profile links for each platform (or add them in Admin › Matchday Programme › Share › Edit platforms). |
| C17 | **First programme** | The first real Match Day Programme PDF (A4 portrait, exactly 4 pages, under 10 MB), and who prints the QR posters and flyers. |
| C18 | **Partner report emails** | For each partner, who should receive the monthly report (name and email of their marketing contact); add them in Admin › Partners › Monthly partner reports, or send them to the website manager. |
| C13 | **Partnership page** | Audience figures (followers, attendance, website visitors) and the partnership brochure PDF. |
| C19 | **Transparent crest files** | **Done.** Bichi First outlined for dark backgrounds on 8 Dec 2026. **Wikki Tourists done 7 Dec 2026** (cut along the shield outline by hand: `wikki-tourists-transparent.webp`; an official file is still sharper if Wikki ever sends one). Still open: a light version of the **Bichi First** crest for dark backgrounds (its black laurels disappear on dark). Partner logos are unchanged (white cards). |
| C20 | **Tickets page wording** | The redesigned /tickets page has placeholder text to confirm: a short description for each stand (now "Seats in the VIP section / Grand Stand / Popular Stand"), whether a stand should be marked **Most popular** (no stand is marked now), the **gate opening time** for home matches, and the club's policy on **passing a ticket to someone else**. |
| C21 | **Official Zeva logo file** | The Zeva logo on the site is cut out from the uploaded picture (1254 px, white background removed by script). For the sharpest result, ask Zeva / Prime Beverages for their official logo as an **SVG** or a **transparent PNG at least 1600 px wide**; the web team then swaps it in (same file name, `public/images/zeva-premium-lager.png`). |
| C22 | **Ticket discounts: switch on and confirm numbers** | Three ticket discounts are built and switched OFF (Admin › Commerce › Ticket Discounts): group 10-19 tickets 10% / 20+ 15%, early bird 10% at least 7 days before kick-off, family bundle 15% for 1-2 adults + 1-4 children under 16. Confirm the percents and limits with the club, then switch each one on. Optional: apply `migrations/0005_ticket_discounts.sql` (`npx wrangler d1 migrations apply lobi-stars-tickets --remote`); the site also creates everything itself. |
| C23 | **Lobi Stars Rewards: launch** | The Rewards Terms have been reviewed and approved (October 2026); edit them any time in Admin › Rewards › Rewards Terms. Still to do before launch: update the Privacy Policy for Rewards, confirm the reward values (C25), voucher artwork, partner-funded rewards and experience capacity. Preview: lobistarsfc.com/rewards/?preview=1. |
| C24 | **Redeploy the cron Worker (Rewards job)** | **Done (17 Oct 2026)** together with A14: the Rewards job now runs automatically. |
| C25 | **Rewards catalogue: confirm values** | Confirm each reward's points and value in Admin › Rewards › Rewards Catalogue, and set stock for the pitchside experience and signed jersey (now 0 = not available). There are no airtime or data rewards (club decision, October 2026). Voucher artwork and partner-funded rewards are still to be decided. |
| C26 | **Rewards fan guide: example prices; when to show it** | The guide at lobistarsfc.com/rewards uses example prices for "Meet David" (jersey ₦20,000, ticket ₦1,000, food ₦3,000): set the real ones in Admin › Rewards › Fan guide. The guide is hidden from menus and search engines until Rewards is switched live; decide when to add Rewards to the menu, footer and homepage. |
| C27 | **Rewards: fan pages to add to menus at launch** | The fan pages My Rewards (/rewards/me), My Wallet (/rewards/wallet) and Points History (/rewards/history) are built, with the member card QR, badges, header points balance and points expiry (12 months without activity, email 30 days before). At launch, decide where to link them (fan menu, footer); they are already linked from My account. Tell stadium food stand and club shop staff to use Admin › Rewards › Fulfilment & Vouchers to scan a member card or voucher. |
| C28 | **Privacy Policy: Rewards additions** | **Done (15 Oct 2026):** approved by the club and published on /privacy (Rewards, member card, fraud checks, Legend Fans wall, personalised-shirt no-refund agreement); the "draft" notice is removed and the page is now in search engines. "Delete my data" (Admin › Fans) also clears Rewards data; points history stays only as anonymous totals. |
| C29 | **Official Msendo logo file** | Msendo Table Water (Official Water Partner) is on the site. Its logo was taken from the flyer the club uploaded (the "Msendo TABLE WATER" wordmark, cleaned onto white, `public/images/msendo-table-water.png`). For the sharpest result, ask Msendo for their official logo as an **SVG** or a **PNG at least 1200 px wide**; the web team then swaps it in (same file name). Also confirm the start year of the partnership if it should show ("Partner since"). |

## D. Shop, membership and commercial decisions

| # | What | What to send |
|---|---|---|
| C30 | ~~**BIPC logo: full file needed**~~ No longer needed: BIPC was removed as a partner on 3 Nov 2026. | The BIPC (Benue Investment & Property Co) logo on the site is cut off on both sides ("Benue Invest…", "Limitec"), because the uploaded picture itself was cropped. | Ask BIPC for their official logo as a PNG (transparent) or SVG, showing the whole name, and send it to the website manager (or upload it in the Content CMS › Partners › BIPC › Logo). |
| C31 | **Grand Stand badge picture** | **Done 7 Dec 2026:** the website team made a GRAND STAND badge from the Cover Stand one (`public/images/grand-stand.png`); it now shows on Grand Stand tickets, the ticket page and ticket emails. Replace that file if the designer makes an official one. | Send the website manager a Grand Stand badge in the same style as the VIP Sitting and Popular Stand badges (square PNG, at least 320 px); it is then switched on. |
| D1 | **Shop** | For each product: price in naira and its own Jumia product link. Note: Jumia was removed as E-commerce Partner on 3 Nov 2026, but the Shop on Jumia buttons still work. Tell the website manager if they should come off too, or which shop replaces them. |
| P1 | **New Transport and E-commerce partners** | Benue Links and Jumia were removed on 3 Nov 2026. When new partners are signed, send their name, logo (transparent PNG or SVG), website and official title, or add them in Admin › Partners. |
| P2 | **Ropajo Hotels: check with them** | Their page (/partners/ropajo/) has a **Together** photo space for joint Lobi Stars and Ropajo activities (team or guests at Ropajo, matchday hospitality, community moments, behind the scenes). Send the website manager photos with a one-line caption each (at least 1200 px wide), ask Ropajo to confirm they are happy with the page, and send the website manager what the club and Ropajo are doing together (for example rooms for the team or visiting clubs, fan discounts, matchday offers) so "The partnership" section can say so; also the year the partnership started, and who should get their monthly partner report (C18). |
| P4 | **House 43: logo, photos and confirmation** | Their page is live (/partners/house-43/). **Logo: done (4 Nov 2026)**, blue on the cards and a cream version on the dark hero. Send: (1) if House 43 has an official white / cream logo file, it can replace the one made here; (2) photos of Lobi Stars and House 43 together, with a caption each; (3) their OK on the page wording and the four Matchday Menu dishes (Classic Waffles & Sausages Breakfast, Crispy Tilapia Fillet with Seafood Jollof, Grilled T-Bone with Signature Mash, Savory Lamb & Greens Delight). |
| D2 | **Membership** | How fans pay (at the club, bank transfer or online with Paystack), the price per tier, and whether to switch on online payment. |
| D3 | **Shirt personalisation** | Fee, available sizes, how fans collect or receive shirts; then "switch it on". |
| D4 | **Hospitality packages** | Package names, what's included, price (or "on request"). |
| D5 | **Prediction League prize** | Is there an end-of-season prize, and how much? |
| D7 | **Order on WhatsApp** | Bank account: **done (5 Nov 2026)**, Aeson Sports Management Limited, Fidelity Bank: 4011459917. Still needed: pickup points if fans can collect (e.g. "Main Stand Kiosk"); who answers WhatsApp orders on matchday. (Orders go to **0708 009 4985**: changed by the club on 19 October 2026; previously 0903 039 9416.) |
| D8 | **Predict & Win and email-code accounts** | Fans who sign in for the programme with an emailed code get a fan account without confirming they are 18+ and without a phone number. Should Predict & Win (and Man of the Match) ask those fans to confirm 18+ and add a phone number before they can play? (Recommended: yes for Predict & Win, because winners must be contacted and the terms say 18+.) |
| D9 | **Season tickets** | Built and switched off. Decide the season-ticket price for each stand (VIP Sitting, Grand Stand, Popular Stand), how many each stand has, whether cup matches are included, then switch it on in Admin › Commerce › Season Tickets (needs A4, the live Paystack key). |
| D10 | **Match tickets at the gate** | **Done (12 Oct 2026):** you chose "only that very match". The scanner now refuses a ticket for a different match with "Wrong match: this ticket is for <match> on <date>"; the ticket stays valid for its own match day. |
| D6 | **In-seat food** | **Menu set (19 Oct 2026):** 39 items in 5 categories (MatchDay Combos, Meals, Suya & Grills, Snacks, Drinks) with suggested launch prices, and the seat Section drop-down (Popular Stand, Grand Stand, VIP Seating). Still needed: **the kitchen's own photos** of each item (Admin › Food › Menu, upload per item; until then a food emoji shows), the caterer to **confirm each price and portion** (edit in Admin › Food › Menu), and the alert email addresses / phone numbers for the kitchen. |

## L. League (fixtures, results, table)

| # | What | What to send or do |
|---|---|---|
| L1 | ~~Set the Matchday 1 results to Full time~~ | Done 10 Nov 2026: the full-time reports saved in Other Games now count (fix deployed). |
| L2 | **Rules to confirm** | **Done (13 Oct 2026):** the club confirmed the NNL rules (3 points for a win, 1 for a draw; goal difference, goals scored, wins, then head-to-head). Zones can be added later in League › Table & Rules. |
| L3 | **Who may change rules** | Optional: the staff emails allowed to change rules, adjustments, tie decisions, the import and undo (setting `league_admin_emails`); otherwise every League user can. |
| L4 | **First real results** | From Matchday 1 (Sat 7 / Sun 8 Nov 2026), enter all four results after each matchday. |
| L5 | **The 23 October match** | **Done (13 Oct 2026):** its orders were test purchases, so the trial match is hidden. |
| L6 | **Ticket prices** | **Done (19 Oct 2026):** every home match still to be played is now VIP ₦500, Grand Stand ₦200, Popular Stand ₦100 (VIP raised from ₦300 on 19 Oct; set on 15 Oct as VIP Sitting ₦300, Grand Stand ₦200, Popular Stand ₦100 (club decision; before: ₦5,000 / ₦2,000 / ₦1,000). Tickets already bought keep the price paid. Change any match in Commerce › Match Tickets. Online payment needs the live Paystack key (A4). |
| L7 | **Seats per stand** (**done 8 Dec 2026: 1,000 per stand**) | How many VIP Sitting, Grand Stand and Popular Stand seats can be sold for each home match (until set, there is no limit). Enter them in Commerce › Match Tickets (one form sets all matches) or send them to the website manager. |

## M. Media Centre (/media-centre, built 31 Oct 2026)

| # | Item | What is needed |
| --- | --- | --- |
| M1 | **Create the Media Centre users** | A Super Admin opens Admin › Media Centre › Users & settings › *Add a user* for each media staff member (start with 4). Each needs a full name, a Login ID (name + 2–4 digits, e.g. Iorbee68) and a temporary password (press *Make one*). Give each person their Login ID and temporary password in person or by WhatsApp, with the link https://lobistarsfc.com/media-centre. They choose their own password at the first sign-in. |
| M2 | **Media Centre emails** | **Done:** the email service (Resend) is already set up on the live site, so accreditation emails (with the card), interview replies, press releases to the media contacts and the newsletter reminders go out automatically. Nothing to do. |
| M3 | ~~Fill the Press Kit~~ | **Not needed:** the Press Kit was removed on 1 Nov 2026. |
| M4 | **Check the media rules text** | The accreditation form uses a short version of the club's media rules (stay in your zone, wear the accreditation, follow stewards, interviews only in the mixed zone, news use only, the club may withdraw accreditation). Send the website manager the club's official wording if it differs. |
| M5 | **Set the media desk code** | Admin › Media Centre › Users & settings › **Media desk code**: type a code (at least 8 characters) and save. Give it only to the people who approve the media team's work and answer media@lobistarsfc.com emails: they type it in the Media Centre to unlock the Approval Queue and the Media Inbox. |
| M6 | **Club WhatsApp channel link** | Admin › Media Centre › Users & settings › **Club WhatsApp channel link** (looks like https://whatsapp.com/channel/…), then **Save settings**. The Matchday Desk's **Live updates** button then opens the channel. |
| M7 | **Accreditation match settings (each home match)** | Media Centre › Accreditation › **Match settings** next to the match: check the opponent, matchday and kick-off, pick the card colours, and add the **approving officer's name, title and signature** (a photo of the signature on white paper). Do it for Lobi Stars FC vs Bichi First FC (Sun 8 Nov) before approving anyone: the **Send approval emails** button stays greyed out until the signature is added. Print the cards on card stock (4 × 6 inch) and laminate them. |
| M8 | **Fill the Press List** | Media Centre › Press List › **Import CSV** (or **Add contact**) for the media houses the club already works with. Tick that they agreed only if they did: people who are not subscribed only get emails about their own accreditation. Then send a test (**Send to press list** › step 3 › **Send test to me**) to see how the emails look. |

## K. MatchDay Kitchen staff area (/matchday-kitchen, built 1 Nov 2026)

> **Moved to matchdaykitchen.com.ng on 29 Nov 2026.** Open items for the kitchen are now in that site's own list. Still for this site: after two good home matches (6 and 13 Dec 2026), the kitchen code is removed from here (Phase 9).

| # | Item | What is needed |
| --- | --- | --- |
| K1 | **Add the kitchen staff** | A Super Admin signs in at lobistarsfc.com/matchday-kitchen (press **Super Admin? Sign in with your website email**), opens **Staff accounts** › **Add staff**: full name and role (cook, pass / order handler, or kitchen supervisor), then **Add staff and make login code**. Send the 8-number code with **Send on WhatsApp**; it shows only once. No email or password for staff. A supervisor can then add the cooks and pass staff herself or himself. STAFF-GUIDE §42. |
| K2 | ~~**Telegram channel link**~~ **DROPPED 7 Dec 2026 (owner's decision): the Telegram buttons were removed from MatchDay Kitchen, nothing to do.** | The blue **Telegram** button (top bar, next to WhatsApp) and the Telegram updates button need the kitchen's Telegram channel link. Sign in to lobistarsfc.com/matchday-kitchen as a Super Admin or kitchen supervisor › **Staff accounts** › **Settings** (bottom of the page) › paste the link (https://t.me/…) › **Save settings**. Until then, staff who tap it are told to ask a supervisor or Super Admin. |
| K3 | **Set up the kitchen tablet(s)** | On each kitchen tablet or phone, open lobistarsfc.com/matchday-kitchen and press **Install the Kitchen app** (iPhone/iPad: Share › Add to Home Screen). The **MD Kitchen** app then opens straight to the kitchen (STAFF-GUIDE §42). Check who may cancel orders and change prices (Settings; default: cancel = pass and supervisor, prices = supervisor). |
| K4 | **Print the MatchDay Kitchen posters** | Open **lobistarsfc.com/kitchen/poster/** and press **Print A4 poster** for walls, kiosks and the programme. On match day, open the same page on the big screen computer and press **Big screen: full screen**. Optional: add pickup points (Admin › Food › Ordering) if fans may collect food themselves; they then get collection numbers. |
| K5 | **Pay by bank transfer** (added 9 Nov 2026) | 1. Paystack dashboard (the account food payments go to) › **Settings** › **Preferences** › **Payment channels**: make sure **Transfer** is ticked (ask Paystack support to turn it on if it isn't there). 2. MatchDay Kitchen › **Menu and prices** › **🏦 Pay by bank transfer** › tick it › **Save**. Then try one small order with **Pay by bank transfer**. |
| K6 | **Choose the goal deal and half-time slots** (added 9 Nov 2026) | MatchDay Kitchen › **Menu and prices**: **⚽ Goal deal** (on/off, percent, minutes; off until you switch it on) and **⏱ Half-time slots** (orders per slot; 40 now). |
| K7 | **Collection board TV** (added 9 Nov 2026) | On the computer or smart TV at the pickup point, open **lobistarsfc.com/kitchen/board/** and tap the screen once. Only useful when pickup points are set. |
| K8 | **Labels and sponsored dishes** (added 9 Nov 2026) | MatchDay Kitchen › **Menu and prices** › **Labels** on each dish: tick Halal / Vegetarian / Kids' portion where true, and choose a sponsor if a partner has paid for one. |
| K9 | **Kitchen registered address** (added 22 Nov 2026) | The new Contact Us and Refund Policy pages (lobistarsfc.com/kitchen/contact/ and /kitchen/refund-policy/) show **McCarthy Stadium, Makurdi** as the address of Aeson Sports Management Limited. Send the company's CAC registered address (and a kitchen email if you want one other than info@lobistarsfc.com) to the website manager. |

## S. Free SEO steps (added 16 Nov 2026, no cost)

Full steps and ready-to-send emails: **Free-SEO-Steps-for-Lobi-Stars.docx** in the "Lobi Official Website" folder on the Desktop.

| # | Item | What is needed |
| --- | --- | --- |
| S1 | **Wikidata: official website** (most important) | Free account; on wikidata.org/wiki/Q1412829 add "official website" = https://lobistarsfc.com/ |
| S2 | **Wikipedia info box** | On en.wikipedia.org/wiki/Lobi_Stars_F.C. set "website" to https://lobistarsfc.com and add it under External links |
| S3 | **Founding year** | Wikidata says 1981; the website footer says "since 1969". Confirm which is right (the year is left out of Google data until then) |
| S4 | **Website link in every social bio** | Facebook, X, Instagram, TikTok, YouTube, WhatsApp channel |
| S5 | **Google Business Profile** | business.google.com: Lobi Stars FC, McCarthy Stadium, website, verify |
| S6 | **Bing Webmaster Tools** | bing.com/webmasters › Import from Google Search Console |
| S7 | **Partner and NNL link emails** | Send the drafts in the Word document (Ropajo, Novus, Prime, Msendo, House 43, Aeson, Exo, Zeva, NNL) |

## L. Scores Update Centre (/scores-centre, built 9 Nov 2026)

| # | Item | What is needed |
| --- | --- | --- |
| L1 | **Set the Matchday 1 results to Full time** | They were saved as **Live**, so only Lobi 1–0 Bichi counts in the public table. In the Scores Update Centre open **Week 1**, and on Yobe v Mighty Jets, Wikki v Kada and ABS v Sokoto tap **Full time** › **Update** › OK (the scores are already right). Do Lobi v Bichi too, so all four say Full time. |
| L3 | **Let the public table move during games** | Admin › League › **Table & Rules** › tick **Count live matches in the table** › Save. Without it, the public table changes at full time (the Scores Update Centre's own table always moves live). |
| L2 | **Give the access code only to the people who update scores** | Never post it in a group or publicly. To change it, ask the website team. |

## T. Gate Control: ticket stewards (/gate-control, built 3 Nov 2026)

| # | Item | What is needed |
| --- | --- | --- |
| T1 | **Add the scanners (Lobi Gate Control)** | Admin › Commerce › **Lobi Gate Control (scanners)** › **Add a scanner** for each phone that will scan (name, person, role, gate) › **Create passcode** › send it to that person (Send on WhatsApp). On their phone they open lobistarsfc.com/lobi-gate-control and type the passcode once. STAFF-GUIDE §43. |
| T2 | **Name the gates** | Same admin page, **Gates and stands**: one gate per line, matching the real entrances at McCarthy Stadium (now: Main Gate, VIP Gate, Grand Stand Gate, Popular Stand Gate). **Save gates**. |
| T4 | **Which stands each gate is for (optional)** | If some gates are only for certain stands (for example a VIP Gate), tick them in Admin › Commerce › Lobi Gate Control › **Gates and stands**. Leave a gate empty to let in every stand. |
| T5 | **Install Lobi Gate Control on each steward's phone** | Open lobistarsfc.com/lobi-gate-control on the phone and add it to the home screen (iPhone: Share › Add to Home Screen; Android: menu › Install app). Switch it on with its passcode, and open it once with a signal on match day so the phone keeps the offline ticket list. |
| T6 | **Stand sizes (capacity)** (**done 8 Dec 2026: 1,000 per stand**) | Admin › Commerce › Lobi Gate Control › **How full each stand is › Set the stand sizes**: how many fans each stand holds at McCarthy Stadium (VIP Sitting, Grand Stand, Popular Stand). Leave empty for no limit. |
| T7 | **When the gates open, and who gets the report** | Same page: the gates open automatically 3 hours before kick-off (change it in the gates banner). Under **Match-day report**, check the email addresses (now the three Super Admins) and add management. |
| T8 | **Staff & media passes for Sunday** | Same page › **Staff & media passes**: make and print passes for players' guests, officials, security, medical, VIP guests and contractors (tick their zones). Check the zone names match the stadium. |
| T9 | **Practice run with Practice mode** | Each steward presses **Practice mode (training)** on their phone and scans the printed practice tickets (Practice tickets › Print). Before the gates open, every scanner should show **✓ Ready**. |
| T3 | **A practice run before the first home match** | Each steward signs in on their own phone, allows the camera, and scans a test ticket in **Look up only** mode (nothing is checked in). Buy one real ticket (or ask the website manager for a test one) to see a green ADMIT. |

## E. Legal

| # | What | What to send |
|---|---|---|
| E1 | **Legal review** (**done 8 Dec 2026: approved by the lawyer**) | A lawyer checks the DRAFT Privacy Policy, Terms of Use and Predict & Win terms (cash prize promotions may need approval; prize for the score after normal time; ID for winners). Send the approved wording or changes. |
| E2 | **Legal review: player and staff profiles** (**done 8 Dec 2026: approved**) | The Privacy Policy section "Player and staff profiles" (/privacy/#squad-profiles, linked from the Squad portal footer) is a DRAFT: consent from players and staff (and guardians for under-18s), publishing the full name and date of birth of players and staff aged 18 and over (age only for under-18s), sharing with the media partner for match coverage, and erasing private details 2 seasons after someone leaves. Also: a short consent form players sign before the media team fills in their profile. Send the approved wording or changes. |

## F. Checks only the club can do

- F1. Install the app on an Android phone and an iPhone and say if anything looks wrong.
- F2. After A1/A2: send a Contact form message from your own email, reply from the Inbox, reply to that email, check it comes back.
- F3. After A4: buy one low-priced test ticket and one food order with the live key, then refund them in Paystack.
- F4. Decide whether to switch off the old Formspree copy of form messages once Inbox emails work.
- F5. QR adverts: print one advert at its real size and scan it with at least three phones (an Android, an iPhone, an older phone), also from inside Instagram or Facebook, before printing in bulk.
- F6. Share Hub: share a programme link in WhatsApp, Facebook and X and check the preview card (picture, title) appears; test "Post now" to Telegram once A12 is done.
- F7. Match alerts and kitchen alerts: after A5/A10, turn on 🔔 Match alerts on a phone and on the Kitchen Screen, and check a test alert arrives.
- F8. Share button: on a real Android phone and an iPhone, press Share on a news story, a match page and a partner page; check the phone's share menu opens, and that the link pasted into WhatsApp shows the picture and title. On a computer, check the menu and Copy link.
- F10. media@ mailbox (A15): with the routing rule set to **Send to a Worker → lobistars-media-mail** (done 17 Oct 2026), send an email to media@lobistarsfc.com from another account and check it arrives in lobistarsmedia@gmail.com **and** in the admin Inbox as "Media email". Postponed to be tested with the other pending checks.
- F9. Admin › Share any page: add the "Share to club socials" bookmark on a computer and on a phone and try it once. After A12/A13, post one page with Post now (until then use Open post window and Mark as posted).

## G. Match Checklist (Matchday › Match Checklist, added 21 Oct 2026)

- G1. **Links for the 14 tasks that have no page on the website** (optional).
  If the club keeps any of these in a shared form, sheet or document (Google
  Forms, Google Sheets, Drive), send the https:// address, or a Super Admin
  adds it in **Match Checklist › Templates** (Task link → External address):
  opposition scouting report, medical and fitness report, travel booking,
  hotel and feeding, stadium inspection, security and police liaison, match
  officials' hosting, media accreditation list, pre-match press conference,
  kit check, ambulance and medical team, crowd and security monitoring,
  post-match analysis, disciplinary reports to the league.
- G2. **Done (21 Oct 2026):** the website now sets 8 tasks to *Submitted for review* by itself when it sees the work done (see STAFF-GUIDE.md section 35). Nothing to do.
- G3. A Super Admin: open **Templates** once, check the due times, and set
  the **default owner** (a unit such as "Media Team") of each task; then, on
  the first checklist (Lobi Stars v Bichi First, 8 Nov), choose the owners.
- G4. A Super Admin: on **Reminder settings**, press **Send a test reminder
  to me** and check the email arrives.

---

# Recommendations (best practice for football club websites)

**Content and matchday rhythm (biggest impact)**
1. **Publish to a fixed matchday rhythm**, the way top clubs do: preview (2 days
   before), team news (1 day before), line-ups (1 hour before kick-off, from
   Live Match Control), live updates, full-time report within an hour,
   highlights within 24 hours. The site's matchday checklist already tracks
   this; it only works if someone owns it each match.
2. **Real squad and staff profiles with good photos.** Player pages are among
   the most visited pages on club sites; they also feed Man of the Match and
   Fan Awards voting.
3. **Short video every week** (goals, training, interviews) on YouTube, shown
   on the site. Video drives return visits more than text.
4. **Weekly newsletter** to the fans who signed up (after A1), with the next
   match, ticket link and one story.

**Fans and engagement**
5. **Goal and kick-off alerts for fans** ✅ *built:* fans turn on 🔔 Match
   alerts (radio show, kick-off, goals, half/full time); staff manage them in
   Matchday › Fan Match Alerts. Works once the VAPID keys (A5) are set.
6. **English only:** the Pidgin, Hausa and Tiv versions were removed (13 Oct
   2026) at the club's request.
7. **Keep Predict & Win, Man of the Match and the Fan Awards running every
   home match**, and announce winners on social media with a link back.

**Revenue**
8. **Season tickets and match-ticket bundles** once single-match ticketing has
   run smoothly for a few matches.
9. **Sell shirts directly** (with personalisation) instead of only linking to
   Jumia, once stock and delivery are sorted: the club keeps more of each sale
   and sees who its buyers are.
10. **Partner reports** ✅ *built:* Partners › Monthly partner reports makes a
    branded report per sponsor (print / PDF now; email and automatic monthly
    sending once A1 Resend and A14 cron are done). Needs each partner's report
    email address (C18).

**Trust, safety and reliability**
11. **Backups** ✅ *done:* Settings › Data Backup downloads everything (Super
    Admins); the dashboard reminds after 30 days. Cloudflare D1 Time Travel
    also allows restoring to an earlier point (7 days on the free plan, 30 on paid).
12. **Uptime monitoring** ✅ *built:* Settings › Website Health checks the
    key pages, database and match-day stream every 5 minutes, with bell alerts
    and emails (needs A14 for automatic checks). Optional: add a free
    UptimeRobot monitor for https://lobistarsfc.com/api/health.
13. **Personal staff logins only, and remove access when people leave.**
    ✅ *Two-step login is built* (My account); turn it on for every Super Admin
    and anyone who can download contacts.
14. **Data protection (NDPA)**: name a data protection contact, finalise the
    Privacy Policy (E1), and answer deletion requests with the Fan Database's
    "Delete" button (it removes the person everywhere, including messages).
15. **Accessibility statement** ✅ *done:* /accessibility, linked in the footer.

**Speed**
16. The site now scores 90-97 for speed on news, match and shop pages and 74
    on the homepage in Google's lab test (accessibility, best practices and
    SEO 96-100). Keep it fast by uploading photos through the CMS (they are
    resized automatically) and avoiding very large homepage images or videos.

## A46. Food orders through MatchDay Kitchen: not needed

Dropped on 30 Nov 2026 (owner's decision): the kitchen runs on its own website and no shared secrets are needed.

## A47. Squad feed key for Aeson Sports (2 Dec 2026)

1. Make a key: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Never send it by chat or email.
2. Cloudflare › Workers & Pages › lobi-stars-website › Settings › Variables and Secrets › Add › type **Secret**, name `SQUAD_FEED_KEY`, paste, Save (Production).
3. Redeploy (Deployments › latest › Retry deployment) so it takes effect.
4. Put the same key in Aeson's hosting settings (server side only, never in a web page).
5. Test: `curl -i -H "x-feed-key: <key>" https://lobistarsfc.com/api/squad/feed.json` gives 200 and the squad; without the header, 401.

## A48. Homepage hero photo and headline clean-up (7 Dec 2026)

1. **Hero photo:** choose a wide, sharp photo (at least 1920 pixels wide, landscape), name it `hero.jpg`, and put it in the folder `public/images/hero/`. Commit and push (or send it to the website manager). The homepage uses it automatically after the next deploy.
2. **DONE 7 Dec 2026 (6 stories cleaned). Clean old headlines (optional):** in the website folder run `node scripts/clean-news-text.mjs` to see the list, then `node scripts/clean-news-text.mjs --write`, commit and push. The site already shows them clean; this only tidies the files.

## A49. Refund rules and nudge lines (7 Dec 2026)

1. **DONE 7 Dec 2026: full refund rules written to good practice and published (no longer a draft). Read them once and tell the website manager anything to change (e.g. the 14-day limits or the 2-working-day reply).** Refunds & Returns page (/refunds): it only says what the site already says (postponed matches are announced; personalised shirts can't be refunded unless faulty; Jumia orders follow Jumia's policy). Send the website manager the club's full rules for ticket refunds, membership refunds and an address for returns; then the DRAFT label comes off and Google can list the page.
2. **DONE 7 Dec 2026: both lines written (no made-up numbers). Change them any time in the CMS.** Nudge lines (optional): CMS › Site Settings › *Ticket and WhatsApp nudges*. Example: "Limited tickets left in the East Stand" (only when true) and "Join 1,000+ fans on WhatsApp" (use the real follower number). Leave empty to hide.
3. **Footer phone:** the footer shows 0903 039 9416 (Site Settings › contact). Change it there if fans should call a different number.
