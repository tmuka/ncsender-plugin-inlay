// The letters' size and font through deleting, retyping and font changes, in headless Chrome: each case must end with
// the size (and font) it was given. node dev/serve.mjs (another terminal), then node dev/ui-text-look.mjs (URL= for another port)
import { chromium } from 'playwright-core';

const b = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const look = (p) => p.evaluate(() => ({ size: document.querySelector('[data-txt-size]').value, letters: [...document.querySelectorAll('.ql-editor p')].flatMap((l) => [...l.childNodes].filter((n) => n.textContent.replace(/\uFEFF/g, '')).map((n) => `${n.textContent.replace(/\uFEFF/g, '')} ${n.dataset?.qlsize || 'no size'} ${n.dataset?.qlfont || '-'}${n.tagName === 'STRONG' || n.querySelector?.('strong') ? ' bold' : ''}`)) }));
const font = async (p, f) => { await p.click('.ncc-txt-font'); await p.click(`[data-font="${f}"]`); await p.waitForTimeout(700); };
const size = async (p, v) => { await p.fill('[data-txt-size]', v); await p.press('[data-txt-size]', 'Enter'); await p.waitForTimeout(100); };
const type = (p, t) => p.keyboard.type(t), key = (p, k) => p.keyboard.press(k);
const CASES = {
  'deleted, font, typed': [async (p) => { await type(p, 'K'); await size(p, '30'); await key(p, 'Backspace'); await font(p, 'bebas-neue'); await type(p, 'J'); }, ['J 30 bebas-neue']],
  'deleted, typed, font': [async (p) => { await type(p, 'K'); await size(p, '30'); await key(p, 'Backspace'); await type(p, 'J'); await font(p, 'bebas-neue'); }, ['J 30 bebas-neue']],
  'deleted, left a while, typed': [async (p) => { await type(p, 'K'); await font(p, 'bebas-neue'); await size(p, '30'); await key(p, 'Backspace'); await p.waitForTimeout(1200); await type(p, 'J'); }, ['J 30 bebas-neue']],
  'size first, font, typed': [async (p) => { await size(p, '30'); await font(p, 'bebas-neue'); await type(p, 'Oak'); }, ['Oak 30 bebas-neue']],
  'a new line': [async (p) => { await type(p, 'Oak'); await size(p, '30'); await font(p, 'bebas-neue'); await key(p, 'Enter'); await p.waitForTimeout(1200); await type(p, 'Ash'); }, ['Oak 30 bebas-neue', 'Ash 30 bebas-neue']],
  'bold off while empty': [async (p) => { await type(p, 'K'); await p.click('[data-txt=bold]'); await size(p, '30'); await key(p, 'Backspace'); await p.waitForTimeout(600); await p.click('[data-txt=bold]'); await type(p, 'J'); }, ['J 30 -']],
  'bold off by shortcut while empty': [async (p) => { await type(p, 'K'); await p.click('[data-txt=bold]'); await size(p, '30'); await key(p, 'Backspace'); await p.waitForTimeout(600); await key(p, 'ControlOrMeta+b'); await type(p, 'J'); }, ['J 30 -']],
  'the second of two lines, retyped': [async (p) => { await type(p, 'Big'); await size(p, '30'); await key(p, 'Enter'); await type(p, 'so'); await key(p, 'Shift+ArrowLeft'); await key(p, 'Shift+ArrowLeft'); await p.waitForTimeout(300); await size(p, '12'); await key(p, 'ArrowRight'); await key(p, 'Backspace'); await key(p, 'Backspace'); await p.waitForTimeout(900); await type(p, 'ok'); }, ['Big 30 -', 'ok 12 -']],
  'undone and redone': [async (p) => { await type(p, 'K'); await size(p, '30'); await key(p, 'Backspace'); await p.waitForTimeout(1200); await type(p, 'J'); await p.waitForTimeout(1200); await key(p, 'ControlOrMeta+Z'); await key(p, 'ControlOrMeta+Shift+Z'); }, ['J 30 -']],
  'two sizes, font': [async (p) => { await type(p, 'KJ'); await size(p, '30'); await key(p, 'Shift+ArrowLeft'); await size(p, '20'); await key(p, 'ArrowRight'); await font(p, 'bebas-neue'); }, ['K 30 bebas-neue', 'J 20 bebas-neue']],
};
let bad = 0;
const list = Object.entries(CASES);
await Promise.all([1, 2, 3, 4].map(async () => {
  while (list.length) {
    const [name, [run, want]] = list.shift(), ctx = await b.newContext({ viewport: { width: 1500, height: 1000 } }), p = await ctx.newPage();
    p.setDefaultTimeout(15000);
    let got;
    try {
      await p.goto(process.env.URL || 'http://localhost:8777/');
      await p.click('[data-make="sign"]'); await p.click('[data-act="text-new"]'); await p.waitForSelector('.ql-editor'); await p.waitForTimeout(800);
      await p.click('.ql-editor'); await run(p); await p.waitForTimeout(300);
      got = await look(p);
    } catch (e) { got = { letters: [e.message.slice(0, 200)] }; }
    const ok = JSON.stringify(got.letters) === JSON.stringify(want);
    if (!ok) bad++;
    console.log(`${ok ? 'ok ' : 'BAD'} ${name}: ${got.letters.join(', ')} (box: ${got.size})`);
    await ctx.close();
  }
}));
await b.close();
process.exit(bad ? 1 : 0);
