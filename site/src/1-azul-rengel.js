import '@fontsource/playfair-display/latin-600.css';
import '@fontsource/josefin-sans/latin-400.css';
import '@fontsource/josefin-sans/latin-600.css';
import '../shared/base.css';
import './1-azul-rengel.css';
import { gsap, ScrollTrigger, fill, init, reduced } from '../shared/core.js';
import { stage, implant } from '../shared/three.js';
fill({
  services: (s) => `<button class="card" data-book="${s.name}" data-reveal><h3>${s.name}</h3><p>${s.short}</p></button>`,
  steps: (s) => `<div data-reveal><h3>${s.t}</h3><p>${s.d}</p></div>`,
  faq: (f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`,
});
init();
if (!reduced) {
  gsap.from('.arch', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut' });
  gsap.from('.line i', { scaleX: 0, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'bottom 50%', scrub: true } });
}

const imp = implant(); const E = { k: reduced ? 1 : 0 };
const si = stage(document.getElementById('implant3d'), { z: 10.5, onFrame: (time, p) => {
  imp.userData.explode(E.k); imp.rotation.y = time * 0.3 + p.x * 0.6; imp.rotation.x = 0.12 + p.y * 0.2;
  imp.position.y = 0.2 + E.k * 0.25; imp.scale.setScalar(1 - E.k * 0.08);
} });
si?.scene.add(imp);
const items = [...document.querySelectorAll('.imp li')];
if (!reduced) ScrollTrigger.create({ trigger: '.imp', start: 'top top', end: 'bottom bottom', onUpdate: (st) => {
  E.k = Math.min(1, st.progress * 1.8);
  const i = Math.min(2, Math.floor(st.progress * 3));
  items.forEach((li, n) => li.classList.toggle('on', n === i));
} });
const rail = document.querySelector('.rail');
document.querySelectorAll('.arrows button').forEach((b) => b.addEventListener('click', () => rail.scrollBy({ left: b.dataset.dir * rail.clientWidth * 0.7, behavior: reduced ? 'auto' : 'smooth' })));
