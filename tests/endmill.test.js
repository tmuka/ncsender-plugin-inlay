// Signs cut with an end mill (docs/end-mill-signs.md): straight walls to a depth or through the board; and V-bits of
// any angle.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import * as N from '../src/core/index.js';
import { textCore as T, textShapes } from '../src/core/text.js';
import { LIBRARY } from './helpers.js';
import { inArea } from '../src/core/mesh2d.js';

const tools = N.normalizeTools(LIBRARY);
const box = {};
vm.runInNewContext(readFileSync(new URL('../node_modules/opentype.js/dist/opentype.min.js', import.meta.url), 'utf8'), box);
const cache = {};
const load = (file) => (cache[file] ||= (() => {
  const d = readFileSync(new URL(`../fonts/${file}`, import.meta.url));
  return file.endsWith('.svg') ? T.strokeFont(d.toString('utf8')) : T.outlineFont(box.opentype.parse(d.buffer.slice(d.byteOffset, d.byteOffset + d.length)));
})());
const getFont = (id, bold, italic) => { const f = T.fontFile(T.fontInfo(id) || T.fontInfo(T.DEFAULTS.font), bold, italic); return { font: load(f.file), fauxItalic: f.fauxItalic }; };
const text = (ops) => N.analyze2d(textShapes(T.paragraphsFromDelta([...ops, { insert: '\n' }]), getFont).shapes);
const word = (s, size, font = 'allerta-stencil', more = {}) => text([{ insert: s, attributes: { qlsize: String(size), qlfont: font, ...more } }]);
const rect = (x, y, w, h) => ({ pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], closed: true });
const plan = (a, sign = {}, job = {}, limits = {}, ts = tools) => N.planInlay(a, ts, { ...N.defaultJob(a, 19), ...job, inlay: { ...job.inlay, sign: { thickness: 12, material: 'softwood', cut: 'endmill', ...sign } } }, 'sign', limits);
const kinds = (p) => p.warnings.map((w) => w.kind).filter((k) => k !== 'twobits');
const depthAt = (hm, x, y) => { const i = Math.round((x - hm.x0) / hm.cell), k = Math.round((y - hm.y0) / hm.cell); return i < 0 || k < 0 || i >= hm.nx || k >= hm.ny ? null : hm.top - hm.h[k * hm.nx + i]; };

// Every point of the board: as deep as asked where the bit can be inside the letters, untouched outside them
function cuts(a, p, depth, cell = 0.2) {
  N.toolpaths(p);
  const sim = N.simulate(p, cell), S = N.signRegion(a), r = p.ops[0].tool.diameter / 2;
  const inside = N.clip.offset(N.clip.offset(N.clip.offset(S, -r), r), -1.5 * cell), out = N.clip.offset(S, 1.5 * cell);
  let n = 0, shallow = 0, deep = 0, outside = 0;
  for (let y = -3; y <= a.size[1] + 3; y += 0.7) for (let x = -3; x <= a.size[0] + 3; x += 0.7) {
    const z = depthAt(sim.hm, x, y);
    if (z === null) continue;
    if (!inArea([x, y], out)) outside = Math.max(outside, z);
    else if (inArea([x, y], inside)) { n++; shallow = Math.max(shallow, depth - z); deep = Math.max(deep, z - depth); }
  }
  assert.ok(n > 300, `${n} points`);
  assert.equal(sim.collisions.length, 0, 'no fast move through wood');
  assert.ok(outside < 0.01, `cut ${outside.toFixed(3)} mm outside the letters`);
  assert.ok(shallow < 0.02 && deep < 0.02, `floor ${shallow.toFixed(3)} short, ${deep.toFixed(3)} deep`);
}

test('end mill sign: letters cut to a flat floor at the depth, nothing outside them, with no V-bit', () => {
  for (const [font, more] of [['allerta-stencil', {}], ['stardos-stencil', { bold: true }], ['roboto', { bold: true }]]) {
    const a = word('SAX8', font === 'stardos-stencil' ? 75 : 45, font, more), p = plan(a, { flatDepth: 2.5 });
    assert.deepEqual(p.ops.map((o) => [o.role, o.tool.kind]), [['letters', 'flat']], font);
    assert.deepEqual(kinds(p), [], font);
    cuts(a, p, 2.5);
  }
});

test('end mill sign: through the board goes just into the spoilboard; the bridges stand; nothing is loose in a stencil font', () => {
  const a = word('BOA', 60), p = plan(a, { through: true, thickness: 10 });
  assert.ok(Math.abs(p.ops[0].zBottom + 0.3) < 1e-9 && p.ops[0].through);
  assert.deepEqual(kinds(p), []);
  cuts(a, p, 10.3);
  // One frame of wood: every piece left is joined to the board round the letters
  const S = N.signRegion(a), frame = N.clip.offset([[[0, 0], [a.size[0], 0], [a.size[0], a.size[1]], [0, a.size[1]]]], 5);
  assert.equal(N.clip.regions(N.clip.difference(frame, S)).length, 1);
  // The bit that fits is too short for a thicker board, and that is said
  assert.match(plan(a, { through: true }).warnings.find((w) => w.kind === 'small').text, /1\/8" Flat End Mill would fit.*too short/);
  assert.match(N.gcode(p, { name: 'BOA' }).replace(/\)\n\(/g, ' '), /Sign: cut through the board, 0\.3 mm into the spoilboard/);
});

test('end mill sign: middles that would fall out are counted, only when it goes through', () => {
  const a = word('BOAT', 60, 'roboto', { bold: true });
  const w = plan(a, { through: true }).warnings.find((x) => x.kind === 'loose');
  assert.equal(w.count, 4); // B has two, O and A one each
  assert.match(w.text, /4 middles fall out.*stencil font/i);
  assert.ok(!kinds(plan(a)).includes('loose'));
});

test('end mill sign: thin wood between two through cuts is said, with its width', () => {
  const a = N.analyze2d([rect(0, 0, 20, 20), rect(22, 0, 20, 20), rect(50, 0, 20, 20)]);
  const w = plan(a, { through: true }).warnings.find((x) => x.kind === 'bridge');
  const mm = +/is ([\d.]+) mm/.exec(w.text)[1];
  assert.ok(Math.abs(mm - 2) <= 0.1, w.text);
  assert.ok(!kinds(plan(a)).includes('bridge'), 'at a depth the board holds it');
  assert.ok(!kinds(plan(N.analyze2d([rect(0, 0, 20, 20), rect(24, 0, 20, 20)]), { through: true })).includes('bridge'), '4 mm is enough');
});

test('end mill sign: the smallest size said is right: at it every part is cut, a tenth smaller is warned about', () => {
  for (const [font, more] of [['allerta-stencil', {}], ['stardos-stencil', { bold: true }]]) {
    const one = N.normalizeTools(LIBRARY.filter((t) => t.id === 3)); // (the 1/8" bit alone)
    const w = plan(word('MAGNET 1948', 40, font, more), {}, {}, {}, one).inlay.widest;
    const least = (40 * 3.175) / w;
    const at = plan(word('MAGNET 1948', least * 1.01, font, more), {}, {}, {}, one), under = plan(word('MAGNET 1948', least * 0.9, font, more), {}, {}, {}, one);
    assert.ok(!kinds(at).includes('small'), `${font} at ${least.toFixed(1)}`);
    const s = under.warnings.find((x) => x.kind === 'small');
    assert.ok(s && s.scale > 1.05 && s.scale < 1.2, `${font}: ${s?.scale}`);
  }
});

test('end mill sign: a comma too fine for the bit is noticed in a long line of big letters', () => {
  const big = [rect(0, 0, 60, 100), rect(70, 0, 60, 100), rect(140, 0, 60, 100)];
  const p = plan(N.analyze2d([...big, rect(210, 0, 2.5, 8)]), {}, { toolOverride: { letters: 3 } });
  assert.ok(kinds(p).includes('small'));
  assert.ok(!kinds(plan(N.analyze2d(big), {}, { toolOverride: { letters: 3 } })).includes('small'));
});

test('end mill sign: a bit too short, a board too thin, shapes too small and no end mill hold it back', () => {
  const a = word('HI', 60), bad = (p) => p.warnings.filter((w) => w.kind === 'notool').map((w) => w.text).join(' ');
  assert.match(bad(plan(a, { thickness: 30, through: true })), /long enough/);
  assert.match(bad(plan(a, { thickness: 15, through: true }, { toolOverride: { letters: 3 } })), /too short/);
  assert.match(bad(plan(a, { flatDepth: 12 })), /no thicker/);
  assert.match(bad(plan(word('HI', 6))), /too small/);
  assert.match(bad(plan(a, {}, {}, {}, tools.filter((t) => t.kind !== 'flat'))), /needs one/);
  assert.equal(bad(plan(a, {}, {}, {}, tools.filter((t) => t.kind === 'flat'))), '', 'no V-bit needed');
});

test('end mill sign: lines and Outline letters are cut at the line depth beside it, one bit where it is fine enough', () => {
  const a = text([{ insert: 'I', attributes: { qlsize: '45', qlfont: 'allerta-stencil' } }, { insert: 'O', attributes: { qlsize: '45', qlfont: 'roboto', qlstyle: 'outline' } }, { insert: 'x', attributes: { qlsize: '30', qlfont: 'line-tech' } }]);
  const p = plan(a, { lineDepth: 0.8, through: true });
  assert.deepEqual(p.ops.map((o) => o.role), ['letters', 'line', 'line']);
  assert.ok(p.ops.slice(1).every((o) => Math.abs(o.zTop - o.zBottom - 0.8) < 1e-9 && o.tool.kind === 'flat' && !o.through));
  assert.ok(!kinds(p).includes('loose'), 'an outlined O is not cut through');
});

test('end mill sign: two end mills with a tool changer; both cut only inside the letters', () => {
  const a = N.analyze2d([rect(0, 0, 120, 60), { pts: [[130, 0], [134, 0], [134, 60], [130, 60]], closed: true }]);
  const p = plan(a, {}, {}, { atc: 'ATC' });
  assert.deepEqual(p.ops.map((o) => [o.role, o.tool.diameter]), [['letters', 6.35], ['cleanup', 3.175]]);
  cuts(a, { ...p, ops: p.ops }, 3);
});

test('end mill sign: its settings come back from a saved program; bad ones do not', async () => {
  const a = word('HI', 40), job = { ...N.defaultJob(a, 19), inlayPart: 'sign', inlay: { sign: { thickness: 9, material: 'plywood', cut: 'endmill', flatDepth: 4, through: true } } };
  const lines = (j) => N.packSaved({ name: 'HI', text: { doc: { ops: [{ insert: 'HI\n' }] } }, job: j, tools: {} });
  const back = await N.openSaved((await lines(job)).join('\n'));
  assert.deepEqual([back.job.inlay.sign.cut, back.job.inlay.sign.flatDepth, back.job.inlay.sign.through], ['endmill', 4, true]);
  const odd = await N.openSaved((await lines({ ...job, inlay: { sign: { cut: 'saw', flatDepth: -1, through: 'yes' } } })).join('\n'));
  assert.deepEqual([odd.job.inlay.sign.cut, odd.job.inlay.sign.flatDepth, odd.job.inlay.sign.through], ['vbit', 3, false]);
});

test('a 120 degree V-bit: asked for, it is used, and the plug seats in the pocket', () => {
  const lib = N.normalizeTools([...LIBRARY, { id: 45, toolId: 45, toolNumber: null, name: '120deg vbit', type: 'v-bit', diameter: 31.75, dimensions: { flute_length: 6.35 } }]);
  const a = word('L', 40, 'roboto', { bold: true });
  const run = (part) => { const p = N.toolpaths(N.planInlay(a, lib, { ...N.defaultJob(a, 19), inlay: { angle: 120 } }, part)); const sim = N.simulate(p, 0.1); assert.equal(sim.collisions.length, 0); return { p, hm: sim.hm }; };
  const F = run('pocket'), M = run('plug');
  assert.ok([F, M].every(({ p }) => p.ops.some((o) => o.role === 'vbit') && p.ops.filter((o) => o.role === 'vbit').every((o) => o.tool.id === 45)));
  assert.equal(run('sign').p.ops.find((o) => o.role === 'vbit').tool.id, 45);
  const at = (hm, x, y) => { const z = depthAt(hm, x, y); return z === null ? null : -z; };
  let worst = -Infinity;
  const zone = N.clip.offset(F.p.inlay.shapes.S, 2);
  for (let y = -3; y <= a.size[1] + 3; y += 0.2) for (let x = -3; x <= a.size[0] + 3; x += 0.2) {
    if (!inArea([x, y], zone)) continue;
    const yF = at(F.hm, x, y), zl = at(M.hm, a.size[0] - x, y);
    if (yF !== null && zl !== null) worst = Math.max(worst, yF + F.p.inlay.db + zl);
  }
  assert.ok(worst <= 0.15, `worst overlap ${worst.toFixed(3)} mm`);
});
