import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as N from '../src/core/index.js';
import { dxf, line, circle, lwpoly } from './dxf.js';
import { LIBRARY } from './helpers.js';
import { inArea } from '../src/core/mesh2d.js';

const tools = N.normalizeTools(LIBRARY);

const analyse = (entities) => N.analyze2d(N.readDxf(dxf({ entities })).shapes);
// A ring: Ø40 with a Ø14 hole
const ring = () => analyse([circle('A', 30, 30, 20), circle('A', 30, 30, 7)]);
// An L, so left and right differ
const ell = () => analyse([lwpoly('A', [[0, 0], [40, 0], [40, 10], [10, 10], [10, 30], [0, 30]], true)]);
// The tests' numbers are the planner's earlier defaults (glue gap 0.2, extra 1, 6 mm boards); the guide's
// (0.5, 2.5, 19 and 15 mm) are the defaults now, checked in their own test below
const OLD = { depthBy: 'fixed', pad: 6, gap: 0.2, extra: 1, pocket: { thickness: 6 }, plug: { thickness: 6 } };
const jobOf = (a, inlay = {}) => ({ ...N.defaultJob(a, 6), inlay: { ...OLD, ...inlay, pocket: { ...OLD.pocket, ...inlay.pocket }, plug: { ...OLD.plug, ...inlay.plug } } });
const parts = (a, job = jobOf(a)) => ({ pocket: N.planInlay(a, tools, job, 'pocket'), plug: N.planInlay(a, tools, job, 'plug') });

test('inlay: each part is a flat clearing and a V-bit pass, with the same V-bit', () => {
  const a = ring(), { pocket, plug } = parts(a);
  assert.deepEqual(pocket.ops.map((o) => o.kind), ['pocket', 'inlayv']);
  assert.deepEqual(plug.ops.map((o) => o.kind), ['pocket', 'inlayv']);
  assert.equal(pocket.ops[1].tool.id, plug.ops[1].tool.id, 'both parts cut the same V angle');
  assert.equal(pocket.ops[1].tool.kind, 'vbit');
  // (a tip for a wider lip is not a problem)
  const problems = (w) => w.filter((x) => x.kind !== 'lip');
  assert.equal(problems(pocket.warnings).length + problems(plug.warnings).length, 0);
  // Pocket: the floor and the wall both d deep (3 mm)
  assert.ok(Math.abs(pocket.ops[0].zBottom - 3) < 1e-9 && Math.abs(pocket.ops[1].zBottom - 3) < 1e-9);
  // Plug: the wall d - g (2.8), the cleared background d - g + e (3.8)
  assert.ok(Math.abs(plug.ops[1].zBottom - (6 - 2.8)) < 1e-9);
  assert.ok(Math.abs(plug.ops[0].zBottom - (6 - 3.8)) < 1e-9);
});

test('inlay: the plan runs through toolpaths and G-code', () => {
  const a = ring();
  for (const part of ['pocket', 'plug']) {
    const p = N.toolpaths(N.planInlay(a, tools, jobOf(a), part));
    assert.ok(p.ops.every((o) => o.moves.length > 10));
    const gc = N.gcode(p, { name: part });
    assert.ok(/M6 T/.test(gc) && !/NaN|undefined/.test(gc));
    assert.equal(N.simulate(p, 0.2).collisions.length, 0);
  }
});

test('inlay: the plug is the drawing mirrored left to right, in its own stock', () => {
  const a = ell(), { pocket, plug } = parts(a);
  // The area-weighted middle of the pocket floor and of the plug's, in x: mirrored about the drawing's middle (20)
  const middle = (loops) => { let ax = 0, aa = 0; for (const l of loops) for (let i = 0; i < l.length; i++) { const [x0, y0] = l[i], [x1, y1] = l[(i + 1) % l.length], c = x0 * y1 - x1 * y0; ax += (x0 + x1) * c; aa += 3 * c; } return ax / aa; };
  const f = middle(pocket.inlay.shapes.F), m = middle(plug.inlay.shapes.F);
  assert.ok(f < 20 && m > 20, `the L leans left (${f.toFixed(1)}), its mirror right (${m.toFixed(1)})`);
  assert.ok(Math.abs(f + m - 40) < 0.1, 'mirrored about the middle of the drawing');
  // Stock: round the cut area plus the margin; the plug's is bigger (the halo)
  assert.ok(plug.stock.width > pocket.stock.width);
  assert.ok(Math.abs(pocket.stock.width - (40 + 2 * 5)) < 1e-6 && Math.abs(pocket.stock.depth - (30 + 2 * 5)) < 1e-6);
});

test('inlay: settings change the depths; each part has its own stock', () => {
  const a = ring();
  const job = jobOf(a, { depth: 2, gap: 0.3, extra: 0.5, pocket: { thickness: 5, material: 'softwood' }, plug: { thickness: 12, material: 'hardwood' } });
  const { pocket, plug } = parts(a, job);
  assert.equal(pocket.stock.thickness, 5);
  assert.equal(plug.stock.thickness, 12);
  assert.equal(pocket.job.material, 'softwood');
  assert.equal(plug.job.material, 'hardwood');
  assert.ok(Math.abs(pocket.ops[1].zBottom - 3) < 1e-9, '5 - 2');
  assert.ok(Math.abs(plug.ops[1].zBottom - (12 - 1.7)) < 1e-9, 'wall d - g');
  assert.ok(Math.abs(plug.ops[0].zBottom - (12 - 2.2)) < 1e-9, 'cleared to d - g + e');
});

test('inlay: warns when there is no V-bit, the bit is too small, or the stock is thin', () => {
  const a = ring();
  const noV = N.planInlay(a, N.normalizeTools(LIBRARY.filter((t) => t.type !== 'v-bit')), jobOf(a), 'pocket');
  assert.ok(noV.warnings.some((w) => w.kind === 'notool' && /V-bit/.test(w.text)));
  assert.equal(noV.ops.length, 0);
  // 60° V-bit, 12.7 mm: reaches d * tan 30° <= 6.35 only to 11 mm
  const deep = N.planInlay(a, tools, jobOf(a, { depth: 14 }), 'pocket');
  assert.ok(deep.warnings.some((w) => w.kind === 'notool'));
  const thin = N.planInlay(a, tools, jobOf(a, { plug: { thickness: 4.5 } }), 'plug');
  assert.ok(thin.warnings.some((w) => /behind the plug/.test(w.text)));
});

test('inlay: shapes too narrow for the depth are dropped, with a warning; open lines are left out', () => {
  // A 2 mm wide stripe: nothing at 3 mm deep with a 60 bit (needs 3.46)
  const a = analyse([lwpoly('A', [[0, 0], [30, 0], [30, 2], [0, 2]], true)]);
  const p = N.planInlay(a, tools, jobOf(a), 'pocket');
  assert.ok(p.warnings.some((w) => w.kind === 'thin'));
  assert.equal(p.ops.length, 0);
  const b = analyse([circle('A', 20, 20, 15), line('A', 0, 0, 10, 10)]);
  assert.ok(N.planInlay(b, tools, jobOf(b), 'pocket').warnings.some((w) => w.kind === 'open'));
});

// The proof: simulate both programs and seat the plug in the pocket. The
// plug (turned over, its face down at the pocket floor + the gap) must not
// overlap the pocket's wood anywhere.
function fit(a, cell, job = jobOf(a), kit = tools) {
  const run = (part) => { const p = N.toolpaths(N.planInlay(a, kit, job, part)); return { p, hm: N.simulate(p, cell).hm }; };
  const F = run('pocket'), M = run('plug');
  const { d, db } = F.p.inlay, W = a.size[0];
  const at = (hm, x, y) => {
    const i = Math.round((x - hm.x0) / hm.cell), j = Math.round((y - hm.y0) / hm.cell);
    return i < 0 || j < 0 || i >= hm.nx || j >= hm.ny ? null : hm.h[j * hm.nx + i] - hm.top;
  };
  let worst = -Infinity, n = 0, over = 0, gapSum = 0, gapN = 0;
  // Only round the pocket: the plug's block past its halo is trimmed off before gluing
  const zone = N.clip.offset(F.p.inlay.shapes.S, 2);
  for (let y = -3; y <= a.size[1] + 3; y += cell) for (let x = -3; x <= W + 3; x += cell) {
    if (!inArea([x, y], zone)) continue;
    const yF = at(F.hm, x, y), zl = at(M.hm, W - x, y);
    if (yF === null || zl === null) continue;
    // The plug's wood starts at -db - zl (face at -db); the pocket's wood ends at yF
    const clash = yF + db + zl;
    n++; worst = Math.max(worst, clash);
    if (clash > 0.15) over++;
    if (zl > -0.001 && yF < -d + 0.001) { gapSum += -clash; gapN++; }
  }
  return { worst, n, over, gap: gapN ? gapSum / gapN : null, d, db, warnings: [F.p, M.p].flatMap((p) => p.warnings) };
}

test('inlay: the plug seats in the pocket (a ring: a round wall and a counter)', () => {
  const r = fit(ring(), 0.1);
  // The grid is 0.1 mm: a wall's height is good to about a cell's run
  assert.ok(r.worst <= 0.15, `worst overlap ${r.worst.toFixed(3)} mm`);
  assert.equal(r.over, 0);
  assert.equal(r.warnings.filter((w) => w.kind !== 'lip').length, 0);
  // Over the pocket floor the plug's face sits g = 0.2 mm up
  assert.ok(Math.abs(r.gap - 0.2) < 0.02, `gap ${r.gap}`);
});

test('inlay: an L: the V-bit clears the corners the 1/8" end mill can\'t reach, so the plug seats with it (no warning)', () => {
  const a = ell();
  // The end mill leaves the pocket floor's sharp corners and the wedge outside the plug's inside corner;
  // the V-bit takes both, as deep as it may, so nothing stands proud and the plug seats
  const r = fit(a, 0.1);
  assert.ok(r.worst <= 0.2, `worst overlap ${r.worst.toFixed(3)} mm`);
  assert.equal(r.over, 0);
  assert.ok(!r.warnings.some((w) => w.kind === 'corners'), r.warnings.map((w) => w.text).join(' | '));
  for (const part of ['pocket', 'plug']) {
    const p = N.planInlay(a, tools, jobOf(a), part), rest = p.ops.find((o) => o.kind === 'inlayrest');
    assert.ok(rest, `${part}: a V-bit pass through what the end mill left`);
    assert.equal(rest.tool.id, p.ops.find((o) => o.kind === 'inlayv').tool.id, 'with the same V-bit: no tool change');
  }
  // With a 1 mm end mill the corners clear too
  const kit = N.normalizeTools([...LIBRARY, { id: 9, toolId: 9, name: '1 mm Flat', type: 'flat', diameter: 1, dimensions: { flute_length: 6 } }]);
  const fine = fit(a, 0.1, jobOf(a), kit);
  assert.ok(fine.worst <= 0.2, `worst overlap ${fine.worst.toFixed(3)} mm`);
});

test('inlay: a narrow floor strip the end mill cannot enter is cleared by the V-bit, and the plug seats (an E with a 6 mm middle arm)', () => {
  const E = [[0, 0], [26, 0], [26, 8], [8, 8], [8, 18], [22, 18], [22, 24], [8, 24], [8, 32], [26, 32], [26, 40], [0, 40]];
  const a = analyse([lwpoly('A', E, true)]);
  // 3 mm deep, 60 degrees: the arm's floor is 6 - 2 x 1.73 = 2.5 mm wide, under the 1/8" bit
  const p = N.planInlay(a, tools, jobOf(a), 'pocket');
  assert.ok(p.ops.some((o) => o.kind === 'inlayrest'));
  assert.ok(!p.warnings.some((x) => x.kind === 'corners'), p.warnings.map((x) => x.text).join(' | '));
  const r = fit(a, 0.1);
  assert.ok(r.worst <= 0.2, `worst overlap ${r.worst.toFixed(3)} mm`);
  assert.equal(r.over, 0);
});

test('inlay: letters close together: the V-bit clears the gaps between them on the plug, so it sits flush, and never touches the plug itself', () => {
  // Two bars 1.5 mm apart and an L 1 mm from the second: the 1/8" end mill gets into neither gap
  const a = analyse([lwpoly('A', [[0, 0], [8, 0], [8, 30], [0, 30]], true), lwpoly('A', [[9.5, 0], [17.5, 0], [17.5, 30], [9.5, 30]], true),
    lwpoly('A', [[18.5, 0], [40, 0], [40, 8], [26.5, 8], [26.5, 30], [18.5, 30]], true)]);
  const r = fit(a, 0.1);
  assert.ok(r.worst <= 0.2, `worst overlap ${r.worst.toFixed(3)} mm`);
  assert.equal(r.over, 0);
  // Without the pass the wood between the letters holds the plug up
  const plan = N.planInlay(a, tools, jobOf(a), 'plug');
  const rest = plan.ops.find((o) => o.kind === 'inlayrest'), mid = plan.ops.find((o) => /^inlaymid/.test(o.id));
  assert.ok(rest);
  const off = { [`plug:${rest.id}`]: true, ...(mid ? { [`plug:${mid.id}`]: true } : {}) };
  const without = fit(a, 0.1, { ...jobOf(a), disabled: off });
  assert.ok(without.worst > 0.4, `without it: ${without.worst.toFixed(3)} mm`);
  // Inside the plug's foot, the plug is the same with the pass and without it
  const hmOf = (job) => N.simulate(N.toolpaths(N.planInlay(a, tools, job, 'plug')), 0.1).hm;
  const h1 = hmOf(jobOf(a)), h0 = hmOf({ ...jobOf(a), disabled: off });
  const inner = N.clip.offset(plan.inlay.shapes.B, -0.15);
  let worse = 0;
  for (let j = 0; j < h1.ny; j++) for (let i = 0; i < h1.nx; i++) {
    const x = h1.x0 + i * h1.cell, y = h1.y0 + j * h1.cell;
    // (on the simulation's 0.1 mm grid a cell counts half its diagonal nearer: 0.12 mm on a 60 degree slope)
    if (inArea([x, y], inner) && h1.h[j * h1.nx + i] < h0.h[j * h0.nx + i] - 0.1) worse++;
  }
  assert.equal(worse, 0, `${worse} points inside the foot cut deeper by the pass`);
});

test('inlay: the plug can be cut out through its lip, with or without tabs', () => {
  const a = ring();
  const none = N.planInlay(a, tools, jobOf(a), 'plug');
  assert.ok(!none.ops.some((o) => o.kind === 'cutout'), 'off by default');
  const free = N.planInlay(a, tools, jobOf(a, { cutout: 'free', pad: 4 }), 'plug');
  assert.deepEqual(free.ops.map((o) => o.kind), ['pocket', 'inlayv', 'cutout'], 'the cutout is last');
  const cut = free.ops[2];
  assert.equal(cut.tabs, false);
  assert.ok(cut.zBottom < 0, 'through the stock');
  // The cut goes along the plug's foot, the V-bit's path (about the drawing, Ø40): no lip outside it
  const b = N.clip.bounds(cut.region);
  assert.ok(Math.abs(b.maxX - b.minX - 40) < 0.5, `${b.maxX - b.minX}`);
  assert.ok(Math.abs(free.stock.width - (40 + 2 * 4 + 2 * 5)) < 0.5, `the stock is the cleared ring (4) plus the margin: ${free.stock.width}`);
  // Only the lip is cleared, not the board round it
  assert.ok(N.clip.area(free.ops[0].region) < N.clip.area(none.ops[0].region));
  const tabbed = N.planInlay(a, tools, jobOf(a, { cutout: 'tabs', pad: 4 }), 'plug');
  assert.equal(tabbed.ops[2].tabs, true);
  assert.equal(tabbed.job.tabs.enabled, true);
  // Tabs are no taller than the backing under the lip (6 - 3.8 = 2.2 mm)
  assert.ok(tabbed.job.tabs.height <= 2.2 * 0.6 + 1e-9, `${tabbed.job.tabs.height}`);
  // The pocket never gets one
  assert.ok(!N.planInlay(a, tools, jobOf(a, { cutout: 'tabs' }), 'pocket').ops.some((o) => o.kind === 'cutout'));
  // It makes a program: the cutout holds back at tab height on the tab spans
  for (const plan of [free, tabbed]) {
    const p = N.toolpaths(plan);
    assert.ok(p.ops[2].moves.length > 20);
    assert.ok(Math.min(...p.ops[2].moves.map((m) => m.z)) < 0);
    assert.equal(N.simulate(p, 0.2).collisions.length, 0);
  }
  // Along a tab the tool rides at the tab's height: level feed moves at exactly that z (the step-down laps are elsewhere)
  const level = (p, z) => N.toolpaths(p).ops[2].moves.filter((m, i, all) => !m.r && i && !all[i - 1].r && Math.abs(m.z - z) < 1e-6 && Math.abs(all[i - 1].z - z) < 1e-6 && Math.hypot(m.x - all[i - 1].x, m.y - all[i - 1].y) > 0.1).length;
  const h = tabbed.job.tabs.height;
  assert.ok(level(tabbed, h) >= 4, 'the tool rides at the tab height over each tab');
  assert.equal(level(free, h), 0, 'no tabs: it stays down');
});

test('inlay: the plug\'s floor is cleared beside the V-bit path whatever the lip, even 0', () => {
  const a = ring();
  for (const pad of [0, 1, 6]) {
    const p = N.toolpaths(N.planInlay(a, tools, jobOf(a, { pad, cutout: 'tabs' }), 'plug'));
    assert.deepEqual(p.ops.map((o) => o.kind), ['pocket', 'inlayv', 'cutout'], `pad ${pad}`);
    // Simulate the clearing alone: the floor 1.5 mm past the plug's foot is down at the floor (T - dm = 2.2)
    const hm = N.simulate({ ...p, ops: p.ops.slice(0, 1) }, 0.1).hm;
    const foot = N.clip.bounds(p.inlay.shapes.B), cx = (foot.minX + foot.maxX) / 2, cy = (foot.minY + foot.maxY) / 2, R = (foot.maxX - foot.minX) / 2;
    const at = (x, y) => hm.h[Math.round((y - hm.y0) / hm.cell) * hm.nx + Math.round((x - hm.x0) / hm.cell)];
    for (const ang of [0, 1.1, 2.3, 4.0, 5.2]) {
      const h = at(cx + (R + 1.5) * Math.cos(ang), cy + (R + 1.5) * Math.sin(ang));
      assert.ok(Math.abs(h - 2.2) < 0.05, `pad ${pad}: ${h.toFixed(2)} at ${ang}`);
    }
    // The cut-out is on the plug's foot, the V-bit's path, whatever the lip (the lip only widens the cleared floor)
    const cb = N.clip.bounds(p.ops[2].region);
    assert.ok(Math.abs((cb.maxX - cb.minX) - 2 * R) < 0.3, `cut-out width ${cb.maxX - cb.minX} at pad ${pad}`);
  }
});

test('inlay: with the guide\'s defaults (glue gap 0.5, surface gap 2.5) the plan is clean and the plug seats', () => {
  const a = ring(), job = { ...N.defaultJob(a, 6), inlay: {} };
  for (const part of ['pocket', 'plug']) {
    const p = N.planInlay(a, tools, job, part);
    assert.deepEqual(p.warnings.filter((w) => !/^lip/.test(w.kind)), [], part);
  }
  const plug = N.planInlay(a, tools, job, 'plug');
  // By width (the default): the ring's band (13 mm) is wider than the V at the max, so the max: from the boards,
  // a third of the 19 mm pocket board
  const d = plug.inlay.d;
  assert.ok(Math.abs(d - 19 / 3) < 1e-9, `depth ${d}`);
  assert.ok(Math.abs(plug.ops[1].zBottom - (15 - (d - 0.5))) < 1e-9, 'the V wall: pocket depth less the glue gap');
  assert.ok(Math.abs(plug.ops[0].zBottom - (15 - (d - 0.5 + 2.5))) < 1e-9, 'cleared to the wall plus the surface gap');
  const r = fit(a, 0.1, job);
  assert.ok(r.worst <= 0.15, `worst overlap ${r.worst.toFixed(3)} mm`);
  assert.ok(Math.abs(r.gap - 0.5) < 0.03, `glue gap ${r.gap}`);
});

test('Surface: a 2" surfacing bit in hardwood takes passes a 2.2 kW spindle can turn, not its whole flute', () => {
  // The Pi's T13: 49.2125 mm, 3 flutes, 12.7 mm flutes. 12000 RPM x 3 x 0.2 = 7200 mm/min. At 12000 a 2.2 kW
  // spindle has 2200 x 0.5 x 0.7 = 770 W; a slot 49.2125 wide needs 7200 x 49.2125 x 80 / 60000 = 472.44 W per mm
  // of depth: 1.63 mm a pass. Without the spindle's power the pass was the whole 12.7 mm flute.
  const lib = N.normalizeTools([{ id: 13, toolId: 13, name: '2" Surfacing', type: 'surfacing', diameter: 49.2125, metadata: { flutes: 3 }, dimensions: { flute_length: 12.7 } }, ...LIBRARY.filter((t) => t.type !== 'surfacing')]);
  const a = ring(), job = { ...jobOf(a, { pad: 4, plug: { thickness: 10, material: 'hardwood' }, standing: 9 }), finish: 'balanced' };
  const at = (limits) => N.planInlay(a, lib, job, 'surface', limits).ops[0];
  const without = at({ maxFeed: 15000 }), withKw = at({ maxFeed: 15000, spindleKw: 2.2 });
  assert.equal(withKw.tool.id, 13);
  assert.ok(Math.abs(without.feeds.stepdown - 12.7) < 1e-9, `${without.feeds.stepdown}`);
  assert.ok(Math.abs(withKw.feeds.stepdown - 1.6298) < 0.001, `${withKw.feeds.stepdown}`);
  assert.equal(withKw.feeds.feed, 7200);
  assert.equal(withKw.feeds.powerLimited, true);
  // Fast takes 1.2 x the depth and 1.15 x the feed in this plugin: held to the power again, at that feed
  const fast = N.planInlay(a, lib, { ...job, finish: 'fast' }, 'surface', { maxFeed: 15000, spindleKw: 2.2 }).ops[0].feeds;
  assert.ok(fast.stepdown * fast.feed * 49.2125 * 80 / 60000 <= 770 + 1e-6, `${fast.stepdown} at ${fast.feed}`);
});

test('Surface: the fastest bit, not the biggest; the spindle\'s power can change which', () => {
  // A 2" single-insert fly cutter (6 mm of cut) and a 1-1/4" 4-flute surfacing bit, 9 mm to take off in hardwood.
  // Fly cutter: 18000 RPM x 1 x 0.2 = 3600 mm/min, two 6 mm passes (its flute). The 4-flute: 12000 x 4 x 0.2 =
  // 9600 mm/min, one 11.1 mm pass. With no spindle power the 4-flute is faster, though smaller.
  // At 2.2 kW: the fly cutter at 18000 has 2200 x 0.75 x 0.7 = 1155 W, 1155 x 60000 / (3600 x 49.2125 x 80) =
  // 4.89 mm a pass (two); the 4-flute at 12000 has 770 W, 770 x 60000 / (9600 x 31.75 x 80) = 1.89 mm (five): the
  // fly cutter is faster.
  const lib = N.normalizeTools([
    { id: 13, toolId: 13, name: '2" fly cutter', type: 'surfacing', diameter: 49.2125, metadata: { flutes: 1 }, dimensions: { flute_length: 6 } },
    { id: 14, toolId: 14, name: '1-1/4" 4-flute', type: 'surfacing', diameter: 31.75, metadata: { flutes: 4 }, dimensions: { flute_length: 12.7 } },
    ...LIBRARY.filter((t) => t.id === 1 || t.id === 7), // the 1/4" end mill and the V-bit
  ]);
  const a = ring(), job = { ...jobOf(a, { pad: 4, plug: { thickness: 10, material: 'hardwood' }, standing: 9 }), finish: 'balanced' };
  const secs = (limits, id) => { const q = N.planInlay(a, lib, { ...job, toolOverride: { surface: id } }, 'surface', limits); N.toolpaths(q); return N.runTime(q, { maxRapid: 5000 }); };
  for (const [limits, want] of [[{ maxFeed: 15000 }, 14], [{ maxFeed: 15000, spindleKw: 2.2 }, 13]]) {
    const op = N.planInlay(a, lib, job, 'surface', limits).ops[0];
    assert.equal(op.tool.id, want, JSON.stringify(limits));
    const other = want === 13 ? 14 : 13;
    assert.ok(secs(limits, want) < secs(limits, other) * 0.95, `${secs(limits, want)} vs ${secs(limits, other)}`);
  }
  const fly = N.planInlay(a, lib, { ...job, toolOverride: { surface: 13 } }, 'surface', { maxFeed: 15000, spindleKw: 2.2 }).ops[0].feeds;
  assert.equal(fly.feed, 3600);
  assert.ok(Math.abs(fly.stepdown - 4.890) < 0.001, `${fly.stepdown}`);
  // A bit picked by hand is kept
  assert.equal(N.planInlay(a, lib, { ...job, toolOverride: { surface: 13 } }, 'surface', { maxFeed: 15000 }).ops[0].tool.id, 13);
});

test('inlay: the third program surfaces the plugs flush with the pocket board, with Z zero on the board', () => {
  const a = ring(), job = jobOf(a, { pad: 4, plug: { thickness: 10 } });
  const p = N.planInlay(a, tools, job, 'surface');
  // Not measured: it says where it starts and asks for the plugs' height
  assert.deepEqual(p.warnings.map((w) => w.kind), ['standing']);
  assert.equal(p.ops.length, 1);
  // Its wood is the plug board's; a surfacing bit faces it, no finishing pass round the walls (they're in waste)
  assert.equal(N.planInlay(a, tools, jobOf(a, { plug: { thickness: 10, material: 'softwood' } }), 'surface').job.material, 'softwood');
  assert.equal(p.ops[0].tool.kind, 'surfacing');
  assert.ok(p.ops[0].noWalls);
  // Measured: from the board's surface up that much, no warning
  const m = N.planInlay(a, tools, jobOf(a, { pad: 4, plug: { thickness: 10 }, standing: 9 }), 'surface');
  assert.deepEqual(m.warnings, []);
  assert.ok(Math.abs(m.ops[0].zTop - 15) < 1e-9, `${m.ops[0].zTop}`);
  const op = p.ops[0];
  // The plug stands the surface gap (1) and its backing (10 - (2.8 + 1) = 6.2) above the board (6): 13.2 in all
  assert.equal(op.label, 'Surface the top');
  assert.ok(Math.abs(op.zTop - 13.2) < 1e-9 && Math.abs(op.zBottom - 6) < 1e-9, `${op.zTop} .. ${op.zBottom}`);
  assert.ok(Math.abs(p.stock.thickness - 13.2) < 1e-9 && Math.abs(p.zero.z - 6) < 1e-9, 'Z zero is the pocket board surface');
  assert.equal(p.job.zero.z, 'surface');
  // The same XY zero as the pocket program: the pocket's stock corner
  const pocket = N.planInlay(a, tools, job, 'pocket');
  assert.ok(Math.abs(p.stock.minX - pocket.stock.minX) < 1e-9 && Math.abs(p.stock.minY - pocket.stock.minY) < 1e-9 && Math.abs(p.zero.x - pocket.zero.x) < 1e-9);
  // Run it: round the plugs the top comes down to the board, elsewhere nothing is touched
  const t = N.toolpaths(p);
  const { hm } = N.simulate(t, 0.2);
  const at = (x, y) => hm.h[Math.round((y - hm.y0) / hm.cell) * hm.nx + Math.round((x - hm.x0) / hm.cell)];
  const cx = a.size[0] / 2, cy = a.size[1] / 2;
  assert.ok(Math.abs(at(cx + 14, cy) - 6) < 0.05, `on a plug: ${at(cx + 14, cy)}`);
  assert.ok(Math.abs(at(-4, -4) - 13.2) < 1e-6, 'the stock corner is not cut');
  // The program: Z from the board surface (0) up to the plugs' top; the header says where zero is
  const gc = N.gcode(t, { name: 'surface' });
  assert.ok(/pocket board's surface/.test(gc), 'the header');
  const zs = [...gc.matchAll(/Z(-?[\d.]+)/g)].map((m) => +m[1]);
  assert.ok(Math.min(...zs) >= -1e-9 && zs.includes(0), `lowest Z ${Math.min(...zs)}`);
  assert.equal(N.simulate(t, 0.3).collisions.length, 0);
});

test('inlay: nothing to surface when nothing stands above the board', () => {
  const a = ring();
  const p = N.planInlay(a, tools, jobOf(a, { extra: 0, plug: { thickness: 2.8 } }), 'surface');
  assert.equal(p.ops.length, 0);
  assert.ok(p.warnings.some((w) => /nothing to surface/i.test(w.text)), p.warnings.map((w) => w.text).join('|'));
});

test('inlay: a 30 degree V-bit is picked when asked for and it reaches the depth', () => {
  const lib = N.normalizeTools([...LIBRARY, { id: 30, toolId: 30, name: '30° V-bit', type: 'v-bit', diameter: 6.35, dimensions: { flute_length: 12, taper_angle: 15 } }]);
  const a = ring();
  // 0.25" deep: a 60° 12.7 mm bit reaches it, the 30° 6.35 mm bit does too; the preferred angle decides
  const p30 = N.planInlay(a, lib, jobOf(a, { depth: 6.35, angle: 30 }), 'pocket');
  assert.equal(p30.ops[1].tool.id, 30);
  assert.equal(Math.round(p30.ops[1].tool.angle), 30);
  const p60 = N.planInlay(a, lib, jobOf(a, { depth: 6.35, angle: 60 }), 'pocket');
  assert.equal(p60.ops[1].tool.id, 7);
  // The thin-stroke limit (2 d tan(half angle)) is far smaller with the 30° bit: the same stripe is kept
  const stripe = analyse([lwpoly('A', [[0, 0], [30, 0], [30, 4], [0, 4]], true)]);
  assert.ok(N.planInlay(stripe, lib, jobOf(stripe, { depth: 6.35, angle: 30, plug: { thickness: 15 } }), 'pocket').ops.length > 0, '4 mm stroke at 6.35 deep, 30 deg');
  assert.ok(N.planInlay(stripe, lib, jobOf(stripe, { depth: 6.35, angle: 60, plug: { thickness: 15 } }), 'pocket').warnings.some((w) => w.kind === 'thin'), '60 deg drops it');
});

test('inlay: a tool picked for a step is used for the same step in every program (one V-bit for pocket, plug and surface)', () => {
  const lib = N.normalizeTools([...LIBRARY, { id: 30, toolId: 30, name: '30° V-bit', type: 'v-bit', diameter: 6.35, dimensions: { flute_length: 12, taper_angle: 15 } }]);
  const a = ring();
  const auto = jobOf(a), picked = { ...jobOf(a), toolOverride: { vbit: 30 } };
  // Without a pick both programs use the same V-bit (the 60 degree one)
  assert.equal(N.planInlay(a, lib, auto, 'pocket').ops[1].tool.id, 7);
  assert.equal(N.planInlay(a, lib, auto, 'plug').ops[1].tool.id, 7);
  // Picking the 30 degree bit changes both, and the walls are cut for it: the pocket floor is wider (a steeper wall)
  const pocket = N.planInlay(a, lib, picked, 'pocket'), plug = N.planInlay(a, lib, picked, 'plug'), surface = N.planInlay(a, lib, picked, 'surface');
  assert.equal(pocket.ops[1].tool.id, 30);
  assert.equal(plug.ops[1].tool.id, 30);
  const k30 = Math.tan(Math.PI / 12);
  assert.ok(Math.abs(pocket.inlay.k - k30) < 1e-9 && Math.abs(plug.inlay.k - k30) < 1e-9 && Math.abs(surface.inlay.k - k30) < 1e-9, 'the geometry follows the bit, in all three');
  assert.ok(N.clip.area(pocket.inlay.shapes.F) > N.clip.area(N.planInlay(a, lib, auto, 'pocket').inlay.shapes.F), 'a steeper wall leaves a bigger floor');
  // The end mill picked for the clearing step too
  const clear = { ...jobOf(a), toolOverride: { clear: 3 } };
  assert.equal(N.planInlay(a, lib, clear, 'pocket').ops[0].tool.id, 3);
  assert.equal(N.planInlay(a, lib, clear, 'plug').ops[0].tool.id, 3);
  // A bit that cannot make the wall is used as picked, and the plan says so
  const tiny = { ...jobOf(a, { depth: 6.35 }), toolOverride: { vbit: 30 } };
  assert.ok(!N.planInlay(a, lib, tiny, 'pocket').warnings.some((w) => /can't make/.test(w.text)), 'the 30 degree bit reaches 6.35');
  const wide = N.normalizeTools([...LIBRARY, { id: 90, toolId: 90, name: '90° V-bit', type: 'v-bit', diameter: 6.35, dimensions: { flute_length: 12, taper_angle: 45 } }]);
  const big = analyse([lwpoly('A', [[0, 0], [60, 0], [60, 40], [0, 40]], true)]); // room for a 6.35 deep floor
  const bad = { ...jobOf(big, { depth: 6.35 }), toolOverride: { vbit: 90 } };
  for (const part of ['pocket', 'plug']) {
    const p = N.planInlay(big, wide, bad, part);
    assert.equal(p.ops[1].tool.id, 90, part);
    assert.ok(p.warnings.some((w) => /can't make/.test(w.text)), `${part}: ${p.warnings.map((w) => w.text).join('|')}`);
  }
});

test('inlay: a laser module or a pin in the Tool Library is never picked as an end mill', () => {
  const lib = N.normalizeTools([...LIBRARY.filter((t) => t.type !== 'flat'),
    { id: 40, toolId: 40, name: '60W Laser · LaserTree', type: 'flat', diameter: 0.1524 },       // no flute length: it "reaches" everything
    { id: 41, toolId: 41, name: '1/4" Steel Pin', type: 'flat', diameter: 6.35, dimensions: { flute_length: 0.5 } },
    { id: 42, toolId: 42, name: '1/8" End Mill', type: 'flat', diameter: 3.175, dimensions: { flute_length: 12 } }]);
  const a = ring();
  for (const part of ['pocket', 'plug', 'surface']) {
    const p = N.planInlay(a, lib, jobOf(a), part);
    const clear = p.ops.find((o) => o.kind === 'pocket');
    // (Surface takes the library's surfacing bit)
    if (part === 'surface') assert.ok(clear.tool.kind === 'surfacing', `${part}: ${clear.tool.name}`);
    else assert.equal(clear.tool.id, 42, `${part}: ${clear.tool.name}`);
  }
});

test('inlay: the cut-out is on the V-bit\'s path, so the plug mates into the pocket with no trimming (and the lip does not move it)', () => {
  const a = ring();
  for (const pad of [0, 6, 12]) {
    const plan = N.planInlay(a, tools, jobOf(a, { cutout: 'free', pad }), 'plug');
    // The cut-out's outline is the plug's foot (the V-bit's path), whatever the lip
    const foot = plan.ops[1].loops.filter((l) => N.clip.loopArea(l) !== 0); // the V-bit's path, reversed
    const cutArea = N.clip.area(plan.ops[2].region), footOuter = N.clip.area(N.clip.regions(plan.inlay.shapes.B).map((r) => r[0]));
    assert.ok(Math.abs(cutArea - footOuter) / footOuter < 1e-3, `pad ${pad}: cut-out ${cutArea} vs foot ${footOuter}`);
    assert.ok(foot.length > 0);
    // Run it: just outside the foot the stock is cut through; just inside it the plug stands on its backing
    const p = N.toolpaths(plan);
    const { hm } = N.simulate(p, 0.1);
    const B = N.clip.bounds(plan.inlay.shapes.B), R = (B.maxX - B.minX) / 2, cx = (B.minX + B.maxX) / 2, cy = (B.minY + B.maxY) / 2;
    const at = (r, ang) => hm.h[Math.round((cy + r * Math.sin(ang) - hm.y0) / hm.cell) * hm.nx + Math.round((cx + r * Math.cos(ang) - hm.x0) / hm.cell)];
    for (const ang of [0.4, 1.9, 3.5, 5.0]) { // away from the tabs (none here: free) and the counter
      assert.ok(at(R + 0.6, ang) < 0.05, `pad ${pad}: outside the foot ${at(R + 0.6, ang)}`);
      assert.ok(at(R - 0.6, ang) > 6 - 2.8 - 0.05, `pad ${pad}: inside the foot ${at(R - 0.6, ang)}`);
    }
  }
  // Not cut out, the lip stays
  const off = N.planInlay(a, tools, jobOf(a, { cutout: 'off', pad: 6 }), 'plug');
  assert.ok(!off.ops.some((o) => o.kind === 'cutout'));
});

test('inlay: a wider lip is suggested when it lets a bigger end mill clear around the plug faster, and taking it does that', () => {
  const a = analyse([circle('A', 60, 60, 55), circle('A', 60, 60, 20)]);
  const job = (pad) => ({ ...N.defaultJob(a, 6), inlay: { pad } });
  const narrow = N.planInlay(a, tools, job(6), 'plug');
  assert.equal(narrow.ops.find((o) => o.role === 'clear').tool.name, '1/8" Flat End Mill');
  const tip = narrow.warnings.find((w) => w.kind === 'lip');
  assert.ok(tip && tip.pad === 7 && /1\/4" Flat End Mill/.test(tip.text), tip?.text);
  // Taken: the 1/4" bit clears, in well under the time, and nothing more is suggested
  const wide = N.planInlay(a, tools, job(tip.pad), 'plug');
  assert.equal(wide.ops.find((o) => o.role === 'clear').tool.name, '1/4" Flat End Mill');
  assert.ok(!wide.warnings.some((w) => w.kind === 'lip'));
  const secs = (p) => { const t = N.toolpaths(p); N.runTime(t); return t.ops.find((o) => o.role === 'clear').seconds; };
  assert.ok(secs(wide) < secs(narrow) * 0.5, `${secs(wide)} vs ${secs(narrow)}`);
  // A picked clearing bit is the user's: no tip then
  const picked = N.planInlay(a, tools, { ...job(6), toolOverride: { clear: tools.find((t) => t.name === '1/8" Flat End Mill').id } }, 'plug');
  assert.ok(!picked.warnings.some((w) => w.kind === 'lip'));
  // Blank (auto, the default): the plan takes the wider lip itself and says so; the pocket is as it was
  const auto = N.planInlay(a, tools, job(null), 'plug');
  assert.equal(auto.inlay.pad, 7);
  assert.equal(auto.ops.find((o) => o.role === 'clear').tool.name, '1/4" Flat End Mill');
  assert.ok(auto.warnings.some((w) => w.kind === 'lipauto' && /7 mm/.test(w.text)) && !auto.warnings.some((w) => w.kind === 'lip'));
  assert.deepEqual(N.planInlay(a, tools, job(null), 'pocket').ops.map((o) => o.id), N.planInlay(a, tools, job(6), 'pocket').ops.map((o) => o.id));
  // Where no wider lip pays (a small ring), blank is the 6 mm lip
  const small = ring(), sp = N.planInlay(small, tools, { ...N.defaultJob(small, 6), inlay: {} }, 'plug');
  assert.ok(!sp.warnings.some((w) => w.kind === 'lipauto') ? sp.inlay.pad === 6 : sp.inlay.pad > 6, `${sp.inlay.pad}`);
});

test('inlay: the plug\'s waste (the cleared floor and the cut-out) is cut with Fast settings and no finishing pass; the pocket is not', () => {
  const a = ring();
  const plug = N.planInlay(a, tools, jobOf(a, { cutout: 'free' }), 'plug'), pocket = N.planInlay(a, tools, jobOf(a), 'pocket');
  const fast = (o) => N.feeds(o.tool, plug.job.material, 'fast', {}).feed;
  for (const o of plug.ops.filter((x) => x.role === 'clear' || x.role === 'cutout')) {
    assert.ok(o.rough, o.id);
    assert.equal(o.feeds.feed, fast(o), o.id);
  }
  const pc = pocket.ops.find((o) => o.role === 'clear');
  assert.ok(!pc.rough);
  assert.equal(pc.feeds.feed, N.feeds(pc.tool, pocket.job.material, pocket.job.finish, {}).feed);
  // No finishing pass, and Fast's feeds and steps: quicker than the same ops at Balanced with their finishing pass
  const secsOf = (p) => { const t = N.toolpaths(p); N.runTime(t); return Object.fromEntries(t.ops.map((o) => [o.role, o.seconds])); };
  const rough = secsOf(plug);
  const balanced = secsOf({ ...plug, ops: plug.ops.map((o) => ({ ...o, rough: false, feeds: N.feeds(o.tool, plug.job.material, 'balanced', {}) })) });
  assert.ok(rough.clear < balanced.clear, `clear ${rough.clear} vs ${balanced.clear}`);
  assert.ok(rough.cutout < balanced.cutout, `cut-out ${rough.cutout} vs ${balanced.cutout}`);
});

test('inlay: two end mills: a big one for the bulk and the small one for what it leaves, on with a tool changer (auto), and the plug still seats', () => {
  // A plug in a frame: its background is a big area with a 4 mm gap between two blocks only the 1/8" bit enters
  const a = analyse([lwpoly('A', [[0, 0], [100, 0], [100, 60], [0, 60]], true), lwpoly('A', [[6, 6], [94, 6], [94, 54], [6, 54]], true),
    lwpoly('A', [[20, 20], [45, 20], [45, 40], [20, 40]], true), lwpoly('A', [[49, 20], [74, 20], [74, 40], [49, 40]], true)]);
  const plan = (twoBits, limits = {}) => N.planInlay(a, tools, jobOf(a, { twoBits }), 'plug', limits);
  const roles = (p) => p.ops.map((o) => `${o.role}:${o.tool.name}`);
  // Auto: on only with a tool changer; without one it's offered (it saves 3 min or more)
  const one = plan('auto');
  assert.deepEqual(roles(one).slice(0, 2), ['clear:1/8" Flat End Mill', 'vbit:60° V-bit']);
  assert.ok(one.warnings.some((w) => w.kind === 'twobits'));
  const atc = plan('auto', { atc: true });
  assert.deepEqual(roles(atc).slice(0, 3), ['clear:1/4" Flat End Mill', 'cleanup:1/8" Flat End Mill', 'vbit:60° V-bit']);
  assert.deepEqual(roles(plan('on')), roles(atc), 'Yes: without a tool changer too');
  assert.equal(roles(plan('off', { atc: true }))[0], 'clear:1/8" Flat End Mill', 'No: one end mill even with one');
  assert.ok(!plan('off').warnings.some((w) => w.kind === 'twobits'), 'No: not offered either');
  // The small bit clears only near what the big one leaves (the gap), and it is faster with the change
  const cleanup = atc.ops.find((o) => o.role === 'cleanup');
  assert.ok(N.clip.area(cleanup.region) < N.clip.area(atc.ops[0].region) * 0.6, 'the small bit works the gap and the corners, not the background');
  const secs = (p) => N.runTime(N.toolpaths(p));
  assert.ok(secs(atc) < secs(plan('off')) * 0.8, `${secs(atc)} vs ${secs(plan('off'))}`);
  // Everything the single bit cleared is cleared: the plug seats
  const r = fit(a, 0.1, jobOf(a, { twoBits: 'on' }));
  assert.ok(r.worst <= 0.2, `worst overlap ${r.worst.toFixed(3)} mm`);
  assert.equal(r.over, 0);
  // A picked tool for either step is used for that step in every program
  const t = tools.find((x) => x.name === '1/8" Flat End Mill');
  const picked = N.planInlay(a, tools, { ...jobOf(a, { twoBits: 'on' }), toolOverride: { clear: t.id } }, 'plug');
  assert.equal(picked.ops[0].tool.id, t.id);
});

test('inlay: the pocket floor: where only a small end mill fits, the V-bit\'s rings clear it if that is faster, and the plug seats', () => {
  // A big floor with a narrow spur: the 1/4" takes the floor, the V-bit the spur (not the 1/8" everywhere)
  const spur = analyse([lwpoly('A', [[0, 0], [70, 0], [70, 50], [40, 50], [40, 90], [32, 90], [32, 50], [0, 50]], true)]);
  const p = N.planInlay(spur, tools, jobOf(spur), 'pocket');
  assert.deepEqual(p.ops.map((o) => `${o.kind}:${o.tool.name}`).slice(0, 3), ['pocket:1/4" Flat End Mill', 'inlayv:60° V-bit', 'inlayrest:60° V-bit']);
  const eighth = tools.find((t) => t.name === '1/8" Flat End Mill').id;
  const secs = (job) => N.runTime(N.toolpaths(N.planInlay(spur, tools, job, 'pocket')));
  assert.ok(secs(jobOf(spur)) < secs({ ...jobOf(spur), toolOverride: { clear: eighth } }) * 0.8);
  const r = fit(spur, 0.1);
  assert.ok(r.worst <= 0.2 && r.over === 0, `worst overlap ${r.worst.toFixed(3)} mm`);
  // A frame 8 mm wide, 5 mm deep: its 2.2 mm floor fits no end mill but in its corners. Whatever is chosen is no
  // slower than the 1/8" picked; with no end mill that fits at all, the V-bit alone clears it (no warning)
  const frame = analyse([lwpoly('A', [[0, 0], [90, 0], [90, 50], [0, 50]], true), lwpoly('A', [[8, 8], [82, 8], [82, 42], [8, 42]], true)]);
  const fj = jobOf(frame, { depth: 5, pocket: { thickness: 12 }, plug: { thickness: 12 } });
  assert.ok(secs(fj) <= secs({ ...fj, toolOverride: { clear: eighth } }) + 1);
  const big = N.normalizeTools(LIBRARY.filter((t) => t.type !== 'flat' || t.diameter > 6));
  const f = N.planInlay(frame, big, fj, 'pocket');
  assert.deepEqual(f.ops.map((o) => o.kind).slice(0, 2), ['inlayv', 'inlayrest'], f.ops.map((o) => o.kind).join());
  assert.ok(!f.ops.some((o) => o.kind === 'pocket'));
  assert.ok(/all of the floor|in rings/.test(f.ops[1].detail), f.ops[1].detail);
  assert.deepEqual(f.warnings.filter((w) => !/^lip/.test(w.kind) && w.kind !== 'notool'), []);
  // (a 0.05 mm grid: on a 0.1 one, steep walls read up to 0.2 mm off)
  const rf = fit(frame, 0.05, fj, big);
  assert.ok(rf.worst <= 0.15, `worst overlap ${rf.worst.toFixed(3)} mm`);
});

test('inlay: square corners stay square: the V-bit climbs into each, the plug\'s corners match, it seats; curves get none', () => {
  const a = analyse([lwpoly('A', [[0, 0], [40, 0], [40, 30], [0, 30]], true)]);
  const job = jobOf(a);
  const { pocket, plug } = parts(a, job);
  const v = pocket.ops.find((o) => o.kind === 'inlayv');
  assert.equal(v.corners.length, 4);
  // Each climb ends on the drawing's corner, at the surface
  const k = pocket.inlay.k, T = 6;
  for (const w of v.corners) {
    const [x, y, z] = w[w.length - 1];
    assert.ok(Math.abs(z - T) < 1e-6 && [[0, 0], [40, 0], [40, 30], [0, 30]].some(([cx, cy]) => Math.hypot(x - cx, y - cy) < 0.01), `ends at ${x}, ${y}, ${z}`);
  }
  // The cut, simulated: 0.4 mm in from both edges of a corner the pocket is a V that deep (0.4 / k), not uncut;
  // the plug (mirrored: its own stock, the corner at x = 40) is cut to its wall there, d - g less that
  const depthAt = (plan, x, y) => {
    const hm = N.simulate(N.toolpaths(plan), 0.05).hm;
    const i = Math.round((x - hm.x0) / hm.cell), j = Math.round((y - hm.y0) / hm.cell);
    return hm.top - hm.h[j * hm.nx + i];
  };
  const want = 0.4 / k;
  const dp = depthAt(pocket, 0.4, 0.4), dl = depthAt(plug, 39.6, 0.4);
  assert.ok(Math.abs(dp - want) < 0.12, `pocket ${dp.toFixed(3)} vs ${want.toFixed(3)}`);
  assert.ok(Math.abs(dl - (plug.inlay.db - want)) < 0.12, `plug ${dl.toFixed(3)} vs ${(plug.inlay.db - want).toFixed(3)}`);
  const r = fit(a, 0.1, job);
  assert.ok(r.worst <= 0.15, `worst overlap ${r.worst.toFixed(3)} mm`);
  assert.equal(r.over, 0);
  // A ring's facets are no corners
  assert.equal(parts(ring()).pocket.ops.find((o) => o.kind === 'inlayv').corners.length, 0);
});

// By width (a V-carve): a 2 mm stripe (narrower than the V at 3 mm deep) beside a 20 mm square
const stripe = () => analyse([lwpoly('A', [[0, 0], [20, 0], [20, 20], [0, 20]], true), lwpoly('A', [[25, 0], [55, 0], [55, 2], [25, 2]], true)]);
const wide = (a, inlay = {}) => jobOf(a, { depthBy: 'width', maxDepth: 3, ...inlay });

test('inlay by width: a stripe too narrow for the depth is V-carved down its middle (1 mm half-width: 1/k deep) and kept, and the plug seats', () => {
  const a = stripe();
  // Fixed: the stripe is left out, with a warning
  assert.ok(parts(a).pocket.warnings.some((w) => w.kind === 'thin'));
  const job = wide(a), { pocket, plug } = parts(a, job);
  assert.deepEqual([...pocket.warnings, ...plug.warnings].filter((w) => w.kind !== 'lip'), []);
  const c = pocket.ops.find((o) => o.kind === 'inlaycentre');
  assert.ok(c, 'a centre-line pass');
  const k = pocket.inlay.k, T = 6;
  // Down the stripe's middle (y = 1), 1/k deep, as long as the stripe less its ends' climbs
  const mid = c.loops.flat().filter(([, y, z]) => Math.abs(y - 1) < 0.02 && Math.abs(T - z - (1 - 0.01) / k) < 0.02);
  assert.ok(Math.min(...mid.map((q) => q[0])) < 27 && Math.max(...mid.map((q) => q[0])) > 53, JSON.stringify(mid));
  // Up into the stripe's four corners, to the surface
  for (const [cx, cy] of [[25, 0], [55, 0], [55, 2], [25, 2]]) assert.ok(c.loops.flat().some(([x, y, z]) => Math.hypot(x - cx, y - cy) < 0.15 && T - z < 0.15), `corner ${cx}, ${cy}`);
  // The plug keeps the stripe: its foot covers it
  assert.ok(N.clip.area(plug.inlay.shapes.B) > 400 + 60 - 10);
  const r = fit(a, 0.05, job);
  assert.ok(r.worst <= 0.15, `worst overlap ${r.worst.toFixed(3)} mm`);
  assert.equal(r.over, 0);
  // Without the centre lines the stripe's wood stands where the plug's ridge goes
  const noCentre = (p) => ({ ...p, ops: p.ops.filter((o) => o.kind !== 'inlaycentre') });
  const hm = N.simulate(N.toolpaths(noCentre(pocket)), 0.1).hm;
  const i = Math.round((40 - hm.x0) / hm.cell), j = Math.round((1 - hm.y0) / hm.cell);
  assert.ok(hm.top - hm.h[j * hm.nx + i] < 0.01, 'uncut without them');
});

test('inlay by width: all narrow, no end mill, no deeper than the widest place needs; the max comes from the boards, the bit and the setting', () => {
  const a = analyse([lwpoly('A', [[0, 0], [40, 0], [40, 4], [0, 4]], true)]);
  const p = N.planInlay(a, tools, wide(a, { maxDepth: 10 }), 'pocket');
  assert.deepEqual(p.ops.map((o) => o.kind), ['inlaycentre']);
  assert.ok(Math.abs(p.inlay.d - 2 / p.inlay.k) < 0.02, `deepest ${p.inlay.d}: the 4 mm strip's half-width / k`);
  // Blank max: a third of the pocket board; not the plug board's (typed between the two cuts, it would plan the plug
  // for another pocket)
  const j = (inlay) => N.depthPlan(N.inlayRegion(ring()), N.inlayOf({ inlay: { depthBy: 'width', ...inlay } }), tools);
  assert.ok(Math.abs(j({}).dmax - 19 / 3) < 1e-9);
  assert.ok(Math.abs(j({ plug: { thickness: 9 } }).dmax - 19 / 3) < 1e-9);
  assert.ok(Math.abs(j({ pocket: { thickness: 12 } }).dmax - 4) < 1e-9);
  assert.equal(j({ maxDepth: 2 }).dmax, 2);
  // No deeper than the V-bit reaches (the 1/2" 60 degree: 6.35 / tan 30)
  const reach = j({ maxDepth: 50, pocket: { thickness: 200 } });
  assert.ok(reach.dmax < 12 && Math.abs(reach.dmax - Math.min(reach.tool.diameter / 2 / reach.k, reach.tool.fluteLength || Infinity)) < 1e-9, `${reach.dmax}`);
});

test('inlay by width: a deep blank max does not rule out the V angle asked when the drawing is narrow (review 8)', () => {
  // A 60 degree 1/4" reaches 5.5 mm, under the blank max (a third of a 19 mm board, 6.33 mm); a 4 mm strip needs
  // 3.5 mm of it. Asking 60 used to give the 90 degree 1/2" (it alone reached the max).
  const lib = N.normalizeTools([
    { id: 1, toolId: 1, toolNumber: 1, name: '1/4" Flat End Mill', type: 'flat', diameter: 6.35, dimensions: { flute_length: 25 } },
    { id: 7, toolId: 7, toolNumber: 2, name: '60° V 1/4', type: 'v-bit', diameter: 6.35, dimensions: { taper_angle: 30 } },
    { id: 8, toolId: 8, toolNumber: 3, name: '90° V 1/2', type: 'v-bit', diameter: 12.7, dimensions: { taper_angle: 45 } },
  ]);
  const strip = analyse([lwpoly('A', [[0, 0], [40, 0], [40, 4], [0, 4]], true)]);
  const square = analyse([lwpoly('A', [[0, 0], [40, 0], [40, 40], [0, 40]], true)]);
  const vbitOf = (a, angle, part) => N.planInlay(a, lib, jobOf(a, { depthBy: 'width', angle, pocket: { thickness: 19 }, plug: { thickness: 19 } }), part);
  for (const part of ['pocket', 'plug']) {
    const p60 = vbitOf(strip, 60, part), p90 = vbitOf(strip, 90, part);
    assert.equal(p60.ops.find((o) => o.role === 'vbit').tool.angle, 60, part);
    assert.equal(p90.ops.find((o) => o.role === 'vbit').tool.angle, 90, part);
    assert.ok(Math.abs(p60.inlay.d - 2 / Math.tan(Math.PI / 6)) < 0.02, `${part} deepest ${p60.inlay.d}`);
    assert.deepEqual(p60.warnings.filter((w) => /V-bit|V 1\//.test(w.text)), [], part);
  }
  // Wide enough to need the whole max, which only the 90 degree reaches: by width the 60 asked still cuts it, as deep
  // as it reaches (6.35 / 2 / tan 30 = 5.5 mm), and an end mill clears the floor
  const sq = vbitOf(square, 60, 'pocket');
  assert.equal(sq.ops.find((o) => o.role === 'vbit').tool.angle, 60);
  assert.ok(Math.abs(sq.inlay.d - 3.175 / Math.tan(Math.PI / 6)) < 0.01, `${sq.inlay.d}`);
  assert.ok(sq.ops.some((o) => o.role !== 'vbit' && o.tool?.kind !== 'vbit'), sq.ops.map((o) => o.kind).join());
  // Fixed depth: the bit must reach it, so the 90 degree
  const fx = N.planInlay(square, lib, jobOf(square, { depthBy: 'fixed', depth: 6, angle: 60, pocket: { thickness: 19 }, plug: { thickness: 19 } }), 'pocket');
  assert.equal(fx.ops.find((o) => o.role === 'vbit').tool.angle, 90);
});

test('inlay by width: the pocket and the mirrored plug get the same V-bit and depth (review of review 8)', () => {
  // A slanted strip about as wide as the 60 degree 1/4" bit: measured on the mirrored loops, the offsets' rounding
  // tipped the plug to the other bit
  const lib = N.normalizeTools([
    { id: 1, toolId: 1, toolNumber: 1, name: '1/4" Flat End Mill', type: 'flat', diameter: 6.35, dimensions: { flute_length: 25 } },
    { id: 7, toolId: 7, toolNumber: 2, name: '60° V 1/4', type: 'v-bit', diameter: 6.35, dimensions: { taper_angle: 30 } },
    { id: 8, toolId: 8, toolNumber: 3, name: '90° V 1/2', type: 'v-bit', diameter: 12.7, dimensions: { taper_angle: 45 } },
  ]);
  const c = Math.cos(30.14 * Math.PI / 180), s = Math.sin(30.14 * Math.PI / 180), wd = 6.3476;
  const P = [[0, 0], [50, 0], [47, wd], [3.3, wd]].map(([x, y]) => [20 + x * c - y * s, 20 + x * s + y * c]);
  const a = analyse([lwpoly('A', P, true)]);
  for (const angle of [60, 90]) {
    const job = jobOf(a, { depthBy: 'width', angle, pocket: { thickness: 19 }, plug: { thickness: 19 } });
    const pk = N.planInlay(a, lib, job, 'pocket'), pl = N.planInlay(a, lib, job, 'plug');
    const vb = (p) => p.ops.find((o) => o.role === 'vbit').tool.id;
    assert.equal(vb(pk), vb(pl), `${angle}`);
    assert.equal(pk.inlay.d, pl.inlay.d, `${angle}`);
  }
});

test('inlay by width: an outline (a 6 mm band) carves much faster than at a fixed depth, with no end mill', () => {
  const a = analyse([lwpoly('A', [[0, 0], [80, 0], [80, 40], [0, 40]], true), lwpoly('A', [[6, 6], [74, 6], [74, 34], [6, 34]], true)]);
  const secs = (job) => N.runTime(N.toolpaths(N.planInlay(a, tools, job, 'pocket')), { maxRapid: 5000 });
  // (boards thick enough for it; the band's corners are wider than its sides, so they reach the 5 mm max)
  const boards = { pocket: { thickness: 12 }, plug: { thickness: 12 } };
  const wj = wide(a, { maxDepth: 5, ...boards });
  const byWidth = N.planInlay(a, tools, wj, 'pocket');
  assert.deepEqual(byWidth.warnings, []);
  assert.ok(!byWidth.ops.some((o) => o.kind === 'pocket'), byWidth.ops.map((o) => o.kind).join());
  const w = secs(wj), f = secs(jobOf(a, boards));
  assert.ok(w < f / 2, `by width ${Math.round(w)} s, fixed ${Math.round(f)} s`);
  const r = fit(a, 0.1, wj);
  assert.ok(r.worst <= 0.15, `worst overlap ${r.worst.toFixed(3)} mm`);
});


// From the independent review (2026-12-16)
test('review: no fast move goes into the plug when the clearing links between rings are blocked by letters', () => {
  // The el fixture: the plug's background round it is cleared in several levels, and links between rings are
  // blocked by the plug (lifting only 1 mm over the last level, 3 fast moves went into it)
  const a = N.analyze2d(N.readDxf(readFileSync(new URL('./fixtures/el.dxf', import.meta.url), 'utf8')).shapes);
  for (const inlay of [{}, { depthBy: 'fixed' }]) for (const part of ['pocket', 'plug']) {
    const p = N.toolpaths(N.planInlay(a, tools, { ...N.defaultJob(a, 19), inlay }, part));
    assert.equal(N.simulate(p, 0.25).collisions.length, 0, `${JSON.stringify(inlay)} ${part}`);
  }
});

test('review: an end mill picked in Operations is planned with: the V-bit takes what it leaves, and the plug seats', () => {
  const a = ell(), quarter = tools.find((t) => t.name === '1/4" Flat End Mill').id;
  const job = { ...jobOf(a), toolOverride: { clear: quarter } };
  for (const part of ['pocket', 'plug']) assert.equal(N.planInlay(a, tools, job, part).ops.find((o) => o.role === 'clear').tool.id, quarter);
  // (a 0.05 mm grid: the steep walls' height is good to about a cell's run, 0.09 mm here)
  const r = fit(a, 0.05, job);
  assert.ok(r.worst <= 0.15, `worst overlap ${r.worst.toFixed(3)} mm`);
  assert.equal(r.over, 0);
});

test('review: an operation switched off in one part stays on in the other, even with the same id', () => {
  const a = ring(), job = jobOf(a, { pocket: { thickness: 6 }, plug: { thickness: 6 } });
  const pocket = N.planInlay(a, tools, job, 'pocket'), id = pocket.ops[0].id;
  const off = { ...job, disabled: { [`pocket:${id}`]: true } };
  assert.equal(N.planInlay(a, tools, off, 'pocket').ops[0].enabled, false);
  assert.ok(N.planInlay(a, tools, off, 'plug').ops.every((o) => o.enabled));
});

test('review: the plug\'s V-bit passes go no deeper than the bit\'s cone reaches', () => {
  const lib = N.normalizeTools([...LIBRARY.filter((t) => t.type !== 'v-bit'), { id: 60, toolId: 60, name: '1/4" 60 V-bit', type: 'v-bit', diameter: 6.35, angle: 60, dimensions: { flute_length: 6 } }]);
  const a = stripe(), p = N.planInlay(a, lib, { ...jobOf(a, { depthBy: 'width', pocket: { thickness: 19 }, plug: { thickness: 15 } }) }, 'plug');
  const reach = Math.min(6.35 / 2 / Math.tan(Math.PI / 6), 6);
  for (const o of p.ops.filter((x) => x.role === 'vbit')) assert.ok(15 - o.zBottom <= reach + 1e-6, `${o.kind} ${15 - o.zBottom} > ${reach}`);
});

test('review: deep V passes are cut in steps, and each program says the inlay\'s settings', () => {
  const a = analyse([lwpoly('A', [[0, 0], [80, 0], [80, 40], [0, 40]], true), lwpoly('A', [[6, 6], [74, 6], [74, 34], [6, 34]], true)]);
  const p = N.toolpaths(N.planInlay(a, tools, { ...N.defaultJob(a, 19), inlay: {} }, 'pocket'));
  for (const o of p.ops.filter((x) => x.role === 'vbit')) {
    const levels = new Set(o.moves.filter((m) => !m.rapid).map((m) => Math.round(m.z * 100) / 100));
    if (o.zTop - o.zBottom > o.feeds.stepdown * 1.01) assert.ok(levels.size > 2, `${o.kind}: ${[...levels]}`);
  }
  assert.ok(/\(Inlay: pocket [\d.]+ mm deep at most \(by width\)|\(Inlay: pocket [\d.]+ mm deep at most \[by width\]/.test(N.gcode(p, { name: 'x' })));
});

// From review round 1 (2026-12-17)
const elFixture = () => N.analyze2d(N.readDxf(readFileSync(new URL('./fixtures/el.dxf', import.meta.url), 'utf8')).shapes);

test('round 1: a plug board too thin for the depth is flagged on the pocket too, before the pocket is cut', () => {
  const a = elFixture(), job = { ...N.defaultJob(a, 19), inlay: { plug: { thickness: 6.35 } } };
  const pocket = N.planInlay(a, tools, job, 'pocket'), plug = N.planInlay(a, tools, job, 'plug');
  assert.ok(pocket.warnings.some((w) => w.kind === 'notool' && /plug board/.test(w.text)), pocket.warnings.map((w) => w.text).join(' | '));
  // The plug's clearing goes below its board: the dialog holds Load and Save back for that (an op under the stock)
  assert.ok(plug.ops.some((o) => o.kind !== 'cutout' && o.zBottom < 0));
  assert.ok(plug.warnings.some((w) => w.kind === 'notool'));
  // Only that one: no second note saying it leaves a negative amount behind the plug
  assert.ok(!plug.warnings.some((w) => w.kind === 'thin'), plug.warnings.map((w) => w.text).join(' | '));
});

test('round 1: a glue gap no smaller than the depth is refused with a warning', () => {
  const a = ring();
  const p = N.planInlay(a, tools, jobOf(a, { depth: 3, gap: 3.5 }), 'plug');
  assert.ok(p.warnings.some((w) => w.kind === 'notool' && /glue gap/.test(w.text)));
});

test('round 1: the el fixture (an E\'s narrow arm into its spine, V-bit rings) seats at a fine grid, by width and fixed', () => {
  const a = elFixture();
  for (const inlay of [{}, { depthBy: 'fixed' }]) {
    const r = fit(a, 0.05, { ...N.defaultJob(a, 19), inlay });
    assert.ok(r.worst <= 0.12, `${JSON.stringify(inlay)} worst overlap ${r.worst.toFixed(3)} mm`);
  }
});

test('round 1: Surface covers the plug\'s whole cleared ring', () => {
  const a = analyse([circle('A', 90, 90, 90), circle('A', 90, 90, 60)]);
  const job = { ...N.defaultJob(a, 19), inlay: {} };
  const plug = N.planInlay(a, tools, job, 'plug'), surf = N.planInlay(a, tools, job, 'surface');
  const foot = N.clip.union(N.clip.regions(plug.inlay.shapes.B).map((r) => r[0]));
  // (the plug in its own coordinates is mirrored; the ring round a circle is the same either way)
  const ringArea = N.clip.area(N.clip.offset(foot, plug.inlay.ring));
  assert.ok(N.clip.area(surf.ops[0].region) >= ringArea - 1, `${N.clip.area(surf.ops[0].region)} < ${ringArea}`);
});

// From review round 2 (2026-12-17)
test('round 2: narrow legs meeting a bar at a notch (by width): the pocket is cut deep enough there and the plug seats', () => {
  // The reviewer's worst: up to 0.9 mm short where the floor's spike points into the notch
  for (const [w, lean, leg] of [[6, 9, 5], [4, 9, 4], [3, 6, 3]]) {
    const L = 20 - w / 2, R = 20 + w / 2;
    const a = analyse([lwpoly('A', [[0, 30], [L, 30], [L - lean - leg, 0], [L - lean, 0], [20, 27.5], [R + lean, 0], [R + lean + leg, 0], [R, 30], [40, 30], [40, 42], [0, 42]], true)]);
    const r = fit(a, 0.05, { ...N.defaultJob(a, 19), inlay: {} });
    assert.ok(r.worst <= 0.15, `mouth ${w} lean ${lean} leg ${leg}: worst overlap ${r.worst.toFixed(3)} mm`);
  }
});

test('round 2: a floor over 100 mm across, cleared by the V-bit alone (no end mill fits), is cut to its middle', () => {
  const a = analyse([lwpoly('A', [[0, 0], [110, 0], [110, 110], [0, 110]], true)]);
  const kit = N.normalizeTools(LIBRARY.filter((t) => t.type !== 'flat'));
  const p = N.planInlay(a, kit, jobOf(a, { depth: 3 }), 'pocket');
  const { hm } = N.simulate(N.toolpaths(p), 0.5);
  const mid = hm.h[Math.round((55 - hm.y0) / hm.cell) * hm.nx + Math.round((55 - hm.x0) / hm.cell)] - hm.top;
  assert.ok(mid <= -(3 - 0.2) + 0.05, `the middle stands at ${mid.toFixed(2)} (the plug's face at -2.8)`);
});
