import test from 'node:test';
import assert from 'node:assert/strict';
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
const jobOf = (a, inlay = {}) => ({ ...N.defaultJob(a, 6), inlay });
const parts = (a, job = jobOf(a)) => ({ pocket: N.planInlay(a, tools, job, 'pocket'), plug: N.planInlay(a, tools, job, 'plug') });

test('inlay: each part is a flat clearing and a V-bit pass, with the same V-bit', () => {
  const a = ring(), { pocket, plug } = parts(a);
  assert.deepEqual(pocket.ops.map((o) => o.kind), ['pocket', 'inlayv']);
  assert.deepEqual(plug.ops.map((o) => o.kind), ['pocket', 'inlayv']);
  assert.equal(pocket.ops[1].tool.id, plug.ops[1].tool.id, 'both parts cut the same V angle');
  assert.equal(pocket.ops[1].tool.kind, 'vbit');
  assert.equal(pocket.warnings.length + plug.warnings.length, 0);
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
  assert.equal(r.warnings.length, 0);
  // Over the pocket floor the plug's face sits g = 0.2 mm up
  assert.ok(Math.abs(r.gap - 0.2) < 0.02, `gap ${r.gap}`);
});

test('inlay: an L: its inside corner binds with the 1/8" end mill (warned), and does not with a 1 mm one', () => {
  const a = ell();
  // The end mill can't reach the plug's inside corner: a little wood is left there, up to
  // 0.7 mm into where the pocket's own corner stands. The plan says so.
  const coarse = fit(a, 0.1);
  assert.ok(coarse.warnings.some((w) => w.kind === 'corners'), 'a warning that corners are left rounded');
  assert.ok(coarse.worst > 0.3 && coarse.worst < 0.8, `worst overlap ${coarse.worst.toFixed(3)} mm`);
  assert.ok(coarse.over / coarse.n < 0.003, `${coarse.over} of ${coarse.n} points over`);
  // With a 1 mm end mill the corners clear: the plug fits to the grid's accuracy
  const kit = N.normalizeTools([...LIBRARY, { id: 9, toolId: 9, name: '1 mm Flat', type: 'flat', diameter: 1, dimensions: { flute_length: 6 } }]);
  const fine = fit(a, 0.1, jobOf(a), kit);
  assert.ok(fine.worst <= 0.2, `worst overlap ${fine.worst.toFixed(3)} mm`);
  assert.ok(!fine.warnings.some((w) => w.kind === 'corners'));
});

test('inlay: a narrow floor strip the end mill cannot enter is warned about (an E with a 6 mm middle arm)', () => {
  const E = [[0, 0], [26, 0], [26, 8], [8, 8], [8, 18], [22, 18], [22, 24], [8, 24], [8, 32], [26, 32], [26, 40], [0, 40]];
  const a = analyse([lwpoly('A', E, true)]);
  // 3 mm deep, 60 degrees: the arm's floor is 6 - 2 x 1.73 = 2.5 mm wide, under the 1/8" bit
  const p = N.planInlay(a, tools, jobOf(a), 'pocket');
  const w = p.warnings.find((x) => x.kind === 'corners');
  assert.ok(w && /can't reach/.test(w.text) && /won't seat/.test(w.text), w?.text);
  // A shallower pocket (2 mm: the floor 3.7 mm wide) lets the 1/8" bit in
  const shallow = N.planInlay(a, tools, jobOf(a, { depth: 2 }), 'pocket');
  assert.ok(!shallow.warnings.some((x) => /can't reach/.test(x.text)), shallow.warnings.map((x) => x.text).join(' | '));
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
  // The cut goes round the plug's foot plus the lip: the foot is ~ the drawing (Ø40), so Ø48
  const b = N.clip.bounds(cut.region);
  assert.ok(Math.abs(b.maxX - b.minX - 48) < 0.5, `${b.maxX - b.minX}`);
  assert.ok(free.stock.width < 48 + 2 * 5 + 0.5 && free.stock.width > 48, 'the stock is the lip plus the margin');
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
    // The cut-out follows the lip asked for: round the foot at pad 0
    const cb = N.clip.bounds(p.ops[2].region);
    assert.ok(Math.abs((cb.maxX - cb.minX) - (2 * R + 2 * pad)) < 0.3, `cut-out width ${cb.maxX - cb.minX} at pad ${pad}`);
  }
});
