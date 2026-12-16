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
  const lines = splitLines(document.querySelector('.hero__title'));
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
  gsap.fromTo('.taste__cup', { rotate: -16, scale: 0.78, yPercent: 18 }, { rotate: 0, scale: 1, yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.taste', start: 'top bottom', end: 'bottom 30%', scrub: 1 } });
  gsap.fromTo('.taste__halo', { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: '.taste', start: 'top 85%', end: 'center center', scrub: 1 } });
  gsap.fromTo('.taste__bgword', { xPercent: 12 }, { xPercent: -28, ease: 'none', scrollTrigger: { trigger: '.taste', start: 'top bottom', end: 'bottom top', scrub: true } });
  if (FINE && !REDUCED) {
    const art = document.querySelector('.taste__art'), cup = art.querySelector('.taste__cup');
    art.addEventListener('pointermove', e => { const r = art.getBoundingClientRect(); gsap.to(cup, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 22, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 18, duration: 0.8, ease: 'power3' }); });
    art.addEventListener('pointerleave', () => gsap.to(cup, { rotateY: 0, rotateX: 0, duration: 1.2, ease: 'elastic.out(1,0.5)' }));
  }
}

/* ================= MATCHA / PRODUCT SWITCHER ================= */
const PRODUCTS = [
  { name: 'MATCHA BOX', img: '/img/matcha-box.webp', kicker: 'Signature · To share', desc: 'A chilled assortment of Noora Café’s bottled matcha drinks, packed on ice and ready to share.', cta: 'QAR 300 | Order Now', glow: '#9DE57B' },
  { name: 'ESPRESSO', img: '/img/cup-espresso.webp', kicker: 'Hot · Classic', desc: 'Our specialty roast pulled short and intense, crowned with a velvety golden crema.', cta: 'Order Now', glow: '#C98B4E' },
  { name: 'AMERICANO', img: '/img/cup-americano.webp', kicker: 'Hot · Bold', desc: 'A clean, bold espresso lengthened with hot water for slow, mindful sipping.', cta: 'Order Now', glow: '#8C5A3C' },
  { name: 'LATTE', img: '/img/cup-latte.webp', kicker: 'Hot · Creamy', desc: 'Silky steamed milk folded into espresso and finished with hand-poured latte art.', cta: 'Order Now', glow: '#E7C9A0' },
  { name: 'SPANISH LATTE', img: '/img/cup-spanish.webp', kicker: 'Hot · House favourite', desc: 'Sweet, creamy and comforting — espresso with condensed milk, the Noora way.', cta: 'Order Now', glow: '#F1D7B5' },
];
function matcha() {
  const thumbs = document.querySelector('.matcha__thumbs'), dots = document.querySelector('.matcha__dots');
  thumbs.innerHTML = PRODUCTS.map((p, i) => `<button class="thumb ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="${p.name}" data-cursor="View"><img src="${p.img}" alt="" loading="lazy"/></button>`).join('');
  dots.innerHTML = PRODUCTS.map((_, i) => `<i class="${i === 0 ? 'is-on' : ''}"></i>`).join('');
  const prod = document.querySelector('.matcha__product'), title = document.querySelector('.matcha__title-inner');
  const desc = document.querySelector('.matcha__desc'), cta = document.querySelector('.matcha__order span');
  const rows = document.querySelectorAll('.matcha__row span');
  let cur = 0, busy = false, timer;
  function go(i) {
    if (i === cur || busy) return; busy = true;
    const p = PRODUCTS[i], dirn = i > cur ? 1 : -1; cur = i;
    thumbs.querySelectorAll('.thumb').forEach((t, k) => { t.classList.toggle('is-active', k === i); t.setAttribute('aria-selected', k === i); });
    dots.querySelectorAll('i').forEach((d, k) => d.classList.toggle('is-on', k === i));
    const tl = gsap.timeline({ onComplete: () => (busy = false) });
    tl.to(prod, { xPercent: -40 * dirn, rotate: -14 * dirn, scale: 0.75, autoAlpha: 0, filter: 'blur(10px)', duration: 0.5, ease: 'power3.in' })
      .to([title, desc], { yPercent: -110, autoAlpha: 0, duration: 0.4, ease: 'power3.in', stagger: 0.04 }, 0)
      .to('.matcha__glow', { backgroundColor: p.glow, duration: 0.8 }, 0)
      .add(() => { prod.src = p.img; prod.alt = `Noora ${p.name.toLowerCase()}`; title.textContent = p.name; desc.textContent = p.desc; cta.textContent = p.cta; rows.forEach(r => (r.textContent = p.name)); })
      .fromTo(prod, { xPercent: 40 * dirn, rotate: 14 * dirn, scale: 0.75, filter: 'blur(10px)' }, { xPercent: 0, rotate: 0, scale: 1, autoAlpha: 1, filter: 'blur(0px)', duration: 0.9, ease: 'expo.out' })
      .fromTo([title, desc], { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out', stagger: 0.06 }, '<');
  }
  thumbs.addEventListener('click', e => { const b = e.target.closest('.thumb'); if (!b) return; go([...thumbs.children].indexOf(b)); restart(); });
  thumbs.addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const n = (cur + (e.key === 'ArrowRight' ? 1 : -1) + PRODUCTS.length) % PRODUCTS.length; go(n); thumbs.children[n].focus(); restart();
  });
  const restart = () => { clearInterval(timer); if (!REDUCED) timer = setInterval(() => go((cur + 1) % PRODUCTS.length), 5200); };
  ScrollTrigger.create({ trigger: '.matcha', start: 'top 60%', end: 'bottom 40%', onToggle: s => (s.isActive ? restart() : clearInterval(timer)) });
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
    track.querySelectorAll('.drink').forEach(card => {
      gsap.fromTo(card.querySelector('img'), { rotate: -10, y: 40 }, { rotate: 6, y: -30, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
    });
  });
  if (FINE && !REDUCED) document.querySelectorAll('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); gsap.to(c, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 14, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 12, duration: 0.6, ease: 'power3', transformPerspective: 900 }); });
    c.addEventListener('pointerleave', () => gsap.to(c, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1,0.5)' }));
  });
}

/* ================= LOCATIONS (scroll-driven truck) ================= */
// Truck anchor points along the road (stage %: x, y = bottom centre, s = scale), one per branch.
// right-hand lane of the elevated road (between the dashed line and the yellow edge), measured on the 1440×900 scene
const ROAD = [[44, 91.8, 1.0], [48.5, 89.4, 0.93], [52.5, 87.5, 0.86], [56, 85.8, 0.8], [59.5, 84.3, 0.74], [62.5, 82.9, 0.69], [65, 81.6, 0.65], [67, 80.6, 0.61]];
const TRUCK_BASE_ANGLE = -14; // slope of the truck's side panel in the render (deg)
function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return p1.map((_, k) => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3));
}
function roadAt(u) { // u in [0, N-1]
  const N = ROAD.length, i = Math.min(N - 2, Math.floor(u)), f = u - i;
  return catmull(ROAD[Math.max(0, i - 1)], ROAD[i], ROAD[i + 1], ROAD[Math.min(N - 1, i + 2)], f);
}
function locations() {
  const chips = document.querySelector('.loc__chips');
  chips.innerHTML = BRANCHES.map((b, i) => `<a href="/branches#${slug(b.name)}" class="chip ${i === 0 ? 'is-active' : ''}">${ICON.pin}<span>${b.full}</span></a>`).join('');
  const pinsG = document.querySelector('.map__pins');
  pinsG.innerHTML = BRANCHES.map((b, i) => `<g class="mpin ${i === 0 ? 'is-active' : ''}" transform="translate(${b.map[0]} ${b.map[1]})"><circle class="mpin__halo" r="20" fill="#9DE57B" opacity=".35"/><g class="mpin__body"><path d="M0 0s-12-10.6-12-20a12 12 0 0 1 24 0c0 9.4-12 20-12 20z" fill="#00022C"/><circle cy="-20" r="5" fill="#fff"/></g></g>`).join('');
  const route = document.querySelector('.map__route');
  route.setAttribute('d', 'M' + BRANCHES.map(b => b.map.join(' ')).join(' L'));
  const total = route.getTotalLength();
  const cum = [0]; for (let i = 1; i < BRANCHES.length; i++) { const a = BRANCHES[i - 1].map, b = BRANCHES[i].map; cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  route.style.strokeDasharray = total; route.style.strokeDashoffset = total;

  const truck = document.querySelector('.loc__truck'), stage = document.querySelector('.loc__stage');
  const cardT = document.querySelector('.phone__card-t'), cardN = document.querySelector('.phone__card-n'), cardK = document.querySelector('.phone__card-k');
  const pins = [...pinsG.querySelectorAll('.mpin')], chipEls = [...chips.children];
  let active = -1;
  const N = ROAD.length;
  const labelsEl = document.createElement('div'); labelsEl.className = 'map__tags'; document.querySelector('.phone__screen').appendChild(labelsEl);
  labelsEl.innerHTML = '<span class="map__tag map__tag--here"></span><span class="map__tag map__tag--next"></span>';
  const tagHere = labelsEl.children[0], tagNext = labelsEl.children[1];
  const putTag = (el, b, txt, side) => {
    el.textContent = txt; el.style.left = (b.map[0] / 306 * 100) + '%'; el.style.top = (b.map[1] / 652 * 100) + '%';
    gsap.set(el, side === 'left' ? { xPercent: -100, x: -12, yPercent: -60, transformOrigin: 'right center' } : { xPercent: 0, x: 12, yPercent: -100, transformOrigin: 'left bottom' });
  };
  function setActive(i) {
    if (i === active) return; active = i;
    const cur = BRANCHES[i], nxt = BRANCHES[i + 1];
    putTag(tagHere, cur, `You are here · ${cur.name.replace('The ', '')}`, cur.map[0] > 150 ? 'left' : 'right');
    if (nxt) {
      const hs = cur.map[0] > 150 ? 'left' : 'right'; let ns = nxt.map[0] > 150 ? 'left' : 'right';
      if (ns === hs && Math.abs(nxt.map[1] - cur.map[1]) < 40) ns = hs === 'left' ? 'right' : 'left';
      putTag(tagNext, nxt, `Next stop · ${nxt.name.replace('The ', '')}`, ns); tagNext.style.opacity = 1;
    } else tagNext.style.opacity = 0;
    gsap.fromTo([tagHere, tagNext], { scale: 0.7, autoAlpha: 0 }, { scale: 1, autoAlpha: (k) => (k === 1 && !nxt ? 0 : 1), duration: 0.5, ease: 'back.out(2)', stagger: 0.08 });
    pins.forEach((p, k) => { p.classList.toggle('is-active', k === i); p.classList.toggle('is-done', k < i); });
    chipEls.forEach((c, k) => c.classList.toggle('is-active', k === i));
    const b = BRANCHES[i];
    gsap.timeline().to('.phone__card-t, .phone__card-s', { yPercent: -40, autoAlpha: 0, duration: 0.18, ease: 'power2.in' })
      .add(() => { const nb = BRANCHES[Math.min(N - 1, i + 1)]; cardT.textContent = `Noora Cafe, ${i === N - 1 ? b.name : nb.name}`; cardN.textContent = i + 1; cardK.textContent = i === N - 1 ? 'FINAL STOP' : 'NEXT STOP'; })
      .fromTo('.phone__card-t, .phone__card-s', { yPercent: 40 }, { yPercent: 0, autoAlpha: 1, duration: 0.4, ease: 'expo.out' });
  }
  function place(u) {
    const [x, y, s] = roadAt(u);
    const w = stage.clientWidth, h = stage.clientHeight;
    const px = (x / 100) * w, py = (y / 100) * h;
    // align the truck with the lane direction at this point of the road
    const a = roadAt(Math.max(0, u - 0.05)), b = roadAt(Math.min(N - 1, u + 0.05));
    const ang = Math.atan2((b[1] - a[1]) * h, (b[0] - a[0]) * w) * 180 / Math.PI;
    const rot = gsap.utils.clamp(-16, 9, ang - TRUCK_BASE_ANGLE);
    gsap.set(truck, { x: px, y: py, xPercent: -70, yPercent: -88, scale: s, rotate: rot });
  }
  // eased progress: dwell at each branch, glide between
  const dwell = p => { const t = p * (N - 1), i = Math.floor(t), f = t - i; const e = gsap.utils.clamp(0, 1, (f - 0.18) / 0.64); return Math.min(N - 1, i + (e * e * (3 - 2 * e))); };
  place(0); setActive(0);

  const mm = gsap.matchMedia();
  mm.add({ desk: '(min-width: 901px)', mob: '(max-width: 900px)', reduce: '(prefers-reduced-motion: reduce)' }, ctx => {
    const st = ScrollTrigger.create({
      trigger: '.loc', pin: '.loc__pin', start: 'top top', end: () => '+=' + innerHeight * (ctx.conditions.mob ? 3.2 : 4), scrub: ctx.conditions.reduce ? true : 1.1, anticipatePin: 1,
      onUpdate: s => {
        const u = dwell(s.progress);
        place(u); setActive(Math.round(u));
        const k = Math.floor(u), f = u - k;
        const len = k >= N - 1 ? cum[N - 1] : cum[k] + (cum[k + 1] - cum[k]) * f;
        route.style.strokeDashoffset = total - len;
        gsap.set('.loc__progress span', { scaleX: s.progress });
      },
    });
    gsap.fromTo('.loc__scene', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.loc', start: 'top top', end: () => st.end, scrub: true } });
    return () => st.kill();
  });
  addEventListener('resize', () => place(active < 0 ? 0 : active));

  // entrance
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.loc', start: 'top 70%' } });
  tl.from('.loc__content > *', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08 })
    .from('.chip', { scale: 0.6, autoAlpha: 0, duration: 0.6, ease: 'back.out(2)', stagger: 0.04 }, '-=0.7')
    .from('.phone', { yPercent: 30, rotate: 8, autoAlpha: 0, duration: 1.3, ease: 'expo.out' }, 0.1)
    .from('.mpin__body', { y: -30, autoAlpha: 0, duration: 0.7, ease: 'bounce.out', stagger: 0.06 }, 0.6);
  if (!REDUCED) document.querySelectorAll('.loc__box').forEach((b, i) => gsap.to(b, { y: '+=' + (14 + i * 4), rotate: `+=${i % 2 ? 10 : -10}`, duration: 2.4 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
  gsap.to('.loc__box', { yPercent: -60, ease: 'none', scrollTrigger: { trigger: '.loc', start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ================= BOOT ================= */
const intro = preload();
initHeader(); initCursor();
hero(intro);
ticker(); taste(); matcha(); bar(); locations();
initReveals(); initFooter(); initMagnetic();
document.fonts?.ready.then(() => ScrollTrigger.refresh());
addEventListener('load', () => ScrollTrigger.refresh());
