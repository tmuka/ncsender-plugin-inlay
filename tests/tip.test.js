// A V-bit's flat tip (tool.tip): both parts planned for it, cut with it in the simulation, and the pair put together.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as N from '../src/core/index.js';
import { dxf, circle, lwpoly } from './dxf.js';
import { LIBRARY } from './helpers.js';
import { inArea } from '../src/core/mesh2d.js';

const analyse = (entities) => N.analyze2d(N.readDxf(dxf({ entities })).shapes);
const el = () => N.analyze2d(N.joinPaths(N.readDxf(readFileSync(new URL('./fixtures/el.dxf', import.meta.url), 'utf8')).shapes).shapes);
const star = () => analyse([lwpoly('A', Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 6 : 16, t = (i * Math.PI) / 5; return [20 + r * Math.sin(t), 20 + r * Math.cos(t)]; }), true)]);
const kit = (tip) => N.normalizeTools(LIBRARY).map((t) => (t.kind === 'vbit' ? { ...t, tip } : t));
const jobOf = (a, inlay = {}) => ({ ...N.defaultJob(a, 6), inlay });
const isV = (o) => o.tool.kind === 'vbit';

// real: the tip the bit has; planned: the tip the plan is told. Returns how far the plug sinks past its place before
// wood meets wood, and the mean width of the seam left open at the pocket board's surface.
function seat(a, real, planned, inlay = {}, cell = 0.07) {
  const run = (part) => {
    const p = N.toolpaths(N.planInlay(a, kit(planned), jobOf(a, inlay), part));
    for (const o of p.ops) if (isV(o)) o.tool = { ...o.tool, tip: real };
    const s = N.simulate(p, cell);
    assert.equal(s.collisions.length, 0, `${part}: no fast move through wood`);
    return { p, hm: s.hm };
  };
  const F = run('pocket'), M = run('plug'), { db } = F.p.inlay, W = a.size[0], S = N.inlayRegion(a);
  const at = (hm, x, y) => hm.h[Math.round((y - hm.y0) / hm.cell) * hm.nx + Math.round((x - hm.x0) / hm.cell)] - hm.top;
  const zone = N.clip.offset(S, 2), pts = [];
  for (let y = -2; y <= a.size[1] + 2; y += cell) for (let x = -2; x <= W + 2; x += cell) if (inArea([x, y], zone)) pts.push([at(F.hm, x, y), at(M.hm, W - x, y)]);
  const room = pts.map(([f, z]) => -(f + db + z)).sort((x, y) => x - y);
  const sink = room[Math.floor(room.length * 0.0005)]; // (the grid's own error: a few columns)
  let open = 0;
  for (const [f, z] of pts) if (f < -0.03 && db + z + sink <= 0) open += cell * cell;
  return { sink, seam: open / S.reduce((s, l) => s + N.clip.loopLength(l), 0), F: F.p, M: M.p };
}

test('tip: no tip width, or 0, plans exactly as a perfect point', () => {
  const a = el();
  for (const part of ['pocket', 'plug', 'sign']) {
    const code = (tools) => N.gcode(N.toolpaths(N.planInlay(a, tools, jobOf(a), part)));
    assert.equal(code(kit(0)), code(N.normalizeTools(LIBRARY)));
  }
});

for (const [name, make] of [['el', el], ['star', star]]) {
  test(`tip: ${name}: planned for its 0.3 mm tip, the pair closes as tight as with a perfect point; ignored, a line shows`, () => {
    const a = make(), sharp = seat(a, 0, 0), told = seat(a, 0.3, 0.3), not = seat(a, 0.3, 0);
    assert.ok(told.seam < sharp.seam + 0.04, `seam ${told.seam.toFixed(3)} against ${sharp.seam.toFixed(3)} mm`);
    assert.ok(told.sink > -0.05 && told.sink < 0.2, `sinks ${told.sink.toFixed(3)} mm`);
    assert.ok(not.seam > told.seam + 0.08, `ignored: ${not.seam.toFixed(3)} mm`);
  });
}

test('tip: fixed depth and a 0.2 mm tip: the plug seats at its place', () => {
  const a = analyse([circle('A', 30, 30, 20), circle('A', 30, 30, 7)]), at = { depthBy: 'fixed', depth: 3 };
  const r = seat(a, 0.2, 0.2, at), sharp = seat(a, 0, 0, at); // (a round wall on a grid: judged against a perfect point's)
  assert.ok(Math.abs(r.sink) < 0.12, `sinks ${r.sink.toFixed(3)}`);
  assert.ok(r.seam < sharp.seam + 0.03, `seam ${r.seam.toFixed(3)} against ${sharp.seam.toFixed(3)}`);
});

test('tip: no cut goes past the drawing, or below the floor, with the flat tip simulated', () => {
  const a = star(), p = N.toolpaths(N.planInlay(a, kit(0.3), jobOf(a), 'pocket')), { hm } = N.simulate(p, 0.07);
  const S = N.clip.offset(N.inlayRegion(a), 0.09);
  let out = 0;
  for (let j = 0; j < hm.ny; j++) for (let i = 0; i < hm.nx; i++) if (hm.h[j * hm.nx + i] < hm.top - 0.15 && !inArea([hm.x0 + i * hm.cell, hm.y0 + j * hm.cell], S)) out++;
  assert.equal(out, 0);
  for (const o of p.ops) for (const m of o.moves) assert.ok(m.z >= hm.top - p.inlay.dmax - 1e-6);
});

test('tip: a glue gap the tip uses up is warned of; strokes finer than the tip are said to be lost', () => {
  const a = el(), warn = (tip, inlay) => N.planInlay(a, kit(tip), jobOf(a, inlay), 'pocket').warnings.map((w) => w.kind);
  assert.ok(!warn(0.2).includes('gap'));
  assert.ok(warn(0.6).includes('gap'));
  assert.ok(warn(0.2, { gap: 0.2 }).includes('gap'));
  const fine = analyse([lwpoly('A', [[0, 0], [30, 0], [30, 0.3], [0, 0.3]], true), lwpoly('A', [[0, 5], [30, 5], [30, 7], [0, 7]], true)]);
  const w = N.planInlay(fine, kit(0.4), jobOf(fine), 'pocket').warnings.find((x) => x.kind === 'thin');
  assert.match(w.text, /narrower than the V-bit.s 0\.4 mm tip/);
});

test('tip: the pocket and Surface keep the same stock, whatever the tip', () => {
  const a = star(), box = (tip, part) => { const s = N.planInlay(a, kit(tip), jobOf(a), part).stock; return [s.minX, s.minY, s.maxX, s.maxY]; };
  assert.deepEqual(box(0.4, 'pocket'), box(0, 'pocket'));
  assert.deepEqual(box(0.4, 'surface'), box(0.4, 'pocket'));
});

test('tip: a sign\'s Outline letters stay inside their edge with the flat tip', () => {
  const a = analyse([circle('A', 20, 20, 10)]);
  a.shapes[0].style = 'outline';
  const o = N.planInlay(a, kit(0.4), jobOf(a), 'sign').ops.find((x) => x.kind === 'online');
  const r = Math.max(...o.lines[0].pts.map(([x, y]) => Math.hypot(x - a.size[0] / 2, y - a.size[1] / 2)));
  assert.ok(Math.abs(r - (10 - 0.2 - Math.tan(Math.PI / 6))) < 0.02, `path at ${r}`);
});
