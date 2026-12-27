import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { SERVICES, STEPS, FAQ, CLINIC, waLink } from './content.js';
import { mountDock, mountChat, openBooking, setLenis, ICON_WA } from './ui.js';
gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger, SERVICES, STEPS, FAQ, CLINIC, openBooking };

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Fills the data-driven blocks so copy lives in one place.
export function fill(templates) {
  const lists = { services: SERVICES, steps: STEPS.map(([t, d]) => ({ t, d })), faq: FAQ.map(([q, a]) => ({ q, a })) };
  for (const node of $$('[data-list]')) {
    const name = node.dataset.list;
    node.innerHTML = lists[name].map((item, i) => templates[name](item, i)).join('');
  }
}

export function init() {
  if (!reduced) {
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    setLenis(lenis);
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const t = document.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t); } }));
  }
  $$('.wa-ic').forEach((n) => (n.innerHTML = ICON_WA));
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-book]');
    if (b) { e.preventDefault(); openBooking(b.dataset.book || null); }
  });
  $$('[data-wa]').forEach((a) => { a.href = waLink(`Hola ${CLINIC.doctor}, tengo una consulta.`); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-maps]').forEach((a) => { a.href = CLINIC.maps; a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-address]').forEach((n) => (n.textContent = CLINIC.address));
  $$('[data-chat]').forEach(mountChat);
  mountDock();
  $$('[data-ba]').forEach(beforeAfter);

  if (!reduced) {
    $$('[data-split]').forEach((h) => {
      const words = h.textContent.trim().split(/\s+/);
      h.setAttribute('aria-label', words.join(' '));
      h.innerHTML = words.map((w) => `<span class="w" aria-hidden="true"><span>${w}</span></span>`).join(' ');
      gsap.from(h.querySelectorAll('.w > span'), { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: h, start: 'top 92%' } });
    });
    ScrollTrigger.batch('[data-reveal]', { start: 'top 90%', once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }) });
    gsap.set('[data-reveal]', { opacity: 0, y: 36 });
    $$('[data-parallax]').forEach((n) => gsap.to(n, { yPercent: Number(n.dataset.parallax), ease: 'none', scrollTrigger: { trigger: n.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  }
  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

function beforeAfter(box) {
  const range = document.createElement('input');
  Object.assign(range, { type: 'range', min: 0, max: 100, value: 50 });
  range.setAttribute('aria-label', 'Comparar antes y después');
  box.append(range);
  const set = (v) => box.style.setProperty('--x', v + '%');
  range.addEventListener('input', () => set(range.value));
  set(50);
}
