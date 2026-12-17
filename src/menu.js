import '@fontsource-variable/dm-sans';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/inter';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import './styles.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lenis, REDUCED, CONTACT, BRANCHES, mountChrome, initScroll, initHeader, initMagnetic, initReveals, initFooter } from './shared.js';
import { AR, t as tt, tIng } from './i18n.js';
import { COLD, MATCHA, ICE, BREAKFAST, SWEETS, HEALTHY, GATHERING, SALADS, MERCH } from './menu-data.js';

mountChrome('menu');
initScroll(); initHeader();
requestAnimationFrame(() => document.querySelector('.header').classList.add('is-in'));

/* ---------------- data (names & prices from nooracafe.com/menu) ---------------- */
const HOT = [
  { id: 'spanish-latte', n: 'Spanish Latte', p: 20, ing: 'Espresso, Condensed Milk,\nFresh Milk' },
  { id: 'cafe-latte', n: 'Café Latte', p: 18, ing: 'Espresso, Steamed Milk,\nLatte Art' },
  { id: 'americano', n: 'Americano', p: 16, ing: 'Espresso,\nHot Water' },
  { id: 'espresso-double', n: 'Espresso Double', p: 15, ing: 'Double Shot,\nGolden Crema' },
  { id: 'cortado', n: 'Cortado', p: 16, ing: 'Espresso,\nSilky Steamed Milk' },
  { id: 'flat-white', n: 'Flat White', p: 17, ing: 'Double Ristretto,\nMicrofoam' },
  { id: 'cappuccino', n: 'Cappuccino', p: 18, ing: 'Espresso, Milk Foam,\nCocoa Dust' },
  { id: 'noora-signature', n: 'Noora Signature', p: 24, ing: 'House Blend,\nFresh Milk' },
  { id: 'noora-special', n: 'Noora Special', p: 24, ing: 'House Special,\nAsk Your Barista' },
  { id: 'cinnamon-latte', n: 'Cinnamon Latte', p: 20, ing: 'Espresso, Steamed Milk,\nCinnamon' },
  { id: 'tiramisu-latte', n: 'Tiramisu Latte', p: 22, ing: 'Espresso, Steamed Milk,\nTiramisu', img: null },
  { id: 'blue-velvet', n: 'Blue Velvet', p: 25, ing: 'House Recipe,\nSteamed Milk' },
  { id: 'red-velvet', n: 'Red Velvet', p: 20, ing: 'House Recipe,\nSteamed Milk' },
  { id: 'hot-chocolate', n: 'Hot Chocolate', p: 22, ing: 'Rich Chocolate,\nSteamed Milk' },
  { id: 'affogato', n: 'Affogato', p: 18, ing: 'Espresso,\nIce Cream' },
  { id: 'hot-tea', n: 'Hot Tea', p: 10, ing: 'Freshly Brewed,\nHot Tea' },
  { id: 'hot-matcha', n: 'Hot Matcha', p: 24, ing: 'Matcha,\nSteamed Milk' },
  { id: 'rose-latte', n: 'Rose Latte', p: null, ing: 'Steamed Milk,\nRose' },
  { id: 'hot-v60', n: 'Hot V60', p: 22, ing: 'Hand-Poured\nFilter Coffee', opts: [['Filter Roast', 22], ['Infused', 28], ['Yemen', 32]] },
  { id: 'chemex', n: 'Chemex', p: 22, ing: 'Slow Brew,\nPour Over' },
];
HOT.forEach(x => { if (x.img === undefined) x.img = `/img/m-${x.id}.webp`; });
const CATS = ['Hot Drinks', 'Cold Drinks', 'Matcha', 'Ice Cream', 'Breakfast & Sandwiches', 'Sweets & Croissants', 'Healthy Snacks', 'Gathering Box', 'Salads', 'Merchandise'];
const ITEMS = { 'Hot Drinks': HOT, 'Cold Drinks': COLD, 'Matcha': MATCHA(HOT), 'Ice Cream': ICE, 'Breakfast & Sandwiches': BREAKFAST, 'Sweets & Croissants': SWEETS, 'Healthy Snacks': HEALTHY, 'Gathering Box': GATHERING, 'Salads': SALADS, 'Merchandise': MERCH };
const ALL = [...new Map(Object.values(ITEMS).flat().map(x => [x.id, x])).values()];
const BYID = Object.fromEntries(ALL.map(x => [x.id, x]));

/* ---------------- helpers ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const money = v => v.toFixed(2);
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pad = n => String(n).padStart(2, '0');
const PLUS = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none"><path d="M12 6.5v11M6.5 12h11" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';
const PH = `<div class="mn2-ph" aria-hidden="true"><span class="logo"><span class="logo__word">NOORA</span><span class="logo__mark"><i class="bar"></i><i class="dot"></i></span></span></div>`;

/* ---------------- state ---------------- */
let cat = 'Hot Drinks', term = '', branch = null, sent = false;
const order = new Map(); // key -> { key, id, n, p, qty, img }
const invoiceNo = 10 + Math.floor(Math.random() * 89);

/* ---------------- categories ---------------- */
const cats = $('.mn2-cats');
cats.innerHTML = CATS.map((c, i) => `<button class="mn2-cat ${i === 0 ? 'is-on' : ''}" role="tab" aria-selected="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
cats.addEventListener('click', e => {
  const b = e.target.closest('.mn2-cat'); if (!b) return;
  cat = b.dataset.cat; setSearch(''); search.classList.remove('is-open');
  cats.querySelectorAll('.mn2-cat').forEach(t => { t.classList.toggle('is-on', t === b); t.setAttribute('aria-selected', t === b); });
  const r = b.getBoundingClientRect(), cr = cats.getBoundingClientRect();
  if (r.right > cr.right - 40 || r.left < cr.left) cats.scrollBy({ left: r.left - cr.left - 40, behavior: 'smooth' });
  renderGrid(true);
});

/* ---------------- products ---------------- */
const grid = $('.mn2-grid'), title = $('.mn2-title');
function qtyOf(id) { let q = 0; order.forEach(o => { if (o.id === id) q += o.qty; }); return q; }
function cardHTML(it, i) {
  const q = qtyOf(it.id);
  const media = it.img ? `<img src="${it.img}" alt="${esc(it.n.startsWith('Noora')?it.n:'Noora '+it.n)}" loading="lazy" width="560" height="560" />` : PH;
  let action;
  if (it.p == null) action = `<span class="mn2-pill mn2-pill--ask">Ask in store</span>`;
  else if (q) action = `<button class="mn2-pill mn2-added" type="button" data-add="${it.id}" aria-label="Add another ${esc(it.n)}">Added${q > 1 ? ` · ${q}` : ''}</button>`;
  else action = `<button class="mn2-add" type="button" data-add="${it.id}" aria-label="Add ${esc(it.n)} to order">${PLUS}</button>`;
  const opts = it.opts ? `<div class="mn2-opts" role="menu" hidden>${it.opts.map(([o, p]) => `<button type="button" role="menuitem" data-opt="${esc(o)}" data-price="${p}"><span>${esc(o)}</span><b>QAR ${p}</b></button>`).join('')}</div>` : '';
  const price = it.p == null ? 'QAR —' : `${it.opts ? 'From ' : ''}QAR ${it.p}`;
  return `<article class="mn2-prod" data-id="${it.id}">
    <div class="mn2-prod__tile">${media}</div>
    <h3 class="mn2-prod__name">${esc(it.n)}</h3>
    <p class="mn2-prod__ing">${(AR && tIng(it.ing)) || esc(it.ing).replace('\n', '<br>')}</p>
    <div class="mn2-prod__foot"><span class="mn2-prod__price">${price}</span>${action}${opts}</div>
  </article>`;
}
function renderGrid(animate) {
  const t = term.trim().toLowerCase();
  const list = t ? ALL.filter(x => (x.n + ' ' + x.ing + (AR ? ' ' + tt(x.n) + ' ' + (tIng(x.ing) || '') : '')).toLowerCase().includes(t)) : ITEMS[cat];
  title.textContent = t ? 'Search results' : cat;
  if (!t && !list) {
    grid.innerHTML = `<div class="mn2-soon"><div class="mn2-soon__art">${PH}</div><h3>${esc(cat)} is coming to the website soon</h3><p>The full ${esc(cat.toLowerCase())} selection is available at every branch. Message us for today’s line-up.</p><a class="mn2-soon__btn" href="${CONTACT.wa}?text=${encodeURIComponent(`Hi Noora! What ${cat} do you have today?`)}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>`;
  } else if (!list.length) {
    grid.innerHTML = `<p class="mn2-none">Nothing matches “${esc(term.trim())}”.</p>`;
  } else grid.innerHTML = list.map(cardHTML).join('');
  grid.scrollTop = 0;
  if (animate && !REDUCED) gsap.from(grid.children, { y: 24, autoAlpha: 0, duration: 0.6, ease: 'expo.out', stagger: 0.03, clearProps: 'all' });
}
function refreshCard(id) {
  const el = grid.querySelector(`.mn2-prod[data-id="${id}"]`); if (!el) return;
  const tmp = document.createElement('div'); tmp.innerHTML = cardHTML(BYID[id]); el.replaceWith(tmp.firstElementChild);
}
grid.addEventListener('click', e => {
  const opt = e.target.closest('[data-opt]');
  if (opt) { const card = opt.closest('.mn2-prod'); const tile = card.querySelector('.mn2-prod__tile'); add(card.dataset.id, opt.dataset.opt, +opt.dataset.price); fly(tile); return; }
  const b = e.target.closest('[data-add]'); if (!b) return;
  const it = BYID[b.dataset.add];
  if (it.opts) {
    const m = b.parentElement.querySelector('.mn2-opts'), open = m.hidden;
    closeOpts(); m.hidden = !open;
    if (open) gsap.fromTo(m, { y: 6, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power3.out' });
    return;
  }
  const tile = b.closest('.mn2-prod').querySelector('.mn2-prod__tile');
  add(it.id); fly(tile);
});
function closeOpts() { grid.querySelectorAll('.mn2-opts').forEach(m => (m.hidden = true)); }
document.addEventListener('click', e => { if (!e.target.closest('.mn2-prod__foot')) closeOpts(); });

/* ---------------- order ---------------- */
function add(id, opt, price) {
  const it = BYID[id], key = opt ? `${id}:${opt}` : id;
  const o = order.get(key) || { key, id, n: opt ? `${it.n} · ${opt}` : it.n, p: price ?? it.p, qty: 0, img: it.img };
  o.qty += 1; order.set(key, o); sent = false;
  closeOpts(); refreshCard(id); renderOrder(true);
}
function removeKey(key) { const o = order.get(key); order.delete(key); sent = false; if (o) refreshCard(o.id); renderOrder(); }
document.querySelector('.mn2-inv__clear').addEventListener('click', () => { const ids = [...order.values()].map(o => o.id); order.clear(); sent = false; ids.forEach(refreshCard); renderOrder(); });

const lines = $('.mn2-lines'), thumbs = $('.mn2-thumbs'), sums = document.querySelectorAll('.mn2-sum');
const bag = $('.mn2-bag'), bagCount = $('.mn2-bag__count'); let panelInView = false;
const status = $('.mn2-status'), countEl = $('.mn2-inv__count'), proceed = $('.mn2-proceed'), support = $('.mn2-support');
const SUPPORT = 'Customer support is waiting....';
function renderOrder(bump) {
  const all = [...order.values()];
  const total = all.reduce((s, o) => s + o.p * o.qty, 0), count = all.reduce((s, o) => s + o.qty, 0);
  const MAXL = 4;
  lines.innerHTML = all.length
    ? all.slice(0, MAXL).map(o => `<li><span>${esc(o.n)}</span><span>${o.qty}</span><span>${money(o.p * o.qty)}</span></li>`).join('') + (all.length > MAXL ? `<li class="is-more"><span>+ ${all.length - MAXL} more</span><span></span><span></span></li>` : '')
    : `<li class="is-empty"><span>Nothing added yet — tap + to add.</span></li>`;
  sums.forEach(s => (s.textContent = money(total)));
  countEl.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
  bagCount.textContent = `View order · ${count} ${count === 1 ? 'item' : 'items'}`; bag.classList.toggle('is-on', count > 0 && !panelInView);
  const MAXT = 4;
  thumbs.innerHTML = all.length
    ? all.slice(0, MAXT).map(o => `<div class="mn2-thumb">${o.img ? `<img src="${o.img}" alt="" />` : PH}${o.qty > 1 ? `<em>${o.qty}</em>` : ''}<button type="button" class="mn2-thumb__x" data-remove="${esc(o.key)}" aria-label="Remove ${esc(o.n)}"><svg viewBox="0 0 24 24" width="8" height="8" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="#111" stroke-width="2.4" stroke-linecap="round"/></svg></button></div>`).join('') + (all.length > MAXT ? `<div class="mn2-thumb mn2-thumb--more">+${all.length - MAXT}</div>` : '')
    : '<div class="mn2-thumb mn2-thumb--ghost"></div>'.repeat(3);
  const st = sent ? 'sent' : count ? 'pending' : 'empty';
  status.className = `mn2-status is-${st}`; status.querySelector('span').textContent = { sent: 'Sent', pending: 'Pending', empty: 'Empty' }[st];
  proceed.disabled = !count;
  if (!sent) { support.textContent = SUPPORT; support.classList.remove('is-warn'); }
  if (bump && !REDUCED) gsap.fromTo('.mn2-amount b', { scale: 1.12 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
}
thumbs.addEventListener('click', e => { const b = e.target.closest('[data-remove]'); if (b) removeKey(b.dataset.remove); });
function fly(tile) {
  if (REDUCED) return;
  const img = tile.querySelector('img'); if (!img) return;
  const r = tile.getBoundingClientRect(), t = thumbs.getBoundingClientRect();
  const c = img.cloneNode();
  Object.assign(c.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '20px', objectFit: 'cover', zIndex: 200, pointerEvents: 'none', boxShadow: '0 20px 40px -10px rgba(0,0,0,.3)' });
  document.body.appendChild(c);
  gsap.to(c, { left: t.left, top: t.top, width: 52, height: 52, borderRadius: 12, duration: 0.75, ease: 'power3.inOut', onComplete: () => c.remove() });
}

/* ---------------- order bottom sheet (tablet + mobile) ---------------- */
const panel = document.querySelector('.mn2-panel');
const slot = document.createElement('div'); slot.className = 'mn2-slot';
const scrim = document.createElement('div'); scrim.className = 'mn2-scrim';
const sheet = document.createElement('div'); sheet.className = 'mn2-sheet';
sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'Your order'); sheet.setAttribute('data-lenis-prevent', '');
sheet.innerHTML = `<div class="mn2-sheet__bar"><span class="mn2-sheet__grip" aria-hidden="true"></span><button type="button" class="mn2-sheet__x" aria-label="Close order"><svg viewBox="0 0 24 24" width="14" height="14" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>`;
document.body.append(scrim, sheet);
let sheetOpen = false;
function openSheet() {
  if (sheetOpen) return; sheetOpen = true;
  slot.style.height = panel.offsetHeight + 'px'; panel.before(slot); sheet.appendChild(panel); sheet.scrollTop = 0;
  document.documentElement.classList.add('has-sheet'); lenis?.stop();
  bag.classList.remove('is-on');
  requestAnimationFrame(() => { scrim.classList.add('is-on'); sheet.classList.add('is-on'); });
  sheet.querySelector('.mn2-sheet__x').focus({ preventScroll: true });
}
function closeSheet(then) {
  if (!sheetOpen) return; sheetOpen = false;
  scrim.classList.remove('is-on'); sheet.classList.remove('is-on'); sheet.style.translate = '';
  setTimeout(() => {
    slot.replaceWith(panel); document.documentElement.classList.remove('has-sheet'); lenis?.start();
    bag.classList.toggle('is-on', order.size > 0 && !panelInView); bag.focus({ preventScroll: true });
    then && then();
  }, REDUCED ? 0 : 420);
}
bag.addEventListener('click', openSheet);
scrim.addEventListener('click', () => closeSheet());
sheet.querySelector('.mn2-sheet__x').addEventListener('click', () => closeSheet());
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheetOpen) closeSheet(); });
// drag the grip down to dismiss
{
  const bar = sheet.querySelector('.mn2-sheet__bar'); let y0 = null, dy = 0;
  bar.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; y0 = e.clientY; dy = 0; sheet.classList.add('is-drag'); bar.setPointerCapture(e.pointerId); });
  bar.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); sheet.style.translate = `0 ${dy}px`; });
  const end = () => { if (y0 == null) return; y0 = null; sheet.classList.remove('is-drag'); if (dy > 90) closeSheet(); else sheet.style.translate = ''; };
  bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
}
matchMedia('(min-width: 1101px)').addEventListener('change', e => { if (e.matches) closeSheet(); });
new IntersectionObserver(([en]) => { panelInView = en.isIntersecting; bag.classList.toggle('is-on', order.size > 0 && !panelInView); }, { threshold: 0.25 }).observe(document.querySelector('.mn2-panel'));

/* ---------------- dates ---------------- */
function stamp() {
  const d = new Date();
  $('.mn2-receipt__date').textContent = `${DAYS[d.getDay()]}  ${pad(d.getDate())} ${MON[d.getMonth()]} ${d.getFullYear()} - ${pad(d.getHours())}.${pad(d.getMinutes())}`;
  $('.mn2-inv__day').textContent = `${DAYS[d.getDay()]}  ${pad(d.getDate())} ${MON[d.getMonth()]} ${String(d.getFullYear()).slice(2)}`;
  $('.mn2-inv__no').textContent = `#${invoiceNo}`;
}
stamp(); setInterval(stamp, 30000);

/* ---------------- locations ---------------- */
const loc = $('.mn2-loc'), locBtn = $('.mn2-loc__btn'), locMenu = $('.mn2-loc__menu'), locLabel = $('.mn2-loc__label');
locMenu.innerHTML = [`<li role="option" data-b="" aria-selected="true">All Locations</li>`, ...BRANCHES.map(b => `<li role="option" data-b="${esc(b.name)}" aria-selected="false"><span>${esc(b.name)}</span><small>${esc(b.area)}</small></li>`)].join('');
function toggleLoc(open = locMenu.hidden) {
  if (open === !locMenu.hidden) return;
  locMenu.hidden = !open; locBtn.setAttribute('aria-expanded', open); loc.classList.toggle('is-open', open); document.documentElement.classList.toggle('loc-open', open);
  if (open) gsap.fromTo(locMenu, { y: -6, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power3.out' });
}
locBtn.addEventListener('click', e => { e.stopPropagation(); toggleLoc(); });
locMenu.addEventListener('click', e => {
  const li = e.target.closest('li'); if (!li) return;
  branch = li.dataset.b || null; locLabel.textContent = branch || 'All Locations';
  locMenu.querySelectorAll('li').forEach(x => x.setAttribute('aria-selected', x === li)); toggleLoc(false);
  if (support.classList.contains('is-warn')) { support.textContent = SUPPORT; support.classList.remove('is-warn'); }
});
document.addEventListener('click', e => { if (!e.target.closest('.mn2-loc')) toggleLoc(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { toggleLoc(false); closeOpts(); } });

/* ---------------- search ---------------- */
const search = $('.mn2-search'), sInput = $('.mn2-search__input');
function setSearch(v) { term = v; sInput.value = v; }
search.addEventListener('click', () => { search.classList.add('is-open'); sInput.focus(); });
sInput.addEventListener('blur', () => { if (!sInput.value) search.classList.remove('is-open'); });
let st; sInput.addEventListener('input', () => { clearTimeout(st); st = setTimeout(() => { term = sInput.value; renderGrid(true); }, 160); });
sInput.addEventListener('keydown', e => { if (e.key === 'Escape') { setSearch(''); sInput.blur(); search.classList.remove('is-open'); renderGrid(true); } });

/* ---------------- proceed ---------------- */
proceed.addEventListener('click', e => {
  e.stopPropagation();
  if (!order.size) return;
  if (!branch) {
    support.textContent = 'Choose a pickup branch above first.'; support.classList.add('is-warn');
    if (sheetOpen) { closeSheet(() => { locBtn.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' }); setTimeout(() => toggleLoc(true), 450); }); return; }
    toggleLoc(true); gsap.fromTo(locBtn, { x: -5 }, { x: 0, duration: 0.6, ease: 'elastic.out(1,0.3)' }); return;
  }
  const all = [...order.values()], total = all.reduce((s, o) => s + o.p * o.qty, 0);
  const msg = [`Hi Noora! I’d like to place an order (#${invoiceNo}).`, `Pickup: ${branch}`, '', ...all.map(o => `• ${o.qty} × ${o.n} — QAR ${money(o.p * o.qty)}`), '', `Total: QAR ${money(total)}`].join('\n');
  window.open(`${CONTACT.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  sent = true; renderOrder(); support.textContent = 'Order sent — we’ll confirm on WhatsApp.';
});

/* ---------------- boot + motion ---------------- */
renderGrid(false); renderOrder();
gsap.from('.mn2-hero__title, .mn2-hero__sub', { stagger: 0.08, y: 40, autoAlpha: 0, duration: 1.2, ease: 'expo.out', delay: 0.15 });
gsap.from('.mn2-hero__art', { scale: 1.06, autoAlpha: 0, duration: 1.8, ease: 'expo.out' });
gsap.from('.mn2-cardwrap', { y: 70, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.mn2-menu', start: 'top 85%' } });
gsap.from('.mn2-panel', { y: 90, autoAlpha: 0, duration: 1.3, ease: 'expo.out', delay: 0.1, scrollTrigger: { trigger: '.mn2-menu', start: 'top 85%' } });
gsap.from('.mn2-plan__card', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.mn2-plan', start: 'top 92%' } });
if (!REDUCED) gsap.to('.mn2-hero__art', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.mn2-hero', start: 'top top', end: 'bottom top', scrub: true } });

initReveals(); initFooter(); initMagnetic();
addEventListener('load', () => ScrollTrigger.refresh());

// Swap any image that fails to load for the branded placeholder tile
document.addEventListener('error', e => {
  const im = e.target;
  if (!(im instanceof HTMLImageElement) || !im.closest('.mn2-prod, .mn2-thumb')) return;
  im.insertAdjacentHTML('afterend', PH); im.remove();
}, true);
