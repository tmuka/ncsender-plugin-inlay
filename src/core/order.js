// The order a sign is cut in: as it is read. Text letter by letter as typed (its lines from the top, whatever the
// text's angle); a drawing's shapes in rows from the top, left to right. Each shape is finished before the next, so
// the bit doesn't cross the board again for every pass.
import * as C from './clip.js';

const mid = (b) => [(b.minX + b.maxX) / 2, (b.minY + b.maxY) / 2];
const travel = (list) => { let s = 0; for (let i = 1; i < list.length; i++) s += Math.hypot(list[i].m[0] - list[i - 1].m[0], list[i].m[1] - list[i - 1].m[1]); return s; };

// Rows from the top, each left to right. In a row: whatever shares half its height with the row's tallest
function inRows(items) {
  const left = items.slice().sort((p, q) => q.b.maxY - p.b.maxY), out = [];
  const shares = (p, q) => Math.min(p.maxY, q.maxY) - Math.max(p.minY, q.minY) >= 0.5 * Math.min(p.maxY - p.minY, q.maxY - q.minY) - 1e-9;
  while (left.length) {
    let band = left[0].b;
    for (let n = 0; n < 3; n++) for (const it of left) if (shares(it.b, band) && it.b.maxY - it.b.minY > band.maxY - band.minY) band = it.b;
    const row = left.filter((it, i) => i === 0 || shares(it.b, band));
    for (const it of row) left.splice(left.indexOf(it), 1);
    out.push(...row.sort((p, q) => p.b.minX - q.b.minX || q.b.maxY - p.b.maxY));
  }
  return out;
}

// From the front left corner, always the nearest next
function byNearest(items) {
  const left = items.slice();
  let at = [Math.min(...items.map((p) => p.b.minX)), Math.min(...items.map((p) => p.b.minY))];
  const out = [];
  while (left.length) {
    let best = 0;
    const d = (p) => Math.hypot(p.m[0] - at[0], p.m[1] - at[1]);
    left.forEach((p, i) => { if (d(p) < d(left[best])) best = i; });
    const [p] = left.splice(best, 1);
    out.push(p); at = p.m;
  }
  return out;
}

// The outer edges of a sign's separate parts (S: its cut region), in the order to cut them. a: the drawing; text
// carries each letter's place in it (order, text.js).
export function cutOrder(a, S) {
  const items = C.regions(S).map((r) => { const b = C.bounds([r[0]]); return { r, b, m: mid(b), order: null }; });
  const placed = a.shapes.filter((s) => s.order != null && s.closed);
  for (const it of items) {
    const near = C.offset([it.r[0]], 0.05);
    for (const s of placed) {
      const [x, y] = s.pts[0];
      if (x < it.b.minX - 0.1 || x > it.b.maxX + 0.1 || y < it.b.minY - 0.1 || y > it.b.maxY + 0.1) continue;
      if ((it.order === null || s.order < it.order) && near.some((l) => C.pointInLoop([x, y], l))) it.order = s.order;
    }
  }
  // (one that matches no letter goes with the nearest that does)
  const known = items.filter((it) => it.order !== null);
  if (known.length) for (const it of items) if (it.order === null) it.order = known.reduce((p, q) => (Math.hypot(q.m[0] - it.m[0], q.m[1] - it.m[1]) < Math.hypot(p.m[0] - it.m[0], p.m[1] - it.m[1]) ? q : p)).order;
  let list;
  if (known.length && items.every((it) => it.order !== null)) list = items.sort((p, q) => p.order - q.order || p.b.minX - q.b.minX || q.b.maxY - p.b.maxY);
  else {
    // Shapes scattered over a board: reading them in rows can mean far more travel than going to the nearest
    list = inRows(items);
    const near = items.length > 2 ? byNearest(items) : list;
    if (travel(list) > 1.5 * travel(near)) list = near;
  }
  return list.map((it) => it.r[0]);
}

// Which part a point belongs to: its place in the order (inside it, the smallest when they nest; else the closest)
export function placeIn(outers) {
  const parts = outers.map((l) => ({ l: C.offset([l], 0.05), b: C.bounds([l]), area: Math.abs(C.loopArea(l)) }));
  return ([x, y]) => {
    let best = 0, area = Infinity, far = Infinity;
    parts.forEach((p, i) => {
      const dx = Math.max(p.b.minX - x, 0, x - p.b.maxX), dy = Math.max(p.b.minY - y, 0, y - p.b.maxY), d = Math.hypot(dx, dy);
      if (d < 0.1 && p.area < area && p.l.some((l) => C.pointInLoop([x, y], l))) { best = i; area = p.area; }
      else if (area === Infinity && d < far) { best = i; far = d; }
    });
    return best;
  };
}

// A plan's cutting, in the order it runs: [{ op, oi, moves }], each a stretch of one operation's moves. A plan with
// no order of its own runs its operations one after another.
export function cutRuns(p) {
  const order = p.order || p.ops.map((op, i) => [i, 0, Infinity]);
  const out = [];
  for (const [oi, from, to] of order) {
    const op = p.ops[oi];
    if (op?.enabled && op.moves && op.moves.length > from) out.push({ op, oi, moves: from === 0 && to >= op.moves.length ? op.moves : op.moves.slice(from, to) });
  }
  return out;
}
