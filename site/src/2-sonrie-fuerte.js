import '@fontsource/bricolage-grotesque/latin-400.css';
import '@fontsource/bricolage-grotesque/latin-600.css';
import '@fontsource/bricolage-grotesque/latin-800.css';
import '../shared/base.css';
import './2-sonrie-fuerte.css';
import { gsap, fill, init, reduced, openBooking, SERVICES } from '../shared/core.js';
import { stage, molar, enamel } from '../shared/three.js';
fill({
  services: (s) => `<button class="tile" data-book="${s.name}"><h3>${s.name}</h3><p>${s.short}</p></button>`,
  steps: (s) => `<li data-reveal><h3>${s.t}</h3><p>${s.d}</p></li>`,
});
const pills = document.getElementById('pills');
let pick = null;
for (const label of ['Carillas', 'Corona o puente', 'Implante', 'Blanqueamiento', 'Me duele', 'Otra cosa']) {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.setAttribute('aria-pressed', 'false');
  b.onclick = () => { pick = label; pills.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); };
  pills.append(b);
}
document.getElementById('quick').addEventListener('submit', (e) => { e.preventDefault(); openBooking(pick); });
document.getElementById('mq').innerHTML = [...SERVICES, ...SERVICES].map((s) => `<span>${s.name}</span>`).join('');
init();
const t = molar(enamel(0xffffff));
const s = stage(document.getElementById('tooth'), { z: 7.6, y: -0.2, exposure: 1.05, onFrame: (time, p) => { t.rotation.y = -0.5 + Math.sin(time * 0.7) * 0.5 + p.x * 1.4; t.rotation.z = Math.sin(time * 1.1) * 0.08 - 0.12; t.rotation.x = 0.5; t.position.y = 0.3 + Math.abs(Math.sin(time * 1.6)) * 0.12; } });
s?.scene.add(t);
if (!reduced) {
  gsap.from('.giant span', { y: 140, rotate: 6, opacity: 0, duration: 1.1, ease: 'back.out(1.6)', stagger: 0.12 });
  gsap.from(t.scale, { x: 0, y: 0, z: 0, duration: 1.2, delay: 0.3, ease: 'elastic.out(1,0.6)' });
  gsap.to('#mq', { xPercent: -50, duration: 40, repeat: -1, ease: 'none' });
}
