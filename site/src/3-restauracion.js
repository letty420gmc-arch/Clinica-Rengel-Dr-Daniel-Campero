import '@fontsource/poppins/latin-300.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '../shared/base.css';
import './3-restauracion.css';
import { gsap, fill, init, reduced } from '../shared/core.js';
import { stage, implant } from '../shared/three.js';
fill({
  services: (s) => `<li data-reveal><button data-book="${s.name}"><h3>${s.name}</h3><p>${s.short}</p><i aria-hidden="true">→</i></button></li>`,
  steps: (s) => `<div data-reveal><h3>${s.t}</h3><p>${s.d}</p></div>`,
});
init();
const model = implant();
const S = { k: 0, turn: 0, x: 2.3, lift: 0 };
const canvas = document.getElementById('implant');
const wide = () => canvas.clientWidth > 900;
const s = stage(canvas, { z: 10.5, onFrame: (time, p) => {
  model.userData.explode(S.k);
  model.rotation.y = S.turn + time * 0.25 + p.x * 0.6;
  model.rotation.x = 0.12 + p.y * 0.2;
  model.position.x = wide() ? S.x : 0;
  model.position.y = (wide() ? -0.15 : -0.75) + S.lift;
  model.scale.setScalar(wide() ? 0.8 - S.k * 0.1 : 0.82 - S.k * 0.12);
} });
s?.scene.add(model);
if (!reduced) {
  gsap.from('.s0 h1 span', { opacity: 0, y: 40, duration: 1.1, stagger: 0.15, ease: 'power3.out' });
  const tl = gsap.timeline({ defaults: { ease: 'power1.inOut' }, scrollTrigger: { trigger: '#story', start: 'top top', end: 'bottom bottom', scrub: 0.6 } });
  tl.to('.s0', { autoAlpha: 0, duration: 0.6 }).to('.hint', { autoAlpha: 0, duration: 0.3 }, '<')
    .to(S, { k: 1, x: 0, turn: 1.6, duration: 1 }, '<')
    .to(S, { x: 1.1, lift: -0.3, duration: 0.7 }).to('.s1', { opacity: 1, duration: 0.4 }, '<0.3').to('.s1', { opacity: 0, duration: 0.3 }, '+=0.6')
    .to(S, { x: -1.1, lift: 0.05, turn: 3, duration: 0.7 }).to('.s2', { opacity: 1, duration: 0.4 }, '<0.3').to('.s2', { opacity: 0, duration: 0.3 }, '+=0.6')
    .to(S, { x: 1.1, lift: 0.4, turn: 4.4, duration: 0.7 }).to('.s3', { opacity: 1, duration: 0.4 }, '<0.3').to({}, { duration: 0.8 });
  const track = document.getElementById('track');
  gsap.to(track, { x: () => -Math.max(0, track.scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: '.dark', start: 'top 55%', end: 'bottom 45%', scrub: true, invalidateOnRefresh: true } });
} else document.querySelector('.track-outer').style.overflow = 'auto';
