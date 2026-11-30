// The club's food page: the menu and prices are shown exactly as MatchDay Kitchen sends them; orders are sent through this
// website's server, never with prices.
type Item = { id: string; name: string; description: string; price: number; image: string | null; soldOut: boolean; isAlcoholic: boolean; badges: string[] };
type Menu = { updatedAt: string; categories: { id: string; name: string; items: Item[] }[]; stands: string[]; collectPoints: string[] };
type Status = { kitchen: 'open' | 'closed' | 'paused'; match: { home: string; away: string; kickoff: string } | null; opensAt: string | null; closesAt: string | null; minOrder: number; whenOptions: string[] };
const WHEN: Record<string, string> = { asap: 'As soon as possible', before_kickoff: 'Just before kick-off', half_time: 'At half-time' };
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
const naira = (n: number) => '₦' + Math.round(n).toLocaleString('en-NG');
const time = (iso: string | null) => iso ? new Date(iso).toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Africa/Lagos' }) : '';
const CART = 'ls_mdk_cart', REF = 'ls_mdk_ref', DETAILS = 'ls_mdk_details';
const store = { get<T>(k: string): T | null { try { return JSON.parse(localStorage.getItem(k) || 'null') as T; } catch { return null; } }, set(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } }, del(k: string) { try { localStorage.removeItem(k); } catch { /* */ } } };
let menu: Menu | null = null, status: Status | null = null, cart: Record<string, number> = {};
const items = () => (menu?.categories || []).flatMap(c => c.items);
const lines = () => items().filter(i => cart[i.id] > 0 && !i.soldOut);
const total = () => lines().reduce((n, i) => n + i.price * cart[i.id], 0);
// The order's own number: made once for this cart, kept for a second click.
function partnerRef(): string {
  let r = '';
  try { r = sessionStorage.getItem(REF) || ''; } catch { /* */ }
  if (!/^LSFC-[A-Z0-9]{6,20}$/.test(r)) {
    const bytes = crypto.getRandomValues(new Uint8Array(6));
    r = 'LSFC-' + [...bytes].map(b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('') + String(Date.now() % 1000).padStart(3, '0');
    try { sessionStorage.setItem(REF, r); } catch { /* */ }
  }
  return r;
}
const changeCart = (id: string, d: number) => {
  const it = items().find(i => i.id === id); if (!it || it.soldOut) return;
  cart[id] = Math.max(0, Math.min(20, (cart[id] || 0) + d)); if (!cart[id]) delete cart[id];
  store.set(CART, cart); try { sessionStorage.removeItem(REF); } catch { /* */ }
  draw(); drawCart();
};
function draw() {
  if (!menu) return;
  const open = status?.kitchen === 'open';
  $('mfMenu').innerHTML = menu.categories.map(c => `<h2>${esc(c.name)}</h2><ul class="mf-grid">${c.items.map(i => {
    const q = cart[i.id] || 0;
    return `<li class="mf-card${i.soldOut ? ' sold' : ''}">${i.image ? `<img src="${esc(i.image)}" alt="" loading="lazy" width="400" height="300">` : ''}<div class="b"><span class="n">${esc(i.name)}</span>${i.description ? `<p class="d">${esc(i.description)}</p>` : ''}<div class="p"><b>${naira(i.price)}</b>${i.soldOut ? '<span class="mf-muted">Sold out</span>' : q ? `<span class="mf-step" role="group" aria-label="${esc(i.name)} quantity"><button type="button" data-id="${esc(i.id)}" data-d="-1" aria-label="Remove one ${esc(i.name)}">−</button><output aria-live="polite">${q}</output><button type="button" data-id="${esc(i.id)}" data-d="1" aria-label="Add one more ${esc(i.name)}">+</button></span>` : `<button type="button" class="mf-btn" data-id="${esc(i.id)}" data-d="1"${open ? '' : ' disabled title="Ordering opens on match day"'} aria-label="Add ${esc(i.name)}, ${naira(i.price)}">Add</button>`}</div></div></li>`;
  }).join('')}</ul>`).join('');
}
function drawCart() {
  const list = lines(), t = total();
  $('mfCart').hidden = !list.length; const bar = $<HTMLAnchorElement>('mfBar'); bar.hidden = !list.length;
  $('mfBarText').textContent = `View order · ${list.reduce((n, i) => n + cart[i.id], 0)} item${list.length === 1 && cart[list[0].id] === 1 ? '' : 's'}`; $('mfBarTotal').textContent = naira(t);
  $('mfLines').innerHTML = list.map(i => `<li><span>${esc(i.name)}<br><small class="mf-muted">${naira(i.price * cart[i.id])}</small></span><span class="mf-step" role="group" aria-label="${esc(i.name)} quantity"><button type="button" data-id="${esc(i.id)}" data-d="-1" aria-label="Remove one ${esc(i.name)}">−</button><output>${cart[i.id]}</output><button type="button" data-id="${esc(i.id)}" data-d="1" aria-label="Add one more ${esc(i.name)}">+</button></span></li>`).join('');
  $('mfTotal').textContent = naira(t);
  const min = status?.minOrder || 0; $('mfNote').textContent = min && t < min ? `The minimum order is ${naira(min)}.` : '';
  $('mfAdultWrap').hidden = !list.some(i => i.isAlcoholic);
  ($('mfPay') as HTMLButtonElement).textContent = list.length ? `Pay ${naira(t)}` : 'Pay';
}
function drawStatus() {
  const el = $('mfStatus'); if (!status) { el.className = 'mf-status'; return; }
  el.className = `mf-status ${status.kitchen}`;
  el.textContent = status.kitchen === 'open' ? `The kitchen is open${status.match ? `: ${status.match.home} v ${status.match.away}` : ''}.` : status.kitchen === 'paused' ? 'The kitchen has paused new orders for a few minutes. Please try again soon.' : `The kitchen is closed. Ordering opens on ${time(status.opensAt) || 'match day'}.`;
  const opt = (v: string) => `<option value="${esc(v)}">${esc(WHEN[v] || v)}</option>`;
  const w = $<HTMLSelectElement>('mfWhen'), cur = w.value; w.innerHTML = status.whenOptions.map(opt).join(''); if (status.whenOptions.includes(cur)) w.value = cur;
}
const err = (m: string) => { const e = $('mfErr'); e.textContent = m; e.hidden = !m; if (m) e.scrollIntoView({ block: 'nearest' }); return null; };
function details() {
  const v = (id: string) => ($(id) as HTMLInputElement).value.trim();
  const collect = (document.querySelector('input[name="mfHow"]:checked') as HTMLInputElement)?.value === 'collect';
  if (v('mfName').length < 2) return err('Please enter your name.');
  if (!/^(\+?234|0)?[789][01]\d{8}$/.test(v('mfPhone').replace(/[\s-]/g, ''))) return err('Please enter a valid Nigerian WhatsApp number, e.g. 0803 123 4567.');
  if (v('mfEmail') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('mfEmail'))) return err('Please check your email address (or leave it empty).');
  if (!collect && (!v('mfStand') || !/^[A-Za-z0-9]{1,4}$/.test(v('mfRow')) || !/^\d{1,5}$/.test(v('mfSeat')))) return err('Please choose your stand and enter your row and seat number.');
  if (!collect && !v('mfStand')) return err('Please choose your stand.');
  if (!$('mfAdultWrap').hidden && !($('mfAdult') as HTMLInputElement).checked) return err('Please confirm you are 18 or older to order alcoholic drinks.');
  err('');
  return { collect, name: v('mfName'), phone: v('mfPhone'), email: v('mfEmail'), note: v('mfNoteIn'), stand: v('mfStand'), row: v('mfRow'), seat: v('mfSeat'), point: v('mfPoint') };
}
async function pay(e: Event) {
  e.preventDefault(); err('');
  const btn = $('mfPay') as HTMLButtonElement; const d = details(); if (!d) return;
  const list = lines(); if (!list.length) return err('Your cart is empty.');
  btn.disabled = true; btn.textContent = 'Opening payment…';
  store.set(DETAILS, { name: d.name, phone: d.phone, stand: d.stand, row: d.row, seat: d.seat });
  try {
    const r = await fetch('/api/matchday-food/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ partnerRef: partnerRef(), customer: { name: d.name, phone: d.phone, email: d.email }, items: list.map(i => ({ id: i.id, qty: cart[i.id] })), fulfilment: d.collect ? { type: 'collect', collectPoint: d.point } : { type: 'seat', stand: d.stand, row: d.row, seat: d.seat }, when: ($('mfWhen') as HTMLSelectElement).value, note: d.note, ageConfirmed: ($('mfAdult') as HTMLInputElement).checked }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.paymentUrl) throw new Error(j.message || 'Your order could not be placed. Please try again.');
    location.href = j.paymentUrl;
  } catch (ex) { err((ex as Error).message); btn.disabled = false; drawCart(); }
}
let filled = false;
async function load() {
  let d: any; try { d = await (await fetch('/api/matchday-food/data', { cache: 'no-store' })).json(); } catch { d = null; }
  if (!d?.available) { $('mfUnavailable').hidden = false; $('mfMenu').innerHTML = ''; $('mfStatus').textContent = 'Food ordering is temporarily unavailable.'; return; }
  $('mfUnavailable').hidden = true; menu = d.menu; status = d.status;
  drawStatus(); draw();
  const st = $<HTMLSelectElement>('mfStand'), pt = $<HTMLSelectElement>('mfPoint'), hadStand = st.value, hadPoint = pt.value; st.innerHTML = '<option value="">Choose</option>' + menu!.stands.map(s => `<option>${esc(s)}</option>`).join('');
  const pts = menu!.collectPoints || []; $('mfCollectLabel').hidden = !pts.length; pt.innerHTML = pts.map(p => `<option>${esc(p)}</option>`).join('');
  if (hadStand) st.value = hadStand; if (hadPoint) pt.value = hadPoint; // the every-minute refresh never undoes a choice
  if (filled) { drawCart(); return; } filled = true;
  const saved = store.get<any>(DETAILS) || {}; for (const [k, id] of [['name', 'mfName'], ['phone', 'mfPhone'], ['row', 'mfRow'], ['seat', 'mfSeat']] as const) if (saved[k]) ($(id) as HTMLInputElement).value = saved[k]; if (saved.stand) st.value = saved.stand;
  drawCart();
}
export function startFood() {
  cart = store.get<Record<string, number>>(CART) || {};
  document.querySelector('.mf')?.addEventListener('click', e => { const b = (e.target as HTMLElement).closest<HTMLElement>('button[data-id]'); if (b) changeCart(b.dataset.id!, Number(b.dataset.d)); });
  document.querySelectorAll('input[name="mfHow"]').forEach(r => r.addEventListener('change', () => { const c = (document.querySelector('input[name="mfHow"]:checked') as HTMLInputElement).value === 'collect'; $('mfSeatWrap').hidden = c; $('mfPointWrap').hidden = !c; }));
  $('mfForm').addEventListener('submit', pay);
  $('mfNote').textContent = '';
  load(); window.setInterval(() => { if (document.visibilityState === 'visible') load(); }, 60000);
}
