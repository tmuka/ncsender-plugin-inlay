// Tool Library entries as ncCAM uses them, and speeds and feeds per material.
import { startingFeeds, MATERIALS as FEED_MATERIALS } from 'ncsender-feeds';

// Speeds and feeds by material come from ncsender-feeds (QuickCut's
// startingFeeds as a library), so every plugin starts from the same numbers.
// Change a material there, not here.
export const MATERIALS = FEED_MATERIALS;

// A material inlays no longer lists, as one it does: Plastic split into
// HDPE, Acrylic and Polycarbonate.
const RENAMED = { plastic: 'acrylic' };
export const materialKey = (m) => RENAMED[m] || (MATERIALS[m] ? m : 'mdf');

// Fast cuts harder and skips the finishing pass; Smooth takes lighter steps.
export const FINISHES = {
  fast: { name: 'Fast', feed: 1.15, stepdown: 1.2, stepover: 1.1, allowance: 0 },
  balanced: { name: 'Balanced', feed: 1, stepdown: 1, stepover: 1, allowance: 0.2 },
  smooth: { name: 'Smooth', feed: 0.85, stepdown: 0.8, stepover: 0.7, allowance: 0.25 },
};

const ENDMILL_TYPES = new Set(['flat', 'flat end mill', 'endmill', 'end mill', 'flat_end_mill']);

// Tools that don't spin. ncSender (with the drag-knife and pen types)
// refuses M3/M4 while one is loaded and stops the job, so their program
// leaves the spindle off. Older ncSender just carries the type along.
export const NO_SPINDLE = new Set(['pen', 'drag knife']);
export const spins = (tool) => !NO_SPINDLE.has(tool.kind ?? toolKind(tool));

export function toolKind(tool) {
  const t = String(tool.type || '').toLowerCase().replace(/[-_]/g, ' ');
  if (NO_SPINDLE.has(t)) return t;
  // Shaped router bits the library files as flat (keyhole, roundover, cove,
  // bowl): they cut a profile, not a wall or a floor
  if (/keyhole|round ?over|\bcove\b|bowl|ogee|dovetail/i.test(tool.name || '')) return 'profile';
  if (ENDMILL_TYPES.has(t) || t.startsWith('flat')) return 'flat';
  if (t.startsWith('surfac')) return 'surfacing';
  if (t.startsWith('drill')) return 'drill';
  if (t.startsWith('ball')) return 'ball';
  if (t.startsWith('v')) return 'vbit';
  if (t.startsWith('chamfer')) return 'chamfer';
  if (t.startsWith('thread')) return 'threadmill';
  return t || 'flat';
}

// The T number M6 asks for: Settings -> Tool Changer -> Tool Numbering picks
// the Tool ID or the magazine slot. `numbering` is 'toolId', 'slot', or what
// makeNumbering returns.
export function toolNumber(tool, numbering) {
  const mode = typeof numbering === 'string' ? numbering : numbering?.mode;
  if (mode === 'toolId') return tool.toolId ?? tool.id;
  if (tool.toolNumber) return tool.toolNumber;
  return numbering?.manual?.get(tool.id) ?? tool.toolId ?? tool.id;
}

// Slot numbering reads T<n> as slot n, and a number past the magazine as a
// change by hand. A tool in no slot gets a number of its own past the
// magazine: its Tool ID when that is free, else the next free one. Never a
// number inside the magazine, which would load the tool in that slot.
export function makeNumbering(mode, tools, slots = 0, probe = null) {
  if (mode === 'toolId') return { mode };
  const taken = new Set(tools.filter((t) => t.toolNumber).map((t) => t.toolNumber));
  for (let n = 1; n <= slots; n++) taken.add(n);
  if (probe) taken.add(probe);
  const manual = new Map();
  const loose = tools.filter((t) => !t.toolNumber);
  for (const t of loose) {
    const id = t.toolId ?? t.id;
    if (id > slots && !taken.has(id)) { manual.set(t.id, id); taken.add(id); }
  }
  let next = slots + 1;
  for (const t of loose) {
    if (manual.has(t.id)) continue;
    while (taken.has(next)) next++;
    manual.set(t.id, next); taken.add(next);
  }
  return { mode, manual };
}

export function normalizeTools(list) {
  return (list || [])
    .filter((t) => t && t.diameter > 0)
    .map((t) => ({
      id: t.id, toolId: t.toolId ?? t.id, toolNumber: t.toolNumber ?? null,
      name: t.name || `${t.diameter} mm ${toolKind(t)}`,
      kind: toolKind(t), diameter: Number(t.diameter),
      fluteLength: Number(t.dimensions?.flute_length) || null,
      flutes: Number(t.metadata?.flutes) || 2,
      cut: bitCut(t),
      ...(/^(vbit|chamfer)$/.test(toolKind(t)) ? { angle: vAngle(t), angleGuessed: vAngleGuessed(t) } : {}),
      ...(toolKind(t) === 'threadmill' ? threadMill(t) : {}),
    }));
}

// Which way the flutes send chips: 'compression' or 'down' (down-cut) by
// the tool's type or name (not its notes, where "not a compression bit"
// would count), else ''. A narrow hole's entry needs it: chips pack under
// these. QuickCut's bitCutKind, plus "Down Spiral" and "Downshear" in a
// name (an up/down spiral is a compression bit: the same answer). The type
// counts only for a type inlays cuts with (toolKind 'flat').
export function bitCut(t) {
  const type = String(t.type || ''), name = String(t.name || '');
  if (/^compression$/i.test(type) || /\bcompression\b/i.test(name)) return 'compression';
  return /^down[-_ ]?cut$/i.test(type) || /\bdown[-_ ]?(cut|shear|spiral)\b/i.test(name) ? 'down' : '';
}

// A single-form thread mill: its cutting diameter and the pitches it cuts
// (from metadata, else a SKU or name like "D3.15×P0.5-0.8", else the
// tool's diameter and any pitch), how deep it reaches below the shank
// (metadata.reach, else 3 × the cutting diameter: `assumed`), and its neck
// (narrower than the cutter; 0.7 × it unless given).
export function threadMill(t) {
  const md = t.metadata || {}, text = [md.sku, t.name, md.notes].filter(Boolean).join(' ');
  const m = text.match(/D\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*P(?:itch)?\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/);
  const cut = Number(md.cut_diameter) || (m ? Number(m[1]) : Number(t.diameter));
  const reach = Number(md.reach) || Number(t.dimensions?.neck_length) || 0;
  return {
    cut, pitchMin: Number(md.pitch_min) || (m ? Number(m[2]) : 0), pitchMax: Number(md.pitch_max) || (m ? Number(m[3]) : Infinity),
    reach: reach || 3 * cut, reachAssumed: !reach, neck: Number(md.neck_diameter) || 0.7 * cut,
  };
}

// A V-bit's included angle. The Tool Library keeps half of it in
// dimensions.taper_angle (the Fusion 360 importer writes 30 for a 60° bit);
// else the name says it ("60 degree", "90 Deg", "60°"); else 90°.
export function vAngle(t) {
  const half = Number(t.dimensions?.taper_angle);
  if (half > 0 && half < 90) return half * 2;
  const m = String(t.name || '').match(/(\d{2,3}(?:\.\d+)?)\s*(?:°|º|deg\b|degrees?\b)/i);
  const a = m ? Number(m[1]) : 0;
  return a > 0 && a < 180 ? a : 90;
}

// Whether vAngle had to guess (no taper_angle, no angle in the name)
export const vAngleGuessed = (t) => !(Number(t.dimensions?.taper_angle) > 0 && Number(t.dimensions?.taper_angle) < 90) && !/(\d{2,3}(?:\.\d+)?)\s*(?:°|º|deg\b|degrees?\b)/i.test(String(t.name || ''));

// grblHAL's $SPINDLESH lines, one per spindle driver:
// [SPINDLE:<id>|<number, or - when not enabled>|<type>|<caps>|<name>|<min>,<max>]
// A * in caps marks the spindle in use (the default one, or the one M104 Q
// picked). The range is the spindle's own: a VFD driver such as Huanyang v1
// reads it from the drive and ignores $30/$31. Lines without one are skipped
// for the range but still listed.
export function parseSpindles(lines = []) {
  const out = [];
  for (const line of lines) {
    const m = String(line).trim().match(/^\[SPINDLE:([^\]]*)\]$/);
    if (!m) continue;
    const [id, num, type, caps = '', name = '', range = ''] = m[1].split('|');
    const [min, max] = range.split(',').map(Number);
    out.push({
      id: Number(id), num: num === '-' || num === '' ? null : Number(num), type: Number(type),
      current: caps.includes('*'), name: name.trim(),
      minRpm: Number.isFinite(min) && min > 0 ? min : undefined,
      maxRpm: Number.isFinite(max) && max > 0 ? max : undefined,
    });
  }
  return out;
}

// The spindle's speed range. From $SPINDLESH when ncSender could ask
// (spindles: parseSpindles' list): the one marked in use, and its range.
// Else from the controller's settings (ncSender's /api/firmware): $30/$31,
// or $730/$731 when grblHAL's Default spindle ($395) is PWM2. A VFD then
// reads $30/$31 too, though its driver may use its own range. source names
// where the numbers came from, for the warning. A range that can't be a
// router's (a laser's 0-1000 left there, say) is flagged by plan().
export function spindleRange(settings = {}, spindles = []) {
  const on = spindles.find((s) => s.current);
  if (on?.maxRpm > 0) return { maxRpm: on.maxRpm, minRpm: on.minRpm, source: `the ${on.name || 'active'} spindle's range` };
  const val = (k) => { const v = parseFloat(settings[k]?.value); return Number.isFinite(v) && v > 0 ? v : undefined; };
  const def = settings['395'];
  const name = def?.format ? String(def.format).split(',').map((x) => x.trim())[parseInt(def.value, 10)] : undefined;
  return name === 'PWM2'
    ? { maxRpm: val('730'), minRpm: val('731'), source: '$730' }
    : { maxRpm: val('30'), minRpm: val('31'), source: '$30' };
}

// Below this, a Spindle max is a laser's or a mistake, not a router's
export const LOW_SPINDLE_MAX = 5000;

// A pen or drag knife doesn't spin and takes no chip, so the router formula
// (150 mm/min for a 0.25 mm knife) doesn't fit. As QuickCut does: 75 in/min
// (1905 mm/min) times the Finish (Fast 1.15, Smooth 0.85), held to the
// machine's max feed; the plunge 30% of it (at least 60, within $112); the
// whole depth in one pass (the program holds it to the tool's flute length),
// going straight down at each start (rampAngle 60: steeper than 45 plunges).
export const DRAW_FEED = 1905;

export function feeds(tool, material, finish, limits = {}) {
  const key = materialKey(material), m = MATERIALS[key];
  const f = FINISHES[finish] || FINISHES.balanced;
  if (!spins(tool)) {
    const feed = Math.round(Math.min(limits.maxFeed || Infinity, DRAW_FEED * f.feed));
    const plunge = Math.round(Math.min(limits.maxPlunge || Infinity, Math.max(60, feed * 0.3)));
    return { rpm: 0, feed, plunge, stepdown: tool.fluteLength > 0 ? tool.fluteLength : 1000, stepover: Math.max(0.05, tool.diameter), rampAngle: 60 };
  }
  const fluteMm = tool.fluteLength > 0 ? tool.fluteLength : 0;
  const s = startingFeeds(tool.diameter, tool.flutes, key, limits, 'average', { fluteMm });
  // A finish never takes the feed under 150, nor above the library's own
  // feed for a small bit it already turns at the spindle's max (a heavier
  // chip snaps it)
  const feed = Math.round(Math.min(s.maxFeedMm, Math.max(Math.min(150, s.feedMm), s.feedMm * f.feed)));
  let stepdown = Math.max(0.05, s.stepMm * f.stepdown);
  // The spindle's power (limits.spindleKw), as the library checks it for a full slot (a pocket's first ring, a
  // cut-out): the finish's feed and depth go past what it checked, so the depth is held to it again here
  const energy = FEED_MATERIALS[key]?.energy;
  let powerLimited = s.powerLimited;
  if (s.powerW > 0 && energy > 0 && feed > 0 && tool.diameter > 0) {
    const most = Math.max(0.05, (s.powerW * 60000) / (feed * tool.diameter * energy));
    if (stepdown > most) { stepdown = most; powerLimited = true; }
  }
  return {
    rpm: s.rpm, feed, powerLimited,
    // 30 % of the feed (at least 60, or half a slower feed), at most 30 %
    // of the starting feed as the library does, and within the Z max rate
    // ($112)
    plunge: Math.round(Math.min(limits.maxPlunge || Infinity, Math.min(limits.maxFeed || 4000, 4000) * 0.3, Math.max(feed * 0.3, Math.min(60, feed * 0.5)))),
    stepdown: fluteMm ? Math.min(stepdown, fluteMm) : stepdown,
    stepover: Math.max(0.05, tool.diameter * Math.min(0.9, m.stepover * f.stepover)),
    rampAngle: m.ramp,
  };
}

// Tabs: how tall they stand off the bed and how long a bridge of material
// they leave, in mm. Aluminum holds with less.
export const tabDefaults = (material) => (material === 'aluminum' ? { height: 1, length: 1 } : { height: 3, length: 2 });
