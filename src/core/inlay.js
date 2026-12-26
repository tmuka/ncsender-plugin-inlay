// inlays' planner: one drawing, two parts that fit. The pocket (in
// the dark wood) and the plug (a raised plug in the light wood, cut mirrored
// so it reads right when turned over). V-bit only: both walls are the same
// cone, so the plug seats in the pocket. The geometry is in docs/PLAN.md.
//
//   S   the drawing's region (even-odd: a shape inside a shape is a hole)
//   k   tan(half the V angle): the wall's run per depth
//   F   the pocket's floor, S inset by d*k (what the flat end mill clears)
//   P   the plug's face, F outset by g*k (it sits g above the pocket floor)
//   B   the plug's wall at the pocket's top edge, F outset by d*k (about S): the
//       sloped wall ends there and a vertical foot, e tall, goes on to the cleared floor
//
// Both planners return a plan in plan2d's shape (stock, zero, ops, warnings,
// job), so toolpaths, G-code, the part model and the preview work as they do.
import * as C from './clip.js';
import { feeds, materialKey, tabDefaults } from './tools.js';
import { len } from './units.js';
import { zeroPoint } from './plan2d.js';
import { toolpaths } from './paths.js';
import { runTime } from './gcode.js';
import { cutOrder } from './order.js';
import { centreLines, Outline, simplifyPath } from './medial.js';

export const INLAY_DEFAULTS = {
  depthBy: 'width', // 'width': as deep as each place's width lets the V-bit go (a V-carve), no deeper than the max;
                    // 'fixed': one depth, and shapes narrower than the V at that depth are left out
  depth: 3,        // mm: the pocket's depth ('fixed')
  maxDepth: null,  // mm: the deepest a V-carve goes ('width'); blank: from the boards (see depthPlan)
  standing: null,  // mm: for Surface, how high the glued plugs stand above the pocket board (measured); blank: computed
  gap: 0.5,        // mm: the glue gap: the plug's face sits this far above the pocket floor (0.02", as the Cutting It Close guide)
  extra: 2.5,      // mm: the surface gap: the plug's backing stands this far above the pocket board (0.1"), surfaced off after gluing
  pad: null,       // mm: the plug's cleared floor reaches this far past the plug: the lip of backing round it. Blank
                   // (auto): PAD, or wider where that lets a bigger end mill clear round the plug faster (planInlay)
  cutout: 'off',   // the plug: 'off' (the lip stays in the board), 'free' (cut out along its foot) or 'tabs' (held by tabs)
  tabs: 4,         // tabs when cut out with tabs
  twoBits: 'auto', // a big end mill for the bulk, then the small one for what it leaves: 'auto' (with a tool changer), 'on', 'off'
  margin: 5,       // mm: stock past the cut area
  angle: 60,       // the V angle preferred (the bit nearest it is used)
  pocket: { thickness: 19, material: 'hardwood' }, // a 3/4" board
  plug: { thickness: 15, material: 'hardwood' },   // 0.6", the guide's
  // A sign: the drawing V-carved in one board (no plug), its open lines engraved and Outline shapes followed.
  // maxDepth: blank, as deep as each place's width lets the V-bit go, to half the board or the bit's reach.
  // lineDepth: how deep the engraved and outlined lines go.
  // cut: 'vbit' (V-carved) or 'endmill' (straight walls, no V-bit: docs/end-mill-signs.md), then flatDepth deep, or
  // through the board.
  sign: { thickness: 19, material: 'hardwood', maxDepth: null, lineDepth: 1, cut: 'vbit', flatDepth: 3, through: false },
};

const TINY = 0.01; // mm²
const MIN_RING = 3; // mm: the plug's floor is always cleared this far past its foot, so the V-bit cuts only the plug's side
const half = (t) => (t.angle * Math.PI) / 360;
// A V-bit's point is a small flat (tool.tip, mm across: measured by the user; 0, a perfect point). Its sides are
// those of a perfect cone whose point would be h = (tip / 2) / k below the flat. So everything is planned with that
// perfect cone, and each V-bit move is lifted by h: the walls come out exactly the same, and only what the missing
// point would have cut is left (up to h, at the foot of a wall or the bottom of a groove).
export const tipRadius = (t) => Math.min(Math.max(0, +t?.tip || 0) / 2, (t?.diameter || 0) * 0.45);
// A flat tool that cuts wood: not a laser module or a pin the Tool Library carries as a 'flat' (0.15 mm wide, no flutes)
const isEndMill = (t) => t.kind === 'flat' && t.diameter >= 0.5 && !/laser|pin\b/i.test(t.name || '');
const fluteOk = (tool, depth) => !tool.fluteLength || tool.fluteLength + 1e-6 >= depth;

// The inlay's settings with the defaults filled in
export function inlayOf(job) {
  const i = { ...(job.inlay || {}) };
  // Saved jobs from before the parts were named Pocket and Plug
  if (i.female && !i.pocket) i.pocket = i.female;
  if (i.male && !i.plug) i.plug = i.male;
  return {
    ...INLAY_DEFAULTS, ...i,
    pocket: { ...INLAY_DEFAULTS.pocket, ...i.pocket },
    plug: { ...INLAY_DEFAULTS.plug, ...i.plug },
    sign: { ...INLAY_DEFAULTS.sign, ...i.sign },
  };
}

// The drawing as one region: closed shapes, nested even-odd. mirror: left to
// right within the drawing's width (the plug).
// (both are kept per drawing: the lip candidates, the plug and Surface plan the same shapes again)
const regionCache = new WeakMap(), shapeCache = new WeakMap();
export function inlayRegion(a, mirror = false) {
  const c = regionCache.get(a) || {};
  regionCache.set(a, c);
  return (c[mirror] ||= inlayRegionOf(a, mirror));
}
// A sign's V-carved area: the closed shapes, but not those to follow as an outline (text set to Outline)
const signCache = new WeakMap();
export function signRegion(a) {
  if (!signCache.has(a)) signCache.set(a, C.cleanLoops(C.unionEvenOdd(a.loops.filter((l, i) => l && a.shapes[i].style !== 'outline')), TINY));
  return signCache.get(a);
}
// The drawing as a bit with a flat tip can cut it (r: the flat's radius): the flat can't enter a place narrower than
// itself, or a corner tighter. Nor can it cut the plug's side of one, a gap between two letters: close, for an inlay,
// rounds and joins those too, so the pocket and the plug are made to the same outline.
const tipCache = new WeakMap();
export function tipShape(S, r, close = true) {
  if (!(r > 0) || !S.length) return S;
  const c = tipCache.get(S) || new Map(), key = `${r}|${close}`;
  tipCache.set(S, c);
  if (!c.has(key)) {
    let out = C.offset(C.offset(S, -r), r);
    if (close && out.length) out = C.offset(C.offset(out, r), -r);
    c.set(key, C.cleanLoops(out, TINY));
  }
  return c.get(key);
}
function inlayRegionOf(a, mirror) {
  const W = a.size[0];
  const loops = a.loops.filter(Boolean).map((l) => (mirror ? l.map(([x, y]) => [W - x, y]).reverse() : l));
  return C.cleanLoops(C.unionEvenOdd(loops), TINY);
}

// The outlines of both parts, in the part's own coordinates.
// k: the wall's run per depth. Returns S, F (the pocket floor), P (the
// plug's face), B (the plug's foot) and dm (the plug's height).
export function inlayShapes(S, opts, k, width = false) {
  const key = `${opts.depth}|${opts.gap}|${opts.extra}|${k}|${width}`;
  const c = shapeCache.get(S) || new Map();
  shapeCache.set(S, c);
  if (!c.has(key)) { if (c.size > 8) c.clear(); c.set(key, inlayShapesOf(S, opts, k, width)); }
  return c.get(key);
}
function inlayShapesOf(S, { depth: d, gap: g, extra: e }, k, width) {
  const F = C.cleanLoops(C.offset(S, -d * k), TINY);
  const db = d - g;      // the plug's sloped wall: as tall as the pocket's, less the gap
  const dm = db + e;     // the whole cut: the wall, then the vertical foot
  // Square corners: the V-bit running round the floor at full depth leaves each outside corner rounded (its cone
  // is d*k wide at the top), so at each one it climbs the corner's bisector to the tip at the surface, as V-carving
  // does. The pocket's opening is then the floor grown by d*k plus those wedges: the plug's foot (B) is the same,
  // so its corners come out as sharp and it still fits.
  const corners = F.length ? cornerWalks(F, S, d, k) : [];
  const reached = F.length ? C.cleanLoops(C.union([...C.offset(F, d * k), ...corners.flatMap((w) => wedges(w, k))]), TINY) : [];
  // A V-carve takes the whole drawing (its narrow places along their centre lines): the plug's foot is the drawing,
  // a hair in (RIDGE * k), so where a narrow stroke makes the plug a ridge, its edge stops RIDGE short of the
  // groove's bottom instead of meeting it
  const B = width ? C.cleanLoops(C.offset(S, -RIDGE * k), TINY) : reached;
  const P = B.length ? C.cleanLoops(C.offset(B, -db * k), TINY) : [];
  return { S, F, P, B, db, dm, corners, reached };
}

// Where the floor (F) has an outside corner the cone can't fill, the line the tip climbs to the drawing's corner:
// points 0.2 mm apart along the bisector, each [x, y, depth], as deep as the cone may go there without cutting
// past the drawing (its distance from S's edge / k, no deeper than d). Corners whose missed tip is under 0.03 mm
// (a curve's facets) are left alone.
const CORNER_MIN = 0.03;
const V_AREA = 6; // mm2: what a V-bit pass may take out of solid wood (its levels)
const RIDGE = 0.1; // mm
function cornerWalks(F, S, d, k) {
  const so = new Outline(S);
  const out = [];
  for (const l of F) {
    const n = l.length;
    // (the turn is measured to points 0.3 mm or more away: the offsets' rounding to the micrometre leaves zigzags
    // between points a hair apart, and a spike in the floor comes as two corners a hair apart, each with a shoulder
    // that would turn its bisector off the spike's axis)
    const far = (i, dir) => {
      for (let j = 1; j < n; j++) { const q = l[(i + dir * j + n * j) % n]; if (Math.hypot(q[0] - l[i][0], q[1] - l[i][1]) >= 0.3) return q; }
      return l[(i + dir + n) % n];
    };
    const starts = [];
    for (let i = 0; i < n; i++) {
      const [px, py] = far(i, -1), [cx, cy] = l[i], [nx, ny] = far(i, 1);
      if (starts.some(([sx, sy]) => Math.hypot(cx - sx, cy - sy) < 0.3)) continue; // the same corner, a point over (round the loop's start too)
      let ax = cx - px, ay = cy - py, bx = nx - cx, by = ny - cy;
      const la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
      if (la < 1e-9 || lb < 1e-9) continue;
      ax /= la; ay /= la; bx /= lb; by /= lb;
      if (ax * by - ay * bx <= 1e-9) continue; // a left turn: the area is on the left, so an outside corner
      const sinHalf = Math.sqrt(Math.max(0, (1 + (ax * bx + ay * by)) / 2)); // sin of half the inside angle
      const r0 = Math.min(d * k, so.dist(cx, cy));
      if (sinHalf < 1e-6 || r0 / sinHalf - r0 < CORNER_MIN) continue;
      let ux = ax - bx, uy = ay - by;
      const lu = Math.hypot(ux, uy); ux /= lu; uy /= lu;
      const reach = r0 / sinHalf, steps = Math.max(1, Math.ceil(reach / 0.2));
      const pts = [[cx, cy, Math.min(d, r0 / k)]];
      // Each point is moved across the walk to where it's farthest from the outline (within 0.4 mm): the true
      // centre line, which a notch's shoulders can turn away from the bisector. Its depth is from that distance, so
      // the cone never cuts past the outline wherever it is.
      let x = cx, y = cy;
      for (let j = 1; j <= steps; j++) {
        x += (ux * reach) / steps; y += (uy * reach) / steps;
        let best = so.dist(x, y), bt = 0;
        for (let t = -0.4; t <= 0.4 + 1e-9; t += 0.05) { const qx = x - uy * t, qy = y + ux * t, q = so.dist(qx, qy); if (q > best + 1e-9 && so.inside(qx, qy)) { best = q; bt = t; } }
        x -= uy * bt; y += ux * bt;
        // (the last step ends on the drawing's corner, on its outline: depth 0 there)
        if (j < steps && !so.inside(x, y)) break;
        const z = j === steps ? Math.min(d, so.dist(x, y) / k) : Math.min(d, best / k);
        pts.push([x, y, z]);
        if (z < 1e-3) break;
      }
      if (pts.length > 1) { out.push(pts); starts.push([cx, cy]); }
    }
  }
  return out;
}

// What a cone cuts at the surface moving along a walk: the hull of each two neighbouring points' circles
function wedges(walk, k) {
  const circle = (x, y, r) => {
    if (r < 1e-4) return [[x, y]];
    const m = Math.max(12, Math.ceil(Math.PI / Math.acos(Math.max(-1, 1 - 0.003 / r))));
    return Array.from({ length: m }, (_, i) => [x + r * Math.cos((2 * Math.PI * i) / m), y + r * Math.sin((2 * Math.PI * i) / m)]);
  };
  const out = [];
  for (let i = 0; i + 1 < walk.length; i++) {
    const [x0, y0, z0] = walk[i], [x1, y1, z1] = walk[i + 1];
    const h = hull([...circle(x0, y0, z0 * k), ...circle(x1, y1, z1 * k)]);
    if (h.length > 2) out.push(h);
  }
  return out;
}

// Where a flat tip (r: its radius) must take the tops off the plug's ridges (B: the plug's foot; db: its wall's
// height), and how deep: lines of [x, y, depth of the flat below the plug's face].
// The pocket's groove, cut along the same centre lines, is a flat q/k - h deep (q: the half-width there, h = r/k)
// and climbs from the flat's edge. The flat here, at c, meets every such cut made within 2r of c, so it may go no
// lower than the deepest of them: along a straight stroke that is h below the ridge; where the ridge climbs out of a
// corner it is less (h everywhere would cut a hole in each corner). Past a ridge's end it runs on by r, so its rim
// takes the end itself.
const AROUND = Array.from({ length: 12 }, (_, i) => [Math.cos((i * Math.PI) / 6), Math.sin((i * Math.PI) / 6)]);
function ridgeTops(B, k, r, db) {
  const h = r / k, out = [], edge = new Outline(B);
  const lines = centreLines(C.offset(B, -0.01), (db + h) * k + 2 * r);
  if (!lines.length) return out;
  const step = Math.max(0.03, Math.min(0.2, r / 4)), cell = 2 * r, grid = new Map();
  const key = (x, y) => `${Math.floor(x / cell)},${Math.floor(y / cell)}`;
  const between = (p) => p.flatMap(([x, y], i) => {
    if (!i) return [[x, y]];
    const [ax, ay] = p[i - 1], n = Math.max(1, Math.ceil(Math.hypot(x - ax, y - ay) / step));
    return Array.from({ length: n }, (_, j) => [ax + ((x - ax) * (j + 1)) / n, ay + ((y - ay) * (j + 1)) / n]);
  });
  const fine = lines.map(between);
  for (const p of fine) for (const [x, y] of p) { const c = key(x, y); if (!grid.has(c)) grid.set(c, []); grid.get(c).push([x, y, edge.dist(x, y)]); }
  // The widest half-width among the centre lines within 2r
  const widest = (x, y) => {
    const i = Math.floor(x / cell), j = Math.floor(y / cell);
    let q = 0;
    for (let v = j - 1; v <= j + 1; v++) for (let u = i - 1; u <= i + 1; u++) for (const [px, py, pq] of grid.get(`${u},${v}`) || []) if (pq > q && Math.hypot(px - x, py - y) <= cell + 1e-9) q = pq;
    // (a line's stray stub, beside a notch, has only itself: the shape is wider next to it)
    for (let a = 0; a < 12; a++) { const px = x + cell * AROUND[a][0], py = y + cell * AROUND[a][1]; if (edge.inside(px, py)) q = Math.max(q, edge.dist(px, py)); }
    return q;
  };
  for (const p of fine) {
    // The ends of the lines: the path's own, and where it turns back along a side branch
    const run = [];
    const past = (i, from) => {
      const [x, y] = p[i];
      let ux = 0, uy = 0;
      for (let j = i + from; j >= 0 && j < p.length; j += from) { ux = x - p[j][0]; uy = y - p[j][1]; if (Math.hypot(ux, uy) >= Math.max(r, 0.15)) break; }
      const l = Math.hypot(ux, uy), n = Math.max(1, Math.ceil(r / step));
      return l < 1e-9 ? [] : Array.from({ length: n }, (_, j) => [x + ((ux / l) * r * (j + 1)) / n, y + ((uy / l) * r * (j + 1)) / n]);
    };
    for (let i = 0; i < p.length; i++) {
      const back = i > 0 && i + 1 < p.length && (p[i][0] - p[i - 1][0]) * (p[i + 1][0] - p[i][0]) + (p[i][1] - p[i - 1][1]) * (p[i + 1][1] - p[i][1]) < -0.9 * Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) * Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]);
      const closed = Math.hypot(p[0][0] - p[p.length - 1][0], p[0][1] - p[p.length - 1][1]) < 1e-6;
      if (i === 0 && !closed) run.push(...past(0, 1).reverse());
      run.push(p[i]);
      if (back || (i === p.length - 1 && !closed)) { const e = past(i, -1); run.push(...e); if (back) run.push(...e.slice(0, -1).reverse(), p[i]); }
    }
    let cur = [];
    for (const [x, y] of run) {
      const z = db - (widest(x, y) / k - h) + 0.01;
      if (z > 0.015) cur.push([x, y, z]); else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
  }
  return out;
}

// Convex hull, counter-clockwise (monotone chain)
function hull(pts) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], hi = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.reverse()) { while (hi.length >= 2 && cross(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
  return lo.slice(0, -1).concat(hi.slice(0, -1));
}

// The V-bit: one for both parts (they must cut the same angle). job.inlay.vbit: a tool id to use.
// need: the pocket's wall is the deepest V-bit cut. A bit fits when it reaches it and is wide enough for it.
// Fixed depth: nearest the preferred angle among the bits that fit, then the smallest.
// By width (a V-carve), any bit can cut it: one that doesn't reach the max goes as deep as it reaches, and an end mill
// clears the floor. So the angle asked comes first; then a bit that fits, or whose cone is wider than the drawing's
// widest place (within(t): it reaches all the drawing needs); then the smallest of those, or the one reaching deepest.
export function inlayVBit(tools, inlay, forced = null, need = inlay.depth, within = null) {
  const vbits = tools.filter((t) => (t.kind === 'vbit' || t.kind === 'chamfer') && t.angle > 0 && t.angle < 180);
  const width = inlay.depthBy !== 'fixed';
  const memo = new Map();
  const fits = (t) => {
    if (!memo.has(t)) memo.set(t, (t.diameter / 2 >= need * Math.tan(half(t)) - 1e-6 && fluteOk(t, need)) || (width && !!within && within(t)));
    return memo.get(t);
  };
  const ok = vbits.filter(fits);
  const asked = (width ? vbits : ok).find((t) => t.id === inlay.vbit);
  // A V-bit picked in the operations list is used for every program, whether or not it reaches (the plan says so)
  const picked = forced != null ? vbits.find((t) => t.id === forced) : null;
  const off = (t) => Math.abs(t.angle - inlay.angle);
  const best = width
    ? vbits.slice().sort((x, y) => off(x) - off(y) || fits(y) - fits(x) || (fits(x) ? x.diameter - y.diameter : reachOf(y) - reachOf(x)))[0]
    : ok.sort((x, y) => off(x) - off(y) || x.diameter - y.diameter)[0];
  const tool = picked || asked || best || null;
  return { tool, vbits, need, reaches: !!tool && (width || fits(tool)) };
}

// How deep a V-bit's cone and flutes reach
const reachOf = (t) => Math.min(t.diameter / 2 / Math.tan(half(t)), t.fluteLength || Infinity);

// The depths, and the V-bit. 'fixed': the depth asked. 'width' (a V-carve): each place as deep as its width lets the
// cone go, no deeper than the max: the one asked, or a third of the pocket board, and no deeper than the bit
// reaches. (Not from the plug board: a plug board's thickness typed between cutting the pocket and the plug would
// plan the plug for another pocket. A plug board too thin for it is warned.) d: the
// deepest the pocket really goes (the max, or less when every shape is narrower). widest: S's half-width at its widest.
// Returned with them: h, how far the V-bit's flat tip is above its cone's point; r, the flat's radius; S, the drawing
// as that bit can cut it (d is the cone's depth: the flat goes h less deep, except where the floor is cleared to d).
export function depthPlan(S, inlay, tools, forced = null, Sw = S, close = true) {
  // Sw: the drawing as drawn (the plug's S is mirrored): the pocket's and the plug's bit and depth are decided on the
  // same loops, so the offsets' rounding can't make them differ
  const width = inlay.depthBy !== 'fixed';
  const boards = Math.max(0.5, inlay.pocket.thickness / 3);
  const want = width ? (inlay.maxDepth > 0 ? inlay.maxDepth : boards) : inlay.depth;
  // Whether the drawing is everywhere narrower than the bit's cone where it stops (its widest place needs no floor)
  const within = (t) => !Sw.length || !C.offset(Sw, -reachOf(t) * Math.tan(half(t))).length;
  const v = inlayVBit(tools, inlay, forced, want, within);
  const k = v.tool ? Math.tan(half(v.tool)) : Math.tan(Math.PI / 6);
  const r = tipRadius(v.tool), h = r / k;
  const same = Sw === S;
  S = tipShape(S, r, close); Sw = same ? S : tipShape(Sw, r, close);
  if (!width) return { ...v, k, r, h, S, width, dmax: inlay.depth, d: inlay.depth, boards };
  const dmax = v.tool ? Math.min(want, reachOf(v.tool)) : want;
  let d = dmax;
  if (Sw.length && !C.offset(Sw, -dmax * k).length) {
    // narrower everywhere than the V at the max: the half-width at the widest (to 0.01 mm)
    let lo = 0, hi = dmax * k;
    while (hi - lo > 0.005) { const m = (lo + hi) / 2; if (C.offset(Sw, -m).length) lo = m; else hi = m; }
    d = hi / k; // (just past the widest: no floor left at the bottom, only the centre lines)
  }
  return { ...v, k, r, h, S, width, dmax, d, boards };
}

// A flat end mill to clear a region to a depth: the largest one that leaves
// no corner behind (a round bit leaves a fillet in a sharp corner: area
// (1 - pi/4) r^2 a corner), or small enough for the fillet to be little
// (r under 0.85 mm: it stands 0.35 mm into the gap at most). Failing that,
// the smallest bit, and the plan warns: the plug binds in those corners.
const FILLET_OK = 0.85; // mm: the end mill's radius a corner may be left with
const LEFT_OK = 0.02;   // mm2: area an end mill may leave and count as clearing it all
const REST_OK = 0.01;   // or this share of the area: the V-bit clears what's left
function flatFor(tools, region, depth, material) {
  const maxD = material === 'aluminum' ? 8 : 12.8;
  const flats = tools.filter((t) => isEndMill(t)).sort((x, y) => y.diameter - x.diameter);
  const ok = flats.filter((t) => t.diameter <= maxD && fluteOk(t, depth) && C.offset(region, -t.diameter / 2).length);
  if (!ok.length) return { tool: null, clean: false, left: 0 };
  // What it can't reach: real wood, not the offsets' rounding slivers (which add up along a long curve)
  const memo = new Map();
  const left = (t) => {
    if (!memo.has(t.diameter)) memo.set(t.diameter, C.cleanLoops(C.difference(region, C.offset(C.offset(region, -t.diameter / 2), t.diameter / 2)), 1e-3)
      .filter((l) => C.offset([l], -0.03).length).reduce((s, l) => s + Math.abs(C.loopArea(l)), 0));
    return memo.get(t.diameter);
  };
  // A little left is fine: the V-bit clears it after (inlayrest). So the biggest (fastest) bit that leaves no more
  // than 1 % of the area beyond what the smallest leaves anyway: where no end mill fits (letters a hair apart), a
  // smaller one gains nothing
  const total = C.area(region), base = left(ok[ok.length - 1]);
  const clean = (t) => left(t) <= base + Math.max(LEFT_OK, REST_OK * total) || t.diameter / 2 <= FILLET_OK;
  const pick = ok.find(clean);
  return pick ? { tool: pick, clean: true, left: left(pick) } : { tool: ok[ok.length - 1], clean: false, left: left(ok[ok.length - 1]) };
}

// A bit picked by hand: what it can't reach, and whether that's little (the V-bit clears what's left either way)
function flatWith(t, region) {
  const left = C.cleanLoops(C.difference(region, C.offset(C.offset(region, -t.diameter / 2), t.diameter / 2)), 1e-3)
    .filter((l) => C.offset([l], -0.03).length).reduce((s, l) => s + Math.abs(C.loopArea(l)), 0);
  return { tool: t, clean: left <= Math.max(LEFT_OK, REST_OK * C.area(region)) || t.diameter / 2 <= FILLET_OK, left };
}

const bbox = (loops) => C.bounds(loops);
// The largest of f over every point of some paths (a spread would overflow the stack on big ones)
const maxOf = (paths, f) => { let m = -Infinity; for (const l of paths) for (const q of l) { const v = f(q); if (v > m) m = v; } return m; };

// The distance from a point to the nearest edge of some loops
function distTo(loops, x, y) {
  let best = Infinity;
  for (const l of loops) for (let i = 0, n = l.length; i < n; i++) {
    const [ax, ay] = l[i], [bx, by] = l[(i + 1) % n], dx = bx - ax, dy = by - ay, q = dx * dx + dy * dy;
    const t = q ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / q)) : 0;
    const d = Math.hypot(x - ax - t * dx, y - ay - t * dy);
    if (d < best) best = d;
  }
  return best;
}

// The V-bit clears what the end mill could not reach (gaps between letters, sharp corners): rings in from the
// edge of what's left, `step` apart, with points no more than 0.3 mm apart, each [x, y, depth below the top].
// depthAt(x, y) says how deep the tip may go there.
function restLoops(left, step, depthAt) {
  // Area by area (nearest next), each area's rings from its edge in: each ring a band beside the last one cut
  const areas = C.regions(left);
  const out = [];
  let at = null;
  while (areas.length) {
    let bi = 0;
    if (at) { let bd = Infinity; areas.forEach((r, i) => { for (const [x, y] of r[0]) { const dd = Math.hypot(x - at[0], y - at[1]); if (dd < bd) { bd = dd; bi = i; } } }); }
    const region = areas.splice(bi, 1)[0];
    let halved = false;
    for (let off = 0.02; ; off += step) {
      let rings = C.cleanLoops(C.offset(region, -off), 1e-4);
      // Past the last ring the middle can be nearly a whole step away, and the ridge there twice as tall as
      // between two rings: a ring half a step in (once) keeps it within half a step
      if (!rings.length && !halved && off > 0.02) { halved = true; off -= step / 2; rings = C.cleanLoops(C.offset(region, -off), 1e-4); }
      if (!rings.length) break;
      for (const l of rings) {
        const pts = [];
        for (let i = 0; i < l.length; i++) {
          const [ax, ay] = l[i], [bx, by] = l[(i + 1) % l.length], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 0.3));
          for (let q = 0; q < n; q++) { const x = ax + ((bx - ax) * q) / n, y = ay + ((by - ay) * q) / n; pts.push([x, y, depthAt(x, y)]); }
        }
        if (pts.length > 2) { out.push(pts); at = pts[0]; }
      }
      if (off > 2000) break; // (a runaway guard only: a floor 4 m across)
    }
  }
  return out;
}

// The third program: after the plugs are glued in, a flat end mill takes the plugs' backing (and the surface gap)
// off, flush with the pocket board. The cut stays round the plugs (their outlines and lip, a little over);
// everywhere else the board is below the cut. Z zero is the pocket board's surface, not the top of the plugs.
function planSurface(a, tools, job, limits) {
  const part = 'surface';
  const inlay = inlayOf(job);
  const material = materialKey(inlay.plug.material); // what it cuts is the plug board's backing
  const L = (v) => len(v, job.units);
  const warnings = [];
  const finish = job.finish || 'balanced';
  const S = inlayRegion(a, false); // the plug goes in face down: the drawing as it is, not mirrored
  const dp = depthPlan(S, inlay, tools, job.toolOverride?.vbit);
  const k = dp.k;
  const g = inlayShapes(dp.S, { ...inlay, depth: dp.d }, k, dp.width);
  const Tp = inlay.pocket.thickness;
  // The plug's foot and backing, above the board's surface: measured after gluing (inlay.standing), else from the
  // plug board's thickness as typed (a board thicker than typed would meet the first pass in a rapid)
  const computed = inlay.extra + Math.max(0, inlay.plug.thickness - g.dm);
  const measured = inlay.standing > 0;
  const above = measured ? inlay.standing : computed;
  const H = Tp + above;                                          // the assembled piece's height
  const outerB = C.regions(g.B).map((r) => r[0]);
  const footprint = outerB.length ? C.cleanLoops(C.union(outerB), TINY) : [];
  // Round the plugs: what's left of the lip (not cut out: up to the lip, sawn or trimmed by hand), and 3 mm more for
  // the zero found again after gluing
  // (the plug's cleared ring as its plan makes it: the lip, or wider for the bit that clears it, or auto)
  const lip = inlay.cutout !== 'off' ? 0 : footprintLip(a, tools, job, limits);
  const region = footprint.length ? C.cleanLoops(C.offset(footprint, lip + 3), TINY) : [];
  const b = (S.length ? bbox(S) : { minX: 0, minY: 0, maxX: a.size[0], maxY: a.size[1] });
  const m = inlay.margin;
  const stock = { minX: b.minX - m, minY: b.minY - m, maxX: b.maxX + m, maxY: b.maxY + m, bottom: 0, top: H, thickness: H };
  stock.width = stock.maxX - stock.minX; stock.depth = stock.maxY - stock.minY;
  const pJob = { ...job, material, finish, zero: { ...(job.zero || { xy: 'front-left' }), z: 'surface' }, inlay: { ...inlay, part: 'surface' } };
  const ops = [];
  if (!region.length) warnings.push({ kind: 'empty', text: 'The drawing has no shapes to surface round.' });
  else if (above < 0.05) warnings.push({ kind: 'empty', text: 'Nothing stands above the pocket board: there is nothing to surface.' });
  else {
    const maxD = material === 'aluminum' ? 8 : 12.8;
    // The fastest bit that fits the area and reaches a pass. A surfacing bit is made for it (any size); an end mill
    // up to maxD. Size alone isn't speed: the spindle's power can hold a wide bit to thin passes, where a narrower
    // one goes deeper. Quick figures (passes x area / stepover / feed) for each, the toolpaths timed for the best
    // three, the fastest used. Within 5 % of the fastest the bigger is kept (fewer laps, fewer seams).
    const flats = tools.filter((t) => (t.kind === 'surfacing' || (isEndMill(t) && t.diameter <= maxD)) && fluteOk(t, Math.min(above, 6)) && C.offset(region, -t.diameter / 2).length)
      .sort((x, y) => y.diameter - x.diameter);
    let tool = flats[0];
    if (flats.length > 1 && !job.toolOverride?.surface) {
      const area = C.area(region);
      const quick = flats.map((t) => {
        const f = feeds(t, material, finish, limits);
        return { t, s: f.feed > 0 ? (Math.ceil(above / f.stepdown - 1e-6) * area) / f.stepover / f.feed : Infinity };
      }).sort((x, y) => x.s - y.s);
      const timed = quick.slice(0, 3).map(({ t }) => {
        const op = { id: 'surface', kind: 'pocket', enabled: true, noWalls: true, tool: t, zTop: H, zBottom: Tp, region, feeds: feeds(t, material, finish, limits) };
        return { t, s: runTime(toolpaths({ stock, analysis: { top: H, size: [stock.width, stock.depth, H] }, ops: [op], job: pJob, limits }), { maxRapid: limits.maxRapid || 5000 }) };
      });
      const best = Math.min(...timed.map((x) => x.s));
      tool = timed.filter((x) => x.s <= best * 1.05 + 1e-6).reduce((b, x) => (x.t.diameter > b.t.diameter ? x : b)).t;
    }
    if (!tool) warnings.push({ kind: 'notool', text: 'No end mill in your Tool Library fits the area to surface.' });
    // (its walls are all in the backing that goes: no finishing pass round them)
    else ops.push({ id: `surface@${Tp}`, role: 'surface', kind: 'pocket', label: 'Surface the top', tool, zTop: H, zBottom: Tp, region, noWalls: true, detail: `${L(above)} off${measured ? ' (as measured)' : ''}, flush with the board` });
    if (!measured) warnings.push({ kind: 'standing', text: `Starts ${L(above)} above the pocket board: the plug board as typed (${L(inlay.plug.thickness)}) less its cut, plus the surface gap. Measure how high the plugs stand once glued and enter it under Plugs stand, so the first pass doesn’t start inside the wood.` });
  }
  for (const op of ops) {
    const over = job.toolOverride?.[op.role] ?? job.toolOverride?.[op.id];
    if (over) { const t = tools.find((x) => x.id === over); if (t) op.tool = t; }
    op.enabled = !job.disabled?.[`${part}:${op.id}`]; // (per part: two parts can share an op's id)
    op.feeds = feeds(op.tool, material, finish, limits);
  }
  const zero = { ...zeroPoint(stock, pJob.zero), z: Tp }; // Z zero on the board's surface
  return { analysis: { top: H, size: [stock.width, stock.depth, H] }, stock, zero, ops, warnings, job: pJob, limits, inlay: { part: 'surface', k, d: dp.d, deep: dp.width && dp.d < dp.dmax - 1e-6 ? dp.d - dp.h : dp.d, dmax: dp.dmax, byWidth: dp.width, db: g.db, dm: g.dm, h: dp.h, vbit: null, usedVbit: dp.tool?.id ?? null, shapes: g } };
}

const PAD = 6; // mm: the lip when blank, before a wider one is weighed

// How far past the plug's foot its board is cleared (the plug's plan's ring)
const ringCache = new WeakMap();
function footprintLip(a, tools, job, limits) {
  const key = JSON.stringify([{ ...job, inlayPart: null }, limits, tools.map((t) => [t.id, t.diameter, t.kind, t.fluteLength, t.angle, t.tip])]);
  const c = ringCache.get(a) || new Map();
  ringCache.set(a, c);
  if (!c.has(key)) {
    let ring = PAD;
    try { ring = planInlay(a, tools, job, 'plug', limits).inlay.ring ?? PAD; } catch { /* PAD */ }
    if (c.size > 8) c.clear();
    c.set(key, ring);
  }
  return c.get(key);
}

// part: 'pocket' | 'plug' | 'surface'. a: analyze2d of the drawing as sized.
// A blank lip (auto): the plug is planned at PAD, and if a wider lip lets a bigger end mill clear round it a fifth
// faster (the tip planPart gives), planned again at that width. plan.inlay.pad: the lip used.
// A V-carved sign whose strokes are wider than its V-bit's cone: the bit stops at a flat floor and shaves it in rings.
// A wider V-bit in the library that makes the whole V down the middle, when it saves a fifth of the time and a minute:
// { id, name, angle, deep, wasDeep, seconds, was } or null. (Times from the toolpaths, so asked for after the plan.)
export function widerVbit(a, tools, job, limits = {}) {
  if (inlayOf(job).sign.cut === 'endmill') return null;
  const S = signRegion(a), secs = (p) => runTime(toolpaths(p), { maxRapid: limits.maxRapid || 5000 });
  if (!S.length) return null;
  const now = planInlay(a, tools, job, 'sign', limits), used = tools.find((t) => t.id === now.inlay.usedVbit);
  if (!used || !now.inlay.shapes.F.length || now.warnings.some((w) => w.kind === 'notool')) return null;
  const cone = (t) => Math.min(now.inlay.dmax0, reachOf(t)) * Math.tan(half(t)), seen = new Set();
  const wide = tools.filter((t) => t.kind === 'vbit' && t.angle > 0 && t.id !== used.id && reachOf(t) > 0 && cone(t) > cone(used) && !C.offset(S, -cone(t)).length)
    .sort((x, y) => Math.abs(x.angle - used.angle) - Math.abs(y.angle - used.angle) || x.diameter - y.diameter)
    .filter((t) => !seen.has(t.angle) && seen.add(t.angle)).slice(0, 3);
  if (!wide.length) return null;
  const was = secs(now);
  let best = null;
  for (const t of wide) {
    const p = planInlay(a, tools, { ...job, toolOverride: { ...job.toolOverride, vbit: t.id } }, 'sign', limits);
    if (p.warnings.some((w) => w.kind === 'notool')) continue;
    const s = secs(p);
    // (one of the same angle keeps the look: taken over a faster one)
    if (s < was * 0.8 && was - s >= 60 && (!best || (s < best.seconds && Math.abs(best.angle - used.angle) > 0.5))) best = { id: t.id, name: t.name, angle: t.angle, deep: p.inlay.deep, wasDeep: now.inlay.deep, seconds: s, was };
  }
  return best;
}

export function planInlay(a, tools, job, part, limits = {}) {
  if (part === 'surface') return planSurface(a, tools, job, limits);
  if (part === 'sign') {
    const p = inlayOf(job).sign.cut === 'endmill' ? planFlatSign(a, tools, job, limits) : planPart(a, tools, job, 'sign', limits, 0, false);
    // (the parts of the drawing in the order they are cut: paths.js finishes each before the next)
    const S = signRegion(a);
    return S.length ? { ...p, letters: cutOrder(a, S) } : p;
  }
  const asked = inlayOf(job).pad;
  if (asked != null && asked !== '' && Number.isFinite(+asked)) return planPart(a, tools, job, part, limits, +asked, false);
  const first = planPart(a, tools, job, part, limits, PAD, true);
  if (part !== 'plug') return first;
  const tip = first.warnings.find((w) => w.kind === 'lip');
  const mins = (x) => (x < 90 ? `${Math.round(x)} s` : `${Math.round(x / 60)} min`);
  const secs = (p) => runTime(toolpaths(p), { maxRapid: limits.maxRapid || 5000 });
  const done = (p, w, text) => { p.warnings = p.warnings.filter((x) => x.kind !== 'lip'); p.warnings.push({ kind: 'lipauto', pad: w, text }); return p; };
  if (tip) return done(planPart(a, tools, job, part, limits, tip.pad, true), tip.pad, `Lip ${len(tip.pad, job.units)} (auto): wide enough for the ${tip.tool} to clear around the plug, about ${tip.time} instead of ${tip.was}. The plug board must be that much bigger; type a lip to set your own.`);
  // A bigger end mill that doesn't fit the 6 mm ring may still be faster with a lip wide enough for it, the V-bit's
  // rings taking the narrow gaps it can't enter (between letters). The next two up are planned and timed.
  const clear = first.ops.find((o) => o.role === 'clear');
  if (!clear || job.toolOverride?.clear) return first;
  const material = materialKey(inlayOf(job).plug.material), maxD = material === 'aluminum' ? 8 : 12.8, dm = first.inlay.dm;
  const seen = new Set();
  const small = first.ops.find((o) => o.role === 'cleanup')?.tool || clear.tool; // (with two end mills, the small one)
  const bigger = tools.filter((t) => isEndMill(t) && t.diameter > small.diameter + 0.5 && t.diameter <= maxD && fluteOk(t, dm))
    .sort((x, y) => x.diameter - y.diameter).filter((t) => !seen.has(t.diameter) && seen.add(t.diameter)).slice(0, 2);
  let best = { p: first, s: secs(first) };
  const was = best.s;
  for (const t of bigger) {
    const w = Math.max(PAD, Math.ceil((t.diameter + 0.5) * 2) / 2);
    const p = planPart(a, tools, job, part, limits, w, true, t);
    const s = secs(p);
    if (s < best.s * 0.8 && best.s - s >= 60) best = { p, s, t, w };
  }
  return best.t ? done(best.p, best.w, `Lip ${len(best.w, job.units)} (auto): wide enough for the ${best.t.name} to clear around the plug, the V-bit taking the gaps it can\u2019t enter: about ${mins(best.s)} instead of ${mins(was)}. The plug board must be that much bigger; type a lip to set your own.`) : first;
}

// Clearing with end mills, for one board: opFor (an op to clear a region), timeOf (ops timed from their toolpaths)
// and twoBits (a bigger end mill for the bulk)
function clearing({ tools, material, finish, limits, stock, T, job }) {
  const timeOf = (list) => runTime(toolpaths({ stock, analysis: { top: T, size: [stock.width, stock.depth, T] }, ops: list, job: job, limits }), { maxRapid: limits.maxRapid || 5000 });
  const opFor = (t, region, depth, rough, id) => ({ id, kind: 'pocket', enabled: true, rough, tool: t, zTop: T, zBottom: T - depth, region, feeds: feeds(t, material, rough ? 'fast' : finish, limits) });
  // The bigger end mill worth adding to `small`, and the area small must clear after it: from a quick figure (volume
  // over removal rate) first, then the toolpaths for the best (tool change included). Worth it: a fifth and 30 s saved.
  function twoBits(small, region, depth, rough) {
    const maxD = material === 'aluminum' ? 8 : 12.8;
    const area = C.area(region);
    const rate = (t) => { const f = feeds(t, material, rough ? 'fast' : finish, limits); return f.feed * Math.min(f.stepdown, depth) * Math.min(f.stepover, t.diameter * 0.95); };
    const restOf = (t) => {
      const left = C.cleanLoops(C.difference(region, C.offset(C.offset(region, -t.diameter / 2), t.diameter / 2)), 1e-3).filter((l) => C.offset([l], -0.03).length);
      return left.length ? C.cleanLoops(C.intersection(C.offset(left, small.diameter + 0.5), region), 1e-3) : [];
    };
    const single = (area * depth) / rate(small) * 60;
    let best = null;
    const seen = new Set();
    for (const t of tools) {
      if (!isEndMill(t) || t.diameter < Math.max(small.diameter * 1.5, small.diameter + 1.5) || t.diameter > maxD || !fluteOk(t, depth) || seen.has(t.diameter)) continue;
      seen.add(t.diameter);
      if (!C.offset(region, -t.diameter / 2).length) continue;
      const rest = restOf(t);
      const s = (area * depth) / rate(t) * 60 + (C.area(rest) * depth) / rate(small) * 60 + 30;
      if (s < single * 0.8 && (!best || s < best.s)) best = { big: t, region: rest, s };
    }
    if (!best) return null;
    const one = timeOf([opFor(small, region, depth, rough, 'a')]);
    const both = timeOf([opFor(best.big, region, depth, rough, 'a'), ...(best.region.length ? [opFor(small, best.region, depth, rough, 'b')] : [])]);
    return both < one * 0.8 && one - both >= 30 ? { big: best.big, region: best.region, saved: one - both } : null;
  }
  return { timeOf, opFor, twoBits };
}

// A sign's lines: open lines (single-line letters, a drawing's lines) engraved along them, and shapes set to
// Outline followed just inside their edge, so the groove's outer side is the letter's edge. One tool (role
// 'line'): the one given (the V-bit; an end mill sign's end mill) unless another is picked; a pen or a drag knife
// works too.
function signLines(a, tools, job, { inlay, T, warnings, L, tool: usual }) {
  const strokes = a.shapes.filter((s, i) => !a.loops[i] && s.pts.length > 1);
  // (even-odd, as the drawing nests: analyze2d turns every loop anticlockwise, so a nonzero union fills counters)
  const edges = C.cleanLoops(C.unionEvenOdd(a.loops.filter((l, i) => l && a.shapes[i].style === 'outline')), TINY);
  if (!strokes.length && !edges.length) return [];
  const textLines = a.shapes.some((s) => s.style === 'stroke');
  const id = job.toolOverride?.line;
  const tool = (id != null ? tools.find((t) => t.id === id) : null) || usual
    || tools.filter((t) => isEndMill(t) && t.diameter <= 3.2).sort((x, y) => y.diameter - x.diameter)[0]
    || tools.find((t) => t.kind === 'vbit' && t.angle > 0) || null;
  if (!tool) { warnings.push({ kind: 'notool', text: 'Engraving and outlining need a V-bit or a small end mill in your Tool Library.' }); return []; }
  const isV = tool.kind === 'vbit' || tool.kind === 'chamfer', drag = tool.kind === 'pen' || tool.kind === 'drag knife';
  const want = inlay.sign.lineDepth > 0 ? inlay.sign.lineDepth : 1;
  const deep = drag ? Math.min(want, 0.5) : isV ? Math.min(want, reachOf(tool)) : want;
  if (!isV && !drag && !fluteOk(tool, deep)) warnings.push({ kind: 'notool', text: `${tool.name} is too short for the lines: its flutes are ${L(tool.fluteLength)} long and the line depth is ${L(deep)}.` });
  // The groove's half width at the top: the tip runs this far inside an Outline shape's edge
  const halfW = isV ? tipRadius(tool) + deep * Math.tan(half(tool)) : drag ? 0 : tool.diameter / 2;
  const width = isV ? 2 * halfW : drag ? 0.3 : tool.diameter;
  const out = [];
  const what = `${L(deep)} deep \u00b7 ${isV ? `${L(width)} wide at the top (${Math.round(tool.angle)}\u00b0 bit)` : drag ? tool.kind : `a groove ${L(width)} wide`}`;
  if (strokes.length) {
    let run = 0;
    for (const s of strokes) for (let q = 1; q < s.pts.length; q++) run += Math.hypot(s.pts[q][0] - s.pts[q - 1][0], s.pts[q][1] - s.pts[q - 1][1]);
    out.push({ id: `engrave@${T - deep}`, role: 'line', kind: 'online', label: textLines ? 'Engrave the single-line letters' : 'Engrave the lines', tool, zTop: T, zBottom: T - deep, width, lines: strokes.map((s) => ({ pts: s.pts, closed: !!s.closed, order: s.order ?? null })), detail: `${what} \u00b7 ${Math.round(run)} mm of line` });
  }
  if (edges.length) {
    const inside = halfW > 0 ? C.cleanLoops(C.offset(edges, -halfW), TINY) : edges;
    // (each letter's place in the text: the smallest outline a groove lies in)
    const placed = a.shapes.map((s, i) => ({ s, l: a.loops[i] })).filter((x) => x.l && x.s.style === 'outline' && x.s.order != null)
      .sort((p, q) => Math.abs(C.loopArea(p.l)) - Math.abs(C.loopArea(q.l))).map((x) => ({ order: x.s.order, near: C.offset([x.l], 2 * halfW + 0.05) }));
    if (inside.length < edges.length) warnings.push({ kind: 'thin', text: `Parts of the Outline letters are narrower than the ${isV ? 'V' : 'bit'} (${L(width)}): they are left out. Use a shallower line depth or a finer bit.` });
    if (inside.length) out.push({ id: `outline@${T - deep}`, role: 'line', kind: 'online', label: 'Outline the letters', tool, zTop: T, zBottom: T - deep, width, lines: inside.map((l) => ({ pts: l, closed: true, order: placed.find((x) => x.near.some((n) => C.pointInLoop(l[0], n)))?.order ?? null })), detail: `just inside their edge \u00b7 ${what}` });
  }
  return out;
}

// force: an end mill to clear with (as if picked), for weighing a wider lip
function planPart(a, tools, job, part, limits, pad, auto, force = null) {
  const sign = part === 'sign', pk = part !== 'plug'; // (pk: cut as the pocket is: a sign's V-carve is one)
  const inlay = { ...inlayOf(job), pad };
  // A sign: always by width, to its own max (blank: half its board); no plug, so the glue gap only spaces the
  // V-bit's rings in a floor (as a pocket's)
  if (sign) Object.assign(inlay, { depthBy: 'width', maxDepth: inlay.sign.maxDepth > 0 ? inlay.sign.maxDepth : inlay.sign.thickness / 2, gap: INLAY_DEFAULTS.gap, pocket: inlay.sign });
  const mine = inlay[part];
  const material = materialKey(mine.material);
  const L = (v) => len(v, job.units), Lt = (v) => len(v, job.units, job.units === 'in' ? 3 : 2); // (Lt: a tip's fine sizes)
  const warnings = [];
  const ops = [];
  const T = mine.thickness;
  const finish = job.finish || 'balanced';
  const pJob = { ...job, material, finish, zero: job.zero || { xy: 'front-left', z: 'top' }, inlay: { ...inlay, part } };

  const drawn = sign ? signRegion(a) : inlayRegion(a, part === 'plug');
  const dp = depthPlan(drawn, inlay, tools, job.toolOverride?.vbit, part === 'plug' ? inlayRegion(a, false) : drawn, !sign);
  const { tool: vbit, vbits, need, reaches, k, r: tipR, h, S, width: byWidth } = dp;
  const open = a.shapes.length - a.loops.filter(Boolean).length;
  const textLines = a.shapes.some((s) => s.style === 'stroke');
  if (open && !sign) warnings.push({ kind: 'open', text: textLines ? 'Single-line letters can\u2019t be inlaid (they have no inside): pick an outline font for them, or make a Sign, which engraves them.' : `${open} open line${open > 1 ? 's' : ''} in the drawing: an inlay needs closed shapes, so they are left out.` });
  // (a sign's lines and outlines need no V-carve: its V-bit is asked for only when there is something to carve)
  const vNeeded = !sign || S.length > 0;
  if (vbit && !reaches) warnings.push({ kind: 'notool', text: `${vbit.name} can't make a ${L(need)} deep wall (its cone is ${L(vbit.diameter / 2)} wide at most and its flutes ${vbit.fluteLength ? L(vbit.fluteLength) : 'unknown'} long). Pick another V-bit, or a shallower depth.` });
  if (!vbit && vNeeded) warnings.push({ kind: 'notool', text: vbits.length ? `No V-bit in your Tool Library reaches ${L(need)} deep and is wide enough for it.` : sign ? 'A V-carve needs a V-bit in your Tool Library.' : 'An inlay needs a V-bit in your Tool Library.' });
  // (drawn, but all of it narrower than the bit's flat tip)
  const lostToTip = tipR > 0 && drawn.length ? 100 * (1 - C.area(C.intersection(S, drawn)) / Math.max(C.area(drawn), TINY)) : 0;
  if (lostToTip > 3) warnings.push({ kind: 'thin', text: `Parts of the drawing narrower than the V-bit\u2019s ${Lt(2 * tipR)} tip (${Math.round(lostToTip)} % of its area) are not cut: the tip can\u2019t enter them. Use a sharper bit.` });
  else if (!S.length && !(sign && a.shapes.length)) warnings.push({ kind: 'empty', text: sign ? 'The drawing has nothing to carve.' : 'The drawing has no closed shapes to inlay.' });

  // (and wood the closing fills: a gap or a hole the tip can't enter from the plug's side. A corner's fillet is less
  // than 4 r2)
  const filled = tipR > 0 && !sign && S.length ? C.difference(S, C.offset(drawn, 0.005)) : [];
  if (filled.length && (S.length < tipShape(drawn, tipR, false).length || filled.some((l) => C.area([l]) > 4 * tipR * tipR))) warnings.push({ kind: 'filled', text: `Gaps or holes in the drawing narrower than the V-bit\u2019s ${Lt(2 * tipR)} tip are filled in: on the plug the tip can\u2019t enter them. Use a sharper bit to keep them.` });

  const d = dp.d;
  const vReach = vbit ? reachOf(vbit) : Infinity;
  const g = inlayShapes(S, { ...inlay, depth: d }, k, byWidth);
  const dm = g.dm;
  const dropped = byWidth ? 0 : C.area(S) - C.area(g.B);
  const droppedPct = (100 * dropped) / Math.max(C.area(S), TINY);
  if (S.length && vbit && !g.B.length) warnings.push({ kind: 'thin', text: `Every shape is narrower than ${L(2 * d * k)}: nothing is left at ${L(d)} deep with this bit. Use a shallower depth or a sharper bit.` });
  else if (droppedPct > 3) warnings.push({ kind: 'thin', text: `Parts of the drawing narrower than ${L(2 * d * k)} (${Math.round(droppedPct)} % of its area) are not cut: a V-bit ${L(d)} deep needs room. Use a shallower depth or a sharper bit to keep them.` });

  // The cut area and the stock round it
  // The plug: the floor is cleared round its foot, at least MIN_RING wide whatever the lip: with nothing
  // cleared beside the V-bit's path it would cut a groove with wood standing on both sides
  const outerB = C.regions(g.B).map((r) => r[0]);
  const ringOf = (w) => C.cleanLoops(C.difference(C.offset(outerB, w), g.B), TINY);
  let ring = Math.max(inlay.pad, MIN_RING);
  let cutTool = null;
  // A bit picked in Operations is planned with from the start: what it leaves (the V-bit's rest), the ring it needs
  const picked = (role) => { const id = job.toolOverride?.[role]; return id != null ? tools.find((t) => t.id === id) || null : null; };
  const pickedClear = picked('clear') || force, pickedCleanup = picked('cleanup');
  if (part === 'plug' && g.B.length) {
    // ... and wide enough for the end mill that will clear it: the bit that clears a 6 mm ring, plus a hair
    const probe = pickedClear || flatFor(tools, ringOf(Math.max(inlay.pad, 6)), g.dm, material).tool;
    if (probe) ring = Math.max(ring, probe.diameter + 0.2);
    // The cut-out runs along the plug's foot, the V-bit's path: its kerf, a bit wide, lies wholly in the cleared floor
    if (inlay.cutout !== 'off') {
      const maxD = material === 'aluminum' ? 8 : 12.8, reachNeeded = T + (job.throughDepth ?? 0.3);
      const flats = tools.filter((t) => isEndMill(t) && t.diameter <= maxD && fluteOk(t, reachNeeded)).sort((x, y) => y.diameter - x.diameter);
      cutTool = picked('cutout') || flats.find((t) => probe && t.id === probe.id) || flats.slice().sort((x, y) => Math.abs(x.diameter - 6.35) - Math.abs(y.diameter - 6.35))[0] || null;
      if (cutTool) ring = Math.max(ring, cutTool.diameter + 0.5);
    }
  }
  const flatRegion = pk ? g.F : ringOf(ring);
  const reach = pk ? drawn : C.offset(outerB, ring); // (as drawn: a flat tip rounding its corners doesn't move the stock)
  // (a sign: the whole drawing, its lines and outlines too)
  const b = reach.length && !sign ? bbox(reach) : { minX: 0, minY: 0, maxX: a.size[0], maxY: a.size[1] };
  const m = inlay.margin;
  const stock = { minX: b.minX - m, minY: b.minY - m, maxX: b.maxX + m, maxY: b.maxY + m, bottom: 0, top: T, thickness: T };
  stock.width = stock.maxX - stock.minX; stock.depth = stock.maxY - stock.minY;

  const depth = pk ? d : dm; // how deep the end mill goes
  // (a bad one: Load is held back when a cut goes below the board; the other board is checked too, so it shows in
  // whichever part is on screen, before the pocket is cut for a plug that can't be)
  if (T <= depth && S.length) warnings.push({ kind: 'notool', text: `The ${part}'s board (${L(T)}) is no thicker than its cut (${L(depth)}): use thicker wood or a shallower depth.` });
  if (sign) { /* one board: no glue gap or plug board to check */ } else if (S.length && vbit && inlay.gap >= d) warnings.push({ kind: 'notool', text: `The glue gap (${L(inlay.gap)}) must be less than the pocket depth (${L(d)}): the plug would have no wall.` });
  else if (S.length && vbit && h > d - 0.1) warnings.push({ kind: 'notool', text: `The V-bit\u2019s ${Lt(2 * tipR)} tip is too wide for a pocket ${L(d)} deep: it can\u2019t cut the wall. Use a sharper bit, or a deeper pocket.` });
  // Seated, the pocket's wall and the bit's flat tip leave h of wood at the wall's foot, and the plug settles RIDGE (by width) into the V
  else if (h > 0 && S.length && vbit && inlay.gap < h + (byWidth ? RIDGE : 0)) warnings.push({ kind: 'gap', text: `The V-bit\u2019s ${Lt(2 * tipR)} tip leaves the pocket ${Lt(h)} shallower at the foot of its walls. With a ${L(inlay.gap)} glue gap the plug rests there and a line shows round it: make the glue gap ${Lt(Math.ceil((h + (byWidth ? RIDGE : 0)) * 20) / 20)} or more.` });
  const otherT = part === 'pocket' ? inlay.plug.thickness : inlay.pocket.thickness, otherCut = part === 'pocket' ? dm : d;
  if (sign) { /* (as above) */ } else if (S.length && vbit && otherT <= otherCut + (part === 'pocket' ? 1.5 : 0)) warnings.push({ kind: 'notool', text: part === 'pocket'
    ? `The plug board (${L(otherT)}) is too thin for this depth: the plug's cut is ${L(otherCut)} and needs about 1.5 mm behind it. Use a thicker plug board or a shallower depth before cutting the pocket.`
    : `The pocket board (${L(otherT)}) is no thicker than the pocket (${L(otherCut)}).` });
  else if (part === 'plug' && T > depth && T - depth < 1.5) warnings.push({ kind: 'thin', text: `The plug's stock leaves only ${L(T - depth)} behind the plug: use thicker wood so it holds.` });

  let flatTool = null;
  // Two end mills: always, never, or (auto) when a tool changer makes the change cheap
  const useTwo = inlay.twoBits === 'on' || (inlay.twoBits !== 'off' && !!limits.atc);
  const mins = (s) => (s < 90 ? `${Math.round(s)} s` : `${Math.round(s / 60)} min`);
  const { timeOf, opFor, twoBits } = clearing({ tools, material, finish, limits, stock, T, job: pJob });
  // 3. The V-bit clears where the end mill could not reach (r: its radius; 0, none: all of the area). Left there,
  // wood between two letters (or in a sharp corner) stands proud of where the other board's surface comes, and the
  // plug won't sit flush. Pocket: the tip at the floor's depth inside the floor, rings close enough that between
  // them the cut is still below the plug's face (the glue gap allows g·k either side). Plug: the tip goes as deep as
  // it can without touching the plug's wall (db + its distance from the foot / k, no deeper than the cleared floor
  // or the cone reaches), which takes everything outside the foot down to the pocket board's surface or lower.
  // Returns the ops (with feeds, to be timed), or null when the rings would run over 60 m (not worth timing).
  // A V-bit's feeds as for an end mill its cone's width at the top (no wider than the bit), ramping at 15 degrees.
  // The walls and centre lines are cut in levels of equal area (a full V groove's is depth^2 k), about 6 mm2 each:
  // what the 1/4" end mill takes in a pass. (The end mill model's step-downs, 0.35 of a diameter, are far too fine
  // for a cone.) levels: depths below the top, the last the op's own.
  const vFeeds = (op) => { const f = feeds({ ...op.tool, diameter: Math.min(op.tool.diameter, op.width) }, material, finish, limits); return { ...f, rampAngle: Math.max(f.rampAngle || 0, 15) }; };
  const vLevels = (depth) => { const n = Math.max(1, Math.ceil((depth * depth * k) / V_AREA - 1e-9)); return Array.from({ length: n }, (_, i) => depth * Math.sqrt((i + 1) / n)); };
  // A V-bit's op, planned for a perfect cone: lifted by h for its flat tip (never above the top)
  const lift = (op) => {
    if (h > 0) {
      const up = (z) => Math.min(T, z + h), at = ([x, y, z]) => [x, y, up(z)];
      op.zBottom = up(op.zBottom);
      if (op.levels) op.levels = op.levels.map(up).filter((z, i, l) => i === l.length - 1 || z < T - 0.02);
      if (op.corners) op.corners = op.corners.map((w) => w.map(at));
      if (op.kind !== 'inlayv') op.loops = op.loops.map((l) => l.map(at));
      op.id = `${op.id.split('@')[0]}@${op.zBottom}`;
    }
    return op;
  };
  function restOps(r, all = false) {
    if (!vbit || !flatRegion.length) return [];
    const reached = r ? C.offset(C.offset(flatRegion, -r), r) : [];
    // (slivers thinner than 0.06 mm are the offsets' rounding, not wood left)
    const left = C.cleanLoops(C.difference(flatRegion, reached), 1e-3).filter((l) => C.offset([l], -0.03).length);
    if (!left.length) return [];
    const step = pk ? Math.max(0.1, Math.min(0.4, 1.8 * (d - g.db) * k)) : 0.25;
    if (!all && C.area(left) / step > 60000) return null;
    const area = C.intersection(C.offset(left, step), flatRegion);
    // (0.05 mm clear of the wall: exactly tangent, a bit's runout would nick it)
    const bOut = pk ? null : new Outline(g.B); // (bucketed: every ring point asks)
    // (the flat tip itself reaches the floor, d or dm, once it is its own radius off the wall)
    const fOut = pk && h > 0 ? new Outline(g.F) : null;
    const depthAt = pk ? (fOut ? (x, y) => d + Math.min(h, fOut.dist(x, y) / k) : () => d)
      : (x, y) => Math.min(dm + h, vReach, g.db + Math.max(0, bOut.dist(x, y) - 0.05) / k);
    const out = [];
    const rest = restLoops(area, step, depthAt);
    if (rest.length) {
      const deepest = maxOf(rest, (p) => p[2]);
      out.push({ id: `inlayrest@${T - deepest}`, role: 'vbit', kind: 'inlayrest', enabled: true, label: pk ? 'V-bit the narrow places in the floor' : 'V-bit between the letters and in tight corners', tool: vbit, zTop: T, zBottom: T - deepest, loops: rest.map((l) => l.map(([x, y, z]) => [x, y, T - z])), width: Math.min(vbit.diameter, 2 * deepest * k), detail: `${r ? 'where the end mill can\u2019t reach' : 'in rings'} \u00b7 up to ${L(deepest - h)} deep` });
    }
    // Down the middle of what the rings take (its centre lines, where they run out): rings step apart leave a
    // ridge between them under the plug's face, but past the last ring a part's middle can be nearly a step away,
    // and in a gap narrowing to a point (between a letter's strokes) the rings stop short of its tip. Along the
    // centre lines, each point as deep as the rings would be there.
    // (one pass at depth: it takes only the ridges the rings leave, in what they've cut)
    const mids = centreLines(C.offset(area, -0.01), 1e6)
      .map((p) => simplifyPath(p.map(([x, y]) => [x, y, depthAt(x, y)]), 0.01, k))
      .filter((p) => p.length > 1);
    if (mids.length) {
      const deepest = maxOf(mids, (q) => q[2]);
      out.push({ id: `inlaymid@${T - deepest}`, role: 'vbit', kind: 'inlaycentre', enabled: true, levels: [], label: pk ? 'V-bit the middle of what the rings take' : 'V-bit down the middle of the gaps', tool: vbit, zTop: T, zBottom: T - deepest, loops: mids.map((p) => p.map(([x, y, z]) => [x, y, T - z])), width: Math.min(vbit.diameter, 2 * deepest * k), detail: `along the centre lines, so no ridge stands past the last ring \u00b7 up to ${L(deepest - h)} deep` });
    }
    for (const op of out) { lift(op); op.feeds = vFeeds(op); }
    return out;
  }

  if (vbit && g.B.length) {
    // 1. the flat end mill clears the floor (pocket) or the background (plug). (A V-carve narrower everywhere than
    // the V at its max has no floor: the V-bit does it all.)
    let flat = !flatRegion.length ? { tool: null, none: true } : pickedClear ? flatWith(pickedClear, flatRegion) : flatFor(tools, flatRegion, depth, material);
    // The V-bit can clear in rings what an end mill would (each ring a band beside what's cut): where only a small
    // end mill fits (a narrow floor), that can be faster than its many step-downs. The end mills that fit, and the
    // V-bit alone, are timed with what each leaves to the V-bit, and the fastest is used.
    // (The V-bit alone: the pocket only. There every edge of what's left is cut already, by the wall pass or the end
    // mill, so each ring is a band; the plug's cleared ring has solid wood at its outer edge, where a ring would be
    // a full V. The plug weighs its end mills, each with the V-bit's rings for what it leaves.)
    let vOnly = false;
    if (flatRegion.length && !pickedClear) {
      const maxD = material === 'aluminum' ? 8 : 12.8;
      const seen = new Set(), cands = [];
      for (const t of tools.filter((x) => isEndMill(x) && x.diameter <= maxD && fluteOk(x, depth)).sort((x, y) => y.diameter - x.diameter)) {
        if (seen.has(t.diameter) || !C.offset(flatRegion, -t.diameter / 2).length) continue;
        // (the plug: only a bit that fits its ring, so what's left beside the solid wood outside is corners)
        if (part === 'plug' && t.diameter + 0.2 > ring + 1e-6) continue;
        seen.add(t.diameter); cands.push(t);
      }
      const rough = part === 'plug';
      const timed = [...cands.slice(0, 3), ...(flat.tool && !cands.slice(0, 3).includes(flat.tool) ? [flat.tool] : []), ...(pk ? [null] : [])].map((t) => {
        const rest = restOps(t ? t.diameter / 2 : 0);
        if (rest === null) return null; // too much for the V-bit's rings
        return { t, s: timeOf([...(t ? [opFor(t, flatRegion, depth, rough, 'c')] : []), ...rest]) };
      }).filter(Boolean).sort((x, y) => x.s - y.s);
      const best = timed[0], now = timed.find((x) => x.t === flat.tool);
      // (a fifth faster and 30 s, or no end mill fits at all)
      if (best && (!flat.tool || (best.t !== flat.tool && now && best.s < now.s * 0.8 && now.s - best.s >= 30))) {
        if (best.t) flat = flatWith(best.t, flatRegion); else { flat = { tool: null, none: true }; vOnly = true; }
      }
    }
    flatTool = flat.tool;
    if (flat.tool) {
      if (!flat.clean) {
        // Narrow places the bit can't enter stay uncut (a ridge in the pocket: the plug won't seat); a few corners only bind a little
        const strips = flat.left > 5;
        warnings.push({ kind: 'corners', text: strips
          ? `${flat.tool.name} can't reach ${Math.round(flat.left)} mm\u00b2 of the ${sign ? 'floor' : part === 'pocket' ? 'pocket floor' : 'cleared area'}: places narrower than ${L(flat.tool.diameter)} stay uncut${sign ? '' : `, and the ${part === 'pocket' ? 'plug' : 'pocket'} won't seat there`}. Use a smaller end mill, or a shallower depth.`
          : `${flat.tool.name} leaves the tightest corners rounded${sign ? '' : `: the ${part === 'pocket' ? 'plug' : 'pocket'} may bind there`}. A smaller end mill clears them.` });
      }
      // The plug's background is all waste (the cut-out and the Surface program take it off): cut it hard, no finishing pass
      const rough = part === 'plug', how = rough ? ' \u00b7 waste: fast, no finishing pass' : '';
      const name = sign ? 'Clear the floor' : part === 'pocket' ? 'Clear the pocket floor' : 'Clear around the plug';
      // (a clearing bit picked by hand is used alone; a picked cleanup bit is the small one)
      const two = useTwo && !pickedClear ? twoBits(pickedCleanup || flat.tool, flatRegion, depth, rough) : null;
      // No tool changer (auto): offered when one bit change by hand saves 3 minutes or more
      if (!useTwo && inlay.twoBits !== 'off' && !pickedClear) {
        const offer = twoBits(flat.tool, flatRegion, depth, rough);
        if (offer && offer.saved >= 180) warnings.push({ kind: 'twobits', text: `Two end mills, the ${offer.big.name} for the bulk and then the ${flat.tool.name} for what it leaves, would save about ${mins(offer.saved)} on the ${part}, for one bit change by hand.` });
      }
      if (two) {
        flatTool = pickedCleanup || flat.tool;
        // A big end mill takes the bulk, the small one what it leaves (the V-bit after them, the rest)
        ops.push({ id: `pocket@${T - depth}`, role: 'clear', kind: 'pocket', label: name, tool: two.big, zTop: T, zBottom: T - depth, region: flatRegion, rough, detail: `${L(depth)} deep \u00b7 the bulk${how}` });
        ops.push({ id: `cleanup@${T - depth}`, role: 'cleanup', kind: 'pocket', label: `${name}: what the bigger bit leaves`, tool: flat.tool, zTop: T, zBottom: T - depth, region: two.region, rough, detail: `${L(depth)} deep \u00b7 two end mills save about ${mins(two.saved)}${how}` });
      } else ops.push({ id: `pocket@${T - depth}`, role: 'clear', kind: 'pocket', label: name, tool: flat.tool, zTop: T, zBottom: T - depth, region: flatRegion, rough, detail: `${L(depth)} deep${how}` });
    } else if (!flat.none) warnings.push({ kind: 'notool', text: 'No end mill in your Tool Library fits the area to clear.' });
    // 2. the V-bit makes the sloped wall: tip at the bottom, on the outline
    // of the floor (pocket) or of the plug's foot (plug, outside it)
    // The plug's wall is as tall as the pocket's less the gap; the end mill
    // took the background deeper, so below the wall the plug's foot is straight
    // (a flat tip: the plug's wall is cut down to its foot with the flat at the foot's depth, h further down the same
    // slope, so its path is the flat's radius outside the foot)
    const vDepth = pk ? d : g.db + h;
    const loops = pk ? g.F : (h > 0 ? C.cleanLoops(C.offset(g.B, tipR), TINY) : g.B).map((l) => l.slice().reverse());
    const width = 2 * vDepth * k;
    // (the pocket's square corners: the tip climbs into each on its last lap; the plug's foot has them sharp already)
    const corners = pk ? g.corners.map((w) => w.map(([x, y, z]) => [x, y, T - z])) : [];
    if (loops.length) ops.push(lift({ id: `inlayv@${T - vDepth}`, role: 'vbit', kind: 'inlayv', label: sign ? 'V-carve the walls' : part === 'pocket' ? 'V-bit the pocket walls' : 'V-bit the plug walls', tool: vbit, zTop: T, zBottom: T - vDepth, loops, corners, width, levels: vLevels(vDepth).map((z) => T - z), detail: `${L(Math.max(0, vDepth - h))} deep · ${L(width)} wide at the top · ${Math.round(vbit.angle)}° bit${corners.length ? ` · up into ${corners.length} square corner${corners.length > 1 ? 's' : ''}` : ''}` }));

    // A flat tip leaves a step h high at the wall's foot. A sign shows it, so it is cut again with the flat's rim on
    // the floor's edge, at the floor's own depth: the same wall, all the way down. (An inlay hides it: the glue gap.)
    if (sign && h > 0.02 && g.F.length) {
      const foot = C.cleanLoops(C.offset(g.F, -tipR), TINY);
      if (foot.length) ops.push({ id: `inlayfoot@${T - d}`, role: 'vbit', kind: 'inlayv', label: 'V-carve the foot of the walls', tool: vbit, zTop: T, zBottom: T - d, loops: foot, corners: [], width: Math.min(vbit.diameter, 2 * (d + h) * k), levels: vLevels(d).map((z) => T - z).filter((z, i, l) => i === l.length - 1 || h > d * 0.5), detail: `${L(d)} deep \u00b7 the step the ${Lt(2 * tipR)} tip leaves there` });
    }
    // (lifted right up to the surface, a pass cuts nothing)
    for (let i = ops.length - 1; i >= 0; i--) if (ops[i].role === 'vbit' && ops[i].zBottom > T - 0.01) ops.splice(i, 1);

    // 2b. A V-carve's narrow places: the V-bit down their centre lines, as deep as the width there lets its cone
    // go (touching both sides; 0.01 mm short, for the points between). The places the wall pass reaches are left to
    // it: a point is skipped when one place that pass cuts holds its whole cone: the floor (cut to d) within d*k - r
    // of it, or a point of a corner climb as much deeper as it is far (with 0.04 mm to spare: the climbs are
    // sampled). (What it cuts as a whole is more than that: a cone can lie in the union of two without either
    // holding it.)
    if (byWidth && pk) {
      const done = g.reached.length ? new Outline(g.reached) : null, floor = g.F.length ? new Outline(g.F) : null;
      const climbs = g.corners.flat();
      const keep = done ? (x, y, r) => {
        if (!done.inside(x, y)) return true;
        if (floor && (floor.inside(x, y) || floor.dist(x, y) <= d * k - r + 0.04)) return false;
        for (const [qx, qy, qz] of climbs) if (qz * k - r + 0.04 >= Math.hypot(qx - x, qy - y)) return false;
        return true;
      } : null;
      // (on S 0.01 mm in, with round joins: its inside corners become small arcs, so the lines reach in between
      // two of them; the distance from there is 0.01 short, the margin the points between need)
      const paths = centreLines(C.offset(g.S, -0.01), d * k, { keep })
        .map((p) => simplifyPath(p.map(([x, y, r]) => [x, y, Math.min(d, Math.max(0, r) / k)]), 0.01, k))
        .filter((p) => p.length > 1 && maxOf([p], (q) => q[2]) > h + 0.05);
      if (paths.length) {
        const deepest = maxOf(paths, (q) => q[2]);
        let run = 0;
        for (const p of paths) for (let q = 1; q < p.length; q++) run += Math.hypot(p[q][0] - p[q - 1][0], p[q][1] - p[q - 1][1]);
        ops.push(lift({ id: `inlaycentre@${T - deepest}`, role: 'vbit', kind: 'inlaycentre', label: 'V-carve the narrow places along their centre lines', tool: vbit, zTop: T, zBottom: T - deepest, levels: vLevels(deepest).map((z) => T - z), loops: paths.map((p) => p.map(([x, y, z]) => [x, y, T - z])), width: Math.min(vbit.diameter, 2 * deepest * k), detail: `as deep as each place’s width allows, up to ${L(deepest - h)} · ${Math.round(run)} mm of line` }));
      }
    }

    // 3. The V-bit clears where the end mill could not reach. Left there, wood between two letters (or in a
    // sharp corner) stands proud of where the other board's surface comes, and the plug won't sit flush.
    // Pocket: the tip at the floor's depth inside the floor, rings close enough that between them the cut is
    // still below the plug's face (the glue gap allows g·k either side). Plug: the tip goes as deep as it can
    // without touching the plug's wall (db + its distance from the foot / k, no deeper than the cleared floor),
    // which takes everything outside the foot down to the pocket board's surface or lower.
    if (vOnly || (!flatTool && byWidth && pk && flatRegion.length)) for (let i = warnings.length - 1; i >= 0; i--) if (warnings[i].kind === 'notool' && /area to clear/.test(warnings[i].text)) warnings.splice(i, 1);
    if (flatTool || vOnly || (byWidth && pk && flatRegion.length)) {
      const rest = restOps(flatTool ? flatTool.diameter / 2 : 0, true) || [];
      // The V-bit takes what the end mill left: the plug seats there after all
      if (rest.length) for (let i = warnings.length - 1; i >= 0; i--) if (warnings[i].kind === 'corners') warnings.splice(i, 1);
      if (vOnly && rest.length) rest[0].detail += ` \u00b7 all of the ${pk ? 'floor' : 'cleared area'}: faster than an end mill here`;
      ops.push(...rest);
    }

    // 4. A flat tip leaves a groove's bottom (a narrow stroke's, a corner's) flat, short of the point its walls run
    // to, and the plug's ridge there is a sharp one: it would stand on that and hold the plug out of the pocket. So
    // the ridges' tops are taken off, by what the pocket's grooves really leave and no more (ridgeTops).
    if (part === 'plug' && h > 0) {
      const tops = ridgeTops(g.B, k, tipR, g.db)
        .map((p) => simplifyPath(p.map(([x, y, z]) => [x, y, Math.min(dm, z) + h]), 0.01, k))
        .filter((p) => p.length > 1);
      if (tops.length) {
        const deepest = maxOf(tops, (q) => q[2]);
        ops.push(lift({ id: `inlaytop@${T - deepest}`, role: 'vbit', kind: 'inlaycentre', levels: [], label: 'V-bit the ridges\u2019 tops flat', tool: vbit, zTop: T, zBottom: T - deepest, loops: tops.map((p) => p.map(([x, y, z]) => [x, y, T - z])), width: Math.min(vbit.diameter, 2 * deepest * k), detail: `up to ${Lt(h)} off, so they clear the flat the ${Lt(2 * tipR)} tip leaves in the pocket\u2019s grooves` }));
      }
    }
  }

  if (sign) ops.push(...signLines(a, tools, job, { inlay, T, warnings, L, tool: vbit || dp.vbits[0] }));

  // 3. The plug: cut it out of the board (last: it frees the piece), along its foot: the V-bit's path, where the
  // plug is widest and its wall ends. The piece's side is then flush with that wall and it mates into the pocket
  // without trimming. (A lip left outside the foot would be wider than the pocket's opening.)
  if (part === 'plug' && inlay.cutout !== 'off' && vbit && g.B.length && ops.length) {
    const footprint = C.cleanLoops(C.union(outerB), TINY);
    const through = job.throughDepth ?? 0.3;
    const reachNeeded = T + through;
    const tool = cutTool;
    if (!tool) warnings.push({ kind: 'notool', text: `No end mill in your Tool Library is long enough to cut the plug out (${L(reachNeeded)}).` });
    else {
      const tabbed = inlay.cutout === 'tabs';
      ops.push({ id: `cutout@${-through}`, role: 'cutout', kind: 'cutout', label: 'Cut the plug out', tool, zTop: T, zBottom: -through, region: footprint, tabs: tabbed, rough: true, detail: `through, along the plug's foot${tabbed ? ` \u00b7 ${inlay.tabs} tabs` : ''} \u00b7 waste side: fast` });
      // Tabs hold in the kerf: the floor's backing is T - dm thick, so no taller than that
      const backing = T - dm;
      pJob.tabs = { enabled: tabbed, count: Math.max(1, Math.round(inlay.tabs)), ...tabDefaults(material) };
      pJob.tabs.height = Math.max(0.4, Math.min(pJob.tabs.height, backing * 0.6));
      if (backing < 1) warnings.push({ kind: 'thin', text: `Only ${L(backing)} of backing is left behind the plug: thicker wood, or a shallower cut, so it holds.` });
    }
  }

  // A wider lip can let a bigger end mill clear around the plug, faster (the area is waste: Fast settings).
  // Estimated from laps, passes and feed; suggested when it saves a fifth of the time and 20 s or more.
  const clear = ops.find((o) => o.role === 'clear');
  if (part === 'plug' && clear && !job.toolOverride?.clear) {
    const maxD = material === 'aluminum' ? 8 : 12.8;
    const perim = (w) => C.offset(outerB, w / 2).reduce((s, l) => s + C.loopLength(l), 0);
    const secs = (t, w) => {
      const f = feeds(t, material, 'fast', limits);
      const laps = 1 + Math.ceil(Math.max(0, w - t.diameter - 1e-6) / Math.min(f.stepover, t.diameter * 0.475));
      return (Math.ceil(dm / f.stepdown - 1e-6) * laps * perim(w)) / f.feed * 60;
    };
    // (the bit that clears the ring: with two end mills, the small one)
    const ringBit = ops.find((o) => o.role === 'cleanup')?.tool || clear.tool;
    const now = secs(ringBit, ring);
    // Quick figures first; the fastest few are checked (that the lip makes the plan pick that bit), best first
    const cands = [];
    for (const t of tools) {
      if (!isEndMill(t) || t.diameter <= ringBit.diameter + 0.5 || t.diameter > maxD || !fluteOk(t, dm)) continue;
      const through = inlay.cutout !== 'off' && fluteOk(t, T + (job.throughDepth ?? 0.3));
      const w = Math.ceil(Math.max(MIN_RING, t.diameter + 0.2, through ? t.diameter + 0.5 : cutTool ? cutTool.diameter + 0.5 : 0, inlay.pad) * 2) / 2;
      if (w <= inlay.pad + 1e-6) continue;
      const s = secs(t, w);
      if (s < now * 0.8 && !cands.some((c) => c.t.diameter === t.diameter)) cands.push({ t, w, s });
    }
    cands.sort((x, y) => x.s - y.s);
    let best = null;
    for (const c of cands.slice(0, 3)) if (flatFor(tools, ringOf(c.w), dm, material).tool?.diameter === c.t.diameter) { best = c; break; }
    // The quick figure leaves out ramps, links and a counter's middle: the times said are from the toolpaths
    const real = (t, w) => {
      const op = { id: 'lip', kind: 'pocket', enabled: true, rough: true, tool: t, zTop: T, zBottom: T - dm, region: ringOf(w), feeds: feeds(t, material, 'fast', limits) };
      return runTime(toolpaths({ stock, analysis: { top: T, size: [stock.width, stock.depth, T] }, ops: [op], job: pJob, limits }), { maxRapid: limits.maxRapid || 5000 });
    };
    const min = (s) => (s < 90 ? `${Math.round(s)} s` : `${Math.round(s / 60)} min`);
    if (best) {
      best.s = real(best.t, best.w);
      // against what the plan does now: one end mill, or two
      const was = timeOf(ops.filter((o) => o.role === 'clear' || o.role === 'cleanup').map((o) => opFor(o.tool, o.region, dm, true, o.id)));
      if (!(best.s < was * 0.8 && was - best.s >= 20)) best = null;
      else best.now = was;
    }
    if (best) warnings.push({ kind: 'lip', pad: best.w, tool: best.t.name, time: min(best.s), was: min(best.now), text: `A ${L(best.w)} lip lets the ${best.t.name} clear around the plug: about ${min(best.s)} instead of ${min(best.now)}.` });
  }

  for (const op of ops) {
    const over = job.toolOverride?.[op.role] ?? job.toolOverride?.[op.id];
    if (over) { const t = tools.find((x) => x.id === over); if (t) op.tool = t; }
    op.enabled = !job.disabled?.[`${part}:${op.id}`]; // (per part: two parts can share an op's id)
    const vk = op.kind === 'inlayv' || op.kind === 'inlayrest' || op.kind === 'inlaycentre' || (op.role === 'line' && (op.tool.kind === 'vbit' || op.tool.kind === 'chamfer'));
    // (a V-bit's ramp: its point enters easily, and at the wood's 4 degrees a deep wall's ramp ran 90 mm a loop)
    op.feeds = vk ? vFeeds(op) : feeds(op.tool, material, op.rough ? 'fast' : finish, limits);
  }

  const analysis = { top: T, size: [stock.width, stock.depth, T] };
  // (deep: the deepest cut, for the user: with no place as wide as the max needs, the flat tip stops h short of d)
  return { analysis, stock, zero: zeroPoint(stock, pJob.zero), ops, warnings, job: pJob, limits, inlay: { part, k, d, deep: byWidth && d < dp.dmax - 1e-6 ? d - h : d, dmax: dp.dmax, dmax0: sign ? inlay.maxDepth : dp.dmax, byWidth, pad, padAuto: auto, ring, db: g.db, dm, h, vbit: vbit?.id ?? null, usedVbit: vbit?.id ?? null, shapes: g } };
}

// ---- A sign cut with an end mill: straight walls, a flat floor or right through the board (docs/end-mill-signs.md)

const LEAST_BIT = 1;    // mm: no finer bit is chosen by itself (it can be picked)
const BRIDGE_OK = 3;    // mm: wood between two through cuts narrower than this is warned about (a judgement, not tested)

// Whether a round bit (d across) cuts all of a shape: it gets into every part of it, in one piece, and leaves no more
// than rounded corners. Each part of the drawing (a letter, a stencil letter's strokes) is judged on its own, so a
// comma isn't lost in a long line of text.
const entersCache = new WeakMap();
function enters(S, d) {
  const memo = entersCache.get(S) || new Map();
  entersCache.set(S, memo);
  const key = Math.round(d * 1000);
  if (!memo.has(key)) memo.set(key, C.regions(S).every((region) => {
    const r = d / 2, inner = C.cleanLoops(C.offset(region, -r), 1e-4);
    if (C.regions(inner).length !== 1) return false; // it doesn't fit, or a neck keeps it out of a part
    // (0.01 mm over: the offsets' rounding would leave a hairline all round a slanted edge)
    const lost = C.regions(C.cleanLoops(C.difference(region, C.offset(inner, r + 0.01)), 1e-3)), left = lost.map((g) => C.area(g));
    // (8 %: chosen by eye on both stencil fonts, where only the strokes' ends come out rounded. Four square corners lose
    // 0.86 r2 however small the shape. A sharp tip loses more, whatever the bit: 2.4 r2 at 30 degrees, 5 r2 at 18; a
    // bigger piece, or one nearly as wide as the bit, is a stroke or a serif it can't enter)
    return left.reduce((x, y) => x + y, 0) <= Math.max(0.08 * C.area(region), 0.9 * r * r) && left.every((x) => x <= 5 * r * r) && lost.every((g) => !C.offset(g, -0.75 * r).length);
  }));
  return memo.get(key);
}
// The drawing as the finest bit cuts it: without its specks, and apart where shapes only touch (letters set tight).
// Which bit suits the rest is judged on this. specks: whether something in the drawing is lost altogether.
// scale: the same for the drawing made that much bigger (measured at this size).
const coarseCache = new WeakMap();
function coarse(S, scale = 1) {
  if (scale !== 1 || !coarseCache.has(S)) {
    const r = LEAST_BIT / 2 / scale, C1 = C.cleanLoops(C.offset(C.offset(S, -r), r), TINY);
    const got = { S1: C1, specks: C.regions(S).some((g) => C.area(g) > 0.02 && !C.offset(g, -r).length) };
    if (scale !== 1) return got;
    coarseCache.set(S, got);
  }
  return coarseCache.get(S);
}
// The widest bit that cuts all of a drawing (to 0.02 mm; at most 25 mm)
const widestCache = new WeakMap();
function widestBit(S) {
  if (!S.length) return 0;
  if (!widestCache.has(S)) {
    let lo = 0, hi = 0.5;
    while (hi < 25 && enters(S, hi)) { lo = hi; hi *= 1.5; }
    while (hi - lo > 0.02) { const m = (lo + hi) / 2; if (enters(S, m)) lo = m; else hi = m; }
    widestCache.set(S, lo);
  }
  return widestCache.get(S);
}
// How much bigger (or, under 1, smaller) a drawing must be for a bit to get everywhere in it. Made bigger, details too
// fine to count at this size do, so it is measured again at each size until it holds. Null: at no sensible size.
function scaleFor(S, d) {
  let s = d / widestBit(coarse(S).S1);
  for (let n = 0; s > 1 && n < 8; n++) {
    if (!(s <= 50)) return null;
    const next = d / widestBit(coarse(S, s).S1);
    if (next <= s * 1.002) return s;
    s = next;
  }
  return s <= 1 ? s : null;
}
// The narrowest wood left between two cuts, when it is under `most` (else null): the drawing grown until two of its
// parts meet, or one closes on itself and cuts off the wood inside it (a ring held by one bridge)
function narrowestWood(S, most) {
  const n = C.regions(S).length;
  const joined = (w) => {
    const grown = C.regions(C.cleanLoops(C.offset(S, w / 2), 1e-4));
    if (grown.length < n) return true;
    const loose = (p) => S.some((l) => C.loopArea(l) < 0 && C.pointInLoop(p, l)); // (wood no bridge held anyway)
    return grown.some((g) => g.slice(1).some((h) => Math.abs(C.loopArea(h)) > 1 && !loose(h[0])));
  };
  if (!n || !joined(most)) return null;
  let lo = 0, hi = most;
  while (hi - lo > 0.05) { const m = (lo + hi) / 2; if (joined(m)) hi = m; else lo = m; }
  return lo;
}

function planFlatSign(a, tools, job, limits) {
  const inlay = { ...inlayOf(job), pad: 0 }, mine = inlay.sign, T = mine.thickness;
  const material = materialKey(mine.material), finish = job.finish || 'balanced';
  const L = (v) => len(v, job.units);
  const pJob = { ...job, material, finish, zero: job.zero || { xy: 'front-left', z: 'top' }, inlay: { ...inlay, part: 'sign' } };
  const warnings = [], ops = [];
  const S = signRegion(a);
  const through = !!mine.through, below = job.throughDepth ?? 0.3;
  const depth = through ? T + below : mine.flatDepth > 0 ? mine.flatDepth : INLAY_DEFAULTS.sign.flatDepth;
  const m = inlay.margin;
  const stock = { minX: -m, minY: -m, maxX: a.size[0] + m, maxY: a.size[1] + m, bottom: 0, top: T, thickness: T };
  stock.width = stock.maxX - stock.minX; stock.depth = stock.maxY - stock.minY;
  const text = a.shapes.some((s) => s.layer === 'text-fill'), them = text ? 'letters' : 'shapes';
  const picked = (role) => { const id = job.toolOverride?.[role]; return id != null ? tools.find((t) => t.id === id && t.kind === 'flat') || null : null; };
  const { S1, specks } = coarse(S), widest = widestBit(S1);
  const { opFor, timeOf, twoBits } = clearing({ tools: tools.filter((t) => t.diameter >= LEAST_BIT), material, finish, limits, stock, T, job: pJob });
  const timed = new Map(), secs = (t) => { if (!timed.has(t)) timed.set(t, timeOf([opFor(t, S, depth, false, 'a')])); return timed.get(t); };
  let bit = null, least = null; // (least: the smallest the drawing can be for the bit used, as a share of this size)
  if (!S.length && !a.shapes.length) warnings.push({ kind: 'empty', text: 'The drawing has nothing to cut.' });
  if (S.length) {
    if (!through && depth >= T - 1e-6) warnings.push({ kind: 'notool', text: `The board (${L(T)}) is no thicker than its cut (${L(depth)}): use thicker wood, a shallower depth, or cut through the board.` });
    // The end mills that cut all of it: the three biggest are timed, and the fastest is used (a bigger one with fewer
    // flutes can be slower). None: the biggest that leaves little more than the finest one would (and it is said)
    const maxD = material === 'aluminum' ? 8 : 12.8;
    const fit = tools.filter((t) => isEndMill(t) && t.diameter >= LEAST_BIT && t.diameter <= maxD).sort((x, y) => y.diameter - x.diameter);
    const long = fit.filter((t) => fluteOk(t, depth));
    const all = long.filter((t, i) => t.diameter <= widest + 1e-6 && long.findIndex((x) => x.diameter === t.diameter) === i).slice(0, 3);
    if (!picked('letters') && all.length > 1) all.sort((x, y) => secs(x) - secs(y));
    const some = () => {
      const left = (t) => C.area(C.difference(S, C.offset(C.offset(S, -t.diameter / 2), t.diameter / 2)));
      const can = long.filter((t, k) => C.offset(S, -t.diameter / 2).length && long.findIndex((x) => x.diameter === t.diameter) === k);
      const most = can.length ? left(can[can.length - 1]) + 0.02 * C.area(S) : 0;
      return can.find((t) => left(t) <= most) || null;
    };
    bit = picked('letters') || all[0] || some();
    if (!bit) warnings.push({ kind: 'notool', text: !fit.length ? 'Cutting with an end mill needs one in your Tool Library.' : !long.length ? `No end mill in your Tool Library is long enough to cut ${L(depth)} deep.` : `The ${them} are too small for the end mills in your Tool Library that cut ${L(depth)} deep: make them bigger, or V-carve them.` });
    if (through) {
      const loose = S.filter((l) => C.loopArea(l) < 0).length;
      if (loose) warnings.push({ kind: 'loose', count: loose, text: `${loose === 1 ? 'A middle falls' : `${loose} middles fall`} out when it is cut through${text ? ' (as in O and A). A stencil font holds them with bridges' : ': nothing holds the wood inside a closed shape'}.` });
      const wood = narrowestWood(S, BRIDGE_OK);
      if (wood !== null) warnings.push({ kind: 'bridge', text: `The narrowest wood left between two cuts is ${L(wood)}: it may break. Make the ${them} bigger${text ? ' or further apart' : ''}, or don\u2019t cut through.` });
    }
  }
  if (bit) {
    const small = picked('letters2') || bit, how = through ? `through the ${L(T)} board` : `${L(depth)} deep`;
    const label = through ? `Cut the ${them} through` : `Cut the ${them}`;
    const op = (id, role, name, tool, region, detail) => ({ ...opFor(tool, region, depth, false, id), role, label: name, through, detail });
    // (the bit picked by hand is used alone; one picked for what the bigger leaves is the small one)
    const useTwo = !picked('letters') && inlay.twoBits !== 'off';
    const two = useTwo ? twoBits(small, S, depth, false) : null;
    const mins = (s) => (s < 90 ? `${Math.round(s)} s` : `${Math.round(s / 60)} min`);
    const both = two && (inlay.twoBits === 'on' || limits.atc), used = both ? small : bit;
    least = scaleFor(S, used.diameter);
    // What the bit that finishes them can't do: reach, or get in
    if (!fluteOk(used, depth)) warnings.push({ kind: 'notool', text: `${used.name} is too short: its flutes are ${L(used.fluteLength)} long and the cut is ${L(depth)} deep.` });
    if (specks || used.diameter > widest + 1e-6) {
      const fits = used.diameter <= widest + 1e-6; // (then only the specks are lost)
      const short = tools.filter((t) => isEndMill(t) && t.diameter >= LEAST_BIT && t.diameter <= widest + 1e-6 && !fluteOk(t, depth)).sort((x, y) => y.diameter - x.diameter)[0];
      warnings.push({ kind: 'small', scale: fits ? null : least, text: fits ? 'Tiny specks in the drawing are too small to cut and are left out.'
        : `Parts of the ${them} are too narrow for the ${used.name} and stay uncut.${short && used === bit && !picked('letters') ? ` The ${short.name} would fit, but its flutes (${L(short.fluteLength)}) are too short for ${L(depth)}.` : ''}` });
    }
    if (both) {
      ops.push(op(`letters@${T - depth}`, 'letters', label, two.big, S, `${how} \u00b7 the bulk`));
      ops.push(op(`letters2@${T - depth}`, 'letters2', `${label}: what the bigger bit leaves`, small, two.region, `${how} \u00b7 two end mills save about ${mins(two.saved)}`));
    } else {
      ops.push(op(`letters@${T - depth}`, 'letters', label, bit, S, how));
      if (two && two.saved >= 180) warnings.push({ kind: 'twobits', text: `Two end mills, the ${two.big.name} for the bulk and then the ${bit.name} for what it leaves, would save about ${mins(two.saved)}, for one bit change by hand.` });
    }
  }
  // Lines and Outline letters, at the line depth: with the same bit where it is fine enough, so no other is loaded
  ops.push(...signLines(a, tools, job, { inlay, T, warnings, L, tool: bit && bit.diameter <= 3.2 ? bit : tools.filter((t) => isEndMill(t) && t.diameter >= LEAST_BIT && t.diameter <= 3.2).sort((x, y) => y.diameter - x.diameter)[0] || null }));
  for (const op of ops) {
    op.enabled = !job.disabled?.[`sign:${op.id}`];
    const v = op.role === 'line' && (op.tool.kind === 'vbit' || op.tool.kind === 'chamfer');
    op.feeds = feeds(v ? { ...op.tool, diameter: Math.min(op.tool.diameter, op.width) } : op.tool, material, finish, limits);
  }
  return { analysis: { top: T, size: [stock.width, stock.depth, T] }, stock, zero: zeroPoint(stock, pJob.zero), ops, warnings, job: pJob, limits,
    inlay: { part: 'sign', cut: 'endmill', through, least, k: Math.tan((inlay.angle * Math.PI) / 360), d: depth, deep: depth, dmax: depth, byWidth: false, pad: 0, padAuto: false, ring: 0, db: 0, dm: 0, h: 0, vbit: null, usedVbit: null, bit: bit?.id ?? null, widest, shapes: { S } } };
}
