// A wood icon: a maple board with a V-walled pocket, a walnut plug seated in it with a glue gap under it,
// and the plug's backing slab above (the look of the pocket-view photo, drawn here, with no writing).
// Transparent outside the wood. node dev/icon-wood.mjs -> docs/icons/option-7-wood.svg, .png, wood-preview.png
import { writeFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';

let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const f = (v) => v.toFixed(1);

// Geometry in a 512 square: the pieces touch all four sides
const W = 512;
// The outer corners follow the earlier icons' rounded square: a 512 field with corner radius 110, here inset 2 px
const M = 4, R = 106;
const SLAB = { x0: M, x1: W - M, y0: M, y1: 118 };         // the plug's backing slab
const BOARD = { x0: M, x1: W - M, y0: 166, y1: W - M };    // the maple board
const SLOPE = 66 / 256;                                    // the pocket's wall: run per depth
const wallX = (y) => 112 + (y - 118) * SLOPE;              // left wall of the plug and the pocket at height y
const PLUG_BOTTOM = 378, FLOOR = 398;                      // the plug's end; the pocket's floor (glue gap between)
const L = (y) => wallX(y), R_ = (y) => W - wallX(y);

const slabPath = `M${SLAB.x0} ${SLAB.y1 - 6}L${SLAB.x0} ${M + R}A${R} ${R} 0 0 1 ${M + R} ${SLAB.y0}L${SLAB.x1 - R} ${SLAB.y0}A${R} ${R} 0 0 1 ${SLAB.x1} ${M + R}L${SLAB.x1} ${SLAB.y1 - 6}A6 6 0 0 1 ${SLAB.x1 - 6} ${SLAB.y1}L${SLAB.x0 + 6} ${SLAB.y1}A6 6 0 0 1 ${SLAB.x0} ${SLAB.y1 - 6}Z`;
const plugPts = [[L(112), 112], [R_(112), 112], [R_(PLUG_BOTTOM), PLUG_BOTTOM], [L(PLUG_BOTTOM), PLUG_BOTTOM]];
const plugPath = `M${plugPts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
const boardPath = `M${BOARD.x0} ${BOARD.y0 + 6}A6 6 0 0 1 ${BOARD.x0 + 6} ${BOARD.y0}L${f(L(BOARD.y0))} ${BOARD.y0}L${f(L(FLOOR))} ${FLOOR}L${f(R_(FLOOR))} ${FLOOR}L${f(R_(BOARD.y0))} ${BOARD.y0}L${BOARD.x1 - 6} ${BOARD.y0}A6 6 0 0 1 ${BOARD.x1} ${BOARD.y0 + 6}L${BOARD.x1} ${BOARD.y1 - R}A${R} ${R} 0 0 1 ${BOARD.x1 - R} ${BOARD.y1}L${BOARD.x0 + R} ${BOARD.y1}A${R} ${R} 0 0 1 ${BOARD.x0} ${BOARD.y1 - R}Z`;

// A medium walnut: the earlier dark one sank into a dark launcher
const WALNUT = { tones: ['#80593f', '#8f6648', '#74503a', '#9a7050', '#7a553d', '#896248', '#7e5a42'], dark: '#3a2316', light: '#c29672' };
const MAPLE = { tones: ['#f2dcae', '#ecd29a', '#f6e4bd', '#e8cd96', '#f0d8a6', '#efd9a8'], dark: '#bf9d62', light: '#fff4d6' };

// Glued strips across a box, each with fine wavy grain lines
function wood(id, shape, box, pal, stripH) {
  let out = `<clipPath id="${id}"><path d="${shape}"/></clipPath><g clip-path="url(#${id})">`;
  let y = box.y0;
  while (y < box.y1) {
    const h = stripH * (0.7 + rnd() * 0.7);
    out += `<rect x="${box.x0 - 2}" y="${f(y)}" width="${box.x1 - box.x0 + 4}" height="${f(h + 0.6)}" fill="${pick(pal.tones)}"/>`;
    const n = 3 + Math.floor(rnd() * 4);
    for (let k = 0; k < n; k++) {
      const yy = y + rnd() * h, amp = 0.6 + rnd() * 2.2, fr = 0.012 + rnd() * 0.02, ph = rnd() * 6.28;
      let d = '';
      for (let x = box.x0 - 4; x <= box.x1 + 4; x += 14) d += `${d ? 'L' : 'M'}${f(x)} ${f(yy + Math.sin(x * fr + ph) * amp + (rnd() - 0.5) * 0.6)}`;
      out += `<path d="${d}" fill="none" stroke="${rnd() < 0.7 ? pal.dark : pal.light}" stroke-width="${f(0.7 + rnd() * 1.2)}" stroke-opacity="${f(0.18 + rnd() * 0.3)}"/>`;
    }
    // the glue line between strips
    out += `<path d="M${box.x0 - 2} ${f(y)}H${box.x1 + 2}" stroke="${pal.dark}" stroke-opacity=".28" stroke-width="1.2"/>`;
    y += h;
  }
  // a soft light from the top left
  out += `<rect x="${box.x0 - 2}" y="${box.y0 - 2}" width="${box.x1 - box.x0 + 4}" height="${box.y1 - box.y0 + 4}" fill="url(#sheen)"/></g>`;
  return out;
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" width="${W}" height="${W}">
<defs><linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient></defs>
${wood('cb', boardPath, { x0: BOARD.x0, x1: BOARD.x1, y0: BOARD.y0, y1: BOARD.y1 }, MAPLE, 26)}
<path d="${boardPath}" fill="none" stroke="#6b4f1f" stroke-opacity=".55" stroke-width="2.4" stroke-linejoin="round"/>
<path d="${plugPath}" fill="none" stroke="#f3dfb2" stroke-opacity=".9" stroke-width="6" stroke-linejoin="round"/>
${wood('cp', plugPath, { x0: 90, x1: 422, y0: 108, y1: PLUG_BOTTOM }, WALNUT, 24)}
<path d="${plugPath}" fill="none" stroke="#1d0f08" stroke-opacity=".7" stroke-width="2.4" stroke-linejoin="round"/>
<path d="${slabPath}" fill="none" stroke="#f3dfb2" stroke-opacity=".9" stroke-width="6" stroke-linejoin="round"/>
${wood('cs', slabPath, { x0: SLAB.x0, x1: SLAB.x1, y0: SLAB.y0, y1: SLAB.y1 }, WALNUT, 28)}
<path d="${slabPath}" fill="none" stroke="#1d0f08" stroke-opacity=".7" stroke-width="2.4" stroke-linejoin="round"/>
</svg>`;

mkdirSync('docs/icons', { recursive: true });
writeFileSync('docs/icons/option-7-wood.svg', svg);

const exe = process.env.CHROME || `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const b = await chromium.launch({ executablePath: exe, args: ['--disable-gpu', '--disable-gpu-rasterization', '--disable-software-rasterizer'] });
const p = await b.newPage();
await p.setContent('<body></body>');
// The PNG through a canvas (transparent), and a preview on dark and light backgrounds
const result = await p.evaluate(async (s) => {
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  await img.decode();
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  c.getContext('2d').drawImage(img, 0, 0, 512, 512);
  const png = c.toDataURL('image/png').split(',')[1];
  const prev = document.createElement('canvas'); prev.width = 1100; prev.height = 600;
  const g = prev.getContext('2d');
  g.fillStyle = '#161b22'; g.fillRect(0, 0, 550, 600); g.fillStyle = '#eef1f5'; g.fillRect(550, 0, 550, 600);
  g.drawImage(img, 19, 20, 512, 512); g.drawImage(img, 569, 20, 512, 512);
  for (const [x0, bg] of [[19, 0], [569, 1]]) { for (const [dx, s2] of [[0, 48], [70, 32]]) g.drawImage(img, x0 + 340 + dx - 60, 545, s2, s2); }
  // transparency check: how many pixels are fully transparent, and the corners
  const d = c.getContext('2d').getImageData(0, 0, 512, 512).data;
  let clear = 0; for (let i = 3; i < d.length; i += 4) if (d[i] === 0) clear++;
  return { png, preview: prev.toDataURL('image/png').split(',')[1], clearPct: Math.round((clear / (512 * 512)) * 100), corner: [d[3], d[(511 * 512 + 511) * 4 + 3]], mid: d[((256 * 512) + 256) * 4 + 3] };
}, svg);
writeFileSync('docs/icons/option-7-wood.png', Buffer.from(result.png, 'base64'));
writeFileSync('docs/icons/wood-preview.png', Buffer.from(result.preview, 'base64'));
await b.close();
console.log('transparent pixels', result.clearPct + '%', 'corner alpha', result.corner, 'centre alpha', result.mid);
