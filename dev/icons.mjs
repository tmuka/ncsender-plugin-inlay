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

// 1. A plug above its pocket, in 3D (isometric: x runs down to the right, y down to the left)
{
  const H = 70, W = 220, D = 220;            // the block
  const o = 52, fl = 78, depth = 44;          // the pocket: opening inset, floor inset, depth (slope 26 over 44)
  const zt = H + 118, zb = zt - depth, slab = 18; // the plug: its face-down end at zb, its wide end at zt
  const P = (x, y, z) => [(x - y) * 0.866, (x + y) * 0.5 - z];
  const quad = (pts, fill, extra = '') => `<polygon points="${pts.map(([x, y, z]) => P(x, y, z).map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="${fill}" ${extra}/>`;
  const edge = 'stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linejoin="round"';
  const body = [
    // block: the right face (x = W), the left face (y = D), the top
    quad([[W, 0, H], [W, D, H], [W, D, 0], [W, 0, 0]], '#3f2619', edge),
    quad([[0, D, H], [W, D, H], [W, D, 0], [0, D, 0]], '#4c2f20', edge),
    quad([[0, 0, H], [W, 0, H], [W, D, H], [0, D, H]], '#8a5c3d', edge),
    // the pocket: opening, floor, and the two walls you can see (the far ones)
    quad([[o, o, H], [W - o, o, H], [W - o, D - o, H], [o, D - o, H]], '#2a1a11'),
    quad([[o, o, H], [o, D - o, H], [fl, D - fl, H - depth], [fl, fl, H - depth]], '#6b4429'),
    quad([[o, o, H], [W - o, o, H], [W - fl, fl, H - depth], [fl, fl, H - depth]], '#573520'),
    quad([[fl, fl, H - depth], [W - fl, fl, H - depth], [W - fl, D - fl, H - depth], [fl, D - fl, H - depth]], '#3b2417'),
    // a shadow of the plug on the block
    `<polygon points="${[[o + 6, o + 6, H], [W - o + 6, o + 6, H], [W - o + 6, D - o + 6, H], [o + 6, D - o + 6, H]].map(([x, y, z]) => P(x, y, z).map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="#000" opacity=".0"/>`,
    // the plug: sloped sides, then its backing slab on top
    quad([[W - o, o, zt], [W - o, D - o, zt], [W - fl, D - fl, zb], [W - fl, fl, zb]], '#d9bf86', edge),
    quad([[o, D - o, zt], [W - o, D - o, zt], [W - fl, D - fl, zb], [fl, D - fl, zb]], '#c8aa6c', edge),
    quad([[W - o, o, zt + slab], [W - o, D - o, zt + slab], [W - o, D - o, zt], [W - o, o, zt]], '#e6cf9c', edge),
    quad([[o, D - o, zt + slab], [W - o, D - o, zt + slab], [W - o, D - o, zt], [o, D - o, zt]], '#d4b678', edge),
    quad([[o, o, zt + slab], [W - o, o, zt + slab], [W - o, D - o, zt + slab], [o, D - o, zt + slab]], '#f7e8c2', edge),
  ].join('');
  // Fit into the 512 square: measure, scale, centre
  const pts = [[0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0], [0, 0, H], [W, 0, zt + slab], [0, D, zt + slab], [W, D, zt + slab], [0, 0, zt + slab]].map(([x, y, z]) => P(x, y, z));
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), k = 392 / Math.max(w, h);
  const tx = 256 - ((Math.max(...xs) + Math.min(...xs)) / 2) * k, ty = 262 - ((Math.max(...ys) + Math.min(...ys)) / 2) * k;
  options.push(['Plug and pocket, in 3D', frame('#1971c2', `<g transform="translate(${(tx + 8).toFixed(1)} ${(ty + 14).toFixed(1)}) scale(${k.toFixed(3)})">${body}</g><path d="M440 150V228M416 206l24 24 24-24" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`)]);
}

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
for (let i = 0; i < options.length; i++) {
  await p.setContent(`<style>html,body{margin:0;overflow:hidden;background:transparent}svg{display:block}</style>${options[i][1]}`);
  await p.setViewportSize({ width: 512, height: 512 });
  await p.screenshot({ path: `docs/icons/option-${i + 1}.png`, omitBackground: true });
}
await b.close();
console.log('wrote', options.length, 'options');
