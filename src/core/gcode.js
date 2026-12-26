// The program: every enabled operation's moves in work coordinates, with
// a tool change wherever the tool changes. Only G0/G1, G4, M3/M5, M6 and
// M30, so it runs the same on grblHAL, FluidNC and classic Grbl. A pen or
// drag knife doesn't spin: no M3 (or wait) for it.
import { toolNumber, spins, MATERIALS, FINISHES } from './tools.js';
import { cutRuns } from './order.js';

const num = (v) => {
  const s = (Math.round(v * 1000) / 1000).toFixed(3).replace(/\.?0+$/, '');
  return s === '-0' ? '0' : s;
};

// A comment ends at the first ')' and can't nest. ASCII only: older
// controllers reject other characters.
const ASCII = { '\u00d7': 'x', '\u00b7': '-', '\u00d8': 'D', '\u00b0': ' deg', '\u2019': "'", '\u2026': '...' };
// A comment: printable ASCII, no brackets inside brackets, no ! ? ~ (realtime commands to Grbl, even in a
// comment), and lines of 79 characters at most (Grbl's buffer): a longer one goes on as many lines as it needs
const COMMENT_MAX = 79;
const comment = (text) => {
  const plain = String(text).replace(/[^\x20-\x7e]/g, (c) => ASCII[c] ?? '').replace(/[!?~]/g, '').replace(/\(/g, '[').replace(/\)/g, ']');
  const out = [];
  let line = '';
  for (const word of plain.split(' ')) {
    for (let w = word; w.length;) {
      const room = COMMENT_MAX - 2 - (line ? line.length + 1 : 0);
      if (w.length <= room) { line = line ? `${line} ${w}` : w; w = ''; }
      else if (line) { out.push(line); line = ''; }
      else { out.push(w.slice(0, COMMENT_MAX - 2)); w = w.slice(COMMENT_MAX - 2); }
    }
  }
  if (line || !out.length) out.push(line);
  return out.map((l) => `(${l})`).join('\n');
};

const ZERO_NAMES = {
  'back-left': 'back left corner', 'back-center': 'back edge, middle', 'back-right': 'back right corner',
  'left-center': 'left edge, middle', center: 'center', 'right-center': 'right edge, middle',
  'front-left': 'front left corner', 'front-center': 'front edge, middle', 'front-right': 'front right corner',
};

export function gcode(p, opts = {}) {
  const { name = 'part', numbering = 'slot', safeZHeightMm = null, safeZCommand = false, spindleDelay = 3, saved = null } = opts;
  // safeZCommand: ncSender runs $SAFEZ (see ncsender.js), so the retract
  // follows its Safe Z setting when the program runs. Older ones get the
  // height written in.
  const safeZ = safeZCommand ? '$SAFEZ'
    : Number.isFinite(safeZHeightMm) ? `G53 G0 Z${num(safeZHeightMm)}` : 'G53 G0 Z0';
  const z0 = p.zero;
  const s = p.stock;
  const lines = [
    comment(`inlays: ${name}`),
    comment(`Stock ${num(s.width)} x ${num(s.depth)} x ${num(s.thickness)} mm, ${(MATERIALS[p.job.material] || {}).name || p.job.material}, ${(FINISHES[p.job.finish] || {}).name || p.job.finish}`),
    comment(`Zero: X Y at the ${ZERO_NAMES[p.job.zero.xy] || p.job.zero.xy}${+p.job.zero.dx || +p.job.zero.dy ? ` less the offset X ${num(+p.job.zero.dx || 0)} Y ${num(+p.job.zero.dy || 0)} mm` : ''}, Z on ${p.job.zero.z === 'bed' ? 'the bed' : p.job.zero.z === 'surface' ? "the pocket board's surface (not the top of the plugs)" : 'top of the stock'}`),
  ];
  // An inlay's pocket and plug fit only when cut from the same settings: they're written in each program
  if (p.inlay && p.job.inlay && p.inlay.part === 'sign') {
    const v = p.ops.find((o) => o.role === 'vbit')?.tool, ln = p.ops.find((o) => o.role === 'line');
    if (v) lines.push(comment(`Sign: V-carved ${num(p.inlay.deep)} mm deep at most (by width), ${v.name} (${num(v.angle)} deg${v.tip > 0 ? `, ${num(v.tip)} mm tip` : ''})`));
    const flat = p.inlay.cut === 'endmill' && p.ops.find((o) => o.role === 'letters');
    if (flat) lines.push(comment(`Sign: cut ${p.inlay.through ? `through the board, ${num(p.job.throughDepth ?? 0.3)} mm into the spoilboard` : `${num(p.inlay.deep)} mm deep`}, ${flat.tool.name}`));
    if (ln) lines.push(comment(`Sign: lines ${num(ln.zTop - ln.zBottom)} mm deep, ${ln.tool.name}`));
  } else if (p.inlay && p.job.inlay) {
    const v = p.ops.find((o) => o.role === 'vbit')?.tool, i = p.job.inlay;
    lines.push(comment(`Inlay: pocket ${num(p.inlay.deep)} mm deep${p.inlay.byWidth ? ' at most (by width)' : ''}${v ? `, ${v.name} (${num(v.angle)} deg${v.tip > 0 ? `, ${num(v.tip)} mm tip` : ''})` : ''}, glue gap ${num(i.gap)} mm, surface gap ${num(i.extra)} mm`));
  }
  const steps = cutRuns(p), ops = steps.map((s) => s.op), said = new Set();
  for (const t of [...new Map(ops.map((o) => [o.tool.id, o.tool])).values()]) lines.push(comment(`T${toolNumber(t, numbering)}: ${t.name}, ${num(t.diameter)} mm`));
  lines.push('G21 G90 G94 G17');

  // A pen or drag knife goes no lower than its flute_length below the
  // stock's top, whatever the op planned; without one, as planned. ncSender's
  // Tool Library doesn't show that field for these types (the Max plunge
  // label, siganberg/ncSender#110, was closed), so only an imported tool or
  // one retyped from an end mill carries it. It only ever raises Z.
  const top = Number.isFinite(s.top) ? s.top : (Number.isFinite(s.bottom) ? s.bottom : 0) + s.thickness;
  let tool = null, last = {}, feed = null, mode = null, floor = -Infinity;
  for (const { op, moves } of steps) {
    if (!tool || op.tool.id !== tool.id) {
      if (tool) lines.push('M5');
      lines.push(safeZ, `M6 T${toolNumber(op.tool, numbering)}`, comment(op.tool.name));
      tool = op.tool;
      floor = !spins(op.tool) && op.tool.fluteLength > 0 ? top - op.tool.fluteLength : -Infinity;
      if (spins(op.tool)) {
        lines.push(`M3 S${op.feeds.rpm}`);
        if (spindleDelay > 0) lines.push(`G4 P${spindleDelay}`);
      } else lines.push(comment('No spindle: this tool does not spin'));
      last = {}; feed = null; mode = null;
    }
    // (a sign goes back to an operation for each letter: its details once)
    lines.push(comment(`${op.label}${op.detail && !said.has(op) ? ': ' + op.detail : ''}`));
    said.add(op);
    for (const m of moves) {
      const x = num(m.x - z0.x), y = num(m.y - z0.y), z = num(Math.max(m.z, floor) - z0.z);
      // A rapid never moves sideways and down at once: across first, then
      // down (going up: up first). After a tool change Z is unknown, so the
      // first rapid always goes across at the safe height before coming down.
      if (m.r && (x !== last.x || y !== last.y) && z !== last.z) {
        const down = last.z === undefined || +z < +last.z;
        const steps = down ? [`X${x} Y${y}`, `Z${z}`] : [`Z${z}`, `X${x} Y${y}`];
        for (const st of steps) { lines.push(`${mode === 'G0' ? '' : 'G0 '}${st}`); mode = 'G0'; }
        last = { x, y, z };
        continue;
      }
      // Nowhere to go (a pass clamped to the floor above): no bare F line
      if (x === last.x && y === last.y && z === last.z) continue;
      const g = m.r ? 'G0' : 'G1';
      let line = g === mode ? '' : g;
      if (x !== last.x) line += ` X${x}`;
      if (y !== last.y) line += ` Y${y}`;
      if (z !== last.z) line += ` Z${z}`;
      if (!m.r && m.f !== feed) { line += ` F${Math.round(m.f)}`; feed = m.f; }
      line = line.trim();
      if (!line || line === g) continue;
      lines.push(line);
      mode = g; last = { x, y, z };
    }
  }
  lines.push('M5', safeZ);
  // The project itself (saved.js), once the cutting is done and before the program ends: nothing after M30 is sure
  // to be kept or read
  if (saved) lines.push(...saved);
  lines.push('M30', '');
  return lines.join('\n');
}

// Run time from the moves: feed moves at their feed, rapids at maxRapid,
// plus the spindle wait at each tool change.
export function runTime(p, { maxRapid = 5000, spindleDelay = 3, toolChange = 30 } = {}) {
  let sec = 0, prev = null, tool = null;
  for (const op of p.ops) if (op.enabled && op.moves) op.seconds = 0;
  for (const { op, moves } of cutRuns(p)) {
    if (!tool || op.tool.id !== tool.id) { sec += (spins(op.tool) ? spindleDelay : 0) + (tool ? toolChange : 0); tool = op.tool; }
    let opSec = 0;
    for (const m of moves) {
      if (prev) {
        const d = Math.hypot(m.x - prev.x, m.y - prev.y, m.z - prev.z);
        opSec += (d / (m.r ? maxRapid : m.f)) * 60;
      }
      prev = m;
    }
    op.seconds += opSec;
    sec += opSec;
  }
  return sec;
}
