// All 3D is generated in code: molar, implant, dental arch.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
export { THREE };

export const enamel = (color = 0xfbf8f2, extra = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.3, sheenColor: 0xdfe9ff, envMapIntensity: 0.85, ...extra });

// Superellipsoid crown with four cusps and a central fissure.
export function crownGeometry({ w = 1.1, h = 0.82, d = 1.0, cusps = 1 } = {}) {
  const g = new THREE.SphereGeometry(1, 128, 96);
  const p = g.attributes.position, v = new THREE.Vector3();
  const pow = (x, e) => Math.sign(x) * Math.pow(Math.abs(x), e);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let x = pow(v.x, 0.72), y = pow(v.y, 0.7), z = pow(v.z, 0.72);
    const waist = 1 - 0.2 * THREE.MathUtils.smoothstep(-y, 0.1, 1); // narrower at the neck
    const belly = 1 + 0.07 * Math.exp(-((y - 0.15) ** 2) / 0.18);
    x *= waist * belly; z *= waist * belly;
    if (y > 0) {
      const t = THREE.MathUtils.smoothstep(y, 0.25, 0.9);
      let b = 0;
      for (const [cx, cz] of [[0.5, 0.5], [-0.5, 0.5], [0.5, -0.5], [-0.5, -0.5]]) b += Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / 0.11);
      const groove = Math.exp(-(x * x) / 0.012) + Math.exp(-(z * z) / 0.012);
      y += t * cusps * (0.38 * b - 0.14 * groove - 0.16 * Math.exp(-(x * x + z * z) / 0.12));
    }
    p.setXYZ(i, x * w, y * h, z * d);
  }
  g.computeVertexNormals();
  return g;
}
function rootGeometry(points, radius) {
  const curve = new THREE.CatmullRomCurve3(points.map((q) => new THREE.Vector3(...q)));
  const seg = 48, rad = 32;
  const g = new THREE.TubeGeometry(curve, seg, radius, rad, false);
  const p = g.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, s = Math.max(0.02, Math.sqrt(1 - t ** 2.4));
    curve.getPointAt(t, c);
    for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; v.fromBufferAttribute(p, k).sub(c).multiplyScalar(s).add(c); p.setXYZ(k, v.x, v.y, v.z); }
  }
  g.computeVertexNormals();
  return g;
}
// Warm the colour towards the root tips so the form reads against light backgrounds.
function tint(g, offsetY) {
  const p = g.attributes.position, col = new Float32Array(p.count * 3);
  const top = new THREE.Color(0xffffff), tip = new THREE.Color(0xd9b98c), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { c.copy(top).lerp(tip, THREE.MathUtils.smoothstep(-(p.getY(i) + offsetY), -0.15, 1.6)); c.toArray(col, i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
export function molar(mat = enamel()) {
  const g = new THREE.Group();
  const m = mat.clone(); m.vertexColors = true; m.envMapIntensity = 0.7;
  const crown = new THREE.Mesh(tint(crownGeometry({ w: 1.14, h: 0.8, d: 1.04 }), 0.45), m); crown.position.y = 0.45;
  g.add(crown);
  for (const s of [-1, 1]) g.add(new THREE.Mesh(tint(rootGeometry([[s * 0.36, 0.05, 0], [s * 0.6, -0.65, 0.03], [s * 0.56, -1.2, 0], [s * 0.3, -1.68, -0.04]], 0.36), 0), m));
  return g;
}
// Implant: crown, abutment and threaded screw, each a separate part that can be pulled apart.
export function implant() {
  const g = new THREE.Group();
  const steel = new THREE.MeshPhysicalMaterial({ color: 0xc3ccd6, metalness: 1, roughness: 0.27 });
  const crown = new THREE.Mesh(crownGeometry({ w: 0.92, h: 0.78, d: 0.86 }), enamel(0xf7f6f3));
  const pts = [new THREE.Vector2(0, -0.45), new THREE.Vector2(0.44, -0.45), new THREE.Vector2(0.47, -0.3), new THREE.Vector2(0.28, -0.1), new THREE.Vector2(0.22, 0.45), new THREE.Vector2(0, 0.5)];
  const abutment = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), steel);
  const prof = [new THREE.Vector2(0, -2.1)];
  const turns = 11;
  for (let i = 0; i <= turns * 8; i++) {
    const t = i / (turns * 8), y = -2.0 + t * 1.7, core = 0.2 + t * 0.2, ph = (i % 8) / 8;
    prof.push(new THREE.Vector2(core + (ph < 0.5 ? ph * 0.2 : (1 - ph) * 0.2), y));
  }
  prof.push(new THREE.Vector2(0.46, -0.22), new THREE.Vector2(0.46, -0.1), new THREE.Vector2(0, -0.1));
  const screw = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), steel);
  g.add(crown, abutment, screw);
  g.userData.explode = (k) => { crown.position.y = 0.72 + k * 0.85; abutment.position.y = 0.0 + k * 0.1; screw.position.y = -0.15 - k * 0.55; screw.rotation.y = k * Math.PI * 4; };
  g.userData.explode(0);
  return g;
}

// Renderer bound to a canvas's own box. Renders only while on screen.
export function stage(canvas, { fov = 32, z = 8, y = 0, onFrame, exposure = 1 } = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false }); }
  catch { canvas.classList.add('no-webgl'); return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = exposure;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.3); key.position.set(3, 4, 5); scene.add(key);
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
  camera.position.set(0, y, z);
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    // Keep the subject whole on narrow screens.
    camera.position.z = z * Math.max(1, 0.95 / camera.aspect); camera.updateProjectionMatrix();
  };
  new ResizeObserver(size).observe(canvas); size();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => { pointer.x = e.clientX / innerWidth - 0.5; pointer.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (!visible || document.hidden) return;
    onFrame?.(still ? 0 : clock.getElapsedTime(), pointer);
    renderer.render(scene, camera);
  });
  return { scene, camera, renderer, pointer };
}
