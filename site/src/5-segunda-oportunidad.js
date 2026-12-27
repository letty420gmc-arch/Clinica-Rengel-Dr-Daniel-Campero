import '@fontsource/archivo/latin-400.css';
import '@fontsource/archivo/latin-600.css';
import '@fontsource/archivo/latin-800.css';
import '../shared/base.css';
import './5-segunda-oportunidad.css';
import { gsap, fill, init, reduced } from '../shared/core.js';
import { stage, molar, enamel, THREE } from '../shared/three.js';
fill({
  services: (s) => `<button class="slab" data-book="${s.name}"><h3>${s.name}</h3><p>${s.long}</p></button>`,
  steps: (s) => `<div><h3>${s.t}</h3><p>${s.d}</p></div>`,
});
init();
const t = molar(enamel(0xf4efe4, { roughness: 0.16 }));
const canvas = document.getElementById('tooth');
const s = stage(canvas, { z: 9, exposure: 0.75, onFrame: (time, p) => {
  const wide = canvas.clientWidth > 900;
  t.position.set(wide ? 2.5 : 0, wide ? 1.05 : 1.05, 0); t.scale.setScalar(wide ? 0.68 : 0.88);
  t.rotation.set(0.45 + p.y * 0.4, time * 0.3 + p.x * 1.2, 0.15);
} });
if (s) {
  s.scene.add(t);
  const warm = new THREE.DirectionalLight(0xffa62b, 4); warm.position.set(-5, 1, -2); s.scene.add(warm);
  const cool = new THREE.DirectionalLight(0x3f6bff, 3); cool.position.set(5, -2, -1); s.scene.add(cool);
}
if (!reduced) {
  gsap.from('.l>span', { yPercent: 108, duration: 1.3, stagger: 0.12, ease: 'expo.out' });
  const w = document.getElementById('words');
  w.innerHTML = w.textContent.split(' ').map((x) => `<span>${x}</span>`).join(' ');
  gsap.fromTo(w.children, { opacity: 0.18 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: w, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  gsap.timeline({ scrollTrigger: { trigger: '#reveal', start: 'top top', end: 'bottom bottom', scrub: 0.5 } })
    .to({}, { duration: 0.2 }).to('.stick .a', { clipPath: 'circle(75% at 50% 62%)', ease: 'none', duration: 1 })
    .to('.t1', { opacity: 0, duration: 0.2 }, 0.6).to('.t2', { opacity: 1, duration: 0.2 }, 0.8).to({}, { duration: 0.3 });
}
