import '@fontsource/figtree/latin-400.css';
import '@fontsource/figtree/latin-600.css';
import '@fontsource/figtree/latin-800.css';
import '../shared/base.css';
import './6-santa-cruz.css';
import { gsap, fill, init, reduced } from '../shared/core.js';
import { stage, molar } from '../shared/three.js';
fill({
  services: (s) => `<button data-book="${s.name}" data-reveal><i></i><span><h3>${s.name}</h3><p>${s.short}</p></span></button>`,
  steps: (s) => `<div data-reveal><h3>${s.t}</h3><p>${s.d}</p></div>`,
  faq: (f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`,
});
init();
const t = molar();
const s = stage(document.getElementById('tooth'), { z: 8.2, onFrame: (time, p) => { t.rotation.set(0.45 + p.y * 0.3, time * 0.5 + p.x, -0.2); t.position.y = 0.3 + Math.sin(time) * 0.12; } });
s?.scene.add(t);
if (!reduced) {
  gsap.from('.phone', { y: 80, opacity: 0, duration: 1.1, delay: 0.2, ease: 'power3.out' });
  gsap.from('.flag i', { scaleX: 0, transformOrigin: 'left', stagger: 0.1, scrollTrigger: { trigger: '.flag', start: 'top 95%', end: 'top 55%', scrub: true } });
  gsap.from('figure', { rotate: 0, x: (i) => (i ? -80 : 80), scrollTrigger: { trigger: '.polas', start: 'top 85%', end: 'center 55%', scrub: true } });
}
