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
    rec = JSON.parse(new TextDecoder().decode(all.subarray(4, 4 + n)));
    bytes = all.slice(4 + n).buffer;
  } catch { throw broken(); }
  if (!(rec?.v >= 1) || !rec.job || typeof rec.job !== 'object') throw broken();
  if (rec.v > VERSION) throw new Error('This program was saved by a newer inlays. Update inlays to open it.');
  // It may come from anyone: only plain settings are taken (nothing that could be read as the page's own code)
  const o = rec.orient || {};
  return {
    name: String(rec.name || 'Saved program').replace(/[\\/<>]/g, ' ').slice(0, 120),
    job: plain(rec.job) || {},
    scale: rec.scale > 0 && Number.isFinite(rec.scale) ? rec.scale : 1,
    orient: { turn: [0, 1, 2, 3].includes(o.turn) ? o.turn : 0, fx: o.fx === true, fy: o.fy === true },
    text: rec.text && typeof rec.text === 'object' ? { ...plain({ ...rec.text, doc: null }), doc: cleanDoc(rec.text.doc) } : null,
    bytes: bytes.byteLength ? bytes : null,
    // (names with quotes in them, 1/4", so kept as they are: only compared, or shown as text)
    tools: Object.fromEntries(Object.entries(rec.tools && typeof rec.tools === 'object' ? rec.tools : {}).slice(0, 50).filter(([, t]) => typeof t?.name === 'string').map(([k, t]) => [k, { name: t.name.slice(0, 200), diameter: +t.diameter || 0 }])),
    tip: rec.tip > 0 && rec.tip < 20 ? +rec.tip : 0,
  };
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
