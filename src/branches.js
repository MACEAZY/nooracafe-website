import '@fontsource-variable/dm-sans';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import './styles.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRANCHES, ICON, slug, REDUCED, mountChrome, initScroll, initHeader, initCursor, initMagnetic, initReveals, initFooter, lenis } from './shared.js';

mountChrome('branches');
initScroll(); initHeader(); initCursor();
requestAnimationFrame(() => document.querySelector('.header').classList.add('is-in'));

const maps = b => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Noora Cafe ' + b.full + ' Qatar')}`;
const grid = document.querySelector('.blist__grid');
grid.innerHTML = BRANCHES.map((b, i) => `
  <article class="bcard" id="${slug(b.name)}" data-tilt>
    <span class="bcard__pin">${ICON.pin}</span>
    <span class="bcard__n">${String(i + 1).padStart(2, '0')}</span>
    <h3>${b.full}</h3>
    <p>${b.area}, Qatar</p>
    <div class="bcard__actions"><a href="${maps(b)}" target="_blank" rel="noopener">Get directions</a><a href="tel:+97440001333">Call</a></div>
  </article>`).join('');

gsap.from('.page-hero__truck', { xPercent: 60, autoAlpha: 0, duration: 1.6, ease: 'expo.out', delay: 0.3 });
if (!REDUCED) gsap.to('.page-hero__truck', { y: -6, duration: 0.35, yoyo: true, repeat: -1, ease: 'sine.inOut' });
gsap.from('.bcard', { y: 60, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: '.blist__grid', start: 'top 85%' } });
gsap.from('.page-hero h1, .page-hero .reveal-up', { y: 40, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, delay: 0.1 });

function focusCard(id) {
  const el = document.getElementById(id); if (!el) return;
  document.querySelectorAll('.bcard').forEach(c => c.classList.toggle('is-target', c === el));
  lenis ? lenis.scrollTo(el, { offset: -140, duration: 1.4 }) : el.scrollIntoView({ behavior: 'smooth', block: 'center' });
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

document.querySelectorAll('[data-tilt]').forEach(c => {
  c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); gsap.to(c, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 10, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 8, transformPerspective: 900, duration: 0.6 }); });
  c.addEventListener('pointerleave', () => gsap.to(c, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1,0.5)' }));
});

initReveals(); initFooter(); initMagnetic();
addEventListener('load', () => ScrollTrigger.refresh());
