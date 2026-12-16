// Re-opening an edited drawing with the same name must replace the one that is open: through the picker, by a
// drop onto the open drawing, and from the copy kept in the browser.
// node dev/serve.mjs (another terminal), then CHROME=<chrome> node dev/ui-reopen.mjs
import { chromium } from 'playwright-core';
import { writeFileSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { dxf, lwpoly, circle } from '../tests/dxf.js';

const dir = mkdtempSync(join(tmpdir(), 'inlays-reopen-'));
const rect = lwpoly('A', [[0, 0], [60, 0], [60, 40], [0, 40]], true);
const v1 = join(dir, 'same.dxf'), v2 = join(dir, 'edited-same.dxf');
writeFileSync(v1, dxf({ entities: [rect] }));
writeFileSync(v2, dxf({ entities: [rect, circle('A', 30, 20, 8)] }));

const exe = process.env.CHROME || `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const b = await chromium.launch({ executablePath: exe, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ctx = await b.newContext({ viewport: { width: 1600, height: 1000 } });
const p = await ctx.newPage();
let bad = 0;
const check = (what, got, want) => { const ok = got === want; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', what, '->', got, ok ? '' : `(wanted ${want})`); };
const shapes = (page) => page.$eval('.ncc-file-sub', (e) => /(\d+) shape/.exec(e.textContent)?.[1]).catch(() => 'n/a');
const noted = (page) => page.$$eval('.ncc-file-sub', (e) => e.filter((x) => /kept in this browser/.test(x.textContent)).length);
p.on('pageerror', (e) => { bad++; console.log('PAGE ERROR', e.message); });

await p.goto('http://localhost:8777/');
await p.waitForSelector('[data-file]', { state: 'attached' });
await p.setInputFiles('[data-file]', v1); await p.waitForTimeout(3500);
check('picked: 1 shape', await shapes(p), '1');
// The edited file, dropped onto the open drawing
await p.evaluate((text) => {
  const dt = new DataTransfer(); dt.items.add(new File([text], 'same.dxf'));
  const t = document.querySelector('[data-drawing]');
  for (const type of ['dragenter', 'dragover', 'drop']) t.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: dt }));
}, readFileSync(v2, 'utf8'));
await p.waitForTimeout(3500);
check('edited file dropped on the open drawing: 2 shapes', await shapes(p), '2');
// The dialog opened again: the stored copy, labelled; picking the edited file replaces it
const p2 = await ctx.newPage();
await p2.goto('http://localhost:8777/'); await p2.waitForTimeout(4500);
check('reopened: the stored copy is labelled', await noted(p2), 1);
await p2.setInputFiles('[data-file]', v1); await p2.waitForTimeout(3500);
check('the file picked again: 1 shape', await shapes(p2), '1');
check('the label is gone once the file is read', await noted(p2), 0);
await b.close();
process.exit(bad ? 1 : 0);
