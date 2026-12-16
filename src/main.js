import '@fontsource-variable/dm-sans';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import './styles.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  REDUCED, FINE, BRANCHES, ICON, slug, mountChrome, initScroll, initHeader, initCursor, initMagnetic,
  splitLines, splitChars, initReveals, initFooter, lenis,
} from './shared.js';

mountChrome('home');
document.querySelector('.hero').dataset.header = 'dark';
document.querySelector('.taste').dataset.header = 'light';
document.querySelector('.matcha').dataset.header = 'dark';
document.querySelector('.brew').dataset.header = 'light';
document.querySelector('.loc').dataset.header = 'light';

initScroll();

/* ================= PRELOADER ================= */
function preload() {
  const count = document.querySelector('.loader__count');
  const heroImg = document.querySelector('.hero__img');
  const imgReady = heroImg.complete ? Promise.resolve() : new Promise(r => { heroImg.onload = r; heroImg.onerror = r; });
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  if (REDUCED) {
    return Promise.all([imgReady, fontsReady]).then(() => { document.querySelector('.loader').remove(); document.body.classList.remove('is-loading'); });
  }
  lenis?.stop();
  const tl = gsap.timeline();
  const c = { v: 0 };
  tl.from('.loader__word span', { yPercent: 120, duration: 0.9, ease: 'expo.out', stagger: 0.07 })
    .from('.loader__mark .bar', { scaleX: 0, transformOrigin: 'left', duration: 0.8, ease: 'expo.inOut' }, '-=0.5')
    .from('.loader__mark .dot', { y: -40, rotate: -180, autoAlpha: 0, duration: 0.8, ease: 'back.out(2)' }, '-=0.35')
    .to(c, { v: 86, duration: 1.4, ease: 'power2.inOut', onUpdate: () => (count.textContent = Math.round(c.v)) }, 0);
  return Promise.all([imgReady, fontsReady, tl.then()]).then(() => new Promise(res => {
    gsap.timeline({ onComplete: res })
      .to(c, { v: 100, duration: 0.35, ease: 'power1.out', onUpdate: () => (count.textContent = Math.round(c.v)) })
      .to('.loader__inner', { y: -60, autoAlpha: 0, duration: 0.6, ease: 'power3.in' })
      .to('.loader', { clipPath: 'inset(0 0 100% 0)', duration: 1.0, ease: 'expo.inOut' }, '-=0.25')
      .add(() => { document.body.classList.remove('is-loading'); lenis?.start(); }, '-=0.6')
      .add(() => document.querySelector('.loader').remove());
  }));
}

/* ================= HERO ================= */
function hero(intro) {
  const titleEl = document.querySelector('.hero__title');
  if (matchMedia('(max-width: 520px)').matches) titleEl.innerHTML = 'Delight Your<br>Senses With<br>Fresh Pastries &amp;<br>Specialty Coffee.';
  const lines = splitLines(titleEl);
  const tl = gsap.timeline({ paused: true });
  tl.fromTo('.hero__img', { scale: 1.28 }, { scale: 1.08, duration: 2.2, ease: 'expo.out' }, 0)
    .from(lines, { yPercent: 115, rotate: 4, duration: 1.3, ease: 'expo.out', stagger: 0.1 }, 0.25)
    .from('.hero .reveal-up', { y: 30, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12 }, 0.6)
    .add(() => document.querySelector('.header').classList.add('is-in'), 0.5)
    .from('.wa', { autoAlpha: 0, scale: 0.6, duration: 0.8, ease: 'back.out(2)' }, 1.1);
  intro.then(() => tl.play());

  // scroll parallax
  gsap.to('.hero__media', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__content', { y: -120, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '25% top', end: 'bottom top', scrub: true } });

  // pointer parallax
  if (FINE && !REDUCED) {
    const img = document.querySelector('.hero__img');
    const xTo = gsap.quickTo(img, 'x', { duration: 1.4, ease: 'power3' }), yTo = gsap.quickTo(img, 'y', { duration: 1.4, ease: 'power3' });
    document.querySelector('.hero').addEventListener('pointermove', e => { xTo((e.clientX / innerWidth - 0.5) * -26); yTo((e.clientY / innerHeight - 0.5) * -16); });
  }
  steam();
}

/* animated steam over the cup */
function steam() {
  const cv = document.querySelector('.hero__steam'); if (!cv || REDUCED) return;
  const ctx = cv.getContext('2d');
  const img = document.querySelector('.hero__img');
  let W, H, dpr, src = { x: 0, y: 0, s: 1 };
  const sprite = document.createElement('canvas'); sprite.width = sprite.height = 128;
  const sg = sprite.getContext('2d'); const g = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.55)'); g.addColorStop(0.4, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  sg.fillStyle = g; sg.fillRect(0, 0, 128, 128);
  function size() {
    dpr = Math.min(devicePixelRatio, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // map cup surface (image space 0.645, 0.42 of a 16:9 photo) through object-fit: cover
    const ir = 2400 / 1350, cr = W / H; let dw, dh, ox, oy;
    if (cr > ir) { dw = W; dh = W / ir; ox = 0; oy = (H - dh) / 2; } else { dh = H; dw = H * ir; oy = 0; ox = (W - dw) / 2; }
    const pos = getComputedStyle(img).objectPosition.split(' ').map(parseFloat);
    if (cr <= ir) ox = (W - dw) * ((pos[0] || 50) / 100);
    src = { x: ox + dw * 0.645, y: oy + dh * 0.42, s: dw / 1440 };
  }
  size(); addEventListener('resize', size);
  const P = [];
  const spawn = () => P.push({ x: src.x + (Math.random() - 0.5) * 120 * src.s, y: src.y, vx: (Math.random() - 0.5) * 0.25, vy: -(0.5 + Math.random() * 0.6), r: (30 + Math.random() * 40) * src.s, life: 0, max: 220 + Math.random() * 160, ph: Math.random() * 6.28 });
  let visible = true, t = 0;
  ScrollTrigger.create({ trigger: '.hero', start: 'top bottom', end: 'bottom top', onToggle: s => (visible = s.isActive) });
  gsap.ticker.add(() => {
    if (!visible) return;
    t += 1; if (t % 3 === 0 && P.length < 70) spawn();
    ctx.clearRect(0, 0, W, H);
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; p.life++;
      p.x += p.vx + Math.sin(p.life * 0.02 + p.ph) * 0.45 * src.s; p.y += p.vy * src.s * 1.4; p.r += 0.35 * src.s;
      const k = p.life / p.max; const a = Math.sin(Math.min(1, k) * Math.PI) * 0.32;
      if (k >= 1) { P.splice(i, 1); continue; }
      ctx.globalAlpha = a; ctx.drawImage(sprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    }
    ctx.globalAlpha = 1;
  });
}

/* ================= TICKER ================= */
function ticker() {
  const track = document.querySelector('.ticker__track');
  const item = b => `<span class="ticker__item">${ICON.pin}<span>${b.full}</span></span><span class="ticker__star">✦</span>`;
  const set = BRANCHES.map(item).join('');
  track.innerHTML = `<div class="ticker__set">${set}</div><div class="ticker__set" aria-hidden="true">${set}</div>`;
  if (REDUCED) return;
  const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
  let dir = 1;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: s => {
      const v = s.getVelocity(); if (Math.abs(v) > 30) dir = v > 0 ? 1 : -1;
      gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(v) / 400, 5)), duration: 0.2, overwrite: true, onComplete: () => gsap.to(loop, { timeScale: dir, duration: 1.2 }) });
    },
  });
}

/* ================= GREAT TASTE ================= */
function taste() {
  const chars = splitChars(document.querySelector('.taste__title'));
  gsap.from(chars, { yPercent: 120, rotateX: -80, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.035, scrollTrigger: { trigger: '.taste__title', start: 'top 85%' } });
  const lead = document.querySelector('.scrub-words');
  lead.innerHTML = lead.textContent.trim().split(/\s+/).map(w => `<span class="sw">${w}</span>`).join(' ');
  gsap.fromTo(lead.querySelectorAll('.sw'), { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: lead, start: 'top 80%', end: 'bottom 45%', scrub: true } });
}

/* ================= MATCHA / PRODUCT SWITCHER ================= */
const PRODUCTS = [
  { name: 'ESPRESSO', img: '/img/cup-espresso.webp', kicker: 'Hot · Classic', desc: 'Our specialty roast pulled short and intense, crowned with a velvety golden crema.', cta: 'QAR 15 | Order Now', glow: '#C98B4E' },
  { name: 'MATCHA BOX', img: '/img/matcha-box.webp', kicker: 'Signature · To share', desc: 'A chilled assortment of Noora Café’s bottled matcha drinks, packed on ice and ready to share.', cta: 'QAR 300 | Order Now', glow: '#ffffff' },
  { name: 'AMERICANO', img: '/img/cup-americano.webp', kicker: 'Hot · Bold', desc: 'A clean, bold espresso lengthened with hot water for slow, mindful sipping.', cta: 'QAR 16 | Order Now', glow: '#8C5A3C' },
  { name: 'LATTE', img: '/img/cup-latte.webp', kicker: 'Hot · Creamy', desc: 'Silky steamed milk folded into espresso and finished with hand-poured latte art.', cta: 'QAR 18 | Order Now', glow: '#E7C9A0' },
  { name: 'SPANISH LATTE', img: '/img/cup-spanish.webp', kicker: 'Hot · House favourite', desc: 'Sweet, creamy and comforting — espresso with condensed milk, the Noora way.', cta: 'QAR 20 | Order Now', glow: '#F1D7B5' },
];
const START = PRODUCTS.findIndex(p => p.name === 'MATCHA BOX');
function returnToMatcha() {
  let flag = null; try { flag = sessionStorage.getItem('noora:return'); sessionStorage.removeItem('noora:return'); } catch {}
  if (flag !== 'menu') return;
  const el = document.getElementById('menu'); if (!el) return;
  const jump = () => { lenis ? lenis.scrollTo(el, { immediate: true, force: true }) : el.scrollIntoView(); ScrollTrigger.refresh(); };
  jump(); requestAnimationFrame(jump); setTimeout(jump, 120);
  gsap.set(document.querySelector('.matcha__product'), { translate: '0px 0px', autoAlpha: 1 });
}
addEventListener('pageshow', e => { if (e.persisted) returnToMatcha(); });
function matcha() {
  const thumbs = document.querySelector('.matcha__thumbs'), dots = document.querySelector('.matcha__dots');
  thumbs.innerHTML = PRODUCTS.map((p, i) => `<button class="thumb ${i === START ? 'is-active' : ''}" role="tab" aria-selected="${i === START}" aria-label="${p.name}" data-cursor="View"><img src="${p.img}" alt="" loading="lazy"/></button>`).join('');
  dots.innerHTML = PRODUCTS.map((_, i) => `<i class="${i === START ? 'is-on' : ''}"></i>`).join('');
  const prod = document.querySelector('.matcha__product'), title = document.querySelector('.matcha__title-inner');
  const desc = document.querySelector('.matcha__desc'), cta = document.querySelector('.matcha__order span');
  const rows = document.querySelectorAll('.matcha__row span');
  let cur = START, busy = false, timer;
  // second image used for the incoming product, so both glide together (same motion as the branches carousel)
  const ghost = prod.cloneNode(); ghost.classList.add('matcha__ghost'); ghost.alt = ''; ghost.setAttribute('aria-hidden', 'true');
  prod.after(ghost); gsap.set(ghost, { autoAlpha: 0 });
  const stageEl = prod.closest('.matcha__stage');
  const dist = () => Math.max(stageEl.offsetWidth * 0.78, 220);
  let dragX = 0;
  const setText = p => { title.textContent = p.name; desc.textContent = p.desc; cta.textContent = p.cta; rows.forEach(r => (r.textContent = p.name)); };
  function go(i, dir = 0) {
    if (i === cur || busy) return; busy = true;
    const p = PRODUCTS[i], d = dir || (i > cur ? 1 : -1); cur = i;
    thumbs.querySelectorAll('.thumb').forEach((t, k) => { t.classList.toggle('is-active', k === i); t.setAttribute('aria-selected', k === i); });
    dots.querySelectorAll('i').forEach((el, k) => el.classList.toggle('is-on', k === i));
    const finish = () => {
      prod.src = p.img; prod.alt = `Noora ${p.name.toLowerCase()}`;
      const done = () => { gsap.set(prod, { translate: '0px 0px', autoAlpha: 1 }); gsap.set(ghost, { autoAlpha: 0, translate: '0px 0px' }); dragX = 0; busy = false; };
      (prod.decode ? prod.decode() : Promise.resolve()).then(done, done);
    };
    if (REDUCED) { setText(p); gsap.set('.matcha__glow', { backgroundColor: p.glow }); finish(); return; }
    const w = dist(), from = dragX;
    if (!ghost.src.endsWith(p.img)) ghost.src = p.img;
    gsap.timeline({ onComplete: finish })
      .fromTo(prod, { translate: `${from}px 0px` }, { translate: `${-d * w}px 0px`, autoAlpha: 0, duration: 0.9, ease: 'expo.out', overwrite: true }, 0)
      .fromTo(ghost, { translate: `${d * w + from}px 0px`, autoAlpha: Math.min(1, Math.abs(from) / w) }, { translate: '0px 0px', autoAlpha: 1, duration: 0.9, ease: 'expo.out', overwrite: true }, 0)
      .to('.matcha__glow', { backgroundColor: p.glow, duration: 0.8 }, 0)
      .to([title, desc], { autoAlpha: 0, duration: 0.18, ease: 'none' }, 0)
      .add(() => setText(p), 0.18)
      .to([title, desc], { autoAlpha: 1, duration: 0.5, ease: 'power2.out' }, 0.2);
  }
  thumbs.addEventListener('click', e => { const b = e.target.closest('.thumb'); if (!b) return; go([...thumbs.children].indexOf(b)); restart(); });
  thumbs.addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const n = (cur + (e.key === 'ArrowRight' ? 1 : -1) + PRODUCTS.length) % PRODUCTS.length; go(n); thumbs.children[n].focus(); restart();
  });
  const restart = () => { clearInterval(timer); if (!REDUCED) timer = setInterval(() => go((cur + 1) % PRODUCTS.length), 5200); };
  ScrollTrigger.create({ trigger: '.matcha', start: 'top 60%', end: 'bottom 40%', onToggle: s => (s.isActive ? restart() : clearInterval(timer)) });
  // swipe left / right to change product (vertical scrolling still works)
  {
    const zone = document.querySelector('.matcha__grid');
    zone.style.touchAction = 'pan-y';
    let x0 = null, y0 = 0, dx = 0, horiz = null;
    const step = d => {
      if (d > 0 && cur === PRODUCTS.length - 1) { // past the last product → open the full menu
        clearInterval(timer);
        try { sessionStorage.setItem('noora:return', 'menu'); } catch {}
        if (!REDUCED) gsap.to(prod, { translate: `${-dist()}px 0px`, autoAlpha: 0, duration: 0.9, ease: 'expo.out', overwrite: true });
        const a = document.createElement('a'); a.href = '/menu'; document.body.appendChild(a); a.click(); a.remove();
        return;
      }
      go((cur + d + PRODUCTS.length) % PRODUCTS.length, d); restart();
    };
    zone.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest('a, button')) return;
      x0 = e.clientX; y0 = e.clientY; dx = 0; horiz = null;
    });
    zone.addEventListener('pointermove', e => {
      if (x0 == null) return;
      dx = e.clientX - x0; const dy = e.clientY - y0;
      if (horiz == null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) horiz = Math.abs(dx) > Math.abs(dy);
      if (!horiz) return;
      clearInterval(timer);
      if (busy || REDUCED) return;
      const w = dist(), side = dx < 0 ? 1 : -1, n = cur + side;
      const atEnd = n >= PRODUCTS.length; // past the last → the menu opens instead
      const nb = PRODUCTS[(n + PRODUCTS.length) % PRODUCTS.length];
      dragX = dx;
      gsap.set(prod, { translate: `${dx}px 0px`, autoAlpha: 1 - Math.min(1, Math.abs(dx) / w) * 0.85 });
      if (atEnd) { gsap.set(ghost, { autoAlpha: 0 }); return; }
      if (!ghost.src.endsWith(nb.img)) ghost.src = nb.img;
      gsap.set(ghost, { translate: `${side * w + dx}px 0px`, autoAlpha: Math.min(1, Math.abs(dx) / w) });
    });
    const end = () => {
      if (x0 == null) return;
      const swiped = horiz && Math.abs(dx) > 45;
      x0 = null;
      if (!swiped && horiz && !busy && !REDUCED) {
        const w = dist(), side = dragX < 0 ? 1 : -1;
        gsap.to(prod, { translate: '0px 0px', autoAlpha: 1, duration: 0.9, ease: 'expo.out', overwrite: true });
        gsap.to(ghost, { translate: `${side * w}px 0px`, autoAlpha: 0, duration: 0.9, ease: 'expo.out', overwrite: true });
        dragX = 0;
      }
      if (swiped) step(dx < 0 ? 1 : -1); else if (horiz) restart();
    };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
    zone.addEventListener('dragstart', e => e.preventDefault());
  }
  document.querySelector('.matcha__grid').addEventListener('pointerenter', () => clearInterval(timer));
  document.querySelector('.matcha__grid').addEventListener('pointerleave', restart);

  // float + parallax
  if (!REDUCED) gsap.to('.matcha__stage img', { y: -18, rotate: 1.5, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  if (FINE && !REDUCED) {
    const st = document.querySelector('.matcha__stage');
    document.querySelector('.matcha').addEventListener('pointermove', e => {
      gsap.to(st, { x: (e.clientX / innerWidth - 0.5) * 30, rotateY: (e.clientX / innerWidth - 0.5) * 12, rotateX: -(e.clientY / innerHeight - 0.5) * 8, duration: 1.2, ease: 'power3' });
    });
  }
  // marquee driven by scroll + constant drift
  const row = document.querySelector('.matcha__row');
  if (!REDUCED) gsap.to(row, { xPercent: -25, ease: 'none', repeat: -1, duration: 20 });
  gsap.fromTo('.matcha__marquee', { x: 200 }, { x: -300, ease: 'none', scrollTrigger: { trigger: '.matcha', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.matcha__stage', { scale: 0.6, autoAlpha: 0, rotate: -8, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.matcha', start: 'top 70%' } });
  gsap.from('.matcha__title, .matcha__desc, .matcha__ctas, .thumb', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: '.matcha', start: 'top 65%' } });
  // ice sparkles
  const ice = document.querySelector('.matcha__ice');
  ice.innerHTML = Array.from({ length: 18 }, (_, i) => `<i style="--x:${Math.random() * 100}%;--y:${Math.random() * 100}%;--d:${(Math.random() * 3 + 2).toFixed(2)}s;--l:${(Math.random() * 3).toFixed(2)}s;--s:${(Math.random() * 6 + 3).toFixed(0)}px"></i>`).join('');
}

/* ================= BAR (horizontal) ================= */
function bar() {
  const track = document.querySelector('.brew__track');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const dist = () => track.scrollWidth - innerWidth + 80;
    const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.brew', pin: '.brew__pin', start: 'top top', end: () => '+=' + dist(), scrub: 0.8, invalidateOnRefresh: true } });
    track.querySelectorAll('.drink__media img').forEach(img => {
      gsap.fromTo(img, { xPercent: -3, scale: 1.07 }, { xPercent: 3, scale: 1.07, ease: 'none', scrollTrigger: { trigger: img.closest('.drink'), containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
    });
  });
  if (FINE && !REDUCED) document.querySelectorAll('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); gsap.to(c, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 14, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 12, duration: 0.6, ease: 'power3', transformPerspective: 900 }); });
    c.addEventListener('pointerleave', () => gsap.to(c, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1,0.5)' }));
  });
}

/* ================= LOCATIONS (interactive branch map) ================= */
const gmaps = b => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Noora Cafe ' + b.full + ', ' + b.area + ', Qatar')}`;
const kmBetween = (a, b) => { // haversine
  const R = 6371, r = Math.PI / 180, dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
// common Qatar areas, used when the online lookup is unavailable
const PLACES = {
  'west bay': [25.3215, 51.5300], 'dafna': [25.3203, 51.5310], 'corniche': [25.2940, 51.5330], 'the pearl': [25.3710, 51.5510], 'lusail': [25.4200, 51.4900],
  'katara': [25.3600, 51.5260], 'msheireb': [25.2860, 51.5260], 'souq waqif': [25.2870, 51.5330], 'al sadd': [25.2840, 51.4950], 'bin mahmoud': [25.2800, 51.5100],
  'al waab': [25.2600, 51.4650], 'aspire': [25.2630, 51.4440], 'villaggio': [25.2600, 51.4430], 'education city': [25.3140, 51.4400], 'al rayyan': [25.2920, 51.4240],
  'al gharafa': [25.3460, 51.4460], 'gharafa': [25.3460, 51.4460], 'duhail': [25.3720, 51.4910], 'udst': [25.3720, 51.4910], 'umm salal': [25.4100, 51.4000],
  'al kheesa': [25.3960, 51.4700], 'al khor': [25.6830, 51.4970], 'al wakra': [25.1710, 51.6030], 'wakra': [25.1710, 51.6030], 'al thumama': [25.2350, 51.5450],
  'old airport': [25.2500, 51.5550], 'hamad airport': [25.2730, 51.6080], 'airport': [25.2730, 51.6080], 'al hilal': [25.2600, 51.5450], 'najma': [25.2730, 51.5480],
  'mansoura': [25.2780, 51.5340], 'madinat khalifa': [25.3270, 51.4800], 'al markhiya': [25.3360, 51.4900], 'onaiza': [25.3400, 51.5200], 'al mamoura': [25.2520, 51.5000],
  'ain khaled': [25.2250, 51.4650], 'al wukair': [25.1500, 51.5350], 'mesaimeer': [25.2200, 51.5200], 'commercial avenue': [25.3370, 51.4640], 'al aziziya': [25.2470, 51.4570],
};
function lookupLocal(q) {
  const k = q.toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  for (const [name, geo] of Object.entries(PLACES)) if (k.includes(name) || name.includes(k)) return { geo, label: name.replace(/\b\w/g, c => c.toUpperCase()) };
  return null;
}
async function geocode(q) {
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 4500);
    const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=qa&accept-language=en&q=${encodeURIComponent(q)}`, { signal: ctl.signal, headers: { Accept: 'application/json' } });
    clearTimeout(t);
    const j = await r.json();
    if (j[0]) return { geo: [parseFloat(j[0].lat), parseFloat(j[0].lon)], label: j[0].display_name.split(',').slice(0, 2).join(', ') };
  } catch (e) { /* fall back to the local list */ }
  return lookupLocal(q);
}
// least-squares affine fit: real lat/lng -> illustrated map coordinates (from the 8 branches)
function fitAffine() {
  const A = BRANCHES.map(b => [b.geo[1], b.geo[0], 1]);
  const solve = col => {
    const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], v = [0, 0, 0];
    A.forEach((row, i) => { for (let r = 0; r < 3; r++) { v[r] += row[r] * BRANCHES[i].map[col]; for (let c = 0; c < 3; c++) M[r][c] += row[r] * row[c]; } });
    for (let k = 0; k < 3; k++) { let p = k; for (let r = k + 1; r < 3; r++) if (Math.abs(M[r][k]) > Math.abs(M[p][k])) p = r; [M[k], M[p]] = [M[p], M[k]]; [v[k], v[p]] = [v[p], v[k]];
      for (let r = 0; r < 3; r++) if (r !== k) { const f = M[r][k] / M[k][k]; for (let c = k; c < 3; c++) M[r][c] -= f * M[k][c]; v[r] -= f * v[k]; } }
    return v.map((x, k) => x / M[k][k]);
  };
  const cx = solve(0), cy = solve(1);
  return g => [cx[0] * g[1] + cx[1] * g[0] + cx[2], cy[0] * g[1] + cy[1] * g[0] + cy[2]];
}

function locations() {
  const chips = document.querySelector('.loc__chips');
  chips.innerHTML = BRANCHES.map((b, i) => `<button type="button" class="chip" data-i="${i}">${ICON.pin}<span>${b.full}</span></button>`).join('');
  const pinsG = document.querySelector('.map__pins'), meG = document.querySelector('.map__me');
  pinsG.innerHTML = BRANCHES.map((b, i) => `<g class="mpin" data-i="${i}" tabindex="0" role="button" aria-label="${b.full}" transform="translate(${b.map[0]} ${b.map[1]})"><circle class="mpin__hit" r="22" cy="-16" fill="transparent"/><circle class="mpin__halo" r="20" fill="#281A39" opacity=".25"/><g class="mpin__body"><path d="M0 0s-12-10.6-12-20a12 12 0 0 1 24 0c0 9.4-12 20-12 20z" fill="#00022C"/><circle cy="-20" r="5" fill="#fff"/></g></g>`).join('');
  const screen = document.querySelector('.phone__screen');
  const tags = document.createElement('div'); tags.className = 'map__tags'; screen.appendChild(tags);
  tags.innerHTML = '<span class="map__tag map__tag--hover"></span><span class="map__tag map__tag--sel"></span><span class="map__tag map__tag--me"></span>';
  const [tagHover, tagSel, tagMe] = tags.children;
  const putTag = (el, xy, txt) => {
    el.textContent = txt; el.style.left = (xy[0] / 306 * 100) + '%'; el.style.top = (xy[1] / 652 * 100) + '%';
    el.classList.toggle('is-left', xy[0] > 160); el.classList.toggle('is-below', xy[1] < 175); el.classList.add('is-on');
  };
  const cardK = document.querySelector('.phone__card-k'), cardT = document.querySelector('.phone__card-t'), cardS = document.querySelector('.phone__card-s'), cardBtn = document.querySelector('.phone__card-btn');
  const pins = [...pinsG.querySelectorAll('.mpin')], chipEls = [...chips.children];
  const toMap = fitAffine();
  let active = -1, me = null;

  function select(i, { label = 'SELECTED BRANCH', note } = {}) {
    const b = BRANCHES[i]; active = i;
    pins.forEach((p, k) => p.classList.toggle('is-active', k === i));
    chipEls.forEach((c, k) => { c.classList.toggle('is-active', k === i); c.setAttribute('aria-pressed', k === i); });
    putTag(tagSel, b.map, b.full);
    cardBtn.href = gmaps(b); cardBtn.setAttribute('aria-label', `Get directions to Noora Cafe, ${b.full} in Google Maps`);
    gsap.timeline().to([cardT, cardS, cardK], { yPercent: -40, autoAlpha: 0, duration: 0.16, ease: 'power2.in' })
      .add(() => { cardK.textContent = label; cardT.textContent = `Noora Cafe, ${b.full}`; cardS.textContent = note || `${b.area} · ${i + 1} of 8 branches across Qatar`; })
      .fromTo([cardK, cardT, cardS], { yPercent: 40 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: 'expo.out', stagger: 0.04 });
  }
  // hover shows the exact branch name
  pins.forEach((p, i) => {
    const show = () => { if (i !== active) putTag(tagHover, BRANCHES[i].map, BRANCHES[i].full); };
    const hide = () => tagHover.classList.remove('is-on');
    p.addEventListener('pointerenter', show); p.addEventListener('pointerleave', hide); p.addEventListener('focus', show); p.addEventListener('blur', hide);
    p.addEventListener('click', () => { hide(); select(i); });
    p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i); } });
  });
  chips.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) select(+c.dataset.i); });

  // search -> nearest branch
  const form = document.querySelector('.phone__search'), input = document.querySelector('.phone__input'), results = document.querySelector('.phone__results');
  const showResults = html => { results.innerHTML = html; form.classList.toggle('has-results', !!html); };
  function nearestTo(geo, label) {
    const ranked = BRANCHES.map((b, i) => ({ i, km: kmBetween(geo, b.geo) })).sort((a, b) => a.km - b.km);
    me = toMap(geo);
    const inMap = me[0] > 6 && me[0] < 300 && me[1] > 110 && me[1] < 620;
    meG.innerHTML = inMap ? `<g transform="translate(${me[0]} ${me[1]})"><circle r="16" fill="#281A39" opacity=".18" class="me__pulse"/><circle r="7" fill="#281A39" stroke="#fff" stroke-width="3"/></g>` : '';
    if (inMap) putTag(tagMe, me, 'You are here'); else tagMe.classList.remove('is-on');
    const best = ranked[0];
    select(best.i, { label: 'YOUR NEAREST NOORA', note: `About ${best.km < 10 ? best.km.toFixed(1) : Math.round(best.km)} km from ${label}` });
    showResults(ranked.slice(0, 3).map((r, k) => `<button type="button" role="option" class="phone__result" data-i="${r.i}"><span>${k === 0 ? 'Closest · ' : ''}${BRANCHES[r.i].full}</span><em>${r.km < 10 ? r.km.toFixed(1) : Math.round(r.km)} km</em></button>`).join(''));
  }
  results.addEventListener('click', e => { const b = e.target.closest('.phone__result'); if (!b) return; select(+b.dataset.i); showResults(''); });
  let timer;
  async function run(q) {
    if (q.trim().length < 3) { showResults(''); return; }
    showResults('<span class="phone__hint">Finding the closest Noora…</span>');
    const hit = await geocode(q.trim());
    if (input.value.trim() !== q.trim()) return;
    if (hit) nearestTo(hit.geo, hit.label); else showResults('<span class="phone__hint">We couldn’t find that place in Qatar. Try an area like “West Bay” or “Al Sadd”.</span>');
  }
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => run(input.value), 650); });
  form.addEventListener('submit', e => { e.preventDefault(); clearTimeout(timer); run(input.value); });
  input.addEventListener('keydown', e => { if (e.key === 'Escape') showResults(''); });
  const locate = () => {
    if (!navigator.geolocation) { showResults('<span class="phone__hint">Type your area to find the closest branch.</span>'); input.focus(); return; }
    showResults('<span class="phone__hint">Finding you…</span>');
    navigator.geolocation.getCurrentPosition(p => { input.value = 'My location'; nearestTo([p.coords.latitude, p.coords.longitude], 'you'); },
      () => { showResults('<span class="phone__hint">Location is off — type your area instead.</span>'); input.focus(); }, { timeout: 8000 });
  };
  document.querySelector('.phone__locate').addEventListener('click', locate);
  document.querySelectorAll('[data-locate]').forEach(a => a.addEventListener('click', e => {
    if (getComputedStyle(document.querySelector('.phone')).display === 'none') return;
    e.preventDefault(); locate();
  }));
  document.addEventListener('click', e => { if (!form.contains(e.target)) showResults(''); });

  select(1, { label: 'NEXT STOP', note: '1 of 8 branches across Qatar' });

  // entrance
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.loc', start: 'top 70%' } });
  tl.from('.loc__content > *', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08 })
    .from('.chip', { y: 16, autoAlpha: 0, duration: 0.6, ease: 'back.out(2)', stagger: 0.04 }, '-=0.7')
    .from('.phone', { yPercent: 12, autoAlpha: 0, duration: 1.3, ease: 'expo.out' }, 0.1)
    .from('.mpin__body', { y: -30, autoAlpha: 0, duration: 0.7, ease: 'bounce.out', stagger: 0.06 }, 0.6);
  gsap.fromTo('.loc__scene', { scale: 1.1 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.loc', start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ================= BOOT ================= */
const intro = preload();
initHeader(); initCursor();
hero(intro);
ticker(); taste(); matcha(); bar(); locations();
returnToMatcha();
initReveals(); initFooter(); initMagnetic();
document.fonts?.ready.then(() => ScrollTrigger.refresh());
addEventListener('load', () => ScrollTrigger.refresh());
