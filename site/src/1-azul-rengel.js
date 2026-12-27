import '@fontsource/playfair-display/latin-600.css';
import '@fontsource/josefin-sans/latin-400.css';
import '@fontsource/josefin-sans/latin-600.css';
import '../shared/base.css';
import './1-azul-rengel.css';
import { gsap, fill, init, reduced } from '../shared/core.js';
import { stage, molar } from '../shared/three.js';
fill({
  services: (s) => `<button class="card" data-book="${s.name}" data-reveal><h3>${s.name}</h3><p>${s.short}</p></button>`,
  steps: (s) => `<div data-reveal><h3>${s.t}</h3><p>${s.d}</p></div>`,
  faq: (f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`,
});
init();
const t = molar(); t.position.y = 0.35;
const s = stage(document.getElementById('tooth'), { z: 8.4, onFrame: (time, p) => { t.rotation.y = time * 0.45 + p.x; t.rotation.x = 0.55 + p.y * 0.3; t.position.y = 0.35 + Math.sin(time * 1.2) * 0.08; } });
s?.scene.add(t);
if (!reduced) {
  gsap.from('.arch', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut' });
  gsap.from('.line i', { scaleX: 0, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'bottom 50%', scrub: true } });
}
