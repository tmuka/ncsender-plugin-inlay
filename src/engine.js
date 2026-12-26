// The heavy work, run in a Web Worker (or in the page if workers are
// blocked): planning, the part model and the toolpaths. The page reads the
// drawing (SVG needs the browser's DOM) and sends its shapes here.
// Messages: { id, type, ...args } -> { id, ok, result | error }.
import * as N from './core/index.js';

// The project as the program keeps it (saved.js): its settings with the tools they mean, by name. The V-bit is kept as
// picked, so the pair stays cut with one bit whatever is in the spindle when it is opened again.
function savedLines(project, p, job, tools) {
  const { vbitLoaded, vbitAuto, units, made, ...rest } = job;
  const over = { ...rest.toolOverride };
  const v = p.inlay?.usedVbit;
  if (v != null) over.vbit = v;
  const named = {};
  for (const id of Object.values(over)) { const t = tools.find((x) => x.id === id); if (t) named[id] = { name: t.name, diameter: t.diameter }; }
  return N.packSaved({ ...project, job: { ...rest, toolOverride: over }, tools: named, tip: tools.find((t) => t.id === v)?.tip || 0 });
}

export function createEngine() {
  let a = null; // analyze2d of the drawing as sized

  const handlers = {
    async init() { return true; },

    // shapes: mm polylines, Y up, already sized
    async load({ shapes }) {
      a = N.analyze2d(shapes);
      return { size: a.size, count: a.shapes.length };
    },

    async plan({ tools, job, limits, paths, gcodeOptions, timing }) {
      if (!a) throw new Error('No drawing open.');
      const p = N.planInlay(a, tools, job, { plug: 'plug', male: 'plug', surface: 'surface', sign: 'sign' }[job.inlayPart] || 'pocket', limits);
      const part = N.partMesh2d(p);
      if (paths) N.toolpaths(p);
      const seconds = paths ? N.runTime(p, timing) : 0;
      let gcode = '', kept = true;
      if (paths) {
        const { project, ...opts } = gcodeOptions || {};
        const saved = project ? await savedLines(project, p, job, tools).catch(() => null) : null;
        kept = !project || !!saved;
        gcode = N.gcode(p, { ...opts, saved });
      }
      // Rapids into material, checked here (a worker) and not on the page
      const collisions = paths ? N.simulate(p, N.HeightMap.cellFor(p.stock, 300 * 300)).collisions.map((c) => ({ op: c.op, at: c.at })) : [];
      // Moves go back packed: x, y, z, feed (0 for a rapid)
      for (const op of p.ops) {
        if (!op.moves) continue;
        const t = new Float32Array(op.moves.length * 4);
        op.moves.forEach((m, i) => { t[i * 4] = m.x; t[i * 4 + 1] = m.y; t[i * 4 + 2] = m.z; t[i * 4 + 3] = m.r ? 0 : m.f; });
        op.track = t;
        delete op.moves;
      }
      delete p.letters; // (only the toolpaths need them)
      return { plan: p, gcode, kept, seconds, collisions, part };
    },

    // A wider V-bit that would cut a V-carved sign faster, or null
    async wider({ tools, job, limits }) { return a ? N.widerVbit(a, tools, job, limits) : null; },
  };

  return async function handle(msg) {
    const fn = handlers[msg.type];
    if (!fn) throw new Error(`unknown request ${msg.type}`);
    return fn(msg);
  };
}
