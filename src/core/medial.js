// Centre lines (the medial axis) of a region, for V-carving: where a shape is narrow, the V-bit runs down its middle
// as deep as the width allows, its cone touching both sides. Points are sampled along the outline and triangulated
// (Delaunay); each triangle's circle touches the outline at three points and holds none inside, so its centre lies
// on the medial axis and its radius is the half-width there. Neighbouring triangles' centres make the lines.
import Delaunator from 'delaunator';
import * as C from './clip.js';

// The outline's segments, bucketed for quick distance and inside tests
export class Outline {
  constructor(loops, cell = 1) {
    this.cell = cell;
    this.segs = [];
    for (const l of loops) for (let i = 0; i < l.length; i++) this.segs.push([l[i][0], l[i][1], l[(i + 1) % l.length][0], l[(i + 1) % l.length][1]]);
    const b = C.bounds(loops);
    this.x0 = b.minX; this.y0 = b.minY;
    this.nx = Math.max(1, Math.ceil((b.maxX - b.minX) / cell) + 1); this.ny = Math.max(1, Math.ceil((b.maxY - b.minY) / cell) + 1);
    this.grid = new Map();
    this.rows = Array.from({ length: this.ny }, () => []);
    this.segs.forEach(([ax, ay, bx, by], s) => {
      const i0 = this.ix(Math.min(ax, bx)), i1 = this.ix(Math.max(ax, bx)), j0 = this.iy(Math.min(ay, by)), j1 = this.iy(Math.max(ay, by));
      for (let j = j0; j <= j1; j++) {
        this.rows[j].push(s);
        for (let i = i0; i <= i1; i++) { const k = j * this.nx + i; if (!this.grid.has(k)) this.grid.set(k, []); this.grid.get(k).push(s); }
      }
    });
  }
  ix(x) { return Math.max(0, Math.min(this.nx - 1, Math.floor((x - this.x0) / this.cell))); }
  iy(y) { return Math.max(0, Math.min(this.ny - 1, Math.floor((y - this.y0) / this.cell))); }
  segDist(s, x, y) {
    const [ax, ay, bx, by] = this.segs[s], dx = bx - ax, dy = by - ay, q = dx * dx + dy * dy;
    const t = q ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / q)) : 0;
    return Math.hypot(x - ax - t * dx, y - ay - t * dy);
  }
  // The distance to the nearest edge
  dist(x, y) {
    const ci = Math.floor((x - this.x0) / this.cell), cj = Math.floor((y - this.y0) / this.cell);
    let best = Infinity;
    const maxRing = Math.max(this.nx, this.ny) + Math.abs(ci) + Math.abs(cj) + 2;
    for (let ring = 0; ring <= maxRing; ring++) {
      for (let j = cj - ring; j <= cj + ring; j++) for (let i = ci - ring; i <= ci + ring; i++) {
        if (Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== ring || i < 0 || j < 0 || i >= this.nx || j >= this.ny) continue;
        for (const s of this.grid.get(j * this.nx + i) || []) { const d = this.segDist(s, x, y); if (d < best) best = d; }
      }
      // every cell within `ring` is searched: nothing nearer than ring cells away is missed
      if (best <= ring * this.cell) break;
    }
    return best;
  }
  // Inside (even-odd): edges crossing the row to the right
  inside(x, y) {
    let n = 0;
    for (const s of this.rows[this.iy(y)]) {
      const [ax, ay, bx, by] = this.segs[s];
      if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) n++;
    }
    return n % 2 === 1;
  }
}

// The centre lines of S where it is narrower than 2 * maxR, as paths to cut in one go each: [[x, y, r], ...] with r
// the half-width (the distance to the outline). Each path visits a connected set of lines, going out and back
// along side branches so the tool stays down; the longest way on is taken last and not retraced.
// keep(x, y, r): false drops a point (the caller cuts that place another way).
// minAngle: a pair of outline points counts as two sides only if they are this far apart round the circle; less,
// and they are neighbours on one side (the lines that would join them stray to the outline).
export function centreLines(S, maxR, { step = 0.15, minAngle = (20 * Math.PI) / 180, keep = null } = {}) {
  if (!S.length) return [];
  // Points along the outline: every corner, and between them no more than `step` apart
  const pts = [];
  let perim = 0;
  for (const l of S) perim += C.loopLength(l);
  const h = Math.max(step, perim / 80000);
  for (const l of S) for (let i = 0; i < l.length; i++) {
    const [ax, ay] = l[i], [bx, by] = l[(i + 1) % l.length], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / h));
    for (let j = 0; j < n; j++) pts.push(ax + ((bx - ax) * j) / n, ay + ((by - ay) * j) / n);
  }
  if (pts.length < 6) return [];
  const out = new Outline(S, Math.max(0.5, Math.min(4, maxR)));
  const D = new Delaunator(pts);
  const T = D.triangles, H = D.halfedges, nt = T.length / 3;
  // Each triangle inside S and narrow enough: its circle's centre and the true distance from it to the outline
  const node = new Int32Array(nt).fill(-1);
  const nx = [], ny = [], nr = [];
  for (let t = 0; t < nt; t++) {
    const a = 2 * T[3 * t], b = 2 * T[3 * t + 1], c = 2 * T[3 * t + 2];
    const ax = pts[a], ay = pts[a + 1], bx = pts[b], by = pts[b + 1], cx = pts[c], cy = pts[c + 1];
    const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
    if (Math.abs(d) < 1e-12) continue;
    const a2 = ax * ax + ay * ay, b2 = bx * bx + by * by, c2 = cx * cx + cy * cy;
    let ux = (a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d, uy = (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d;
    const R = Math.hypot(ax - ux, ay - uy);
    const mx = (ax + bx + cx) / 3, my = (ay + by + cy) / 3;
    if (!out.inside(mx, my)) continue;
    // Where the shape is narrower than the points are apart (a needle's tip) the thin triangles' circles stray out
    // of it: their middles stand in (the depth is from the true distance, so the cut stays inside either way)
    if (!out.inside(ux, uy)) { ux = mx; uy = my; } else if (R > maxR * 1.5 + 2 * h) continue;
    const r = out.dist(ux, uy);
    if (r > maxR * 1.5 + 2 * h) continue;
    node[t] = nx.length; nx.push(ux); ny.push(uy); nr.push(r);
  }
  // Lines between neighbouring triangles across an edge whose ends are on two sides
  const adj = nx.map(() => []);
  for (let e = 0; e < H.length; e++) {
    const o = H[e];
    if (o < 0 || o < e) continue;
    const p = node[Math.floor(e / 3)], q = node[Math.floor(o / 3)];
    if (p < 0 || q < 0 || p === q) continue;
    if (Math.min(nr[p], nr[q]) >= maxR) continue;
    const a = 2 * T[e], b = 2 * T[e % 3 === 2 ? e - 2 : e + 1];
    const chord = Math.hypot(pts[a] - pts[b], pts[a + 1] - pts[b + 1]);
    const R = Math.max(nr[p], nr[q], 1e-9);
    if (2 * Math.asin(Math.min(1, chord / (2 * R))) < minAngle && chord < 2 * R * 0.999) continue;
    adj[p].push(q); adj[q].push(p);
  }
  const paths = tours(adj, nx, ny, nr);
  if (!keep) return paths;
  // keep, point by point along the lines (0.2 mm apart, each with its true distance): a line from a place to keep
  // into one to skip (a narrow arm running into a floor) keeps its part up to where it's covered
  // A stretch to skip shorter than BRIDGE between two to keep is run through anyway (it's cut already, and its depth
  // is from its distance too): cheaper than a retract and a plunge, which a line cut into slivers would make
  const BRIDGE = 3;
  const kept = [];
  for (const p of paths) {
    let cur = [], gap = [], gapLen = 0;
    const add = (x, y, r) => {
      const ok = out.inside(x, y), want = ok && keep(x, y, r);
      if (want) { if (cur.length && gap.length && gapLen < BRIDGE) cur.push(...gap); else if (gap.length && cur.length > 1) { kept.push(cur); cur = []; } else if (gap.length) cur = []; gap = []; gapLen = 0; cur.push([x, y, r]); return; }
      if (!ok) { if (cur.length > 1) kept.push(cur); cur = []; gap = []; gapLen = 0; return; }
      const prev = gap.length ? gap[gap.length - 1] : cur[cur.length - 1];
      if (prev) gapLen += Math.hypot(x - prev[0], y - prev[1]);
      gap.push([x, y, r]);
    };
    for (let i = 0; i < p.length; i++) {
      if (i) {
        const [ax, ay] = p[i - 1], [bx, by] = p[i], n = Math.floor(Math.hypot(bx - ax, by - ay) / 0.2);
        for (let j = 1; j <= n; j++) { const x = ax + ((bx - ax) * j) / (n + 1), y = ay + ((by - ay) * j) / (n + 1); add(x, y, out.dist(x, y)); }
      }
      add(p[i][0], p[i][1], p[i][2]);
    }
    if (cur.length > 1) kept.push(cur);
    else if (cur.length === 1 && gap.length) kept.push([...cur, ...gap.slice(0, 1)]);
  }
  return kept;
}

// The graph's lines as continuous paths
function tours(adj, nx, ny, nr) {
  const n = adj.length;
  const P = (i) => [nx[i], ny[i], nr[i]];
  // Chains: runs of nodes with two neighbours between nodes with other counts
  const used = new Set(), key = (a, b) => (a < b ? `${a},${b}` : `${b},${a}`);
  const chains = [];
  const walkFrom = (a, b) => {
    const c = [a, b];
    used.add(key(a, b));
    let prev = a, cur = b;
    while (adj[cur].length === 2) {
      const nxt = adj[cur][0] === prev ? adj[cur][1] : adj[cur][0];
      if (used.has(key(cur, nxt))) break;
      used.add(key(cur, nxt));
      c.push(nxt); prev = cur; cur = nxt;
    }
    return c;
  };
  for (let i = 0; i < n; i++) if (adj[i].length && adj[i].length !== 2) for (const j of adj[i]) if (!used.has(key(i, j))) chains.push(walkFrom(i, j));
  for (let i = 0; i < n; i++) for (const j of adj[i]) if (!used.has(key(i, j))) chains.push(walkFrom(i, j)); // loops
  const len = (c) => { let s = 0; for (let i = 1; i < c.length; i++) s += Math.hypot(nx[c[i]] - nx[c[i - 1]], ny[c[i]] - ny[c[i - 1]]); return s; };
  // The junctions' graph: each chain joins its two ends
  const at = new Map();
  chains.forEach((c, i) => { for (const e of [c[0], c[c.length - 1]]) { if (!at.has(e)) at.set(e, []); at.get(e).push(i); } });
  const done = new Uint8Array(chains.length), seen = new Set();
  const paths = [];
  // The length reachable through a chain, not counting what's been cut (for which way to leave last)
  const reach = (ci, from, guard) => {
    if (guard.has(ci)) return 0;
    guard.add(ci);
    const c = chains[ci], end = c[0] === from ? c[c.length - 1] : c[0];
    let s = len(c);
    for (const nj of at.get(end) || []) if (!done[nj] && nj !== ci) s += reach(nj, end, guard);
    return s;
  };
  const visit = (j, path, back) => {
    seen.add(j);
    const opts = (at.get(j) || []).filter((ci) => !done[ci]);
    const sized = opts.map((ci) => ({ ci, s: reach(ci, j, new Set()) })).sort((x, y) => x.s - y.s);
    for (let i = 0; i < sized.length; i++) {
      const { ci } = sized[i];
      if (done[ci]) continue;
      done[ci] = 1;
      const c = chains[ci][0] === j ? chains[ci] : chains[ci].slice().reverse();
      const last = !back && i === sized.length - 1;
      for (const v of c.slice(1)) path.push(P(v));
      const end = c[c.length - 1];
      if (!seen.has(end)) visit(end, path, !last);
      if (!last) for (const v of c.slice(0, -1).reverse()) path.push(P(v));
    }
  };
  // Start at a loose end (or anywhere on a loop)
  const starts = [...at.keys()].sort((a, b) => (adj[a].length === 1 ? 0 : 1) - (adj[b].length === 1 ? 0 : 1));
  for (const s of starts) {
    if ((at.get(s) || []).every((ci) => done[ci])) continue;
    const path = [P(s)];
    visit(s, path, false);
    if (path.length > 1) paths.push(path);
  }
  return paths;
}

// Fewer points on an open path [x, y, depth], staying within tol (depth counted as its run, depth * k)
export function simplifyPath(p, tol = 0.01, k = 1) {
  if (p.length < 3) return p;
  const keep = new Uint8Array(p.length);
  keep[0] = keep[p.length - 1] = 1;
  const stack = [[0, p.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const A = p[a], B = p[b], dx = B[0] - A[0], dy = B[1] - A[1], dz = (B[2] - A[2]) * k, q = dx * dx + dy * dy + dz * dz;
    let idx = -1, md = tol;
    for (let i = a + 1; i < b; i++) {
      const P = p[i], t = q ? Math.max(0, Math.min(1, ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy + (P[2] - A[2]) * k * dz) / q)) : 0;
      const d = Math.hypot(P[0] - A[0] - t * dx, P[1] - A[1] - t * dy, (P[2] - A[2]) * k - t * dz);
      if (d > md) { md = d; idx = i; }
    }
    if (idx > 0) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return p.filter((_, i) => keep[i]);
}
