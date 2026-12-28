import test from 'node:test';
import assert from 'node:assert/strict';
import * as N from '../src/core/index.js';
import { dxf, lwpoly } from './dxf.js';
import { LIBRARY } from './helpers.js';

// How far below what is already cut there each feed move across x = 45 goes (the neck's middle), deepest first
function neckBite(op, top) {
  let low = top, worst = 0, a = null;
  for (const m of op.moves) {
    if (a && !m.r && (a.x - 45) * (m.x - 45) <= 0 && Math.abs(m.x - a.x) > 1e-6) { worst = Math.max(worst, low - m.z); low = Math.min(low, m.z); }
    a = m;
  }
  assert.ok(low < top - 11, 'the neck is cut to the floor');
  return worst;
}

test('a pocket\'s neck barely wider than the bit is cleared in step-downs, not by the finishing pass at full depth', () => {
  for (const finish of ['balanced', 'smooth']) for (const w of [6.45, 6.6]) {
    const bell = [[10, 10], [30, 10], [30, 20 - w / 2], [60, 20 - w / 2], [60, 10], [80, 10], [80, 30], [60, 30], [60, 20 + w / 2], [30, 20 + w / 2], [30, 30], [10, 30]];
    const a = N.analyze2d(N.readDxf(dxf({ entities: [lwpoly('0', [[0, 0], [90, 0], [90, 40], [0, 40]], true), lwpoly('0', bell, true)] })).shapes);
    const job = { ...N.defaultJob(a, 18), finish, shapes: { 1: { cut: 'pocket', depth: 12 } } }, tools = N.normalizeTools(LIBRARY);
    const id = N.plan2d(a, tools, job).ops.find((o) => o.kind === 'pocket').id;
    const op = N.toolpaths(N.plan2d(a, tools, { ...job, toolOverride: { [id]: 1 } })).ops.find((o) => o.kind === 'pocket');
    assert.equal(op.tool.diameter, 6.35);
    const bite = neckBite(op, 18);
    assert.ok(bite <= op.feeds.stepdown + 1e-6, `${finish}, ${w} mm: ${bite.toFixed(2)} mm in one pass, step-down ${op.feeds.stepdown.toFixed(2)}`);
  }
});

test('a small pocket the roughing pass only just fits is stepped down too, not plunged by the finishing pass', () => {
  const tools = N.normalizeTools(LIBRARY);
  for (const [w, id] of [[3.58, 3], [3.6, 3], [3.62, 3], [6.75, 1], [6.76, 1], [6.77, 1], [6.8, 1]]) for (const sides of [0, 32, 48, 96]) {
    const hole = sides ? Array.from({ length: sides }, (_, i) => [20 + (w / 2) * Math.cos((2 * Math.PI * i) / sides), 20 + (w / 2) * Math.sin((2 * Math.PI * i) / sides)])
      : [[20, 20], [20 + w, 20], [20 + w, 20 + w], [20, 20 + w]];
    const a = N.analyze2d(N.readDxf(dxf({ entities: [lwpoly('0', [[0, 0], [40, 0], [40, 40], [0, 40]], true), lwpoly('0', hole, true)] })).shapes);
    const job = { ...N.defaultJob(a, 18), finish: 'balanced', shapes: { 1: { cut: 'pocket', depth: 9 } } };
    const op0 = N.plan2d(a, tools, job).ops.find((o) => o.kind === 'pocket').id;
    const op = N.toolpaths(N.plan2d(a, tools, { ...job, toolOverride: { [op0]: id } })).ops.find((o) => o.kind === 'pocket');
    // The bit covers the middle all along, so each move may go one step-down under the lowest before it
    let low = 18, worst = 0;
    for (const m of op.moves) if (!m.r) { worst = Math.max(worst, low - m.z); low = Math.min(low, m.z); }
    assert.ok(Math.abs(low - 9) < 1e-6, 'cut to the floor');
    assert.ok(worst <= op.feeds.stepdown + 1e-6, `${sides ? `round (${sides} sides)` : 'square'} ${w} mm: ${worst.toFixed(2)} mm at once, step-down ${op.feeds.stepdown.toFixed(2)}`);
  }
});
