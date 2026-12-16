import '@fontsource-variable/dm-sans';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import './styles.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUCED, CONTACT, mountChrome, initScroll, initHeader, initMagnetic, initReveals, initFooter, lenis } from './shared.js';

mountChrome('menu');
initScroll(); initHeader();
requestAnimationFrame(() => document.querySelector('.header').classList.add('is-in'));

/* Menu data — names and prices from nooracafe.com/menu (Hot Drinks). */
const HOT = [
  { n: 'Espresso Double', p: 15, img: 'espresso-double', d: 'Two shots of our specialty roast, crowned with golden crema.' },
  { n: 'Americano', p: 16, img: 'americano', d: 'Espresso lengthened with hot water — clean, bold, easy sipping.' },
  { n: 'Cortado', p: 16, img: 'cortado', d: 'Equal parts espresso and silky steamed milk.' },
  { n: 'Flat White', p: 17, img: 'flat-white', d: 'A velvety microfoam pour over a double ristretto.' },
  { n: 'Café Latte', p: 18, img: 'cafe-latte', d: 'Espresso and steamed milk, finished with latte art.' },
  { n: 'Cappuccino', p: 18, img: 'cappuccino', d: 'Espresso under a deep layer of airy milk foam.' },
  { n: 'Spanish Latte', p: 20, img: 'spanish-latte', d: 'Espresso sweetened with condensed milk — a house favourite.', fav: true },
  { n: 'Noora Signature', p: 24, img: 'noora-signature', d: 'Our signature cup. Ask your barista what’s in it today.', fav: true },
  { n: 'Noora Special', p: 24, img: 'noora-special', d: '' },
  { n: 'Cinnamon Latte', p: 20, img: 'cinnamon-latte', d: 'Café latte warmed with cinnamon.' },
  { n: 'Tiramisu Latte', p: 22, img: null, d: 'Inspired by the classic Italian dessert.' },
  { n: 'Blue Velvet', p: 25, img: 'blue-velvet', d: '' },
  { n: 'Red Velvet', p: 20, img: 'red-velvet', d: '' },
  { n: 'Hot Chocolate', p: 22, img: 'hot-chocolate', d: 'Rich chocolate melted into steamed milk.' },
  { n: 'Affogato', p: 18, img: 'affogato', d: 'Espresso poured over ice cream.' },
  { n: 'Hot Tea', p: 10, img: 'hot-tea', d: 'Freshly brewed hot tea.' },
  { n: 'Hot Matcha', p: 24, img: 'hot-matcha', d: 'Whisked matcha with steamed milk.', fav: true },
  { n: 'Rose Latte', p: null, img: 'rose-latte', d: '' },
  { n: 'Hot V60', p: 22, img: 'hot-v60', d: 'Hand-poured filter coffee.', opts: [['Filter Roast', 22], ['Infused', 28], ['Yemen', 32]] },
  { n: 'Chemex', p: 22, img: 'chemex', d: 'Slow-brewed for a clean, bright cup.' },
];
const CATS = ['Hot Drinks', 'Cold Drinks', 'Matcha', 'Ice Cream', 'Breakfast & Sandwiches', 'Sweets & Croissants', 'Healthy Snacks', 'Gathering Box', 'Salads', 'Merchandise'];
const ITEMS = { 'Hot Drinks': HOT };

const waOrder = n => `${CONTACT.wa}?text=${encodeURIComponent(`Hi Noora! I'd like to order a ${n}.`)}`;
const price = p => (p == null ? '' : `<span class="mn-price">QAR ${p}</span>`);
const PLUS = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

function card(it, i) {
  const media = it.img
    ? `<img src="/img/m-${it.img}.webp" alt="Noora ${it.n}" loading="lazy" width="560" height="560" />`
    : `<div class="mn-ph" aria-hidden="true"><span>NOORA</span><i></i></div>`;
  const opts = it.opts ? `<div class="mn-opts">${it.opts.map(([o, p]) => `<span>${o} <b>QAR ${p}</b></span>`).join('')}</div>` : '';
  return `<article class="mn-card" style="--i:${i}">
    <div class="mn-card__media">${media}</div>
    <div class="mn-card__body">
      <h3>${it.n}</h3>
      ${it.d ? `<p>${it.d}</p>` : ''}
      ${opts}
      <div class="mn-card__foot">${it.opts ? `<span class="mn-price">From QAR ${it.p}</span>` : price(it.p)}
        <a class="mn-add" href="${waOrder(it.n)}" target="_blank" rel="noopener" aria-label="Order ${it.n} on WhatsApp">${PLUS}</a></div>
    </div>
  </article>`;
}
function featCard(it) {
  return `<article class="mn-fcard">
    <img src="/img/m-${it.img}.webp" alt="Noora ${it.n}" />
    <div class="mn-fcard__body"><span class="mn-fcard__tag">Noora favourite</span><h3>${it.n}</h3><p>${it.d}</p>
    <div class="mn-card__foot">${price(it.p)}<a class="mn-add mn-add--light" href="${waOrder(it.n)}" target="_blank" rel="noopener" aria-label="Order ${it.n} on WhatsApp">${PLUS}</a></div></div>
  </article>`;
}

const tabs = document.querySelector('.mn-tabs__row'), grid = document.querySelector('.mn-grid'), feat = document.querySelector('.mn-feat');
const headT = document.querySelector('.mn-head__title'), headC = document.querySelector('.mn-head__count'), empty = document.querySelector('.mn-empty');
const q = document.getElementById('mn-q');
tabs.innerHTML = CATS.map((c, i) => `<button class="mn-tab ${i === 0 ? 'is-on' : ''}" role="tab" aria-selected="${i === 0}" data-cat="${c}">${c}${ITEMS[c] ? `<i>${ITEMS[c].length}</i>` : ''}</button>`).join('');
feat.innerHTML = HOT.filter(x => x.fav).map(featCard).join('');

let cat = 'Hot Drinks';
function render(animate = true) {
  const term = q.value.trim().toLowerCase();
  const list = (term ? Object.values(ITEMS).flat() : ITEMS[cat] || []).filter(x => !term || x.n.toLowerCase().includes(term) || (x.d || '').toLowerCase().includes(term));
  headT.textContent = term ? `Results for “${q.value.trim()}”` : cat;
  feat.hidden = !!term || cat !== 'Hot Drinks';
  if (!term && !ITEMS[cat]) {
    grid.innerHTML = ''; headC.textContent = '';
    empty.hidden = false;
    empty.innerHTML = `<div class="mn-empty__art" aria-hidden="true"><img src="/img/m-cafe-latte.webp" alt="" /></div>
      <div><h3>${cat} is coming to the website soon</h3><p>Our full ${cat.toLowerCase()} selection is available at every branch. Message us for today’s line-up or to place an order.</p>
      <div class="mn-empty__ctas"><a class="btn btn--navy" href="${CONTACT.wa}?text=${encodeURIComponent(`Hi Noora! What ${cat} do you have today?`)}" target="_blank" rel="noopener"><span>Ask on WhatsApp</span></a><a class="btn btn--outline" href="/branches"><span>Find a branch</span></a></div></div>`;
    return;
  }
  empty.hidden = true;
  headC.textContent = `${list.length} ${list.length === 1 ? 'item' : 'items'}`;
  grid.innerHTML = list.length ? list.map(card).join('') : `<p class="mn-none">No drinks match “${q.value.trim()}”. Try another word.</p>`;
  if (animate && !REDUCED) gsap.from('.mn-card', { y: 40, autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.035, clearProps: 'all' });
  ScrollTrigger.refresh();
}
tabs.addEventListener('click', e => {
  const b = e.target.closest('.mn-tab'); if (!b) return;
  cat = b.dataset.cat; q.value = '';
  tabs.querySelectorAll('.mn-tab').forEach(t => { t.classList.toggle('is-on', t === b); t.setAttribute('aria-selected', t === b); });
  b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  render();
  const top = document.querySelector('.mn-body').offsetTop - 70;
  if (scrollY > top) lenis ? lenis.scrollTo(top, { duration: 1 }) : scrollTo({ top, behavior: 'smooth' });
});
let t; q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => render(), 180); });
render(false);

// entrance
gsap.from('.mn-hero__title, .mn-hero__sub, .mn-search', { y: 40, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.1 });
gsap.from('.mn-cup', { scale: 0.6, autoAlpha: 0, rotate: -12, duration: 1.4, ease: 'expo.out', stagger: 0.12, delay: 0.2 });
if (!REDUCED) gsap.utils.toArray('.mn-cup').forEach((c, i) => gsap.to(c, { y: i % 2 ? 12 : -12, duration: 2.6 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
gsap.from('.mn-fcard', { y: 60, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.mn-feat', start: 'top 85%' } });
gsap.from('.mn-card', { y: 50, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.04, scrollTrigger: { trigger: '.mn-grid', start: 'top 85%' } });
gsap.from('.mn-cta', { y: 50, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.mn-cta', start: 'top 90%' } });

initReveals(); initFooter(); initMagnetic();
addEventListener('load', () => ScrollTrigger.refresh());
