// The order signs are cut in (docs/v-carve-order.md), and passes that skip what is cut already
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import * as N from '../src/core/index.js';
import { textCore as T, textShapes } from '../src/core/text.js';
import { LIBRARY } from './helpers.js';

const wide = (id, name, angle, diameter, flute_length) => ({ id, toolId: id, toolNumber: null, name, type: 'v-bit', diameter, angle, dimensions: { flute_length } });
const tools = N.normalizeTools([...LIBRARY, wide(45, '120deg vbit', 120, 31.75, 9), wide(46, '90deg V insert', 90, 17.5, 9)]);
const box = {};
vm.runInNewContext(readFileSync(new URL('../node_modules/opentype.js/dist/opentype.min.js', import.meta.url), 'utf8'), box);
const cache = {};
const load = (file) => (cache[file] ||= (() => {
  const d = readFileSync(new URL(`../fonts/${file}`, import.meta.url));
  return file.endsWith('.svg') ? T.strokeFont(d.toString('utf8')) : T.outlineFont(box.opentype.parse(d.buffer.slice(d.byteOffset, d.byteOffset + d.length)));
})());
const getFont = (id, bold, italic) => { const f = T.fontFile(T.fontInfo(id) || T.fontInfo(T.DEFAULTS.font), bold, italic); return { font: load(f.file), fauxItalic: f.fauxItalic }; };
const text = (ops, opts) => N.analyze2d(textShapes(T.paragraphsFromDelta([...ops, { insert: '\n' }]), getFont, opts).shapes);
const word = (s, size, font = 'allerta-stencil', opts = {}) => text([{ insert: s, attributes: { qlsize: String(size), qlfont: font } }], opts);
const rect = (x, y, w, h) => ({ pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], closed: true });
const job = (a, sign = {}, more = {}) => ({ ...N.defaultJob(a, 19), ...more, inlay: { ...more.inlay, sign: { thickness: 19, material: 'hardwood', ...sign } } });
const plan = (a, sign, more, limits = {}) => N.toolpaths(N.planInlay(a, tools, job(a, sign, more), 'sign', limits));
const mids = (p) => p.letters.map((l) => { const b = N.clip.bounds([l]); return [(b.minX + b.maxX) / 2, (b.minY + b.maxY) / 2]; });
// Which letter each stretch cuts, in the order of the program
const visits = (p) => N.cutRuns(p).map(({ op, moves }) => { const q = moves.filter((m) => !m.r); const m = q[q.length >> 1]; const k = p.letters.findIndex((l) => N.clip.pointInLoop([m.x, m.y], N.clip.offset([l], 0.1)[0])); return { k, op }; });

test('a V-carved sign: letters left to right, each finished before the next, its walls before its floor', () => {
  const a = word('VERY', 76), p = plan(a, {}, { toolOverride: { vbit: 7 } });
  const v = visits(p);
  assert.ok(v.every((x, i) => !i || x.k >= v[i - 1].k), v.map((x) => x.k).join(' '));
  assert.ok(new Set(v.map((x) => x.k)).size === p.letters.length, 'every part is cut');
  for (let k = 0; k < p.letters.length; k++) {
    const mine = v.filter((x) => x.k === k).map((x) => p.ops.indexOf(x.op));
    assert.deepEqual(mine, mine.slice().sort((x, y) => x - y), 'operations in their own order');
  }
  // One bit throughout: one tool change, and the times add up
  const g = N.gcode(p, {});
  assert.equal(g.match(/M6/g).length, 1);
  assert.ok(Math.abs(N.runTime(p, {}) - 3 - p.ops.reduce((s, o) => s + o.seconds, 0)) < 5);
  // Every move of every operation is in the order once
  for (const [i, o] of p.ops.entries()) assert.equal(p.order.filter((s) => s[0] === i).reduce((s, x) => s + x[2] - x[1], 0), o.moves.length);
});

test('text is cut as typed: lines from the top, also turned; single-line letters one after another', () => {
  const lines = mids(N.planInlay(word('AB\nCD', 40, 'roboto'), tools, job({ size: [1, 1], shapes: [] }), 'sign'));
  assert.ok(lines[0][1] > lines[2][1] && lines[1][1] > lines[3][1] && lines[0][0] < lines[1][0] && lines[2][0] < lines[3][0]);
  const up = mids(plan(word('ABCD', 40, 'roboto', { angle: 90 })));
  assert.ok(up.every((m, i) => !i || m[1] > up[i - 1][1]), 'turned a quarter: upwards');
  // (thin letters whose points sit on a rounding edge are still found in the text)
  for (const size of [34.13, 21.37, 58.01]) {
    const m = mids(N.planInlay(word('Lil Ill - i', size, 'roboto', { angle: 90 }), tools, job({ size: [1, 1], shapes: [] }), 'sign'));
    assert.ok(m.every((q, i) => !i || q[1] > m[i - 1][1] - 0.5), `${size}: ${m.map((q) => Math.round(q[1])).join(' ')}`);
  }
  const p = plan(word('xoxo', 40, 'line-tech'));
  const xs = p.ops[0].moves.filter((m) => !m.r).map((m) => m.x), w = p.stock.width / 4;
  assert.ok(xs.every((x, i) => !i || x > xs[i - 1] - w * 1.2), 'no going back to an earlier letter');
});

test('a drawing: rows from the top, left to right; the end mill too; shapes in a ring by the shortest way', () => {
  const grid = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) grid.push(rect(((c * 7) % 4) * 40, r * 40 + (c % 2) * 4, 20, 20));
  const a = N.analyze2d(grid), want = [2, 1, 0].flatMap((r) => [0, 1, 2, 3].map((c) => `${r}${c}`));
  const at = (m) => `${Math.floor(m[1] / 40)}${Math.floor(m[0] / 40)}`;
  assert.deepEqual(mids(plan(a)).map(at), want);
  const flat = plan(a, { cut: 'endmill' }), seen = [];
  for (const m of flat.ops[0].moves) if (!m.r && at([m.x, m.y]) !== seen[seen.length - 1]) seen.push(at([m.x, m.y]));
  assert.deepEqual(seen, want);
  const ring = [];
  for (let i = 0; i < 40; i++) ring.push(rect(400 + 400 * Math.cos((i * Math.PI) / 20), 400 + 400 * Math.sin((i * Math.PI) / 20), 10, 10));
  const m = mids(plan(N.analyze2d(ring)));
  let run = 0;
  for (let i = 1; i < m.length; i++) run += Math.hypot(m[i][0] - m[i - 1][0], m[i][1] - m[i - 1][1]);
  assert.ok(run < 4000, `${Math.round(run)} mm between them`);
});

test('a pocket and its plug are cut in the order they were: operation by operation', () => {
  const a = word('LO', 40, 'roboto');
  for (const part of ['pocket', 'plug']) assert.equal(N.toolpaths(N.planInlay(a, tools, N.defaultJob(a, 19), part)).order, null);
});

test('down the middle of strokes: a level skips what the one before cut to its depth, and the board comes out the same', () => {
  const a = word('RAY', 76, 'roboto'), p = plan(a, {}, { toolOverride: { vbit: 45 } });
  const op = p.ops.find((o) => o.kind === 'inlaycentre' && o.levels.length > 1);
  assert.ok(op, 'cut in levels');
  // As before: every level along the whole path, each point as deep as it goes
  const old = { ...p, order: null, letters: null, ops: p.ops.filter((o) => o === op).map((o) => {
    const moves = [];
    for (let pts of o.loops) {
      const low = Math.min(...pts.map((q) => q[2]));
      moves.push({ r: true, x: pts[0][0], y: pts[0][1], z: 22 });
      for (const lv of [...o.levels.filter((z) => z > low + 1e-6), low]) { for (const [x, y, z] of pts) moves.push({ x, y, z: Math.max(z, lv), f: o.feeds.feed }); pts = pts.slice().reverse(); }
      moves.push({ r: true, x: moves.at(-1).x, y: moves.at(-1).y, z: 22 });
    }
    return { ...o, moves };
  }) };
  const now = { ...p, order: null, ops: [op] };
  const A = N.simulate(old, 0.25), B = N.simulate(now, 0.25);
  assert.equal(B.collisions.length, 0);
  let worst = 0;
  for (let i = 0; i < A.hm.h.length; i++) worst = Math.max(worst, Math.abs(A.hm.h[i] - B.hm.h[i]));
  assert.ok(worst < 1e-3, `${worst} mm`);
  assert.ok(N.runTime(now, {}) < N.runTime(old, {}) * 0.9, 'and sooner');
});

test('a wider V-bit is suggested when it saves time: one of the same angle first, never one that gains nothing', () => {
  const a = word('VERY', 76), ask = (ts, vbit, sign = {}) => N.widerVbit(a, ts, job(a, sign, { toolOverride: { vbit } }));
  assert.equal(ask(tools, 7)?.angle, 120);
  assert.equal(ask(tools, 45), null, 'the wide one itself');
  assert.equal(ask(N.normalizeTools(LIBRARY), 7), null, 'none in the library');
  assert.equal(ask(tools, 7, { cut: 'endmill' }), null);
  const small = N.normalizeTools([...LIBRARY, wide(45, '120deg vbit', 120, 31.75, 9), wide(46, '90deg V insert', 90, 17.5, 9), wide(47, '1/4" 90', 90, 6.35, 12)]);
  assert.equal(ask(small, 47)?.id, 46);
  assert.equal(N.widerVbit(word('VERY', 20), tools, job(a, {}, { toolOverride: { vbit: 7 } })), null, 'small letters: the bit covers them');
});
