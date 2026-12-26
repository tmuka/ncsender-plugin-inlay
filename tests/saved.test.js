// The project a program carries: it opens again as it was, its lines are safe to send, and a damaged one is refused.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import * as N from '../src/core/index.js';
import { createEngine } from '../src/engine.js';
import { LIBRARY } from './helpers.js';

const tools = N.normalizeTools(LIBRARY).map((t) => (t.kind === 'vbit' ? { ...t, tip: 0.15 } : t));
const dxfBytes = readFileSync(new URL('./fixtures/el.dxf', import.meta.url));
const bytes = dxfBytes.buffer.slice(dxfBytes.byteOffset, dxfBytes.byteOffset + dxfBytes.length);

async function program(part, extra = {}) {
  const shapes = N.joinPaths(N.readDxf(dxfBytes.toString('utf8')).shapes).shapes, a = N.analyze2d(shapes);
  const engine = createEngine();
  await engine({ type: 'load', shapes });
  const job = { ...N.defaultJob(a, 6), inlay: { ...N.inlayOf({}), gap: 0.4, cutout: 'tabs' }, inlayPart: part, units: 'mm', vbitLoaded: 7, vbitAuto: true, ...extra };
  return engine({ type: 'plan', tools, job, limits: {}, paths: true, timing: {}, gcodeOptions: { name: 'el.dxf', project: { name: 'el.dxf', scale: 1.5, orient: { turn: 1, fx: true, fy: false }, bytes } } });
}

test('saved: a program opens again with its drawing, every setting and its V-bit', async () => {
  for (const part of ['pocket', 'plug', 'surface', 'sign']) {
    const r = await program(part);
    assert.equal(r.kept, true);
    const rec = await N.openSaved(r.gcode);
    assert.deepEqual(new Uint8Array(rec.bytes), new Uint8Array(bytes));
    assert.equal(rec.name, 'el.dxf');
    assert.equal(rec.scale, 1.5);
    assert.deepEqual(rec.orient, { turn: 1, fx: true, fy: false });
    assert.equal(rec.job.inlayPart, part);
    assert.equal(rec.job.inlay.gap, 0.4);
    assert.equal(rec.job.inlay.cutout, 'tabs');
    assert.equal(rec.job.inlay.pad, null);
    // the bit it was cut with stays, whatever is in the spindle or nearest the angle later
    assert.equal(rec.job.toolOverride.vbit, 7);
    assert.equal(rec.job.vbitLoaded, undefined);
    assert.equal(rec.tools[7].name, LIBRARY.find((t) => t.id === 7).name);
    assert.equal(rec.tip, 0.15);
  }
});

test('saved: the opened project makes the same program', async () => {
  const r = await program('plug'), rec = await N.openSaved(r.gcode);
  const again = await program('plug', rec.job);
  const cuts = (g) => g.slice(0, g.indexOf('(BEGIN INLAYS'));
  assert.equal(cuts(again.gcode), cuts(r.gcode));
});

test('saved: its lines are plain comments with nothing a sender could take for a command, before M30', async () => {
  const { gcode } = await program('pocket');
  const lines = gcode.split('\n'), from = lines.findIndex((l) => l.startsWith('(BEGIN INLAYS')), to = lines.indexOf('(END INLAYS PROJECT)');
  assert.ok(from > 0 && to > from);
  for (const l of lines.slice(from, to + 1)) {
    assert.ok(l.length <= 79);
    assert.match(l, /^\([A-Za-z .-]+\)$/); // (no digits: no M6, T5 or G54 can be spelled)
  }
  assert.deepEqual(lines.slice(to + 1), ['M30', '']);
  assert.equal(lines[from - 1], lines.find((l) => /G53|SAFEZ/.test(l)), 'the bit is up first');
});

test('saved: letters and back, any length', () => {
  for (const n of [0, 1, 2, 3, 4, 5, 6, 77, 1000]) { const b = new Uint8Array(randomBytes(n)); assert.deepEqual(N.fromLetters(N.toLetters(b)), b); }
});

test('saved: no project, a damaged one, one cut off, one from a newer version', async () => {
  assert.equal(await N.openSaved('(inlays: old)\nG21\nM30\n'), null);
  const { gcode } = await program('sign');
  const lines = gcode.split('\n'), at = lines.findIndex((l) => l.startsWith('(BEGIN INLAYS')) + 2;
  await assert.rejects(N.openSaved([...lines.slice(0, at), ...lines.slice(at + 1)].join('\n')), /damaged/);
  const swapped = lines.slice(); swapped[at] = swapped[at].replace(/[A-Z]/, (c) => (c === 'A' ? 'B' : 'A'));
  await assert.rejects(N.openSaved(swapped.join('\n')), /damaged/);
  await assert.rejects(N.openSaved(lines.slice(0, at + 1).join('\n')), /damaged/);
  // Windows line ends and line numbers put in by other software
  assert.ok(await N.openSaved(lines.join('\r\n')));
  assert.ok(await N.openSaved(lines.map((l, i) => `N${i} ${l}`).join('\n')));
});

test('saved: a drawing too big to carry is left out, and said', async () => {
  assert.equal(await N.packSaved({ name: 'big.pdf', job: {}, bytes: new Uint8Array(randomBytes(400000)).buffer }), null);
});

test('saved: a program from anyone brings settings only, no page code', async () => {
  const evil = '<img src=x onerror=alert(1)>';
  const lines = await N.packSaved({ name: `a/../${evil}.dxf`, scale: 'x', orient: { turn: 9 }, job: { inlay: { gap: evil, depth: 3, [evil]: 1 }, list: [1, evil] }, text: { doc: { ops: [{ insert: `5 < 6 ${evil}`, attributes: { qlfont: evil, bold: true } }, { insert: { image: 'x' } }] }, angle: evil } });
  const rec = await N.openSaved(lines.join('\n'));
  assert.ok(!/[<>/\\]/.test(rec.name));
  assert.equal(rec.job.inlay.depth, 3);
  assert.equal(rec.job.inlay.gap, undefined); // (the default, then)
  assert.ok(!JSON.stringify(rec.job).includes('<') && !('list' in rec.job));
  assert.equal(rec.scale, 1);
  assert.equal(rec.orient.turn, 0);
  assert.deepEqual(rec.text.doc.ops, [{ insert: `5 < 6 ${evil}`, attributes: { bold: true } }]);
  assert.equal(rec.text.angle, undefined);
});

test('saved: settings out of range, of the wrong kind or missing are the defaults', async () => {
  const open = async (r) => N.openSaved((await N.packSaved({ name: 'a.dxf', job: {}, ...r })).join('\n'));
  const { job, scale } = await open({ scale: 1e4, job: { inlay: { gap: -2, depth: 'deep', depthBy: 'up', angle: 400, pocket: { thickness: 'thick' }, sign: null, maxDepth: null }, zero: null, throughDepth: 40, tabs: 3, finish: 'x', toolOverride: { vbit: { id: 1 }, clear: 'abc' } } });
  assert.equal(scale, 1);
  for (const k of ['gap', 'depth', 'depthBy', 'angle']) assert.equal(job.inlay[k], undefined, k);
  assert.equal(job.inlay.maxDepth, null);
  assert.equal(job.inlay.pocket.thickness, 19);
  assert.deepEqual(job.zero, { xy: 'front-left', z: 'top' });
  assert.equal(job.throughDepth, undefined);
  assert.equal(job.finish, undefined);
  assert.deepEqual(job.toolOverride, { clear: 'abc' });
  // and every setting inlays has comes back
  const all = { ...N.INLAY_DEFAULTS, maxDepth: 4, standing: 7, pad: 0, gap: 0, tabs: 6, cutout: 'free', twoBits: 'on', depthBy: 'fixed', pocket: { thickness: 12, material: 'mdf' }, sign: { thickness: 10, material: 'mdf', maxDepth: 2, lineDepth: 0.4, cut: 'vbit', flatDepth: 3, through: false } };
  assert.deepEqual((await open({ job: { inlay: all } })).job.inlay, all);
});

test('saved: a long name keeps its ending; too much text is refused', async () => {
  const rec = await N.openSaved((await N.packSaved({ name: `${'n'.repeat(130)}.dxf`, job: {} })).join('\n'));
  assert.match(rec.name, /^n{116}\.dxf$/);
  await assert.rejects(N.openSaved((await N.packSaved({ name: 'a.text', job: {}, text: { doc: { ops: [{ insert: 'a'.repeat(6000) }] } } })).join('\n')), /too long/);
  await assert.rejects(N.openSaved((await N.packSaved({ name: 'a.text', job: {}, text: { doc: { ops: [{ insert: 'a'.repeat(3e6) }] } } })).join('\n')), /damaged/);
});
