// Drives the booking funnel and receptionist in every design on a phone viewport.
import { createRequire } from 'node:module';
import assert from 'node:assert';
const { chromium } = createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright');
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let failed = 0;
for (const n of ['1-azul-rengel', '2-sonrie-fuerte', '3-restauracion', '4-mapa-sonrisa', '5-segunda-oportunidad', '6-santa-cruz']) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await p.goto('file://' + process.cwd() + `/dist/${n}.html`);
    await p.waitForTimeout(1500);
    await p.mouse.wheel(0, 900); await p.waitForTimeout(900);
    await p.locator('.wa-fab').click();
    for (const t of ['Implantes dentales', 'Esta semana', 'Por la tarde']) await p.locator('.bk-opts button', { hasText: t }).click();
    await p.locator('.bk input').first().fill('Ana Prueba');
    const href = new URL(await p.locator('.bk-send').getAttribute('href'));
    assert.equal(href.host + href.pathname, 'wa.me/59176616930');
    const msg = href.searchParams.get('text');
    for (const t of ['Implantes dentales', 'Esta semana', 'Por la tarde', 'Ana Prueba']) assert(msg.includes(t), 'missing ' + t);
    await p.keyboard.press('Escape');
    await p.locator('.ai-fab').click();
    const panel = p.locator('.ai-panel');
    const ask = async (q, re) => { await panel.locator('input').fill(q); await panel.locator('.chat-form button').click(); await p.waitForTimeout(800); assert.match(await panel.locator('.msg.bot').last().innerText(), re, q); };
    await ask('cuánto cuesta un implante?', /depende de tu caso/);
    await ask('dónde están', /Ballivián/);
    await ask('me duele una muela', /molestias/);
    await ask('tengo la cara hinchada y fiebre', /emergencias/);
    await ask('<img src=x onerror=alert(1)>', /equipo/);
    assert.equal(await panel.locator('.chat-log img').count(), 0);
    console.log('PASS', n);
  } catch (e) { failed++; console.log('FAIL', n, e.message.split('\n')[0]); }
  await p.close();
}
for (const [n, fr] of [['3-restauracion', [0.12, 0.2, 0.28]], ['5-segunda-oportunidad', [0.2, 0.36, 0.72]]]) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('file://' + process.cwd() + `/dist/${n}.html`); await p.waitForTimeout(1500);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  let cur = 0;
  for (const [i, f] of fr.entries()) { const to = H * f; while (cur < to - 5) { const step = Math.min(300, to - cur); await p.mouse.wheel(0, step); cur += step; await p.waitForTimeout(80); } await p.waitForTimeout(1800); await p.screenshot({ path: `/tmp/claude-0/s/990164308061/scratchpad/mid-${n}-${i}.png` }); }
  await p.close();
}
await b.close();
process.exit(failed ? 1 : 0);
