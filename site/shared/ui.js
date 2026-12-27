// Booking funnel + virtual receptionist, shared by all six designs.
import { CLINIC, SERVICES, waLink } from './content.js';

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v);
  }
  n.append(...kids.filter((k) => k !== null && k !== undefined && k !== false));
  return n;
};
export const ICON_WA = '<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="currentColor"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.1-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.8 6.8 0 0 1-3.4-3c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.200s.9 2.6 1.1 2.700c.1.2 1.900 2.900 4.500 4 1.700.7 2.300.8 3.100.6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.6-.3Z"/></svg>';

let lenisRef = null;
export const setLenis = (l) => { lenisRef = l; };
const lock = (on) => { document.documentElement.classList.toggle('locked', on); if (lenisRef) on ? lenisRef.stop() : lenisRef.start(); };

/* ---------- WhatsApp booking funnel ---------- */
const DAYS = ['Lo antes posible', 'Esta semana', 'La próxima semana', 'Solo estoy consultando'];
const TIMES = ['Por la mañana', 'Al mediodía', 'Por la tarde', 'Me da igual'];
let bk, opener;
const state = {};
const STEPS_COUNT = 4;

function message() {
  return [
    `Hola ${CLINIC.doctor}, quiero agendar una consulta.`,
    state.service && `Motivo: ${state.service}`,
    state.when && `Cuándo: ${state.when}`,
    state.time && `Horario: ${state.time}`,
    state.name && `Mi nombre: ${state.name}`,
    state.note && `Detalle: ${state.note}`,
  ].filter(Boolean).join('\n');
}

function render(step) {
  const body = bk.querySelector('.bk-body');
  const bar = bk.querySelector('.bk-bar i');
  bar.style.transform = `scaleX(${(step + 1) / STEPS_COUNT})`;
  body.innerHTML = '';
  const back = step > 0 ? el('button', { class: 'bk-back', type: 'button', onclick: () => render(step - 1) }, 'Volver') : null;
  const choices = (title, list, key) => [
    el('h3', {}, title),
    el('div', { class: 'bk-opts' }, ...list.map((o) => el('button', { type: 'button', class: state[key] === o ? 'on' : '', onclick: () => { state[key] = o; render(step + 1); } }, o))),
  ];
  if (step === 0) body.append(...choices('¿Qué necesitas?', [...SERVICES.map((s) => s.name), 'Dolor o urgencia', 'No estoy seguro'], 'service'));
  if (step === 1) body.append(...choices('¿Cuándo te gustaría venir?', DAYS, 'when'));
  if (step === 2) body.append(...choices('¿Qué horario prefieres?', TIMES, 'time'));
  if (step === 3) {
    const pre = el('pre', { class: 'bk-preview' });
    const sync = () => { pre.textContent = message(); go.href = waLink(message()); };
    const go = el('a', { class: 'bk-send', target: '_blank', rel: 'noopener' });
    go.innerHTML = `${ICON_WA}<span>Enviar por WhatsApp</span>`;
    const field = (label, key, ph) => el('label', {}, label, el('input', { value: state[key] || '', placeholder: ph, maxlength: '140', oninput: (e) => { state[key] = e.target.value.trim(); sync(); } }));
    body.append(el('h3', {}, 'Revisa y envía'), field('Tu nombre', 'name', 'Nombre y apellido'), field('Algo que el doctor deba saber (opcional)', 'note', 'Ej. se me rompió una muela'), pre, go,
      el('p', { class: 'bk-fine' }, 'El horario se confirma por WhatsApp. No compartas datos médicos sensibles aquí.'));
    sync();
  }
  if (back) body.append(back);
  body.querySelector('button, input')?.focus({ preventScroll: true });
}

function buildBooking() {
  bk = el('div', { class: 'bk', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Agendar consulta' });
  bk.innerHTML = '<div class="bk-card" data-lenis-prevent><div class="bk-head"><strong>Agendar consulta</strong><button type="button" class="x" aria-label="Cerrar">&times;</button></div><div class="bk-bar"><i></i></div><div class="bk-body"></div></div>';
  bk.addEventListener('click', (e) => { if (e.target === bk || e.target.closest('.x')) closeBooking(); });
  document.body.append(bk);
}
export function openBooking(service) {
  if (!bk) buildBooking();
  opener = document.activeElement;
  if (service) state.service = service;
  bk.classList.add('open'); lock(true);
  render(service ? 1 : 0);
}
function closeBooking() { bk.classList.remove('open'); lock(false); opener?.focus?.({ preventScroll: true }); }

/* ---------- Virtual receptionist (scripted demo brain) ---------- */
const openLink = (href) => el('a', { href, target: '_blank', rel: 'noopener' }).click();
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const svc = (id) => SERVICES.find((s) => s.id === id);
const about = (id, extra) => ({ text: `${svc(id).name}: ${svc(id).long} ${extra || ''}`.trim(), chips: ['Agendar', '¿Cuánto cuesta?', 'Ubicación'], service: svc(id).name });
const INTENTS = [
  [/no puedo respirar|no puedo tragar|sangra mucho|no para de sangrar|cara hinchada|fiebre|golpe en la cabeza|desmay/, () => ({ text: 'Eso puede ser una urgencia. Si te cuesta respirar o tragar, o el sangrado no para, ve ahora a emergencias. Después escríbenos para darte seguimiento.', chips: ['Escribir por WhatsApp', 'Ubicación'] })],
  [/dolor|duele|urgen|emergencia|hinchad|se me rompio|quebr/, () => ({ text: 'Lamento que tengas molestias. Lo mejor es que el doctor te revise pronto. Te preparo el mensaje de urgencia para WhatsApp.', chips: ['Agendar urgencia', 'Ubicación'] })],
  [/precio|cuesta|costo|cuanto|cotiz|seguro/, () => ({ text: 'El costo depende de tu caso, así que no quiero inventarte un número. El doctor te lo confirma después de la valoración y antes de empezar.', chips: ['Agendar', 'Ver tratamientos'] })],
  [/donde|ubica|direcci|llegar|mapa/, () => ({ text: CLINIC.address, chips: ['Abrir mapa', 'Agendar'] })],
  [/horario|hora|abren|atienden|sabado|domingo/, () => ({ text: 'Los horarios se coordinan según la agenda del doctor. Dime qué momento prefieres y te lo confirman por WhatsApp.', chips: ['Agendar'] })],
  [/implant/, () => about('implantes')],
  [/carilla|estetic|diseno de sonrisa|sonrisa/, () => about('estetica')],
  [/blanque|amarill/, () => about('blanqueo')],
  [/corona|puente/, () => about('coronas')],
  [/protesis|placa|dentadura/, () => about('protesis')],
  [/salvar|perno|muy danad|carie grande/, () => about('salvar', 'Se confirma con examen y radiografía.')],
  [/juicio|extrac|sacar|muela/, () => about('cirugia')],
  [/rehabilit/, () => about('rehab')],
  [/tratamiento|servicio|hacen/, () => ({ text: `Atendemos: ${SERVICES.map((s) => s.name.toLowerCase()).join(', ')}.`, chips: ['Agendar', 'Implantes', 'Carillas'] })],
  [/doctor|quien|campero/, () => ({ text: `${CLINIC.doctor} se dedica a rehabilitación oral, prótesis y estética dental en el Edificio Clínica Rengel.`, chips: ['Agendar', 'Ver tratamientos'] })],
  [/agendar|cita|reserv|turno|consulta/, () => ({ text: 'Perfecto. Te abro el agendamiento, son cuatro pasos cortos.', action: 'book' })],
  [/gracias|chau|adios/, () => ({ text: '¡Con gusto! Aquí estoy si necesitas algo más.', chips: ['Agendar'] })],
  [/hola|buen/, () => ({ text: '¡Hola! ¿En qué te puedo ayudar?', chips: ['Agendar', 'Tratamientos', 'Ubicación', 'Me duele un diente'] })],
];
export function reply(input) {
  const t = norm(input);
  const hit = INTENTS.find(([re]) => re.test(t));
  return hit ? hit[1]() : { text: 'Esa pregunta es mejor que la responda el equipo. ¿La enviamos por WhatsApp?', chips: ['Escribir por WhatsApp', 'Agendar', 'Ver tratamientos'] };
}

// Mounts a chat into any container: the floating panel, or inline inside a page section.
export function mountChat(root) {
  root.classList.add('chat');
  const log = el('div', { class: 'chat-log', 'aria-live': 'polite', 'data-lenis-prevent': '' });
  const chips = el('div', { class: 'chat-chips' });
  const input = el('input', { placeholder: 'Escribe tu pregunta', 'aria-label': 'Escribe tu pregunta', maxlength: '300' });
  const form = el('form', { class: 'chat-form' }, input, el('button', { type: 'submit' }, 'Enviar'));
  root.append(log, chips, form);
  let lastService = null, lastUser = '';
  const add = (who, text) => { const m = el('div', { class: `msg ${who}` }, text); log.append(m); log.scrollTop = log.scrollHeight; return m; };
  const setChips = (list = []) => { chips.innerHTML = ''; list.forEach((c) => chips.append(el('button', { type: 'button', onclick: () => chip(c) }, c))); };
  const chip = (c) => {
    if (c === 'Abrir mapa') return openLink(CLINIC.maps);
    if (c === 'Escribir por WhatsApp') return openLink(waLink(`Hola ${CLINIC.doctor}, ${lastUser || 'tengo una consulta'}`));
    if (c === 'Agendar') return openBooking(lastService);
    if (c === 'Agendar urgencia') return openBooking('Dolor o urgencia');
    send(c);
  };
  const send = (text) => {
    add('me', text); lastUser = text; setChips();
    const typing = add('bot typing', '...');
    setTimeout(() => {
      const r = reply(text); typing.remove(); add('bot', r.text); setChips(r.chips);
      if (r.service) lastService = r.service;
      if (r.action === 'book') setTimeout(() => openBooking(lastService), 500);
    }, 550);
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ''; send(v); });
  add('bot', `Hola, soy la recepcionista virtual de ${CLINIC.doctor}. Puedo contarte sobre tratamientos, la ubicación o agendar tu consulta.`);
  setChips(['Agendar', 'Tratamientos', 'Ubicación', 'Me duele un diente']);
  return { send };
}

export function mountDock() {
  const panel = el('div', { class: 'ai-panel', role: 'dialog', 'aria-label': 'Recepcionista virtual' });
  panel.innerHTML = `<div class="ai-head"><div><strong>Recepcionista virtual</strong><small>${CLINIC.doctor}</small></div><button type="button" class="x" aria-label="Cerrar">&times;</button></div>`;
  const chatRoot = el('div'); panel.append(chatRoot);
  const fab = el('button', { class: 'ai-fab', type: 'button', 'aria-expanded': 'false' });
  fab.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H8l-5 2 1.6-4.4A8 8 0 1 1 21 12Z"/></svg><span>Pregúntanos</span>';
  const wa = el('button', { class: 'wa-fab', type: 'button', 'aria-label': 'Agendar por WhatsApp', onclick: () => openBooking() });
  wa.innerHTML = ICON_WA;
  const toggle = (on) => { panel.classList.toggle('open', on); fab.setAttribute('aria-expanded', String(on)); if (on) panel.querySelector('input').focus({ preventScroll: true }); };
  fab.addEventListener('click', () => toggle(!panel.classList.contains('open')));
  panel.querySelector('.x').addEventListener('click', () => { toggle(false); fab.focus(); });
  document.body.append(panel, el('div', { class: 'dock' }, fab, wa));
  mountChat(chatRoot);
  const dock = document.querySelector('.dock');
  const tuck = () => dock.classList.toggle('away', scrollY < 240);
  addEventListener('scroll', tuck, { passive: true }); tuck();
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { toggle(false); if (bk?.classList.contains('open')) closeBooking(); } });
}
