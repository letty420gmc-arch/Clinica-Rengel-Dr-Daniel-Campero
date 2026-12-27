import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/manrope/latin-800.css';
import '../shared/base.css';
import './4-mapa-sonrisa.css';
import { gsap, fill, init, reduced, openBooking } from '../shared/core.js';
import { stage, THREE, crownGeometry, enamel } from '../shared/three.js';
fill({
  services: (s) => `<button data-book="${s.name}" data-reveal><h3>${s.name}</h3><p>${s.short}</p></button>`,
  steps: (s) => `<li data-reveal><h3>${s.t}</h3><p>${s.d}</p></li>`,
});
const ZONES = {
  front: ['Dientes de adelante', 'Lo que se ve al sonreír: color, forma y bordes.', ['Carillas y diseño de sonrisa', 'Blanqueamiento', 'Coronas cerámicas'], 'Estética dental y carillas'],
  premolar: ['Premolares', 'Piezas que ayudan a morder y también se notan al reír.', ['Perno y corona', 'Coronas', 'Puentes'], 'Coronas y puentes'],
  molar: ['Muelas', 'Cargan la fuerza al masticar. Si duele o se rompió, conviene revisar pronto.', ['Perno y corona', 'Implantes', 'Extracción si no hay opción'], 'Perno y corona'],
  wisdom: ['Muelas del juicio', 'Cuando empujan o se inflaman, se evalúan con radiografía.', ['Valoración con radiografía', 'Extracción planificada'], 'Extracciones y muelas del juicio'],
  missing: ['Me falta un diente', 'Hay más de una forma de reemplazarlo.', ['Implante', 'Puente', 'Prótesis'], 'Implantes dentales'],
};
let zone = 'front';
const zones = document.getElementById('zones');
const select = (k) => {
  zone = k;
  const [t, d, l] = ZONES[k];
  document.getElementById('zt').textContent = t; document.getElementById('zd').textContent = d;
  document.getElementById('zl').innerHTML = l.map((x) => `<li>${x}</li>`).join('');
  zones.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
  if (!reduced) gsap.from('.info > *', { opacity: 0, y: 14, duration: 0.4, stagger: 0.05, overwrite: true });
};
for (const [k, v] of Object.entries(ZONES)) { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = v[0]; b.onclick = () => select(k); zones.append(b); }
document.getElementById('zb').onclick = () => openBooking(ZONES[zone][3]);
init();

// Upper arch: 16 teeth on a parabola, shaped by type.
const TYPES = { central: [0.3, 0.44, 0.17, 0], lateral: [0.25, 0.4, 0.16, 0], canine: [0.27, 0.46, 0.23, 0.2], premolar: [0.28, 0.36, 0.32, 0.55], molar: [0.37, 0.34, 0.4, 0.75], wisdom: [0.33, 0.3, 0.36, 0.6] };
const order = ['central', 'lateral', 'canine', 'premolar', 'premolar', 'molar', 'molar', 'wisdom'];
const arch = new THREE.Group(), teeth = [];
const curve = new THREE.CatmullRomCurve3([[0, 0, 1.9], [0.65, 0, 1.76], [1.25, 0, 1.3], [1.68, 0, 0.55], [1.95, 0, -0.35], [2.1, 0, -1.35], [2.2, 0, -2.2]].map((p) => new THREE.Vector3(...p)));
const total = order.reduce((a, t) => a + TYPES[t][0] * 2 + 0.03, 0), len = curve.getLength();
for (const side of [1, -1]) {
  let d = 0;
  for (const type of order) {
    const [w, h, depth, cusps] = TYPES[type];
    const u = Math.min(1, (d + w) / Math.max(len, total)); d += w * 2 + 0.03;
    const m = new THREE.Mesh(crownGeometry({ w, h, d: depth, cusps }), enamel(0xf6f3ec));
    const p = curve.getPointAt(u), tg = curve.getTangentAt(u);
    m.position.set(p.x * side, 0, p.z); m.rotation.y = Math.atan2(-tg.z, tg.x * side) * 1;
    m.rotation.y = -Math.atan2(tg.z, tg.x * side);
    m.userData.zone = type === 'central' || type === 'lateral' || type === 'canine' ? 'front' : type;
    arch.add(m); teeth.push(m);
  }
}
const gum = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([...curve.points.slice().reverse().map((p) => new THREE.Vector3(-p.x, -0.45, p.z)), ...curve.points.slice(1).map((p) => new THREE.Vector3(p.x, -0.45, p.z))]), 120, 0.3, 24), new THREE.MeshPhysicalMaterial({ color: 0xd9727d, roughness: 0.45, clearcoat: 0.6 }));
arch.add(gum);
arch.scale.setScalar(0.92);
const canvas = document.getElementById('arch');
let spin = 0, drag = null, moved = 0;
const glow = new THREE.Color(0xffc24a), ivory = new THREE.Color(0xf6f3ec), black = new THREE.Color(0);
const s = stage(canvas, { z: 9.6, fov: 30, onFrame: (time) => {
  arch.rotation.set(0.82, spin + Math.sin(time * 0.4) * 0.12, 0);
  for (const m of teeth) {
    const on = m.userData.zone === zone || (zone === 'missing' && m === teeth[5]);
    m.material.color.lerp(on ? glow : ivory, 0.15);
    m.material.emissive.lerp(on ? glow : black, 0.15);
    m.material.emissiveIntensity = on ? 0.22 + Math.sin(time * 3) * 0.1 : 0;
    m.position.y += ((on ? 0.16 : 0) - m.position.y) * 0.12;
  }
} });
s?.scene.add(arch);
const ray = new THREE.Raycaster();
canvas.addEventListener('pointerdown', (e) => { drag = e.clientX; moved = 0; });
addEventListener('pointerup', () => (drag = null));
canvas.addEventListener('pointermove', (e) => { if (drag === null) return; const dx = e.clientX - drag; drag = e.clientX; moved += Math.abs(dx); spin = Math.max(-1.2, Math.min(1.2, spin + dx * 0.008)); });
canvas.addEventListener('click', (e) => {
  if (!s || moved > 6) return;
  const r = canvas.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), s.camera);
  const hit = ray.intersectObjects(teeth)[0];
  if (hit) select(hit.object.userData.zone);
});
select('front');
