import { INLAY_DEFAULTS } from './inlay.js';
import { ZERO_POINTS } from './plan2d.js';
import { FINISHES, MATERIALS, tabDefaults } from './tools.js';

// A project kept in its program: the drawing (or the typed text) and every setting, in comment lines at the program's
// end, so a saved .nc opens in inlays again as it was, in any browser.
//
//   (BEGIN INLAYS PROJECT - keep these lines to open this program in inlays)
//   (abcdef...)            the record, compressed, 77 letters a line
//   (END INLAYS PROJECT)
//
// Letters only: ncSender and the firmwares look for words like M6, T5 and G54 in a line, some without leaving comments
// out first, and none of those can be spelled without a digit. 32 letters, 5 bits each.
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdef';
const BEGIN = '(BEGIN INLAYS PROJECT - keep these lines to open this program in inlays)';
const END = '(END INLAYS PROJECT)';
const LINE = 77;
export const SAVED_MAX = 400000;      // letters: a bigger drawing isn't kept (about 5200 lines to send)
const OPEN_MAX = 64 * 1024 * 1024;    // bytes: more than this unpacked isn't one of ours
const JSON_MAX = 2 * 1024 * 1024;     // bytes: the settings and the words (a file of any size to unpack would hang the page)
const TEXT_MAX = 5000;                // letters of typed text
const VERSION = 1;

export function toLetters(bytes) {
  const out = [];
  let acc = 0, bits = 0;
  for (const b of bytes) {
    acc = (acc << 8) | b; bits += 8;
    while (bits >= 5) { bits -= 5; out.push(ALPHABET[(acc >> bits) & 31]); }
    acc &= (1 << bits) - 1;
  }
  if (bits) out.push(ALPHABET[(acc << (5 - bits)) & 31]);
  return out.join('');
}
export function fromLetters(text) {
  const out = new Uint8Array(Math.floor((text.length * 5) / 8));
  let acc = 0, bits = 0, n = 0;
  for (const ch of text) {
    const v = ALPHABET.indexOf(ch);
    if (v < 0) throw new Error('not a letter of ours');
    acc = (acc << 5) | v; bits += 5;
    if (bits >= 8) { bits -= 8; out[n++] = (acc >> bits) & 255; acc &= (1 << bits) - 1; }
  }
  return out;
}

async function through(bytes, stream, most = Infinity) {
  const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader();
  const parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > most) { reader.cancel().catch(() => {}); throw new Error('too big'); }
    parts.push(value);
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

// record: { name, job, scale, orient, text? (typed text: its delta and settings), bytes? (a drawing's file),
// tools?, tip? }. Returns the comment lines, or null when it is too big to keep (or this browser can't compress).
export async function packSaved(record) {
  if (typeof CompressionStream === 'undefined') return null;
  const { bytes, ...rest } = record;
  const json = new TextEncoder().encode(JSON.stringify({ v: VERSION, ...rest }));
  const file = bytes ? new Uint8Array(bytes) : new Uint8Array(0);
  if (4 + json.length + file.length > OPEN_MAX) return null;
  const all = new Uint8Array(4 + json.length + file.length);
  new DataView(all.buffer).setUint32(0, json.length);
  all.set(json, 4); all.set(file, 4 + json.length);
  // ('deflate' ends with a checksum: a damaged block fails to open rather than opening wrong)
  const letters = toLetters(await through(all, new CompressionStream('deflate')));
  if (letters.length > SAVED_MAX) return null;
  const lines = [BEGIN];
  for (let i = 0; i < letters.length; i += LINE) lines.push(`(${letters.slice(i, i + LINE)})`);
  lines.push(END);
  return lines;
}

// The record in a program's text; null when it has none. Throws (with words for the user) when it is damaged.
export async function openSaved(text) {
  const a = text.lastIndexOf('(BEGIN INLAYS PROJECT');
  if (a < 0) return null;
  const broken = () => new Error('The project kept in this program is damaged (some of its lines were changed or cut off), so it can\u2019t be opened.');
  const b = text.indexOf(END, a);
  if (b < 0) throw broken();
  let rec, bytes;
  try {
    // (other software may have numbered or re-spaced the lines: only what is in the brackets counts)
    const letters = [...text.slice(text.indexOf(')', a) + 1, b).matchAll(/\(([A-Za-f]+)\)/g)].map((m) => m[1]).join('');
    const all = await through(fromLetters(letters), new DecompressionStream('deflate'), OPEN_MAX);
    const n = new DataView(all.buffer).getUint32(0);
    if (n > JSON_MAX) throw new Error('too big');
    rec = JSON.parse(new TextDecoder().decode(all.subarray(4, 4 + n)));
    bytes = all.slice(4 + n).buffer;
  } catch { throw broken(); }
  if (!(rec?.v >= 1) || !rec.job || typeof rec.job !== 'object') throw broken();
  if (Array.isArray(rec.text?.doc?.ops) && rec.text.doc.ops.reduce((q, x) => q + (typeof x?.insert === 'string' ? x.insert.length : 1), 0) > TEXT_MAX) throw new Error(`The text in this program is too long to open (over ${TEXT_MAX} letters).`);
  if (rec.v > VERSION) throw new Error('This program was saved by a newer inlays. Update inlays to open it.');
  // It may come from anyone: only plain settings are taken (nothing that could be read as the page's own code)
  const o = rec.orient || {};
  return {
    name: shortName(String(rec.name || 'Saved program').replace(/[\\/<>]/g, ' ')),
    job: settings(plain(rec.job) || {}),
    scale: rec.scale >= 0.001 && rec.scale <= 1000 ? rec.scale : 1,
    orient: { turn: [0, 1, 2, 3].includes(o.turn) ? o.turn : 0, fx: o.fx === true, fy: o.fy === true },
    text: rec.text && typeof rec.text === 'object' ? { ...plain({ ...rec.text, doc: null }), doc: cleanDoc(rec.text.doc) } : null,
    bytes: bytes.byteLength ? bytes : null,
    // (names with quotes in them, 1/4", so kept as they are: only compared, or shown as text)
    tools: Object.fromEntries(Object.entries(rec.tools && typeof rec.tools === 'object' ? rec.tools : {}).slice(0, 50).filter(([, t]) => typeof t?.name === 'string').map(([k, t]) => [k, { name: t.name.slice(0, 200), diameter: +t.diameter || 0 }])),
    tip: rec.tip > 0 && rec.tip < 20 ? +rec.tip : 0,
  };
}

// (its ending says what kind of drawing it is: kept)
function shortName(name) {
  const ext = /\.\w{1,5}$/.exec(name)?.[0] || '';
  return name.length > 120 ? name.slice(0, 120 - ext.length) + ext : name;
}

// The settings inlays has, each of its kind and in range; one that isn't is left out, and is its default
const num = (v, lo, hi) => (typeof v === 'number' && v >= lo && v <= hi ? v : undefined);
const one = (v, list) => (list.includes(v) ? v : undefined);
const some = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
const obj = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
function settings(j) {
  const i = obj(j.inlay), D = INLAY_DEFAULTS, blank = (v, lo) => (v === null ? null : num(v, lo, 300));
  const board = (b) => some({ thickness: num(obj(b).thickness, 0.1, 300), material: one(obj(b).material, Object.keys(MATERIALS)) });
  const tabs = obj(j.tabs), zero = obj(j.zero), stock = obj(j.stock);
  const picks = Object.entries(obj(j.toolOverride)).filter(([, id]) => typeof id === 'number' || typeof id === 'string');
  return some({
    inlayPart: one(j.inlayPart, ['pocket', 'plug', 'surface', 'sign']),
    inlay: some({
      depthBy: one(i.depthBy, ['width', 'fixed']), depth: num(i.depth, 0.01, 300), maxDepth: blank(i.maxDepth, 0.01), standing: blank(i.standing, 0.01),
      gap: num(i.gap, 0, 50), extra: num(i.extra, 0, 100), pad: blank(i.pad, 0), cutout: one(i.cutout, ['off', 'free', 'tabs']), tabs: num(i.tabs, 1, 50),
      twoBits: one(i.twoBits, ['auto', 'on', 'off']), margin: num(i.margin, 0, 500), angle: num(i.angle, 1, 179),
      pocket: { ...D.pocket, ...board(i.pocket) }, plug: { ...D.plug, ...board(i.plug) },
      sign: { ...D.sign, ...board(i.sign), ...some({ maxDepth: blank(obj(i.sign).maxDepth, 0.01), lineDepth: num(obj(i.sign).lineDepth, 0.01, 300), cut: one(obj(i.sign).cut, ['vbit', 'endmill']), flatDepth: num(obj(i.sign).flatDepth, 0.01, 300), through: typeof obj(i.sign).through === 'boolean' ? obj(i.sign).through : undefined }) },
    }),
    material: one(j.material, Object.keys(MATERIALS)), finish: one(j.finish, Object.keys(FINISHES)),
    stock: some({ fit: typeof stock.fit === 'boolean' ? stock.fit : undefined, margin: num(stock.margin, 0, 500), width: num(stock.width, 0.1, 5000), depth: num(stock.depth, 0.1, 5000), thickness: num(stock.thickness, 0.1, 300) }),
    zero: { xy: one(zero.xy, ZERO_POINTS) || 'front-left', z: one(zero.z, ['top', 'bed']) || 'top', ...some({ dx: num(zero.dx, -1000, 1000), dy: num(zero.dy, -1000, 1000) }) },
    tabs: { enabled: tabs.enabled !== false, count: num(tabs.count, 1, 50) ?? 4, height: num(tabs.height, 0.1, 50) ?? tabDefaults('mdf').height, length: num(tabs.length, 0.1, 50) ?? tabDefaults('mdf').length },
    throughDepth: num(j.throughDepth, 0, 1),
    disabled: Object.fromEntries(Object.entries(obj(j.disabled)).filter(([, v]) => typeof v === 'boolean')),
    toolOverride: Object.fromEntries(picks),
    vbitAuto: j.vbitAuto === true ? true : undefined,
  });
}

// Numbers, true/false, null and short harmless words, in objects and lists; anything else is left out
const WORD = /^[^<>&"'`\\]{0,120}$/;
function plain(v, depth = 0) {
  if (v === null || typeof v === 'boolean') return v;
  if (typeof v === 'number') return Number.isFinite(v) ? v : undefined;
  if (typeof v === 'string') return WORD.test(v) ? v : undefined;
  if (typeof v !== 'object' || depth > 8) return undefined;
  if (Array.isArray(v)) return v.map((x) => plain(x, depth + 1)).filter((x) => x !== undefined);
  const out = {};
  for (const [k, x] of Object.entries(v)) {
    if (!WORD.test(k) || k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    const y = plain(x, depth + 1);
    if (y !== undefined) out[k] = y;
  }
  return out;
}
// Typed text: its words as they are (the editor shows them as text), its formats plain
function cleanDoc(doc) {
  const ops = Array.isArray(doc?.ops) ? doc.ops : [];
  return { ops: ops.filter((o) => typeof o?.insert === 'string').map((o) => ({ insert: o.insert, ...(o.attributes ? { attributes: plain(o.attributes) || {} } : {}) })) };
}
