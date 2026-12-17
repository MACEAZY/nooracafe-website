import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import { AR, setLang, startI18n } from './i18n.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export const BRANCHES = [
  { name: 'Al Dafna', geo: [25.3203, 51.531], full: 'Al Dafna – Al Areen Tower', area: 'West Bay, Doha', map: [206, 349] },
  { name: 'Al Gharafa', geo: [25.346, 51.446], full: 'Al Gharafa', area: 'Al Gharafa, Al Rayyan', map: [92, 303] },
  { name: 'The Commercial Avenue', geo: [25.337, 51.464], full: 'The Commercial Avenue', area: 'Al Gharafa, Doha', map: [54, 264] },
  { name: 'Al Kheesa', geo: [25.396, 51.47], full: 'Al Kheesa', area: 'Umm Salal', map: [112, 214] },
  { name: 'UDST', geo: [25.372, 51.491], full: 'UDST', area: 'Duhail, Doha', map: [168, 198] },
  { name: 'Al Khor', geo: [25.683, 51.497], full: 'Al Khor', area: 'Al Khor City', map: [214, 120] },
  { name: 'Al Rayyan', geo: [25.292, 51.424], full: 'Al Rayyan', area: 'Al Rayyan', map: [38, 371] },
  { name: 'Al Wakra', geo: [25.171, 51.603], full: 'Al Wakra', area: 'Al Wakra', map: [214, 460] },
];

export const CONTACT = { phones: ['+974 3068 2006', '+974 4000 1333'], email: 'info@nooracafe.com', wa: 'https://wa.me/97430682006' };

const logo = (cls = '') => `<a href="/" class="logo ${cls}" aria-label="Noora Cafe home"><span class="logo__word">NOORA</span><span class="logo__mark"><i class="bar"></i><i class="dot"></i></span></a>`;

const ICON = {
  phone: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  mail: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M3 7l9 6 9-6" stroke="currentColor" stroke-width="1.7"/></svg>',
  ig: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3.8" stroke="currentColor" stroke-width="1.6"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M13.6 21v-7.6h2.6l.4-3.1h-3V8.4c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.9v3.1h2.6V21h3.1z" fill="currentColor"/></svg>',
  tt: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M16.6 5.8a4.3 4.3 0 0 1-1-2.8h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z" fill="currentColor"/></svg>',
  wa: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M3.8 20.2l1.2-4.3A8.3 8.3 0 1 1 8.1 19z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.2 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.2.5-2 .3-2.5-.7-4.6-2.8-5.3-5.3-.2-.8 0-1.5.3-2z" fill="currentColor"/></svg>',
  pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9.5" r="2.5" fill="currentColor"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M6 3h12v4H6zM7 7v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V7M10 11h4M10 15h4" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  store: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M4 9l1.5-5h13L20 9M4 9h16M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12v8h13v-8M10 20v-5h4v5" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  van: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="6.5" cy="17" r="1.8" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="17" r="1.8" stroke="currentColor" stroke-width="1.6"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  up: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
export { ICON };

export function mountChrome(active = 'home') {
  const nav = [
    ['Home', '/', 'home', ''], ['Our Menu', '/menu', 'menu', ICON.menu], ['Branches', '/branches', 'branches', ICON.store], ['Catering', '/catering', 'catering', ICON.van],
  ];
  document.getElementById('site-header').outerHTML = `
  <header class="header" data-theme="dark">
    <div class="header__top container">
      <span class="header__phones">${ICON.phone}<a href="tel:+97430682006">${CONTACT.phones[0]}</a><i>|</i><a href="tel:+97440001333">${CONTACT.phones[1]}</a></span>
      ${logo('header__logo')}
      <a class="header__mail" href="mailto:${CONTACT.email}">${ICON.mail}<span>${CONTACT.email}</span></a>
    </div>
    <nav class="header__nav" aria-label="Main">
      <ul>
        ${nav.map(([l, h, k, ic]) => `<li><a href="${h}" class="nav-link ${k === active ? 'is-active' : ''}" ${k === active ? 'aria-current="page"' : ''}>${k === active ? '' : ic}<span class="nav-link__t">${l}</span><i class="nav-mark" aria-hidden="true"><b></b><em></em></i></a></li>`).join('')}
        <li class="lang" data-no-i18n><button class="nav-link lang__btn" aria-haspopup="true" aria-expanded="false">${ICON.chev}<span>${AR ? 'العربية' : 'English'}</span></button>
          <div class="lang__menu" role="menu"><button role="menuitem" lang="en" data-lang="en" class="${AR ? '' : 'is-on'}">English</button><button role="menuitem" lang="ar" data-lang="ar" class="${AR ? 'is-on' : ''}">العربية</button></div></li>
      </ul>
    </nav>
    <button class="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button>
  </header>
  <div class="drawer" aria-hidden="true">
    <nav>${nav.map(([l, h], i) => `<a href="${h}" style="--i:${i}">${l}</a>`).join('')}</nav>
    <div class="drawer__lang" data-no-i18n><button type="button" data-lang="en" class="${AR ? '' : 'is-on'}" lang="en">English</button><button type="button" data-lang="ar" class="${AR ? 'is-on' : ''}" lang="ar">العربية</button></div>
    <div class="drawer__meta"><a href="tel:+97430682006">${CONTACT.phones[0]}</a><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
  </div>`;

  document.getElementById('site-footer').outerHTML = `
  <footer class="footer"><div class="footer__card">
    <div class="footer__top">
      <div class="footer__brand">
        ${logo('footer__logo')}
        <p>Freshly baked pastries and specialty coffee, poured with care in every cup across Qatar.</p>
        <div class="footer__social">
          <a href="https://instagram.com/noora.cafe" target="_blank" rel="noopener" aria-label="Instagram" class="magnetic">${ICON.ig}</a>
          <a href="https://facebook.com/noora.cafe" target="_blank" rel="noopener" aria-label="Facebook" class="magnetic">${ICON.fb}</a>
          <a href="https://www.tiktok.com/@noora.cafe" target="_blank" rel="noopener" aria-label="TikTok" class="magnetic">${ICON.tt}</a>
          <a href="${CONTACT.wa}" target="_blank" rel="noopener" aria-label="WhatsApp" class="magnetic">${ICON.wa}</a>
        </div>
      </div>
      <div class="footer__cols">
        <div class="footer__col"><h4>Explore</h4>${nav.map(([l, h]) => `<a class="link-u" href="${h}"><span>${l}</span></a>`).join('')}</div>
        <div class="footer__col footer__col--wide"><h4>Branches</h4><div class="footer__branches">${BRANCHES.map(b => `<a class="link-u" href="/branches#${slug(b.name)}"><span>${b.full}</span></a>`).join('')}</div></div>
        <div class="footer__col"><h4>Contact</h4>
          <a class="link-u" href="tel:+97430682006"><span>${CONTACT.phones[0]}</span></a><a class="link-u" href="tel:+97440001333"><span>${CONTACT.phones[1]}</span></a>
          <a class="link-u" href="mailto:${CONTACT.email}"><span>${CONTACT.email}</span></a><a class="link-u" href="${CONTACT.wa}" target="_blank" rel="noopener"><span>Chat on WhatsApp</span></a></div>
      </div>
    </div>
    <div class="footer__bottom">
      <span class="footer__copy">© ${new Date().getFullYear()} Noora Cafe. All rights reserved.</span>
      <button class="totop magnetic" aria-label="Back to top">${ICON.up}</button>
    </div>
    <div class="footer__visual">
      <img src="/img/beans.webp" alt="" aria-hidden="true" loading="lazy" />
      <div class="footer__wordmark" aria-hidden="true"><span class="fw">N</span><span class="fw">O</span><span class="fw">O</span><span class="fw">R</span><span class="fw">A</span><span class="fw fw--mark"><i class="bar"></i><i class="dot"></i></span></div>
    </div>
  </div></footer>`;
  startI18n();
}

export const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/* ---------- smooth scroll ---------- */
export let lenis = null;
export function initScroll() {
  if (!REDUCED) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"], a[href^="/#"]');
    if (!a) return;
    const id = a.getAttribute('href').replace('/', '');
    if (id.length < 2 || (location.pathname !== '/' && a.getAttribute('href').startsWith('/#'))) return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    closeDrawer();
    if (a.hasAttribute('data-dissolve') && !REDUCED) {
      // fade out, jump to the section, fade back in (no visible scroll)
      const html = document.documentElement;
      html.classList.add('is-leaving');
      setTimeout(() => {
        lenis ? lenis.scrollTo(el, { offset: 0, immediate: true, force: true }) : el.scrollIntoView({ behavior: 'auto' });
        ScrollTrigger.refresh();
        requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('is-leaving')));
      }, 360);
      return;
    }
    lenis ? lenis.scrollTo(el, { offset: 0, duration: 1.4 }) : el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
  });
}
export const scrollTop = () => (lenis ? lenis.scrollTo(0, { duration: 1.8 }) : window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- header ---------- */
let drawerOpen = false;
function closeDrawer() {
  if (!drawerOpen) return;
  drawerOpen = false;
  document.documentElement.classList.remove('drawer-open');
  document.querySelector('.burger')?.setAttribute('aria-expanded', 'false');
  document.querySelector('.drawer')?.setAttribute('aria-hidden', 'true');
  lenis?.start();
}
export function initHeader() {
  const header = document.querySelector('.header');
  let last = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: self => {
      const y = self.scroll();
      header.classList.toggle('is-scrolled', y > 40);
      header.classList.toggle('is-hidden', y > 400 && self.direction === 1 && !drawerOpen);
      last = y;
    },
  });
  // theme by section
  document.querySelectorAll('[data-header]').forEach(sec => {
    ScrollTrigger.create({ trigger: sec, start: 'top 60', end: 'bottom 60', onToggle: s => s.isActive && (header.dataset.theme = sec.dataset.header) });
  });
  const burger = document.querySelector('.burger');
  burger?.addEventListener('click', () => {
    drawerOpen = !drawerOpen;
    document.documentElement.classList.toggle('drawer-open', drawerOpen);
    burger.setAttribute('aria-expanded', String(drawerOpen));
    document.querySelector('.drawer').setAttribute('aria-hidden', String(!drawerOpen));
    drawerOpen ? lenis?.stop() : lenis?.start();
  });
  document.querySelectorAll('.drawer a').forEach(a => a.addEventListener('click', closeDrawer));
  const lang = document.querySelector('.lang');
  const lb = lang?.querySelector('.lang__btn');
  lb?.addEventListener('click', e => { e.stopPropagation(); const o = lang.classList.toggle('is-open'); lb.setAttribute('aria-expanded', String(o)); });
  document.addEventListener('click', () => { lang?.classList.remove('is-open'); lb?.setAttribute('aria-expanded', 'false'); });
  lang?.querySelectorAll('.lang__menu button').forEach(b => b.addEventListener('click', () => {
    if ((b.dataset.lang === 'ar') === AR) return;
    lang.querySelectorAll('.lang__menu button').forEach(x => x.classList.toggle('is-on', x === b));
    lb.querySelector('span').textContent = b.textContent;
    document.documentElement.classList.add('is-leaving');
    setTimeout(() => setLang(b.dataset.lang), REDUCED ? 0 : 340);
  }));
  document.querySelectorAll('.drawer__lang button').forEach(b => b.addEventListener('click', () => {
    if ((b.dataset.lang === 'ar') === AR) return;
    document.documentElement.classList.add('is-leaving');
    setTimeout(() => setLang(b.dataset.lang), REDUCED ? 0 : 340);
  }));
  // progress bar
  gsap.to('.progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  document.querySelector('.totop')?.addEventListener('click', scrollTop);
}

/* ---------- cursor + magnetic ---------- */
export function initCursor() {
  return; // native pointer — custom cursor disabled

  const c = document.querySelector('.cursor');
  if (!c || !FINE || REDUCED) { c?.remove(); return; }
  document.documentElement.classList.add('has-cursor');
  const ring = c.querySelector('.cursor__ring'), dot = c.querySelector('.cursor__dot'), label = c.querySelector('.cursor__label');
  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
  const dx = gsap.quickTo(dot, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
  window.addEventListener('pointermove', e => { rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); c.classList.add('is-on'); });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-cursor], a, button, [role="tab"]');
    c.classList.toggle('is-hover', !!t);
    const l = t?.dataset?.cursor || '';
    label.textContent = l;
    c.classList.toggle('has-label', !!l);
  });
  window.addEventListener('pointerdown', () => c.classList.add('is-down'));
  window.addEventListener('pointerup', () => c.classList.remove('is-down'));
}
export function initMagnetic(root = document) {
  if (!FINE || REDUCED) return;
  root.querySelectorAll('.magnetic').forEach(el => {
    if (el._mag) return; el._mag = true;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1,0.4)' }), yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1,0.4)' });
    const inner = el.querySelector('span');
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(); const mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2;
      xTo(mx * 0.3); yTo(my * 0.4); if (inner) gsap.to(inner, { x: mx * 0.12, y: my * 0.15, duration: 0.4 });
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' }); });
  });
}

/* ---------- text splitting ---------- */
export function splitLines(el) {
  // explicit <br> line breaks win; otherwise wrap words and group by offsetTop into masked lines
  if (el.querySelector('br')) {
    const segs = el.innerHTML.split(/<br\s*\/?>/i).map(x => x.trim()).filter(Boolean);
    el.setAttribute('aria-label', segs.map(x => x.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&')).join(' ').replace(/\s+/g, ' ').trim());
    el.innerHTML = segs.map(l => `<span class="line"><span class="line__in">${l}</span></span>`).join('');
    return el.querySelectorAll('.line__in');
  }
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map(w => `<span class="w">${w}</span>`).join(' ');
  const spans = [...el.querySelectorAll('.w')];
  const lines = []; let top = null;
  spans.forEach(s => { if (s.offsetTop !== top) { lines.push([]); top = s.offsetTop; } lines.at(-1).push(s.textContent); });
  el.innerHTML = lines.map(l => `<span class="line"><span class="line__in">${l.join(' ')}</span></span>`).join('');
  el.setAttribute('aria-label', words.join(' '));
  return el.querySelectorAll('.line__in');
}
export function splitChars(el) {
  const t = el.textContent.trim();
  el.setAttribute('aria-label', t);
  // letters animate one by one, but each word stays together so long headings can wrap between words
  // Arabic letters join up, so in Arabic each word animates as one piece
  el.innerHTML = AR ? t.split(/\s+/).map(w => `<span class="ch-w" aria-hidden="true"><span class="ch">${w}</span></span>`).join(' ')
    : t.split(/\s+/).map(w => `<span class="ch-w" aria-hidden="true">${[...w].map(ch => `<span class="ch">${ch}</span>`).join('')}</span>`).join(' ');
  return el.querySelectorAll('.ch');
}

export function initReveals(root = document) {
  root.querySelectorAll('.reveal-up').forEach(el => {
    gsap.fromTo(el, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  // measure line breaks only once the web fonts are in, otherwise lines split at the fallback font's widths
  const split = () => root.querySelectorAll('.split-lines:not(.hero__title)').forEach(el => {
    const lines = splitLines(el);
    gsap.from(lines, { yPercent: 110, rotate: 3, duration: 1.2, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  document.fonts ? document.fonts.ready.then(() => { split(); ScrollTrigger.refresh(); }) : split();
}

export function initFooter() {
  const fws = document.querySelectorAll('.footer__wordmark .fw');
  gsap.fromTo(fws, { yPercent: 70 }, {
    yPercent: 0, ease: 'none', stagger: 0.08,
    scrollTrigger: { trigger: '.footer__card', start: 'top 70%', end: 'bottom bottom', scrub: 0.8 },
  });
  gsap.fromTo('.footer__visual img', { yPercent: -8, scale: 1.12 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.footer__card', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.from('.footer__brand, .footer__col, .footer__bottom', { y: 50, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.footer', start: 'top 75%' } });
  gsap.from('.footer__card', { scale: 0.94, borderRadius: 120, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer', start: 'top 90%' } });
  if (FINE && !REDUCED) {
    const vis = document.querySelector('.footer__visual');
    vis?.addEventListener('pointermove', e => {
      const r = vis.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - 0.5;
      fws.forEach((f, i) => gsap.to(f, { x: px * (i - 2) * 18, rotate: px * (i - 2) * 1.2, duration: 1, ease: 'power3' }));
    });
    vis?.addEventListener('pointerleave', () => gsap.to(fws, { x: 0, rotate: 0, duration: 1.2, ease: 'elastic.out(1,0.5)' }));
  }
}

/* Dissolve between pages: fade the current page out, then navigate (the next page fades in via CSS) */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (a.target && a.target !== '_self') return;
  if (a.hasAttribute('download')) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return;
  const samePage = url.pathname.replace(/\.html$|\/$/, '') === location.pathname.replace(/\.html$|\/$/, '');
  if (samePage && (url.hash || url.search === location.search)) return;
  e.preventDefault();
  if (REDUCED) { location.href = url.href; return; }
  document.documentElement.classList.add('is-leaving');
  setTimeout(() => { location.href = url.href; }, 340);
});
addEventListener('pageshow', e => { if (e.persisted) document.documentElement.classList.remove('is-leaving'); });
