// Icon options for the plugin: node dev/icons.mjs -> docs/icons/option-N.svg, option-N.png, sheet.png
import { writeFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import * as C from '../src/core/clip.js';

const WALNUT = '#5b3a29', WALNUT2 = '#7a5238', MAPLE = '#f3dfb0', MAPLE2 = '#fff2cf', SHADE = '#c9ac72';
const frame = (bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><rect width="512" height="512" rx="110" fill="${bg}"/>${body}</svg>`;
const path = (loops) => loops.map((l) => `M${l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L')}Z`).join('');
// A block E, 120 wide and 150 tall, strokes 36 thick
const E = (x, y, mirror = false) => {
  const raw = [[0, 0], [120, 0], [120, 36], [36, 36], [36, 57], [100, 57], [100, 93], [36, 93], [36, 114], [120, 114], [120, 150], [0, 150]];
  return raw.map(([u, v]) => [x + (mirror ? 120 - u : u), y + v]);
};
const flipY = (l) => l.map(([x, y]) => [x, y]);

const options = [];

// 1. A plug above its pocket, in section
// The content spans x 80-432, y 120-410: zoomed about its middle to nearly fill the field
options.push(['Plug and pocket, in section', frame('#1971c2', `<g transform="translate(256 256) scale(1.3) translate(-256 -265)">
  <polygon points="80,270 168,270 208,330 304,330 344,270 432,270 432,410 80,410" fill="${WALNUT}"/>
  <polygon points="80,270 168,270 208,330 304,330 344,270 432,270 432,284 336,284 296,344 216,344 176,284 80,284" fill="${WALNUT2}" opacity=".55"/>
  <rect x="168" y="120" width="176" height="26" fill="${MAPLE}"/>
  <polygon points="168,146 344,146 304,206 208,206" fill="${MAPLE}"/>
  <path d="M256 222v34M240 242l16 16 16-16" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`)]);

// 2. Positive and negative: an E in each wood
options.push(['Two woods, one E', frame('#2f9e44', `
  <rect x="56" y="96" width="200" height="320" rx="14" fill="${WALNUT}"/>
  <rect x="256" y="96" width="200" height="320" rx="14" fill="${MAPLE}"/>
  <path d="${path([E(96, 181)])}" fill="${MAPLE}"/>
  <path d="${path([E(296, 181, true)])}" fill="${WALNUT}"/>`)]);

// 3. A gem: a light diamond let into dark wood, bevelled
const diamond = (r) => [[256, 256 - r], [256 + r, 256], [256, 256 + r], [256 - r, 256]];
options.push(['Bevelled diamond', frame('#e8590c', `
  <rect x="76" y="76" width="360" height="360" rx="40" fill="${WALNUT}"/>
  <path d="${path([diamond(150)])}" fill="${SHADE}"/>
  <path d="${path([diamond(88)])}" fill="${MAPLE2}"/>
  <path d="M256 106V168M256 344V406M106 256H168M344 256H406" stroke="${WALNUT}" stroke-width="5"/>
  <path d="${path([diamond(150)])}" fill="none" stroke="${WALNUT}" stroke-width="6"/>
`)]);

// 4. The V-bit over a groove filled with the light wood
options.push(['V-bit and its groove', frame('#862e9c', `
  <rect x="70" y="290" width="372" height="120" rx="16" fill="${WALNUT}"/>
  <polygon points="196,290 316,290 256,380" fill="${MAPLE}"/>
  <rect x="230" y="96" width="52" height="86" rx="10" fill="#ced4da"/>
  <polygon points="222,182 290,182 256,288" fill="#adb5bd"/>
  <polygon points="256,288 238,236 274,236" fill="#868e96"/>
  <path d="M130 250h46M336 250h46" stroke="#fff" stroke-opacity=".6" stroke-width="8" stroke-linecap="round"/>`)]);

// 5. Male and female: a dark disc with a light dot, a light disc with a dark one
options.push(['Male and female', frame('#0b7285', `
  <circle cx="256" cy="256" r="176" fill="${MAPLE}"/>
  <path d="M256 80A176 176 0 0 1 256 432A88 88 0 0 1 256 256A88 88 0 0 0 256 80Z" fill="${WALNUT}" stroke="${WALNUT}" stroke-width="1"/>
  <circle cx="256" cy="168" r="30" fill="${WALNUT}"/>
  <circle cx="256" cy="344" r="30" fill="${MAPLE}"/>`)]);

// 6. An E let into the board, its walls bevelled (the inner outline is the pocket's floor)
{
  const e = E(196, 181);
  const outer = [e], floor = C.offset(outer, -9);
  options.push(['Bevelled E', frame('#c92a2a', `
  <rect x="76" y="76" width="360" height="360" rx="40" fill="${WALNUT}"/>
  <path d="${path(C.offset(outer, 14))}" fill="${SHADE}"/>
  <path d="${path(outer)}" fill="${MAPLE}"/>
  <path d="${path(floor)}" fill="${MAPLE2}"/>`.replace('M', 'M')) ]);
}

mkdirSync('docs/icons', { recursive: true });
options.forEach(([name, svg], i) => writeFileSync(`docs/icons/option-${i + 1}.svg`, svg));
const exe = process.env.CHROME || `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const b = await chromium.launch({ executablePath: exe, args: ['--disable-gpu', '--disable-gpu-rasterization', '--disable-software-rasterizer'] });
const p = await b.newPage({ viewport: { width: 1080, height: 700 }, deviceScaleFactor: 1 });
const cell = (name, svg, i) => `<div style="text-align:center;font:600 18px -apple-system,sans-serif;color:#dfe6ee"><div style="width:300px;height:300px">${svg.replace('width="512" height="512"', 'width="300" height="300"')}</div><div style="margin-top:8px">${i + 1}. ${name}</div><div style="display:flex;gap:10px;justify-content:center;margin-top:8px">${[64, 32].map((s) => `<div style="width:${s}px;height:${s}px">${svg.replace('width="512" height="512"', `width="${s}" height="${s}"`)}</div>`).join('')}</div></div>`;
await p.setContent(`<body style="margin:0;background:#161b22;padding:24px"><div style="display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,420px);gap:28px 20px;height:868px;overflow:hidden">${options.map(([n, s], i) => cell(n, s, i)).join('')}</div></body>`);
await p.setViewportSize({ width: 1080, height: 916 });
console.log('cells', await p.evaluate(() => document.querySelector('div').children.length), 'height', await p.evaluate(() => document.body.scrollHeight));
await p.screenshot({ path: 'docs/icons/sheet.png', fullPage: true });
// Each icon through a canvas, not a screenshot (a screenshot of a 512 px page repeated a tile of the page)
await p.setContent('<body></body>');
for (let i = 0; i < options.length; i++) {
  const b64 = await p.evaluate(async (svg) => {
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    await img.decode();
    const c = document.createElement('canvas'); c.width = 512; c.height = 512;
    c.getContext('2d').drawImage(img, 0, 0, 512, 512);
    return c.toDataURL('image/png').split(',')[1];
  }, options[i][1]);
  writeFileSync(`docs/icons/option-${i + 1}.png`, Buffer.from(b64, 'base64'));
}
await b.close();
console.log('wrote', options.length, 'options');
