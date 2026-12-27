// Builds each design into one self-contained HTML file that opens on any device.
import * as esbuild from 'esbuild';
import fs from 'node:fs';
const asset = (name) => {
  const f = `assets/${name}.webp`;
  if (fs.existsSync(f)) return 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="100%" height="100%" fill="#9aa6c4"/><text x="50%" y="50%" font-family="sans-serif" font-size="40" fill="#fff" text-anchor="middle">${name}</text></svg>`;
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
};
fs.mkdirSync('dist', { recursive: true });
const names = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync('src').filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
for (const n of names) {
  let html = fs.readFileSync(`src/${n}.html`, 'utf8');
  let js = '', css = '';
  if (fs.existsSync(`src/${n}.js`)) {
    const r = await esbuild.build({ entryPoints: [`src/${n}.js`], bundle: true, minify: true, format: 'iife', write: false, outdir: 'out', loader: { '.woff2': 'dataurl', '.woff': 'empty' } });
    for (const o of r.outputFiles) o.path.endsWith('.css') ? (css += o.text) : (js += o.text);
  }
  html = html.replace(/asset:([A-Za-z]+)/g, (_, k) => asset(k));
  html = html.replace('</head>', () => `<style>${css}</style></head>`).replace('</body>', () => `<script>${js.replace(/<\/script/g, '<\\/script')}</script></body>`);
  fs.writeFileSync(`dist/${n}.html`, html);
  console.log(n, (html.length / 1024 | 0) + ' KB');
}
