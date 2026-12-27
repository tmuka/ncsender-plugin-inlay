// The README's screenshots: drives the harness in headless Chrome and saves them to docs/images (or OUT).
// node dev/serve.mjs (another terminal), then node dev/screenshots.mjs (URL= for another port)
import { chromium } from 'playwright-core';
import { mkdirSync, existsSync } from 'node:fs';

const exe = process.env.CHROME || [`${process.env.HOME}/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
const out = process.env.OUT || 'docs/images';
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: exe, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 } });
const p = await ctx.newPage();
p.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
const shot = async (name) => { await p.waitForTimeout(600); await p.screenshot({ path: `${out}/${name}.png`, clip: { x: 24, y: 27, width: 1872, height: 1029 } }); console.log('saved', `${out}/${name}.png`); };
const ready = () => p.waitForFunction(() => { const n = document.querySelector('.ncc-foot .ncc-next'); return n && !n.disabled && !n.classList.contains('busy'); }, null, { timeout: 120000 });
const toolpaths = async () => {
  for (const n of [2, 3]) { await p.click(`.ncc-foot [data-go="${n}"]`); await p.waitForTimeout(500); }
  await ready(); await p.click('.ncc-foot [data-go="4"]');
  await p.waitForFunction(() => document.querySelector('.ncc-check'), null, { timeout: 180000 });
  await cutEnd();
};
// The preview played to its end: the stock as cut
const cutEnd = async () => {
  await p.waitForTimeout(3000);
  await p.evaluate(() => window.__ncinlay.seek(window.__ncinlay.PLAY.total));
  await p.waitForTimeout(+(process.env.WAIT || 8000));
};

await p.goto(process.env.URL || 'http://localhost:8777/');
await p.waitForSelector('.ncc-start', { timeout: 20000 });
await shot('start');

// An inlay from typed text
await p.click('[data-make="inlay"]');
await p.click('[data-act="text-new"]');
await p.waitForSelector('.ql-editor');
await p.click('.ql-editor');
await p.keyboard.type(process.env.TEXT || 'Maple');
await p.fill('[data-txt-size]', process.env.SIZE || '30');
await p.press('[data-txt-size]', 'Enter');
await p.click('.ql-editor');
await ready();
await shot('inlay-text');
await toolpaths();
await shot('inlay-pocket');
const plug = await p.$('[data-part="plug"]');
if (plug) { await plug.click(); await p.waitForFunction(() => document.querySelector('.ncc-check'), null, { timeout: 180000 }); await cutEnd(); await shot('inlay-plug'); }

// A sign from a drawing
await p.click('[data-go="1"]');
await p.click('[data-act="start"]');
await p.waitForSelector('.ncc-start');
await p.click('[data-make="sign"]');
await p.evaluate((f) => window.dropFixture(f), process.env.FIXTURE || 'badge.svg');
await ready();
await shot('sign-drawing');
await toolpaths();
await shot('sign-toolpaths');
await b.close();
