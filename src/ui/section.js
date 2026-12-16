// The live section drawing in the dialog: the pocket board and the plug seated in it, drawn from the
// settings as they change. Drawn like QuickCut's figures: the boards look like their material (gradient and
// grain), dimension lines with a pill each in the accent colour, a caption and a note under it.
import { sectionGeometry } from '../core/section.js';

// The stock looks like the material picked: [top, bottom, hole, ink, ink2, bevel] (QuickCut's table)
const MATERIAL_LOOK = {
  '':            ['#e9dcc6', '#c9b493', '#3a2e1e', '#4a3d2a', '#6b5a40', '#5c4628'],
  mdf:           ['#e9dcc6', '#c9b493', '#3a2e1e', '#4a3d2a', '#6b5a40', '#5c4628'],
  softwood:      ['#f4e3b8', '#dbb878', '#4a3720', '#5a4220', '#7a5d30', '#8a6a3a'],
  hardwood:      ['#c99a6b', '#8f6640', '#2a1b0f', '#2f1f10', '#4a3420', '#5a3d22'],
  hdpe:          ['#f6f7f4', '#d9dcd8', '#8a9196', '#3f464c', '#5d656c', '#b0b6ba'],
  acrylic:       ['#e2f2f7', '#aed3e0', '#5f8796', '#2c4d5a', '#46697a', '#8fb8c6'],
  polycarbonate: ['#eef3f4', '#c3d0d4', '#6e7f86', '#334247', '#55666d', '#9eaeb4'],
  aluminum:      ['#e7ebef', '#a7b0b9', '#4a525b', '#2a3138', '#454e57', '#7d8792'],
  foam:          ['#eccb92', '#cfa258', '#6a4a20', '#5a3d14', '#7a5826', '#9a7438'],
};
const lookOf = (m) => MATERIAL_LOOK[m] || MATERIAL_LOOK[''];

// A colour mixed toward another: t 0 is c, 1 is `to`
const mix = (c, to, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
  const a = p(c), b = p(to);
  return `#${a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};

const f = (v) => v.toFixed(2);
let seq = 0;

// Quiet streaks along X, of varying width: broad and pale for softwood, fine and close for hardwood; none for
// the rest. Clipped to the board's outline.
function grain(id, pts, x, y, w, h, material, ink) {
  const hard = material === 'hardwood', soft = material === 'softwood';
  if (!hard && !soft) return '';
  let s = hard ? 5 : 3;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const u = h / 200;
  let out = '', yy = y;
  while (yy < y + h) {
    const sw = (hard ? 1 + rnd() * 2.5 : 3 + rnd() * 9) * u, op = hard ? 0.1 + rnd() * 0.16 : 0.05 + rnd() * 0.09;
    out += `<rect x="${f(x)}" y="${f(yy)}" width="${f(w)}" height="${f(sw)}" opacity="${op.toFixed(3)}"/>`;
    yy += sw + (hard ? 2 + rnd() * 5 : 6 + rnd() * 14) * u;
  }
  return `<g pointer-events="none"><clipPath id="${id}"><polygon points="${pts}"/></clipPath><g clip-path="url(#${id})" fill="${ink}">${out}</g></g>`;
}

// field: the setting the value is typed in; a click on the pill goes to it (as QuickCut's dimensions)
const pill = (x, y, text, { rotate = false, muted = false, field = null } = {}) => {
  const w = String(text).length * 7.4 + 20;
  return `<g transform="translate(${f(x)} ${f(y)})${rotate ? ' rotate(-90)' : ''}"${field ? ` class="ncc-dim" data-field="${field}"` : ''}><title>${field ? 'Click to change it' : ''}</title><rect x="${f(-w / 2)}" y="-11" width="${f(w)}" height="22" rx="11" class="ncc-fig-pill${muted ? ' ncc-fig-pill--muted' : ''}"/><text y="4" class="ncc-fig-pill-text">${text}</text></g>`;
};

// k: the V-bit's wall run per depth; L: mm -> text in the user's units ("3 mm", "0.12 in")
export function renderSection(inlay, k, L) {
  const g = sectionGeometry(inlay, k);
  const id = `ncs${++seq}`;
  const VW = 520, VH = 322;
  const ax0 = 74, ax1 = VW - 170, ay0 = 46, ay1 = 232;
  const s = Math.min((ax1 - ax0) / (g.x1 - g.x0), (ay1 - ay0) / (g.y1 - g.y0));
  const ox = ax0 + ((ax1 - ax0) - (g.x1 - g.x0) * s) / 2, oy = ay0 + ((ay1 - ay0) - (g.y1 - g.y0) * s) / 2;
  const X = (x) => ox + (x - g.x0) * s, Y = (y) => oy + (y - g.y0) * s;
  const P = (pts) => pts.map(([x, y]) => `${f(X(x))},${f(Y(y))}`).join(' ');

  // Each board looks like its material; the plug in the same material goes darker so the two read apart
  const bm = inlay.pocket?.material, pm = inlay.plug?.material;
  const bl = lookOf(bm), pl = lookOf(pm);
  const same = (bm || '') === (pm || '');
  const pTop = same ? mix(pl[0], '#2b1a0e', 0.5) : pl[0], pBot = same ? mix(pl[1], '#2b1a0e', 0.5) : pl[1];
  const pInk = same ? mix(pl[4], '#000000', 0.2) : pl[4];

  const top = g.y0, surfY = Y(0), floorY = Y(g.d), faceY = Y(g.db);
  const rx = X(g.x1), lx = X(g.x0);
  const L0 = X(0), R0 = X(g.W0);

  // The glue gap: the pocket's floor to the plug's face
  const gap = [[g.db * k, g.db], [g.W0 - g.db * k, g.db], [g.W0 - g.d * k, g.d], [g.d * k, g.d]];

  // Dimensions: a vertical one (x px, from y1 px to y2 px, text), with extension stubs from `from` px
  // beside: the pill sits horizontally to the right of the line (short dimensions that would crowd)
  const dimV = (x, y1, y2, text, fromL, fromR, beside = false, field = null) =>
    `<line x1="${f(fromL[0])}" y1="${f(y1)}" x2="${f(x + (fromL[0] < x ? -4 : 4))}" y2="${f(y1)}" class="ncc-fig-ext"/>` +
    `<line x1="${f(fromR[0])}" y1="${f(y2)}" x2="${f(x + (fromR[0] < x ? -4 : 4))}" y2="${f(y2)}" class="ncc-fig-ext"/>` +
    // Arrowheads only where there is room for them: a 0.2 mm gap is a line
    (Math.abs(y2 - y1) > 16
      ? `<line x1="${f(x)}" y1="${f(y1 + 1)}" x2="${f(x)}" y2="${f(y2 - 1)}" class="ncc-fig-dim" marker-start="url(#${id}a)" marker-end="url(#${id}a)"/>`
      : `<line x1="${f(x)}" y1="${f(y1)}" x2="${f(x)}" y2="${f(y2)}" class="ncc-fig-dim"/>`) +
    (beside ? pill(x + 10 + (String(text).length * 7.4 + 20) / 2, (y1 + y2) / 2, text, { field }) : pill(x, (y1 + y2) / 2, text, { rotate: true, field }));

  const parts = [];
  parts.push(`<defs>
    <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bl[0]}"/><stop offset="1" stop-color="${bl[1]}"/></linearGradient>
    <linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pTop}"/><stop offset="1" stop-color="${pBot}"/></linearGradient>
    <marker id="${id}a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" class="ncc-fig-accent-fill"/></marker>
  </defs>`);
  parts.push(`<text x="${VW / 2}" y="17" class="ncc-fig-cap">Fitted · pocket and plug, in section</text>`);
  // The pocket board and the plug
  parts.push(`<polygon points="${P(g.board)}" fill="url(#${id}b)" class="ncc-fig-edge"/>` + grain(`${id}gb`, P(g.board), lx, surfY, rx - lx, Y(g.Tp) - surfY, bm, bl[4]));
  parts.push(`<polygon points="${P(gap)}" class="ncc-fig-gap"/>`);
  parts.push(`<polygon points="${P(g.plug)}" fill="url(#${id}p)" class="ncc-fig-edge"/>` + grain(`${id}gp`, P(g.plug), X(-g.lip), Y(top), X(g.W0 + g.lip) - X(-g.lip), Y(g.db) - Y(top), pm, pInk));
  // The surface
  parts.push(`<line x1="${f(lx - 6)}" y1="${f(surfY)}" x2="${f(rx + 6)}" y2="${f(surfY)}" class="ncc-fig-z0"/>`);
  // Cut out along the plug's foot: dashed at both ends of the backing slab, in line with the wall's end
  if (inlay.cutout && inlay.cutout !== 'off') {
    const yA = Y(top) - 5, yB = Y(-g.e) + 5;
    parts.push(`<path d="M${f(X(-g.lip))} ${f(yA)}V${f(yB)}M${f(X(g.W0 + g.lip))} ${f(yA)}V${f(yB)}" class="ncc-fig-path"/>`);
    if (inlay.cutout === 'tabs') {
      const th = Math.min(Y(-g.e) - Y(top), 10);
      parts.push(`<rect x="${f(X(-g.lip) - 3)}" y="${f(Y(-g.e) - th)}" width="6" height="${f(th)}" class="ncc-fig-tab"/><rect x="${f(X(g.W0 + g.lip) - 3)}" y="${f(Y(-g.e) - th)}" width="6" height="${f(th)}" class="ncc-fig-tab"/>`);
    }
  }
  // Dimensions
  const dxL = lx - 40, dxR = rx + 24;
  parts.push(dimV(dxL, surfY, floorY, `${L(g.d)} deep`, [lx], [X(g.d * k)], false, 'depth'));
  if (g.e > 0.001) parts.push(dimV(dxR, Y(-g.e), surfY, `${L(g.e)} surface`, [X(g.W0 + g.lip), 0], [rx, 0], true, 'extra'));
  parts.push(dimV(dxR, faceY, floorY, `${L(g.g)} glue gap`, [X(g.W0 - g.db * k), 0], [X(g.W0 - g.d * k), 0], true, 'gap'));
  // The wall's angle, on the wood beside the left wall
  parts.push(pill((X(g.d * k / 2) + lx) / 2 + 6, (surfY + floorY) / 2, `${Math.round((2 * Math.atan(k) * 180) / Math.PI)}° V`, { muted: true, field: 'angle' }));
  // The lip: across the end of the backing slab
  if (g.lip > 0.001) {
    const yy = Y(top) - 14;
    parts.push(`<line x1="${f(R0)}" y1="${f(Y(top) - 3)}" x2="${f(R0)}" y2="${f(yy - 4)}" class="ncc-fig-ext"/><line x1="${f(X(g.W0 + g.lip))}" y1="${f(Y(top) - 3)}" x2="${f(X(g.W0 + g.lip))}" y2="${f(yy - 4)}" class="ncc-fig-ext"/>` +
      `<line x1="${f(R0 + 1)}" y1="${f(yy)}" x2="${f(X(g.W0 + g.lip) - 1)}" y2="${f(yy)}" class="ncc-fig-dim" marker-start="url(#${id}a)" marker-end="url(#${id}a)"/>` +
      // beside the dimension, not over it: above, it would sit on the caption
      pill(X(g.W0 + g.lip) + 8 + (`${L(g.lip)} lip`.length * 7.4 + 20) / 2, yy + 3, `${L(g.lip)} lip`, { field: 'pad' }));
  }
  // Notes under it
  const cutNote = !inlay.cutout || inlay.cutout === 'off' ? 'the lip stays in the board' : inlay.cutout === 'tabs' ? 'cut out along the plug\'s foot, with tabs' : 'cut out along the plug\'s foot';
  parts.push(`<text x="${VW / 2}" y="${VH - 58}" class="ncc-fig-note"><tspan class="ncc-dim" data-field="pocket.thickness">${L(g.Tp)} pocket board</tspan> · <tspan class="ncc-dim" data-field="plug.thickness">${L(g.Tg)} plug board</tspan></text>`);
  parts.push(`<text x="${VW / 2}" y="${VH - 40}" class="ncc-fig-note"><tspan class="ncc-dim" data-field="cutout">${cutNote}</tspan></text>`);
  const issue = g.issues.includes('pocket') ? 'The pocket is as deep as its board.' : g.issues.includes('backing') ? `Only ${L(g.backing)} of backing is left behind the lip.` : '';
  parts.push(issue
    ? `<text x="${VW / 2}" y="${VH - 18}" class="ncc-fig-warn">${issue}</text>`
    : `<text x="${VW / 2}" y="${VH - 18}" class="ncc-fig-note">plug depth ${L(g.db)} = pocket depth less the glue gap · surface gap ${L(g.e)}</text>`);
  return `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="The inlay in section: the plug seated in the pocket">${parts.join('')}</svg>`;
}
