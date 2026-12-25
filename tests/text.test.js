// Text: QuickLaser's fonts and layout as a drawing, and what inlays cuts from it (an inlay, or a sign).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import * as N from '../src/core/index.js';
import { textCore as T, textShapes, textName } from '../src/core/text.js';
import { LIBRARY } from './helpers.js';
import { inArea } from '../src/core/mesh2d.js';
import { Outline } from '../src/core/medial.js';

const tools = N.normalizeTools(LIBRARY);
// opentype.js as the dialog loads it: the browser build, run as a script
const box = {};
vm.runInNewContext(readFileSync(new URL('../node_modules/opentype.js/dist/opentype.min.js', import.meta.url), 'utf8'), box);
const cache = {};
const load = (file) => {
  if (!cache[file]) {
    const d = readFileSync(new URL(`../fonts/${file}`, import.meta.url));
    cache[file] = file.endsWith('.svg') ? T.strokeFont(d.toString('utf8')) : T.outlineFont(box.opentype.parse(d.buffer.slice(d.byteOffset, d.byteOffset + d.length)));
  }
  return cache[file];
};
const getFont = (id, bold, italic) => { const f = T.fontFile(T.fontInfo(id) || T.fontInfo(T.DEFAULTS.font), bold, italic); return { font: load(f.file), fauxItalic: f.fauxItalic }; };
const delta = (s, attributes = {}) => [{ insert: s, attributes }, { insert: '\n' }];
const shapesOf = (s, attributes = {}, opts = {}) => textShapes(T.paragraphsFromDelta(delta(s, attributes)), getFont, opts);
const drawing = (s, attributes, opts) => N.analyze2d(shapesOf(s, attributes, opts).shapes);
const job = (a, inlay = {}) => ({ ...N.defaultJob(a, 19), inlay: { ...inlay } });

test('text: every font, plain, bold and italic, sets text out: outline fonts closed, single-line fonts open', () => {
  for (const f of T.FONTS) for (const bold of [false, true]) for (const italic of [false, true]) {
    const r = shapesOf('Hello 42', { qlfont: f.id, qlsize: '10', bold, italic });
    assert.ok(r.shapes.length > 4, `${f.id} ${bold} ${italic}`);
    assert.ok(r.shapes.every((s) => s.closed === !f.single), `${f.id}: ${f.single ? 'strokes' : 'outlines'}`);
    // The capital letters about the height asked (the H is measured): the text no shorter than it
    assert.ok(r.box.y1 - r.box.y0 > 9.5, `${f.id} is ${(r.box.y1 - r.box.y0).toFixed(2)} tall`);
    assert.deepEqual(r.missing, []);
  }
});

test('text: characters no font has are listed, not dropped silently; the name is plain ASCII', () => {
  const r = shapesOf('A\u{1F600}B', { qlfont: 'line-tech' });
  assert.deepEqual(r.missing, ['\u{1F600}']);
  assert.equal(textName([{ insert: 'Caf\u00e9 \u{1F600} 12! ok?\n' }]), 'Cafe 12 ok');
  // (it names files: no folders, nothing to climb out with)
  assert.equal(textName([{ insert: '1/2 OFF\n' }]), '1 2 OFF');
  assert.equal(textName([{ insert: '../x: y\n' }]), 'x y');
});

test('text: turned 90 degrees, the text\'s box turns with it', () => {
  const flat = shapesOf('WIDE', { qlsize: '10' }).box, up = shapesOf('WIDE', { qlsize: '10' }, { angle: 90 }).box;
  assert.ok(Math.abs((flat.x1 - flat.x0) - (up.y1 - up.y0)) < 0.01 && Math.abs((flat.y1 - flat.y0) - (up.x1 - up.x0)) < 0.01);
});

test('text: Center up and down centers letters of different heights on the tallest, by what is drawn', () => {
  const ops = (valign, words) => [...words.map(([insert, qlsize, more]) => ({ insert, attributes: { qlfont: 'dancing-script', qlsize, ...more } })), { insert: '\n', attributes: valign ? { qlvalign: valign } : {} }];
  const lay = (valign, words) => T.layout(T.paragraphsFromDelta(ops(valign, words)), getFont, {}).lines[0].glyphs.map((g) => {
    const ys = g.paths.flat().map((p) => p.y);
    return { y0: Math.min(...ys), y1: Math.max(...ys), mid: (Math.min(...ys) + Math.max(...ys)) / 2 };
  });
  const apb = [['A', '25.4'], ['P', '38.1'], ['B', '25.4']];
  const [a0, p0, b0] = lay(null, apb), [a, p, b] = lay('middle', apb);
  assert.ok(p0.mid - (Math.min(a0.y0, b0.y0) + Math.max(a0.y1, b0.y1)) / 2 > 4, 'on one baseline the small letters sit low');
  assert.deepEqual(p, p0, 'the tallest stays where it was');
  assert.ok(Math.abs((Math.min(a.y0, b.y0) + Math.max(a.y1, b.y1)) / 2 - p.mid) < 1e-6, 'the small ones are centered on it');
  assert.ok(Math.abs((a.y0 - a0.y0) - (b.y0 - b0.y0)) < 1e-9, 'and keep one baseline between them');
  // Its underline goes with it
  const u = [['P', '38.1'], ['A', '25.4', { underline: true }]], u0 = lay(null, u), u1 = lay('middle', u);
  assert.ok(Math.abs((u1[2].y0 - u0[2].y0) - (u1[1].y0 - u0[1].y0)) < 1e-9);
  // One height: nothing moves. Spaces and an empty line draw nothing and do no harm
  assert.deepEqual(lay('middle', [['Ag ', '20']]), lay(null, [['Ag ', '20']]));
  assert.deepEqual(lay('middle', [['  ', '20']]), []);
});

test('text: overlapping script letters are one outline (they merge, not cancel); counters stay holes', () => {
  const a = drawing('loop', { qlfont: 'pacifico', qlsize: '20' });
  const S = N.inlayRegion(a);
  // The letters' area is about what the drawing shows: no overlap cut out as a hole
  assert.ok(N.clip.area(S) > 0 && a.loops.filter(Boolean).length >= 2);
  const o = drawing('O', { qlsize: '20' });
  assert.equal(N.clip.regions(N.inlayRegion(o)).length, 1);
  assert.equal(N.clip.regions(N.inlayRegion(o))[0].length, 2, 'the O keeps its counter');
});

// The plug, turned over at the pocket floor + the gap, overlaps no wood of the pocket (as tests/inlay.test.js)
function seats(a, j, cell = 0.1) {
  const run = (part) => { const p = N.toolpaths(N.planInlay(a, tools, j, part)); return { p, hm: N.simulate(p, cell).hm }; };
  const F = run('pocket'), M = run('plug');
  const { db } = F.p.inlay, W = a.size[0];
  const at = (hm, x, y) => { const i = Math.round((x - hm.x0) / hm.cell), k = Math.round((y - hm.y0) / hm.cell); return i < 0 || k < 0 || i >= hm.nx || k >= hm.ny ? null : hm.h[k * hm.nx + i] - hm.top; };
  const zone = N.clip.offset(F.p.inlay.shapes.S, 2);
  let worst = -Infinity;
  for (let y = -3; y <= a.size[1] + 3; y += cell) for (let x = -3; x <= W + 3; x += cell) {
    if (!inArea([x, y], zone)) continue;
    const yF = at(F.hm, x, y), zl = at(M.hm, W - x, y);
    if (yF !== null && zl !== null) worst = Math.max(worst, yF + db + zl);
  }
  return { worst, warnings: [F.p, M.p].flatMap((p) => p.warnings).filter((w) => !['lip', 'lipauto', 'twobits'].includes(w.kind)) };
}

test('text inlay: typed letters inlay as a drawing does: the plug (mirrored) seats in the pocket', () => {
  const a = drawing('TO', { qlsize: '25', bold: true });
  const r = seats(a, job(a));
  assert.deepEqual(r.warnings, []);
  assert.ok(r.worst <= 0.15, `worst overlap ${r.worst.toFixed(3)} mm`);
});

test('text inlay: single-line letters cannot be inlaid, and say so', () => {
  const a = drawing('AB', { qlfont: 'line-tech', qlsize: '20' });
  const p = N.planInlay(a, tools, job(a), 'pocket');
  assert.ok(p.warnings.some((w) => w.kind === 'open' && /Single-line/.test(w.text)));
});

// Depth below the top at x, y (null off the map)
const depthAt = (hm, x, y) => { const i = Math.round((x - hm.x0) / hm.cell), k = Math.round((y - hm.y0) / hm.cell); return i < 0 || k < 0 || i >= hm.nx || k >= hm.ny ? null : hm.top - hm.h[k * hm.nx + i]; };

test('sign: V-carved letters: no cut outside them, each place as deep as its width lets the V-bit go', () => {
  const a = drawing('TONY', { qlsize: '20' });
  const p = N.toolpaths(N.planInlay(a, tools, job(a), 'sign'));
  assert.deepEqual(p.warnings.filter((w) => w.kind === 'notool'), []);
  assert.ok(p.ops.every((o) => o.role === 'vbit'), 'narrow letters: the V-bit alone');
  const sim = N.simulate(p, 0.05);
  assert.equal(sim.collisions.length, 0);
  const S = N.signRegion(a), out = N.clip.offset(S, 0.06), k = p.inlay.k;
  const edge = new Outline(S);
  let worstOut = 0, worstDepth = 0, n = 0;
  for (let y = -2; y <= a.size[1] + 2; y += 0.25) for (let x = -2; x <= a.size[0] + 2; x += 0.25) {
    const z = depthAt(sim.hm, x, y);
    if (z === null) continue;
    if (!inArea([x, y], out)) { worstOut = Math.max(worstOut, z); continue; }
    if (!inArea([x, y], S)) continue;
    // Inside: as deep as the cone touching the nearest edge (no deeper than the max)
    const want = Math.min(p.inlay.d, edge.dist(x, y) / k);
    worstDepth = Math.max(worstDepth, want - z); n++;
  }
  assert.ok(n > 1000);
  assert.ok(worstOut < 0.01, `cut ${worstOut.toFixed(3)} mm outside the letters`);
  // (the sampled cone and the grid: within a fifth of a mm short, nowhere deeper than it may be)
  assert.ok(worstDepth < 0.2, `up to ${worstDepth.toFixed(3)} mm short`);
});

test('sign: a max depth gives wide letters a flat floor, cleared by an end mill', () => {
  const a = drawing('O', { qlsize: '60', qlfont: 'bebas-neue' });
  const p = N.planInlay(a, tools, job(a, { sign: { maxDepth: 2 } }), 'sign');
  assert.ok(Math.abs(p.inlay.d - 2) < 1e-9);
  assert.ok(p.ops.some((o) => o.role === 'clear'), p.ops.map((o) => o.kind).join());
});

test('sign: single-line letters are engraved at the line depth, with the V-bit; the G-code is plain, short lines', () => {
  const a = drawing('Hi! 42', { qlfont: 'line-tech', qlsize: '12' });
  const j = job(a, { sign: { lineDepth: 0.8 } });
  const p = N.toolpaths(N.planInlay(a, tools, j, 'sign'));
  assert.deepEqual(p.ops.map((o) => [o.role, o.kind]), [['line', 'online']]);
  assert.equal(p.ops[0].tool.kind, 'vbit');
  assert.ok(Math.abs(p.ops[0].zTop - p.ops[0].zBottom - 0.8) < 1e-9);
  assert.deepEqual(p.warnings.filter((w) => w.kind === 'notool' || w.kind === 'empty'), []);
  const gc = N.gcode(p, { name: 'Text: Hi! 42' });
  for (const l of gc.split('\n')) {
    assert.ok(l.length <= 79, `too long: ${l}`);
    assert.ok(/^[\x20-\x7e]*$/.test(l) && !/[!?~]/.test(l), `not plain: ${l}`);
  }
  assert.ok(/Sign: lines 0\.8 mm deep/.test(gc));
});

test('sign: Outline letters are followed just inside their edge; V-Carve ones beside them are carved', () => {
  const ops = [{ insert: 'AB', attributes: { qlsize: '20', qlstyle: 'outline' } }, { insert: 'CD', attributes: { qlsize: '20' } }, { insert: '\n' }];
  const r = textShapes(T.paragraphsFromDelta(ops), getFont);
  const a = N.analyze2d(r.shapes);
  const p = N.toolpaths(N.planInlay(a, tools, job(a, { sign: { lineDepth: 0.5 } }), 'sign'));
  assert.ok(p.ops.some((o) => o.id.startsWith('outline@')));
  assert.ok(p.ops.some((o) => o.role === 'vbit'));
  // The outlined letters are not carved: only their groove. No cut outside any letter.
  const sim = N.simulate(p, 0.05);
  const letters = N.clip.union(a.loops.filter(Boolean)), out = N.clip.offset(letters, 0.06);
  const outlined = N.clip.unionEvenOdd(a.loops.filter((l, i) => l && a.shapes[i].style === 'outline'));
  const groove = N.clip.offset(outlined, -0.5 * p.inlay.k * 2 - 0.1);
  let outside = 0, insideDeep = 0;
  for (let y = 0; y <= a.size[1]; y += 0.2) for (let x = 0; x <= a.size[0]; x += 0.2) {
    const z = depthAt(sim.hm, x, y);
    if (z === null) continue;
    if (!inArea([x, y], out)) outside = Math.max(outside, z);
    else if (inArea([x, y], groove)) insideDeep = Math.max(insideDeep, z);
  }
  assert.ok(outside < 0.01, `cut ${outside.toFixed(3)} mm outside`);
  assert.ok(insideDeep < 0.01, `the middle of an outlined letter is cut ${insideDeep.toFixed(3)} mm`);
});

test('sign: a dropped drawing\'s closed shapes are V-carved and its open lines engraved', () => {
  const a = N.analyze2d([{ pts: [[0, 0], [30, 0], [30, 4], [0, 4]], closed: true }, { pts: [[0, 10], [30, 10]], closed: false }]);
  const p = N.planInlay(a, tools, job(a), 'sign');
  assert.ok(p.ops.some((o) => o.role === 'vbit') && p.ops.some((o) => o.id.startsWith('engrave@')));
  assert.equal(p.warnings.filter((w) => w.kind === 'open').length, 0);
});

test('sign: an Outline letter\'s counters are followed too (the inside of an O)', () => {
  const r = textShapes(T.paragraphsFromDelta([{ insert: 'O', attributes: { qlsize: '30', qlstyle: 'outline' } }, { insert: '\n' }]), getFont);
  const a = N.analyze2d(r.shapes);
  assert.equal(a.loops.filter(Boolean).length, 2);
  const o = N.planInlay(a, tools, job(a, { sign: { lineDepth: 0.5 } }), 'sign').ops.find((x) => x.id.startsWith('outline@'));
  assert.equal(o.lines.length, 2, 'the outer edge and the counter');
});
