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
import { REDUCED, CONTACT, mountChrome, initScroll, initHeader, initMagnetic, initReveals, initFooter, splitLines } from './shared.js';

mountChrome('catering');
initScroll(); initHeader();
requestAnimationFrame(() => document.querySelector('.header').classList.add('is-in'));

// hero
const lines = splitLines(document.querySelector('.ct-hero__title'));
gsap.timeline({ delay: 0.1 })
  .from('.ct-hero__bg', { scale: 1.12, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0)
  .from(lines, { yPercent: 115, rotate: 3, duration: 1.3, ease: 'expo.out', stagger: 0.1 }, 0.1)
  .from('.ct-hero__sub, .ct-hero__ctas', { y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, 0.35);
if (!REDUCED) gsap.to('.ct-hero__bg', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.ct-hero', start: 'top top', end: 'bottom top', scrub: true } });

// occasions
gsap.from('.ct-occ__card', { y: 90, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.ct-occ__grid', start: 'top 85%' } });

// menu wall: columns drift with scroll
if (!REDUCED) gsap.utils.toArray('.ct-col').forEach(c => {
  const down = c.classList.contains('ct-col--down');
  gsap.fromTo(c, { yPercent: down ? -30 : 0 }, { yPercent: down ? 0 : -30, ease: 'none', scrollTrigger: { trigger: '.ct-menu', start: 'top bottom', end: 'bottom top', scrub: true } });
});

// steps
gsap.from('.ct-steps__row li', { y: 60, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.ct-steps__row', start: 'top 85%' } });
gsap.fromTo('.ct-steps__row', { '--line': 0 }, { '--line': 1, ease: 'none', scrollTrigger: { trigger: '.ct-steps__row', start: 'top 80%', end: 'bottom 60%', scrub: true } });

// form → WhatsApp
gsap.from('.ct-form__card', { y: 80, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.ct-form', start: 'top 85%' } });
const form = document.querySelector('.ct-fields'), err = document.querySelector('.ct-err');
form.addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form));
  if (!f.name.trim() || !f.phone.trim()) { err.hidden = false; (f.name.trim() ? form.phone : form.name).focus(); return; }
  err.hidden = true;
  const msg = [`Hi Noora! I’d like to enquire about catering.`, `Occasion: ${f.occ}`, `Name: ${f.name.trim()}`, `Phone: ${f.phone.trim()}`,
    f.date && `Date: ${f.date}`, f.guests && `Guests: ${f.guests}`, f.notes.trim() && `Notes: ${f.notes.trim()}`].filter(Boolean).join('\n');
  window.open(`${CONTACT.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

initReveals(); initFooter(); initMagnetic();
addEventListener('load', () => ScrollTrigger.refresh());
