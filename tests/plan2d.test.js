import test from 'node:test';
import assert from 'node:assert/strict';
import * as N from '../src/core/index.js';
import { dxf, line, circle, lwpoly, ornament } from './dxf.js';
import { LIBRARY } from './helpers.js';

const tools = N.normalizeTools(LIBRARY);

// A 100 x 60 plate (part) with a Ø20 hole, a 30 x 20 pocket holding a Ø6
// boss, and an open line to engrave
function sample() {
  return N.readDxf(dxf({
    entities: [
      lwpoly('PART', [[0, 0], [100, 0], [100, 60], [0, 60]], true),
      circle('PART', 25, 30, 10),
      lwpoly('POCKET', [[55, 20], [85, 20], [85, 40], [55, 40]], true),
      circle('POCKET', 70, 30, 3),
      line('LINE', 10, 50, 40, 50),
    ],
  })).shapes;
}

const run = (shapes, change = (j) => j) => {
  const a = N.analyze2d(shapes);
  const job = change(N.defaultJob(a, 6));
  const p = N.toolpaths(N.plan2d(a, tools, job));
  return { a, p };
};

test('DXF: the ornament reads as six shapes, 96 mm across', () => {
  const r = N.readDxf(ornament());
  assert.equal(r.shapes.length, 6);
  const bb = N.bounds(r.shapes);
  assert.ok(Math.abs(bb.w - 96) < 0.05 && Math.abs(bb.h - 96) < 0.05);
});

test('nesting: a part, its hole, the pocket inside the part, an open line', () => {
  const a = N.analyze2d(sample());
  const cuts = a.shapes.map((_, i) => N.defaultCut(a, i));
  // plate, hole, pocket rectangle, boss, line
  assert.deepEqual(cuts, ['outside', 'inside', 'inside', 'outside', 'online']);
  assert.deepEqual(a.size.map((v) => Math.round(v)), [100, 60]);
});

test('defaults: line, inside, outside in that order; through cuts reach the break-through', () => {
  const { p } = run(sample());
  const kinds = p.ops.map((o) => o.kind);
  assert.ok(kinds.indexOf('online') < kinds.indexOf('inside'));
  // The boss in the rectangle's window is a part there: cut before the window
  const inner = p.ops.findIndex((o) => o.kind === 'cutout' && o.inner), outer = p.ops.findIndex((o) => o.kind === 'cutout' && !o.inner);
  assert.ok(inner >= 0 && inner < kinds.indexOf('inside') && kinds.lastIndexOf('inside') < outer && outer === kinds.length - 1);
  const out = p.ops[outer];
  assert.equal(out.zBottom, -0.3);
  assert.equal(p.ops.find((o) => o.kind === 'online').zBottom, 5);
  for (const op of p.ops) assert.ok(op.moves.length > 2, op.label);
  assert.equal(N.simulate(p, 0.5).collisions.length, 0);
});

test('pocket: the rectangle cleared 3 mm deep around its boss, which stands (not cut out)', () => {
  // The boss shares the pocket's layer: its own choice keeps it standing
  const { a, p } = run(sample(), (j) => ({ ...j, layers: { POCKET: { cut: 'pocket' } }, shapes: { 3: { cut: 'outside' } } }));
  const op = p.ops.find((o) => o.kind === 'pocket');
  assert.ok(op, 'a pocket');
  assert.equal(op.zBottom, 3);
  // 600 mm² less the boss
  assert.ok(Math.abs(N.clip.area(op.region) - (600 - Math.PI * 9)) < 1, `area ${N.clip.area(op.region)}`);
  const { hm } = N.simulate(p, 0.25);
  const at = (x, y) => hm.h[Math.floor((y - hm.y0) / hm.cell) * hm.nx + Math.floor((x - hm.x0) / hm.cell)];
  assert.ok(Math.abs(at(60, 25) - 3) < 0.05, `floor ${at(60, 25)}`);
  assert.ok(Math.abs(at(70, 30) - 6) < 0.05, `boss ${at(70, 30)}`);
  // The boss isn't cut out on its own
  assert.equal(a.shapes.length, 5);
  assert.ok(!p.ops.some((o) => o.kind === 'cutout' && N.clip.area(o.region) < 100));
});

test('inside: the hole comes out its size; outside: the plate its size, tabs left', () => {
  const { p } = run(sample(), (j) => ({ ...j, layers: { POCKET: { cut: 'off' }, LINE: { cut: 'off' } } }));
  const { hm } = N.simulate(p, 0.2);
  const at = (x, y) => hm.h[Math.floor((y - hm.y0) / hm.cell) * hm.nx + Math.floor((x - hm.x0) / hm.cell)];
  // Hole: cut through within its circle, stock left just outside it
  assert.ok(at(25 + 9.6, 30) < 0, 'hole cut to size');
  assert.ok(at(25 + 10.4, 30) > 5.9, 'not past the hole');
  // Plate: the slot just outside the edge cut (or a tab), inside untouched
  assert.ok(at(50, 60.4) <= 2 + 1e-6, 'slot outside the plate');
  assert.ok(at(50, 59.6) > 5.9, 'plate edge kept');
  const cut = p.ops.find((o) => o.kind === 'cutout');
  assert.equal(N.tabSpots(cut.region, cut.tool.diameter / 2, p.job).length, 4);
});

test('a per-shape choice beats its layer: one hole off', () => {
  const { p } = run(sample(), (j) => ({ ...j, shapes: { 1: { cut: 'off' } }, layers: { POCKET: { cut: 'off' } } }));
  assert.ok(!p.ops.some((o) => o.kind === 'inside'));
});

test('an open line can only be cut on the line', () => {
  const a = N.analyze2d(sample());
  const job = { ...N.defaultJob(a), shapes: { 4: { cut: 'pocket' } } };
  assert.equal(N.choiceFor(a, job, 4).cut, 'online');
});

test('a hole smaller than every end mill is left with a note', () => {
  const shapes = N.readDxf(dxf({ entities: [lwpoly('0', [[0, 0], [50, 0], [50, 50], [0, 50]], true), circle('0', 25, 25, 1)] })).shapes;
  const { p } = run(shapes);
  assert.ok(p.warnings.some((w) => /No end mill fits inside/.test(w.text)));
  assert.ok(p.ops.some((o) => o.kind === 'cutout'));
});

test('G-code: one program with every op', () => {
  const { p } = run(sample(), (j) => ({ ...j, layers: { POCKET: { cut: 'pocket' } } }));
  const g = N.gcode(p);
  assert.ok(/M3|M03/.test(g) && /M30|M2\b/.test(g));
  assert.ok(g.split('\n').length > 50);
});

test('counterbores: concentric circles are a stepped hole, the innermost through', async () => {
  // A plate with a Ø12.5 / Ø8.5 / Ø5 stack, and a line drawn there and back (no area)
  const shapes = N.readDxf(dxf({ entities: [lwpoly('0', [[0, 0], [60, 0], [60, 40], [0, 40]], true), circle('0', 30, 20, 6.25), circle('0', 30, 20, 4.25), circle('0', 30, 20, 2.5), lwpoly('0', [[50, 0], [50, 40]], true)] })).shapes;
  const a = N.analyze2d(shapes);
  assert.deepEqual(a.shapes.map((_, i) => N.defaultCut(a, i)), ['outside', 'pocket', 'pocket', 'inside', 'online']);
  const job = N.defaultJob(a, 10);
  assert.deepEqual([1, 2].map((i) => N.choiceFor(a, job, i).depth), [3, 6]);
  const p = N.toolpaths(N.plan2d(a, N.normalizeTools([...LIBRARY, { id: 9, toolId: 9, name: '3 mm end mill', type: 'flat', diameter: 3, dimensions: { flute_length: 15 } }]), job));
  const { hm } = N.simulate(p, 0.1);
  const at = (x, y) => hm.h[Math.floor((y - hm.y0) / hm.cell) * hm.nx + Math.floor((x - hm.x0) / hm.cell)];
  assert.ok(Math.abs(at(30 + 5.5, 20) - 7) < 0.05, `outer step ${at(35.5, 20)}`);
  assert.ok(Math.abs(at(30 + 3.5, 20) - 4) < 0.05, `inner step ${at(33.5, 20)}`);
  assert.ok(at(30 + 1.5, 20) < 0, `through ${at(31.5, 20)}`);
  assert.ok(at(30 + 6.6, 20) > 9.9, 'not past the counterbore');
});

test('groups: one decision per kind of shape; a group choice applies to all its shapes', async () => {
  // A 3-block outline (touching), 3 alike holes, two counterbores, a seam line
  const shapes = N.readDxf(dxf({ entities: [
    lwpoly('0', [[0, 0], [100, 0], [100, 40], [0, 40]], true), lwpoly('0', [[100, 0], [130, 0], [130, 40], [100, 40]], true), lwpoly('0', [[-20, 0], [0, 0], [0, 40], [-20, 40]], true),
    circle('0', 20, 20, 8), circle('0', 45, 20, 8), circle('0', 70, 20, 8),
    circle('0', 90, 10, 4), circle('0', 90, 10, 2), circle('0', 90, 30, 4), circle('0', 90, 30, 2),
    lwpoly('0', [[115, 0], [115, 40]], true),
  ] })).shapes;
  const a = N.analyze2d(shapes);
  const groups = N.groups2d(a);
  assert.deepEqual(groups.map((g) => [g.kind, g.idx.length, g.cut]), [['outline', 3, 'outside'], ['counterbore', 2, 'pocket'], ['counterbore', 2, 'inside'], ['circle', 3, 'inside'], ['line', 1, 'online']]);
  // (the line off: the part model leaves grooves out)
  const job = { ...N.defaultJob(a, 10), groups: { [groups[3].key]: { cut: 'pocket', depth: 4 }, [groups[4].key]: { cut: 'off' } } };
  const p = N.toolpaths(N.plan2d(a, tools, job));
  // The three touching blocks are one part: one loop to cut round
  const out = p.ops.find((o) => o.kind === 'cutout');
  assert.equal(N.clip.regions(out.region).length, 1, 'touching blocks joined');
  assert.ok(Math.abs(N.clip.area(out.region) - 150 * 40) < 1);
  const pocket = p.ops.find((o) => o.kind === 'pocket' && o.zBottom === 6);
  assert.ok(pocket && Math.abs(N.clip.area(pocket.region) - 3 * Math.PI * 64) < 3, 'the three holes are 4 mm pockets');
  // The part model: top at 10, pocket floors at 6, through holes open
  const m = N.partMesh2d(p);
  const zs = new Set(); for (let i = 2; i < m.positions.length; i += 3) zs.add(Math.round(m.positions[i] * 100) / 100);
  assert.ok(zs.has(10) && zs.has(6) && zs.has(0), [...zs].join(','));
  const { hm } = N.simulate(p, 0.25);
  const ph = N.partHeights(m, hm);
  let gouges = 0;
  for (let i = 0; i < ph.length; i++) if (ph[i] > -Infinity && hm.h[i] < ph[i] - 0.3) gouges++;
  assert.ok(gouges < ph.length * 0.002, `${gouges} cells cut below the part`);
});

test('insides: a big hole gets the big end mill, a small one the small; no extra bit for a few', async () => {
  const shapes = N.readDxf(dxf({ entities: [lwpoly('0', [[0, 0], [120, 0], [120, 50], [0, 50]], true), circle('0', 30, 25, 15.5), circle('0', 70, 25, 15.5), circle('0', 100, 15, 2.5), circle('0', 100, 35, 3.2)] })).shapes;
  const a = N.analyze2d(shapes);
  // A 6 mm bit would fit the Ø6.4 hole only: the 1/8" cutting the Ø5 does it too
  const lib = N.normalizeTools([...LIBRARY, { id: 11, toolId: 11, name: '6 mm end mill', type: 'flat', diameter: 6, dimensions: { flute_length: 25 } }]);
  const p = N.toolpaths(N.plan2d(a, lib, N.defaultJob(a, 10)));
  const ins = p.ops.filter((o) => o.kind === 'inside').map((o) => [o.tool.name, o.loops.length]);
  assert.deepEqual(ins, [['1/4" Flat End Mill', 2], ['1/8" Flat End Mill', 2]]);
});

test('a part drawn in a window is cut out, before the window, which keeps it on tabs', async () => {
  const shapes = N.readDxf(dxf({ entities: [lwpoly('0', [[0, 0], [100, 0], [100, 100], [0, 100]], true), lwpoly('0', [[10, 10], [90, 10], [90, 90], [10, 90]], true), lwpoly('0', [[30, 30], [70, 30], [70, 70], [30, 70]], true)] })).shapes;
  const a = N.analyze2d(shapes);
  const p = N.toolpaths(N.plan2d(a, tools, N.defaultJob(a, 6)));
  assert.deepEqual(p.ops.map((o) => [o.kind, !!o.inner, !!o.tabs]), [['cutout', true, true], ['inside', false, true], ['cutout', false, true]]);
  const { hm } = N.simulate(p, 0.25);
  const at = (x, y) => hm.h[Math.floor((y - hm.y0) / hm.cell) * hm.nx + Math.floor((x - hm.x0) / hm.cell)];
  assert.ok(at(29.2, 45) <= 2 + 1e-6, `slot round the inner part ${at(29.2, 45)}`);
  assert.ok(at(31, 45) > 5.9, 'inner part kept');
  // The part model has the inner part standing in its window
  const m = N.partMesh2d(p), ph = N.partHeights(m, hm);
  assert.ok(Math.abs(ph[Math.floor((50 - hm.y0) / hm.cell) * hm.nx + Math.floor((50 - hm.x0) / hm.cell)] - 6) < 1e-6, 'inner part in the model');
  assert.ok(ph[Math.floor((20 - hm.y0) / hm.cell) * hm.nx + Math.floor((20 - hm.x0) / hm.cell)] < 1e-6, 'window open in the model');
});

test('a hole just wider than the bit still steps down (no full-depth plunge)', async () => {
  // Ø6.6 (M6 clearance) with the 1/4" bit: too tight for the roughing pass
  const shapes = N.readDxf(dxf({ entities: [lwpoly('0', [[0, 0], [40, 0], [40, 40], [0, 40]], true), circle('0', 20, 20, 3.3)] })).shapes;
  const a = N.analyze2d(shapes);
  const plain = N.plan2d(a, tools, N.defaultJob(a, 10));
  assert.notEqual(plain.ops.find((o) => o.kind === 'inside').tool.diameter, 6.35, 'the 1/4" has no room to move there');
  // Picked by hand anyway: it steps down
  const id = plain.ops.find((o) => o.kind === 'inside').id;
  const p = N.toolpaths(N.plan2d(a, tools, { ...N.defaultJob(a, 10), toolOverride: { [id]: 1 } }));
  const op = p.ops.find((o) => o.kind === 'inside');
  assert.equal(op.tool.diameter, 6.35);
  for (let i = 1; i < op.moves.length; i++) {
    const m = op.moves[i], b = op.moves[i - 1];
    if (!m.r && b.z - m.z > op.feeds.stepdown + 1e-6) assert.fail(`a ${(b.z - m.z).toFixed(2)} mm step down with ${op.tool.name}`);
  }
});

test('resizing keeps tabs off partial cuts; counterbore steps fit thin stock; a 0 depth cuts nothing', async () => {
  const shapes = N.readDxf(dxf({ entities: [lwpoly('0', [[0, 0], [60, 0], [60, 40], [0, 40]], true), circle('0', 30, 20, 6), circle('0', 30, 20, 4), circle('0', 30, 20, 2), line('0', 5, 5, 50, 5)] })).shapes;
  const a = N.analyze2d(shapes);
  const job = N.defaultJob(a, 6);
  // Steps of a 3-circle stack in 6 mm: 2 and 4 deep, not through
  assert.deepEqual([1, 2].map((i) => N.choiceFor(a, job, i).depth), [2, 4]);
  // A part cut 5 mm deep: no tabs; a line 0 deep: no op
  const g = N.groups2d(a);
  const p = N.toolpaths(N.plan2d(a, tools, { ...job, groups: { [g.find((x) => x.kind === 'outline').key]: { cut: 'outside', depth: 5 }, [g.find((x) => x.kind === 'line').key]: { cut: 'online', depth: 0 } } }));
  assert.ok(!p.ops.some((o) => o.kind === 'online'));
  const cut = p.ops.find((o) => o.kind === 'cutout');
  assert.equal(cut.tabs, false);
  assert.ok(cut.moves.filter((m) => !m.r).every((m) => m.z >= 1 - 1e-6 && (m.z <= 1 + 1e-6 || m.z > 2.5 || Math.abs(m.z - 6) < 1e-6 || m.z > 1)), 'no tab lifts');
  assert.ok(!cut.moves.some((m) => !m.r && Math.abs(m.z - 2) < 1e-6), 'no lifts to a tab top');
});

test('Add Chamfer to top surfaces: the cut edges, after the cut-out, never the board\'s edge', async () => {
  const { a, p } = run(sample(), (j) => ({ ...j, chamfer: { size: 1, edges: 'all' } }));
  const ch = p.ops.at(-1);
  assert.equal(ch.kind, 'chamfer');
  assert.equal(ch.tool.kind, 'vbit');
  // Top edges: the plate, the hole, the pocket's rim; the pocket floor's boss
  const top = ch.levels.find((l) => Math.abs(l.z - 6) < 1e-6);
  assert.ok(top && top.loops.length >= 3, `top loops ${top?.loops.length}`);
  // The V-bit's tip 0.25 mm past the edge, as deep as the chamfer
  const deg60 = Math.tan(Math.PI / 6);
  assert.ok(Math.abs(top.depth - 1.25 / deg60) < 1e-6);
  const sim = N.simulate(p, 0.25);
  assert.equal(sim.collisions.length, 0);
  // Only pockets and holes: no loop round the plate's outside
  const { p: q } = run(sample(), (j) => ({ ...j, chamfer: { size: 1, edges: 'inside' } }));
  const big = (l) => Math.abs(l.reduce((s, pt, i) => s + pt[0] * l[(i + 1) % l.length][1] - l[(i + 1) % l.length][0] * pt[1], 0)) / 2;
  assert.ok(q.ops.at(-1).levels.every((l) => l.loops.every((x) => big(x) < 100 * 60)));
  // Pockets alone (nothing cut out): the board's own edge isn't chamfered
  const { p: r } = run(sample(), (j) => ({ ...j, layers: { PART: { cut: 'off' }, LINE: { cut: 'off' } }, chamfer: { size: 1, edges: 'all' } }));
  const rc = r.ops.find((o) => o.kind === 'chamfer');
  assert.ok(rc, r.warnings.map((w) => w.text).join(' | '));
  assert.ok(rc.levels.every((l) => l.loops.every((x) => big(x) < 31 * 21 + 20)), 'only the pocket and its boss');
  // No V-bit: a note, no op
  const a2 = N.analyze2d(sample());
  const p2 = N.plan2d(a2, tools.filter((t) => t.kind !== 'vbit'), { ...N.defaultJob(a2, 6), chamfer: { size: 1 } });
  assert.ok(!p2.ops.some((o) => o.kind === 'chamfer'));
  assert.ok(p2.warnings.some((w) => /needs a V-bit/.test(w.text)));
});

test('chamfer review: a counterbore step, a hand-picked V-bit too small, the outer cut-out off', async () => {
  const chamfer = (j) => ({ ...j, chamfer: { size: 1, edges: 'all' } });
  // An 80 x 80 plate with a counterbore: Ø40 to a step, Ø10 through
  const cb = N.readDxf(dxf({ entities: [lwpoly('PART', [[0, 0], [80, 0], [80, 80], [0, 80]], true), circle('HOLE', 40, 40, 20), circle('HOLE', 40, 40, 5)] })).shapes;
  const { p } = run(cb, chamfer);
  const c = p.ops.find((o) => o.kind === 'chamfer');
  const step = p.ops.find((o) => o.kind === 'pocket').zBottom;
  assert.ok(step > 0 && c.levels.some((l) => Math.abs(l.z - step) < 1e-6), `levels ${c.levels.map((l) => l.z)} (step at ${step})`);
  assert.equal(N.simulate(p, 0.25).collisions.length, 0);
  // A V-bit picked by hand too small for the width: another, with a note
  const lib = N.normalizeTools([...LIBRARY, { id: 30, toolId: 30, name: 'Tiny 60° V-bit', type: 'v-bit', diameter: 3.175 }]);
  const a = N.analyze2d(sample());
  const q = N.plan2d(a, lib, { ...N.defaultJob(a, 6), chamfer: { size: 3, edges: 'all' }, toolOverride: { chamfer: 30 } });
  assert.notEqual(q.ops.find((o) => o.kind === 'chamfer').tool.id, 30);
  assert.ok(q.warnings.some((w) => /Tiny 60° V-bit is too small/.test(w.text)));
  // The plate left in the board (its cut-out off): the hole and the window
  // still get their chamfers, not only the boss in the window
  const all = run(sample(), chamfer).p.ops.find((o) => o.kind === 'chamfer').levels[0].loops.length;
  const outer = run(sample(), chamfer).p.ops.find((o) => o.kind === 'cutout' && !o.inner).id;
  const off = run(sample(), (j) => ({ ...chamfer(j), disabled: { [outer]: true } })).p.ops.find((o) => o.kind === 'chamfer');
  assert.equal(off.levels[0].loops.length, all - 1, 'all but the plate outline');
  // A rim too narrow for the chamfer: left square, and said so
  const thin = N.readDxf(dxf({ entities: [lwpoly('PART', [[0, 0], [60, 0], [60, 40], [0, 40]], true), lwpoly('POCKET', [[10, 10], [50, 10], [50, 30], [10, 30]], true), lwpoly('POCKET', [[11, 11], [49, 11], [49, 29], [11, 29]], true)] })).shapes;
  const t = run(thin, (j) => ({ ...chamfer(j), layers: { POCKET: { cut: 'pocket', depth: 1 } } })).p;
  assert.equal(N.simulate(t, 0.25).collisions.length, 0);
});

// ncSender refuses M3/M4 while a pen or drag knife is loaded and stops the
// job: their program leaves the spindle off; other tools keep M3
test('G-code: no spindle start for a pen or a drag knife', () => {
  const lib = N.normalizeTools([
    { id: 1, toolId: 1, toolNumber: 1, name: '1/4" Flat End Mill', type: 'flat', diameter: 6.35 },
    { id: 21, toolId: 21, name: 'Fine marker', type: 'pen', diameter: 0.5 },
    { id: 22, toolId: 22, name: 'Drag knife', type: 'drag-knife', diameter: 0.25 },
  ]);
  assert.deepEqual(lib.map((t) => N.spins(t)), [true, false, false]);
  assert.equal(N.spins({ type: 'drag_knife' }), false);
  assert.equal(N.spins({ type: 'Pen', name: 'cove marker' }), false);
  const moves = [{ x: 0, y: 0, z: 5, r: true }, { x: 0, y: 0, z: -0.2, f: 300 }, { x: 10, y: 0, z: -0.2, f: 600 }];
  const op = (tool, id) => ({ id, label: id, enabled: true, tool, feeds: { rpm: 18000 }, moves });
  const p = {
    zero: { x: 0, y: 0, z: 0 }, stock: { width: 20, depth: 20, thickness: 6, bottom: -6, top: 0 },
    job: { material: 'mdf', finish: 'balanced', zero: { xy: 'front-left', z: 'top' } },
    ops: [op(lib[0], 'mill'), op(lib[1], 'draw'), op(lib[2], 'knife')],
  };
  const blocks = N.gcode(p).split(/^M6 /m).slice(1);
  assert.equal(blocks.length, 3);
  assert.match(blocks[0], /^M3 S18000$/m);
  for (const b of blocks.slice(1)) {
    assert.ok(!/\bM0?[34]\b/.test(b), `spindle start with a non-spinning tool:\n${b}`);
    assert.ok(!/^G4 /m.test(b) && !/\bS\d/.test(b));
    assert.match(b, /^G1 .*Z-0\.2/m);
  }
  const penOnly = N.gcode({ ...p, ops: [op(lib[1], 'draw')] });
  assert.ok(!/\bM0?[34]\b/.test(penOnly) && penOnly.trimEnd().endsWith('M30'));
});

// A pen's or drag knife's flute_length: how far below the stock's top its
// tip may go (an imported or retyped tool may carry one)
test('G-code: a pen or drag knife goes no lower than its Max plunge', () => {
  const lib = N.normalizeTools([
    { id: 1, toolId: 1, name: 'End mill', type: 'flat', diameter: 6.35, dimensions: { flute_length: 0.25 } },
    { id: 21, toolId: 21, name: 'Fine marker', type: 'pen', diameter: 0.5, dimensions: { flute_length: 0.25 } },
    { id: 22, toolId: 22, name: 'Drag knife', type: 'drag-knife', diameter: 0.25 },
  ]);
  const moves = [{ x: 0, y: 0, z: 25, r: true }, { x: 0, y: 0, z: 18, f: 300 }, { x: 10, y: 0, z: 18, f: 600 }, { x: 10, y: 0, z: 25, r: true }];
  const op = (tool) => ({ id: tool.name, label: tool.name, enabled: true, tool, feeds: { rpm: 18000 }, moves });
  // Zero on the bed of 20 mm stock: the top is Z20, the moves go to Z18
  const p = { zero: { x: 0, y: 0, z: 0 }, stock: { width: 20, depth: 20, thickness: 20, bottom: 0, top: 20 },
    job: { material: 'mdf', finish: 'balanced', zero: { xy: 'front-left', z: 'bed' } }, ops: [] };
  const zs = (tool) => [...N.gcode({ ...p, ops: [op(tool)] }).matchAll(/(?<!G53 G0 )Z(-?[\d.]+)/g)].map((m) => +m[1]);
  assert.equal(Math.min(...zs(lib[1])), 19.75);
  assert.equal(Math.min(...zs(lib[0])), 18, 'an end mill ignores it');
  assert.equal(Math.min(...zs(lib[2])), 18, 'no Max plunge: as planned');
  // Zero on top: no lower than Z-0.25
  const q = { ...p, zero: { x: 0, y: 0, z: 20 }, job: { ...p.job, zero: { xy: 'front-left', z: 'top' } }, ops: [op(lib[1])] };
  assert.equal(Math.min(...[...N.gcode(q).matchAll(/(?<!G53 G0 )Z(-?[\d.]+)/g)].map((m) => +m[1])), -0.25);
  // A deeper pass clamped to where the tool already is: no bare F line
  const deeper = [...moves.slice(0, 3), { x: 10, y: 0, z: 17, f: 300 }, { x: 0, y: 0, z: 17, f: 600 }, { x: 0, y: 0, z: 25, r: true }];
  const g = N.gcode({ ...p, ops: [{ ...op(lib[1]), moves: deeper }] });
  assert.ok(!/^(G[01] )?F\d+$/m.test(g), g);
});

// A pen or drag knife has no RPM and no chip: it draws at a steady feed, not
// the router formula's 150 mm/min floor (6 ipm on the Pi for a 0.25 mm knife); as QuickCut: 1905 mm/min, plunge 30%.
test('feeds: a pen or drag knife draws at a steady feed, with no RPM', () => {
  const knife = N.normalizeTools([{ id: 22, toolId: 22, name: 'Drag knife', type: 'drag-knife', diameter: 0.25 }])[0];
  const f = N.feeds(knife, 'mdf', 'balanced', { minRpm: 1200, maxRpm: 1200 });
  assert.equal(f.rpm, 0);
  assert.equal(f.feed, 1905);
  assert.equal(f.plunge, 572);
  assert.equal(N.feeds(knife, 'mdf', 'balanced', { maxFeed: 600, maxPlunge: 100 }).feed, 600);
  assert.equal(N.feeds(knife, 'mdf', 'balanced', { maxFeed: 600, maxPlunge: 100 }).plunge, 100);
  const mill = N.normalizeTools(LIBRARY).find((t) => N.spins(t));
  assert.ok(N.feeds(mill, 'mdf', 'balanced').rpm > 0);
});

// ncsender-feeds 0.2.0: a small bit whose chip makes less than 150 mm/min
// turns faster instead; the Finish's 150 floor must not undo that with a
// heavier chip (a 1 mm single flute in aluminum: 108 at 24000, not 150)
test('feeds: a small bit keeps its chip (feeds 0.2.0)', () => {
  const bit = { diameter: 1, flutes: 1, fluteLength: 3, type: 'flat' };
  const f = N.feeds(bit, 'aluminum', 'balanced', { maxRpm: 24000, minRpm: 7200 });
  assert.equal(f.rpm, 24000);
  assert.equal(f.feed, 108);
  assert.equal(f.plunge, 54);
  // A bit the formula feeds at 150 or more still gets the floor
  const big = N.feeds({ diameter: 6, flutes: 2, fluteLength: 20, type: 'flat' }, 'mdf', 'smooth');
  assert.ok(big.feed >= 150);
});

// A roughing pass leaves its tabs where the finishing pass does: the finishing
// pass is on a shorter loop, so evenly spaced tabs on each drift apart and the
// finishing pass cuts the tab's ends away
test('tabs: the roughing and finishing passes lift at the same places', () => {
  // A round part: the loop the roughing pass makes is longer, by 2 pi times the allowance
  const shapes = N.readDxf(dxf({ entities: [circle('0', 30, 30, 12)] })).shapes;
  const a = N.analyze2d(shapes);
  const job = { ...N.defaultJob(a, 6), finish: 'balanced', zero: { xy: 'front-left', z: 'bed' }, tabs: { enabled: true, count: 6, height: 3, length: 5 } };
  const g = N.gcode(N.toolpaths(N.plan2d(a, tools, job)));
  // Runs of moves at the tab height (Z3) on the last two laps: [x, y] ends of each, by pass
  let x = 0, y = 0, z = 0, lap = -1;
  const runs = [];
  let cur = null;
  for (const ln of g.split('\n')) {
    const m = Object.fromEntries([...ln.matchAll(/([XYZ])(-?[\d.]+)/g)].map((q) => [q[1], +q[2]]));
    const px = x, py = y, pz = z;
    x = m.X ?? x; y = m.Y ?? y; z = m.Z ?? z;
    if (/^G0\b/.test(ln) && z > 6.5 && pz <= 6.5) lap++;
    if (Math.abs(z - 3) < 0.01 && Math.abs(pz - 3) < 0.01 && /^[XY]|^G1/.test(ln)) {
      if (!cur || cur.lap !== lap) { cur = { lap, pts: [[px, py]] }; runs.push(cur); }
      cur.pts.push([x, y]);
    } else if (cur && Math.abs(z - 3) > 0.01) cur = null;
  }
  const mid = (r) => { const p = r.pts; return [(p[0][0] + p[p.length - 1][0]) / 2, (p[0][1] + p[p.length - 1][1]) / 2]; };
  // A whole tab is 2 r + 5 mm long on the path; shorter runs are the ramps through Z3
  const len = (r) => r.pts.slice(1).reduce((t, q, i) => t + Math.hypot(q[0] - r.pts[i][0], q[1] - r.pts[i][1]), 0);
  runs.splice(0, runs.length, ...runs.filter((r) => len(r) > 9));
  const laps = [...new Set(runs.map((r) => r.lap))];
  assert.equal(laps.length, 2, 'a roughing and a finishing pass');
  // Each tab is lifted over once per step-down level: one middle per tab
  const uniq = (ms) => ms.filter((m, i) => !ms.slice(0, i).some((o) => Math.hypot(o[0] - m[0], o[1] - m[1]) < 1.5));
  const [rough, fin] = laps.map((l) => uniq(runs.filter((r) => r.lap === l).map(mid)));
  assert.equal(rough.length, 6); assert.equal(fin.length, 6);
  for (const f of fin) assert.ok(Math.min(...rough.map((r) => Math.hypot(r[0] - f[0], r[1] - f[1]))) < 0.3, `a finishing tab at ${f} has no roughing tab on it`);
});

// Turn and flip: a mirrored or turned drawing is planned like the original, so
// it cuts the same amount of wood in the same number of moves
test('a drawing turned or flipped is cut the same way', () => {
  const base = N.readDxf(ornament()).shapes;
  const sig = (shapes) => {
    const a = N.analyze2d(shapes);
    const p = N.toolpaths(N.plan2d(a, tools, N.defaultJob(a, 6)));
    const { hm } = N.simulate(p, 0.4);
    let cut = 0; for (let i = 0; i < hm.h.length; i++) cut += 6 - hm.h[i];
    return { ops: p.ops.map((o) => o.kind).join(), cut: Math.round(cut * hm.cell * hm.cell), w: Math.round(a.size[0]), d: Math.round(a.size[1]) };
  };
  const was = sig(base);
  const flipX = sig(N.transformShapes(base, [-1, 0, 0, 1, 0, 0]));
  const flipY = sig(N.transformShapes(base, [1, 0, 0, -1, 0, 0]));
  const turned = sig(N.transformShapes(base, [0, 1, -1, 0, 0, 0]));
  assert.equal(flipX.ops, was.ops); assert.equal(flipY.ops, was.ops); assert.equal(turned.ops, was.ops);
  assert.ok(Math.abs(flipX.cut - was.cut) / was.cut < 0.03, `flip X cut ${flipX.cut} vs ${was.cut}`);
  assert.ok(Math.abs(flipY.cut - was.cut) / was.cut < 0.03, `flip Y cut ${flipY.cut} vs ${was.cut}`);
  assert.ok(Math.abs(turned.cut - was.cut) / was.cut < 0.03, `turned cut ${turned.cut} vs ${was.cut}`);
  assert.deepEqual([turned.w, turned.d], [was.d, was.w]);
});

test('V-carve on the line: a V-bit along every line, the tip at the depth', () => {
  const a = N.analyze2d(sample());
  const job = { ...N.defaultJob(a, 6), layers: { PART: { cut: 'off' }, POCKET: { cut: 'off' }, LINE: { cut: 'vcarve', depth: 1.5 } } };
  const plan = N.plan2d(a, tools, job);
  const v = plan.ops.filter((o) => o.kind === 'vcarve');
  assert.equal(v.length, 1);
  assert.equal(v[0].tool.kind, 'vbit');
  assert.equal(v[0].lines.length, 1);
  assert.ok(Math.abs(v[0].zBottom - (6 - 1.5)) < 1e-9);
  // 90 degree bit: 3 wide at the top for 1.5 deep
  assert.ok(Math.abs(v[0].width - 2 * 1.5 * Math.tan((v[0].tool.angle * Math.PI) / 360)) < 1e-9);
  const cut = N.toolpaths(plan).ops.find((o) => o.kind === 'vcarve');
  const zs = cut.moves.filter((m) => !m.r).map((m) => m.z);
  assert.ok(Math.abs(Math.min(...zs) - 4.5) < 1e-6, `deepest ${Math.min(...zs)}`);
});

test('V-carve on a closed shape follows its outline; no V-bit: a warning, not a crash', () => {
  const a = N.analyze2d(sample());
  const job = { ...N.defaultJob(a, 6), layers: { PART: { cut: 'vcarve', depth: 1 }, POCKET: { cut: 'off' }, LINE: { cut: 'off' } } };
  const v = N.plan2d(a, tools, job).ops.filter((o) => o.kind === 'vcarve');
  assert.ok(v.length && v[0].lines.some((l) => l.closed));
  const none = N.plan2d(a, tools.filter((t) => t.kind !== 'vbit' && t.kind !== 'chamfer'), job);
  assert.ok(none.warnings.some((w) => /V-bit/.test(w.text)));
  assert.ok(!none.ops.some((o) => o.kind === 'vcarve'));
});

test('V-carve passes the simulator: no collisions, the groove is cut', () => {
  const { p } = run(sample(), (j) => ({ ...j, layers: { PART: { cut: 'outside' }, POCKET: { cut: 'off' }, LINE: { cut: 'vcarve', depth: 1 } } }));
  assert.ok(p.ops.some((o) => o.kind === 'vcarve'));
  assert.equal(N.simulate(p, 0.25).collisions.length, 0);
});

test('a chamfer takes two passes at most, even with a small step-down (aluminum)', async () => {
  const { p } = run(sample(), (j) => ({ ...j, material: 'aluminum', chamfer: { size: 1, edges: 'all' } }));
  const ch = p.ops.find((o) => o.kind === 'chamfer');
  const zs = new Set(ch.moves.filter((m) => !m.r).map((m) => +m.z.toFixed(3)));
  assert.ok(zs.size <= 2, `levels: ${[...zs].join(', ')}`);
});

test('stock: sized to the shapes that are cut, not the shapes set to Off', () => {
  // Three separate 20 x 20 parts in a row, 40 mm apart
  const rect = (x) => lwpoly('PART', [[x, 0], [x + 20, 0], [x + 20, 20], [x, 20]], true);
  const a = N.analyze2d(N.readDxf(dxf({ entities: [rect(0), rect(40), rect(80)] })).shapes);
  const job = N.defaultJob(a, 6);
  const all = N.stockBox(a, job);
  assert.ok(Math.abs(all.width - 110) < 1e-6, 'all three: 100 + 2 x 5');
  const one = N.stockBox(a, { ...job, shapes: { 0: { cut: 'off' }, 1: { cut: 'off' } } });
  assert.ok(Math.abs(one.width - 30) < 1e-6 && Math.abs(one.depth - 30) < 1e-6, 'one part: 20 + 2 x 5');
  // The stock sits around the third part
  assert.ok(Math.abs(one.minX - 75) < 1e-6 && Math.abs(one.maxX - 105) < 1e-6);
  // Everything off: the whole drawing, as before
  const none = N.stockBox(a, { ...job, shapes: { 0: { cut: 'off' }, 1: { cut: 'off' }, 2: { cut: 'off' } } });
  assert.ok(Math.abs(none.width - 110) < 1e-6);
  // The program uses it: the zero follows the smaller stock
  const plan = N.plan2d(a, tools, { ...job, shapes: { 0: { cut: 'off' }, 1: { cut: 'off' } } });
  assert.ok(Math.abs(plan.stock.width - 30) < 1e-6 && Math.abs(plan.zero.x - 75) < 1e-6);
});
