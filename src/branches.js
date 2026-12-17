import '@fontsource-variable/dm-sans';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import './styles.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AR } from './i18n.js';
import { BRANCHES, ICON, slug, REDUCED, mountChrome, initScroll, initHeader, initCursor, initMagnetic, initReveals, initFooter, lenis } from './shared.js';

mountChrome('branches');
initScroll(); initHeader(); initCursor();
requestAnimationFrame(() => document.querySelector('.header').classList.add('is-in'));

const maps = b => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Noora Cafe ' + b.full + ', ' + b.area + ', Qatar')}`;
const PHOTOS = ['al-dafna', 'al-gharafa', 'commercial-avenue', 'al-kheesa', 'udst', 'al-khor', 'al-rayyan', 'al-wakra'];
const N = BRANCHES.length;
const track = document.querySelector('.cflow__track');
const stage = document.querySelector('.cflow__stage');
const count = document.querySelector('.cflow__count');
track.innerHTML = BRANCHES.map((b, i) => `
  <article class="ccard" id="${slug(b.name)}" data-i="${i}" aria-label="${b.full}, ${i + 1} of ${N}">
    <img class="ccard__img" src="/img/branch-${PHOTOS[i]}.webp" alt="Noora Cafe ${b.full} branch" draggable="false" />
    <span class="ccard__loc">${ICON.pin}<b>${b.name}</b></span>
    <div class="ccard__info">
      <span class="ccard__area">${b.area}, Qatar</span>
      <h3>${b.full}</h3>
      <div class="ccard__row">
        <a class="ccard__dir" href="${maps(b)}" target="_blank" rel="noopener">Get directions <i>${ICON.chev}</i></a>
        <a class="ccard__call" href="tel:+97440001333" aria-label="Call Noora Cafe">${ICON.phone}</a>
      </div>
    </div>
  </article>`).join('');
const cards = [...track.children];
let active = 0;

function layout(instant) {
  const w = cards[0].offsetWidth;
  const mobile = innerWidth < 700;
  cards.forEach((c, i) => {
    let d = i - active;
    if (d > N / 2) d -= N; if (d < -N / 2) d += N;
    const a = Math.abs(d);
    const gap = mobile ? 0.72 : 0.78;
    const x = (AR ? -1 : 1) * Math.sign(d) * (a === 0 ? 0 : w * gap + (a - 1) * w * (mobile ? 0.5 : 0.56));
    const vis = a <= (mobile ? 1 : 2);
    gsap.to(c, {
      x, scale: 1 - Math.min(a, 3) * 0.14, autoAlpha: vis ? (a === 0 ? 1 : a === 1 ? 0.8 : 0.45) : 0,
      filter: `blur(${a === 0 ? 0 : a === 1 ? 3 : 6}px)`, zIndex: 10 - a,
      duration: instant ? 0 : 0.9, ease: 'expo.out', overwrite: true,
    });
    c.classList.toggle('is-active', a === 0);
    c.setAttribute('aria-hidden', a === 0 ? 'false' : 'true');
    c.querySelectorAll('a').forEach(l => l.tabIndex = a === 0 ? 0 : -1);
  });
  count.textContent = `${String(active + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
}
const go = i => { active = (i + N) % N; layout(); };
document.querySelector('.cflow__prev').addEventListener('click', () => go(active - 1));
document.querySelector('.cflow__next').addEventListener('click', () => go(active + 1));
stage.addEventListener('keydown', e => { const k = AR ? -1 : 1; if (e.key === 'ArrowLeft') go(active - k); if (e.key === 'ArrowRight') go(active + k); });
cards.forEach((c, i) => c.addEventListener('click', e => { if (i !== active) { e.preventDefault(); go(i); } }));
// drag / swipe
let sx = null, moved = false;
stage.addEventListener('pointerdown', e => { if (e.target.closest('a')) return; sx = e.clientX; moved = false; });
addEventListener('pointerup', e => {
  if (sx === null) return; const dx = e.clientX - sx; sx = null;
  if (Math.abs(dx) > 40) { moved = true; go(active + (dx < 0 ? 1 : -1) * (AR ? -1 : 1)); }
});
stage.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
addEventListener('resize', () => layout(true));
layout(true);

gsap.from('.cflow__head > *', { y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.cflow', start: 'top 80%' } });
gsap.from('.cflow__stage', { y: 80, autoAlpha: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.cflow', start: 'top 75%' } });
gsap.from('.cflow__chip', { scale: 0.6, autoAlpha: 0, duration: 1, ease: 'back.out(1.8)', stagger: 0.15, delay: 0.4, scrollTrigger: { trigger: '.cflow', start: 'top 75%' } });
if (!REDUCED) gsap.to('.cflow__chip', { y: -8, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.6 });
gsap.from('.page-hero h1, .page-hero .reveal-up', { y: 40, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, delay: 0.1 });

function focusCard(id) {
  const i = cards.findIndex(c => c.id === id); if (i < 0) return;
  go(i);
  lenis ? lenis.scrollTo('.cflow', { offset: -120, duration: 1.4 }) : document.querySelector('.cflow').scrollIntoView({ behavior: 'smooth' });
}
const hash = location.hash.slice(1);
if (hash && hash !== 'nearest') setTimeout(() => focusCard(hash), 700);
if (hash === 'nearest') setTimeout(() => lenis ? lenis.scrollTo('#nearest', { offset: -140 }) : document.getElementById('nearest').scrollIntoView(), 700);

const msg = document.querySelector('.nearest__msg');
document.querySelector('.nearest__btn').addEventListener('click', () => {
  if (!navigator.geolocation) { msg.textContent = 'Location isn’t available in this browser — pick a branch above.'; return; }
  msg.textContent = 'Finding you…';
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude: la, longitude: lo } = pos.coords;
    const d = b => Math.hypot(b.geo[0] - la, (b.geo[1] - lo) * Math.cos(la * Math.PI / 180));
    const best = [...BRANCHES].sort((a, b) => d(a) - d(b))[0];
    const km = Math.round(d(best) * 111);
    msg.textContent = `Your nearest Noora is ${best.full} — about ${km} km away.`;
    focusCard(slug(best.name));
  }, () => { msg.textContent = 'We couldn’t get your location — pick a branch above.'; }, { timeout: 8000 });
});

initReveals(); initFooter(); initMagnetic();
addEventListener('load', () => ScrollTrigger.refresh());
