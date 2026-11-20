// Builds the offline web bundle for the Android app into www/.
// - Copies index.html, swapping the Google Fonts <link> tags for bundled fonts
// - Copies IBM Plex Sans/Mono woff2 files from @fontsource
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const out = join(root, 'www');
if (existsSync(out)) rmSync(out, { recursive: true });
mkdirSync(join(out, 'fonts'), { recursive: true });

const fonts = [
  ['IBM Plex Sans', 'ibm-plex-sans', [400, 500, 600, 700]],
  ['IBM Plex Mono', 'ibm-plex-mono', [400, 500, 600, 700]],
];
let css = '';
for (const [family, pkg, weights] of fonts) {
  for (const w of weights) {
    const file = `${pkg}-latin-${w}-normal.woff2`;
    copyFileSync(join(root, 'node_modules/@fontsource', pkg, 'files', file), join(out, 'fonts', file));
    css += `@font-face{font-family:'${family}';font-style:normal;font-weight:${w};font-display:swap;src:url(${file}) format('woff2')}\n`;
  }
}
writeFileSync(join(out, 'fonts', 'fonts.css'), css);

let html = readFileSync(join(root, 'index.html'), 'utf8');
const before = html.length;
html = html.replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*/, '')
           .replace(/<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\s*/, '')
           .replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^>]*>/, '<link rel="stylesheet" href="fonts/fonts.css">');
if (html.includes('fonts.googleapis.com') || html.length === before) throw new Error('Font link replacement failed');
writeFileSync(join(out, 'index.html'), html);
console.log('www/ built:', Math.round(html.length / 1024) + ' KB html + ' + fonts.reduce((n, f) => n + f[2].length, 0) + ' font files');
