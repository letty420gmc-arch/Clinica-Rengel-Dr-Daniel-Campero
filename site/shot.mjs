// Screenshots every design at phone, tablet and desktop size and reports errors and overflow.
const { chromium } = createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright');
import { createRequire } from 'node:module';
import fs from 'node:fs';
const out = process.argv[2];
const names = process.argv.slice(3);
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const n of names) for (const [dev, width, height] of [['desktop', 1440, 900], ['tablet', 820, 1180], ['phone', 390, 844]]) {
  const p = await b.newPage({ viewport: { width, height }, isMobile: dev !== 'desktop', hasTouch: dev !== 'desktop' });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto('file://' + process.cwd() + `/dist/${n}.html`);
  await p.waitForTimeout(2200);
  await p.screenshot({ path: `${out}/${n}-${dev}-hero.png` });
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += height * 0.5) { await p.mouse.wheel(0, height * 0.5); await p.waitForTimeout(120); }
  await p.waitForTimeout(1500);
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await p.screenshot({ path: `${out}/${n}-${dev}-full.png`, fullPage: true });
  console.log(n, dev, 'height', H, 'overflowX', over, 'errors', errs.length ? errs.slice(0, 3) : 0);
  await p.close();
}
await b.close();
