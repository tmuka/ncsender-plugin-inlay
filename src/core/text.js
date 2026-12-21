// Typed text as a drawing: QuickLaser's layout (textcore.js) turned into the
// shapes the DXF, SVG and PDF readers give (mm polylines, Y up), so everything
// after them (sizing, the inlay, the sign) works on letters as on a drawing.
//
// Each shape: { pts, closed, style, layer }. style is the editor's:
//   'fill'    (V-Carve) a letter's outline or hole, closed
//   'outline' (Outline) the edge of letters to follow, closed
//   'stroke'  a single-line font's stroke, open (engraved)
import * as C from './clip.js';
import { textCore } from './textcore.js';

export { textCore };
export const TEXT_STYLES = { fill: 'V-Carve', outline: 'Outline', stroke: 'Engrave' };

const TINY = 1e-4; // mm²
const areaOf = C.loopArea; // (anticlockwise: positive)

// paragraphs: textCore.paragraphsFromDelta(ops). getFont(id, bold, italic): { font, fauxItalic } (fonts read).
// opts: lineSpacing, letterSpacing (% of the letter height), angle (degrees, counter-clockwise), tolerance (mm).
// Returns { shapes, missing, box } (box: the text's extent, after turning; null when there is nothing).
export function textShapes(paragraphs, getFont, opts = {}) {
  const set = textCore.layout(paragraphs, getFont, { tolerance: 0.02, ...opts });
  const fill = [], outline = [], strokes = [];
  for (const line of set.lines) {
    for (const g of line.glyphs) {
      const paths = g.paths.map((p) => p.map((q) => [q.x, q.y]));
      if (g.style === 'stroke') { strokes.push(...paths.filter((p) => p.length > 1)); continue; }
      // Fonts wind their outer edges either way (TrueType clockwise, CFF anticlockwise): each letter is turned to
      // one way, its largest contour anticlockwise, so letters that overlap (script fonts) merge rather than cancel
      const loops = paths.filter((p) => p.length > 2);
      if (!loops.length) continue;
      const big = loops.reduce((m, p) => (Math.abs(areaOf(p)) > Math.abs(areaOf(m)) ? p : m));
      const turned = areaOf(big) < 0 ? loops.map((p) => p.slice().reverse()) : loops;
      (g.style === 'outline' ? outline : fill).push(...turned);
    }
  }
  // One edge round what the letters cover together (nonzero, as fonts fill): overlaps and touching letters join
  const merged = (loops) => (loops.length ? C.cleanLoops(C.union(loops), TINY) : []);
  let groups = [['fill', merged(fill), true], ['outline', merged(outline), true], ['stroke', strokes, false]];
  const all = groups.flatMap(([, l]) => l);
  if (!all.length) return { shapes: [], missing: set.missing, box: null };
  // Turned about the middle of the text
  const angle = ((opts.angle || 0) * Math.PI) / 180;
  if (angle) {
    const b = C.bounds(all), cx = (b.minX + b.maxX) / 2, cy = (b.minY + b.maxY) / 2, cos = Math.cos(angle), sin = Math.sin(angle);
    const turn = ([x, y]) => [cx + (x - cx) * cos - (y - cy) * sin, cy + (x - cx) * sin + (y - cy) * cos];
    groups = groups.map(([s, l, c]) => [s, l.map((p) => p.map(turn)), c]);
  }
  const shapes = groups.flatMap(([style, loops, closed]) => loops.map((pts) => ({ pts, closed, style, layer: `text-${style}`, color: '#000000' })));
  const b = C.bounds(shapes.map((s) => s.pts));
  return { shapes, missing: set.missing, box: { x0: b.minX, y0: b.minY, x1: b.maxX, y1: b.maxY } };
}

// The words of a delta, for a name ("Text: Hello world"), printable ASCII
export function textName(ops, most = 30) {
  const words = (ops || []).map((o) => (typeof o.insert === 'string' ? o.insert : '')).join('').replace(/\s+/g, ' ').trim();
  // (it names the programs and their files: no path separators, reserved characters or dots to climb out with)
  const plain = words.normalize('NFKD').replace(/[^\x20-\x7e]/g, '').replace(/[!?~()]/g, '').replace(/[\\/:*"<>|]/g, ' ').replace(/\.{2,}/g, '.').replace(/ +/g, ' ').replace(/^[ .]+|[ .]+$/g, '');
  return plain.length > most ? `${plain.slice(0, most - 1).trim()}…` : plain;
}
