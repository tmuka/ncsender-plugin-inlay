// Text: fonts and layout, from QuickLaser's Text tab (text-core.cjs) by stmoha
// (https://github.com/stmoha/ncsender-plugin-quicklaser), based on QuickCut by
// ncSender; GPL-3.0. inlays keeps its fonts, layout and merged outlines as they
// are and leaves out the laser parts (fill, scan offset, overscan, the G-code
// writer). Changed here: layout() also lists each glyph's contours with its
// style (out.glyphs), so a letter's outer edge and its holes stay together; and
// a line can have its letters of different heights centered on each other
// (qlvalign: 'middle').
// No DOM here, so the tests run it under node.
//
// Lengths are millimetres with Y up, as on the machine.
function makeTextCore() {
  'use strict';

  // Single-line fonts have strokes the beam follows once. The others have
  // outlines, which are traced (Outline) or filled in (Fill).
  var FONTS = [
    { id: 'line-readability', name: 'Readability', group: 'Single line', single: 'EMSReadability.svg' },
    { id: 'line-tech', name: 'Tech', group: 'Single line', single: 'EMSTech.svg' },
    { id: 'line-serif', name: 'Serif', group: 'Single line', single: 'HersheySerifMed.svg' },
    { id: 'line-script', name: 'Script', group: 'Single line', single: 'HersheyScript1.svg' },
    { id: 'roboto', name: 'Roboto', group: 'Sans', file: 'roboto', bold: true, italic: true },
    { id: 'open-sans', name: 'Open Sans', group: 'Sans', file: 'open-sans', bold: true, italic: true },
    { id: 'lato', name: 'Lato', group: 'Sans', file: 'lato', bold: true, italic: true },
    { id: 'oswald', name: 'Oswald', group: 'Sans', file: 'oswald', bold: true },
    { id: 'bebas-neue', name: 'Bebas Neue', group: 'Sans', file: 'bebas-neue' },
    { id: 'merriweather', name: 'Merriweather', group: 'Serif', file: 'merriweather', bold: true, italic: true },
    { id: 'playfair-display', name: 'Playfair Display', group: 'Serif', file: 'playfair-display', bold: true, italic: true },
    { id: 'roboto-mono', name: 'Roboto Mono', group: 'Monospace', file: 'roboto-mono', bold: true, italic: true },
    { id: 'dancing-script', name: 'Dancing Script', group: 'Script', file: 'dancing-script', bold: true },
    { id: 'pacifico', name: 'Pacifico', group: 'Script', file: 'pacifico' },
    { id: 'allerta-stencil', name: 'Allerta Stencil', group: 'Stencil', file: 'allerta-stencil' },
    { id: 'stardos-stencil', name: 'Stardos Stencil', group: 'Stencil', file: 'stardos-stencil', bold: true }
  ];

  function fontInfo(id) {
    for (var i = 0; i < FONTS.length; i++) if (FONTS[i].id === id) return FONTS[i];
    return null;
  }
  // The file for a font as asked for, and what has to be faked because the
  // font has no such file: italic is slanted, bold is left out.
  function fontFile(info, bold, italic) {
    if (info.single) return { file: info.single, bold: false, fauxItalic: !!italic };
    var b = bold && info.bold, i = italic && info.italic;
    return { file: info.file + '-latin-' + (b ? 700 : 400) + '-' + (i ? 'italic' : 'normal') + '.woff', bold: !!b, fauxItalic: !!italic && !i };
  }

  var ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: '\'' };
  function unescapeXml(s) {
    return s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, function(m, e) {
      if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1));
      return ENTITIES[e] != null ? ENTITIES[e] : m;
    });
  }

  // An SVG stroke font (Y up already).
  function strokeFont(svg) {
    var glyphs = {}, fallbackAdv = 500;
    var fontTag = /<font\b[^>]*\bhoriz-adv-x="([\d.]+)"/.exec(svg);
    if (fontTag) fallbackAdv = +fontTag[1];
    (svg.match(/<glyph\b[^>]*>/g) || []).forEach(function(tag) {
      var u = /\bunicode="([^"]*)"/.exec(tag);
      if (!u) return;
      var adv = /\bhoriz-adv-x="([\d.]+)"/.exec(tag), d = /\sd="([^"]*)"/.exec(tag);
      glyphs[unescapeXml(u[1])] = { adv: adv ? +adv[1] : fallbackAdv, d: d ? d[1] : '' };
    });
    var font = {
      stroke: true,
      chars: Object.keys(glyphs),
      has: function(ch) { return !!glyphs[ch]; },
      advance: function(ch) { return glyphs[ch] ? glyphs[ch].adv : fallbackAdv; },
      kerning: function() { return 0; },
      paths: function(ch, tol) { return glyphs[ch] ? flattenPath(pathCommands(glyphs[ch].d), tol, false) : []; }
    };
    // The declared cap-height is not the drawn one: measure the H.
    var top = 0;
    font.paths('H', 1).forEach(function(line) { line.forEach(function(p) { if (p.y > top) top = p.y; }); });
    font.capUnits = top || 700;
    return font;
  }
  // "M 1 2 L 3 4 C ..." as opentype-style commands.
  function pathCommands(d) {
    var tokens = d.match(/[MLCQZ]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || [];
    var out = [], i = 0, type = 'M';
    var num = function() { return parseFloat(tokens[i++]); };
    while (i < tokens.length) {
      if (/^[MLCQZ]$/i.test(tokens[i])) type = tokens[i++].toUpperCase();
      if (type === 'Z') { out.push({ type: 'Z' }); continue; }
      if (i >= tokens.length) break;
      if (type === 'C') out.push({ type: 'C', x1: num(), y1: num(), x2: num(), y2: num(), x: num(), y: num() });
      else if (type === 'Q') out.push({ type: 'Q', x1: num(), y1: num(), x: num(), y: num() });
      else { out.push({ type: type, x: num(), y: num() }); if (type === 'M') type = 'L'; }
    }
    return out;
  }

  // A font opentype.js has read (its paths are Y down).
  function outlineFont(ot) {
    var upm = ot.unitsPerEm;
    var font = {
      stroke: false,
      has: function(ch) { return ot.charToGlyph(ch).index > 0; },
      advance: function(ch) { return ot.charToGlyph(ch).advanceWidth || upm * 0.3; },
      kerning: function(a, b) {
        try { return ot.getKerningValue(ot.charToGlyph(a), ot.charToGlyph(b)) || 0; } catch (e) { return 0; }
      },
      paths: function(ch, tol) {
        var cmds = ot.charToGlyph(ch).getPath(0, 0, upm).commands.map(function(c) {
          return { type: c.type, x: c.x, y: -c.y, x1: c.x1, y1: -c.y1, x2: c.x2, y2: -c.y2 };
        });
        return flattenPath(cmds, tol, true);
      }
    };
    var h = ot.charToGlyph('H').getPath(0, 0, upm).getBoundingBox();
    var os2 = ot.tables && ot.tables.os2;
    font.capUnits = (h && -h.y1 > 0 ? -h.y1 : 0) || (os2 && os2.sCapHeight) || upm * 0.7;
    return font;
  }

  // Curves as straight pieces no further than tol from the curve. closed:
  // contours, without their repeated first point.
  function flattenPath(cmds, tol, closed) {
    var lines = [], line = null, at = { x: 0, y: 0 }, start = at;
    var push = function(p) {
      var last = line[line.length - 1];
      if (!last || Math.abs(last.x - p.x) > 1e-9 || Math.abs(last.y - p.y) > 1e-9) line.push({ x: p.x, y: p.y });
    };
    var mid = function(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
    var far = function(p, a, b) {
      var dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
      return len < 1e-9 ? Math.hypot(p.x - a.x, p.y - a.y) : Math.abs((p.x - a.x) * dy - (p.y - a.y) * dx) / len;
    };
    var cubic = function(a, b, c, d, depth) {
      if (depth > 12 || (far(b, a, d) <= tol && far(c, a, d) <= tol)) { push(d); return; }
      var ab = mid(a, b), bc = mid(b, c), cd = mid(c, d), abc = mid(ab, bc), bcd = mid(bc, cd), m = mid(abc, bcd);
      cubic(a, ab, abc, m, depth + 1);
      cubic(m, bcd, cd, d, depth + 1);
    };
    var finish = function() {
      if (!line) return;
      if (closed && line.length > 1) {
        var a = line[0], b = line[line.length - 1];
        if (Math.abs(a.x - b.x) < 1e-6 && Math.abs(a.y - b.y) < 1e-6) line.pop();
      }
      if (line.length > (closed ? 2 : 1)) lines.push(line);
      line = null;
    };
    cmds.forEach(function(c) {
      if (c.type === 'M') { finish(); line = []; at = start = { x: c.x, y: c.y }; push(at); return; }
      if (c.type === 'Z') {
        if (line && !closed) push(start);
        finish();
        at = start;
        return;
      }
      if (!line) { line = []; push(at); }
      var to = { x: c.x, y: c.y };
      if (c.type === 'L') push(to);
      else if (c.type === 'C') cubic(at, { x: c.x1, y: c.y1 }, { x: c.x2, y: c.y2 }, to, 0);
      else if (c.type === 'Q') {
        var q = { x: c.x1, y: c.y1 };
        cubic(at, { x: at.x + (q.x - at.x) * 2 / 3, y: at.y + (q.y - at.y) * 2 / 3 }, { x: to.x + (q.x - to.x) * 2 / 3, y: to.y + (q.y - to.y) * 2 / 3 }, to, 0);
      }
      at = to;
    });
    finish();
    return lines;
  }

  // Strokes as filled shapes, r either side of the line, so the editor can
  // show a single line font: a six-sided piece along each segment, all wound
  // the same way so that they merge.
  function thicken(paths, r) {
    var out = [];
    paths.forEach(function(path) {
      for (var i = path.length > 1 ? 1 : 0; i < path.length; i++) {
        var p = path[i ? i - 1 : 0], q = path[i];
        var len = Math.hypot(q.x - p.x, q.y - p.y);
        var dx = len ? (q.x - p.x) / len * r : r, dy = len ? (q.y - p.y) / len * r : 0;
        out.push([{ x: p.x - dx, y: p.y - dy }, { x: p.x - dy, y: p.y + dx }, { x: q.x - dy, y: q.y + dx },
          { x: q.x + dx, y: q.y + dy }, { x: q.x + dy, y: q.y - dx }, { x: p.x + dy, y: p.y - dx }]);
      }
    });
    return out;
  }

  // ------------------------------ The text ------------------------------
  var DEFAULTS = { font: 'roboto', cap: 10, style: 'fill' };

  // The editor's Delta as paragraphs of characters, each with its format.
  // A line's alignment (across, and up and down) is on the newline that ends it.
  function paragraphsFromDelta(ops) {
    var paragraphs = [], chars = [];
    (ops || []).forEach(function(op) {
      if (typeof op.insert !== 'string') return;
      var a = op.attributes || {};
      var cap = parseFloat(a.qlsize);
      var format = {
        font: fontInfo(a.qlfont) || /^user-/.test(a.qlfont || '') ? a.qlfont : DEFAULTS.font,
        cap: cap > 0 ? cap : DEFAULTS.cap,
        style: a.qlstyle === 'outline' ? 'outline' : DEFAULTS.style,
        bold: !!a.bold, italic: !!a.italic, underline: !!a.underline
      };
      for (var ch of op.insert) {
        if (ch === '\n') {
          paragraphs.push({ align: a.align === 'center' || a.align === 'right' ? a.align : 'left', middle: a.qlvalign === 'middle', cap: format.cap, chars: chars });
          chars = [];
        } else chars.push(Object.assign({ ch: ch === '\t' ? ' ' : ch }, format));
      }
    });
    if (chars.length) paragraphs.push({ align: 'left', cap: chars[0].cap, chars: chars });
    // The editor's own last newline adds no line.
    while (paragraphs.length && !paragraphs[paragraphs.length - 1].chars.length) paragraphs.pop();
    return paragraphs;
  }

  // How far up each letter height in a line goes (by height) so that what is
  // seen of it is centered on the tallest letters. Those stay where they are,
  // and letters of one height keep one baseline. By the drawn letters, not the
  // letter height: a script's capitals reach below the baseline.
  function middleLifts(line, drawn) {
    var ink = {}, top = 0, lift = {};
    line.glyphs.forEach(function(g, i) {
      drawn[i].forEach(function(path) {
        path.forEach(function(p) {
          var k = ink[g.cap] || (ink[g.cap] = { y0: p.y, y1: p.y });
          if (p.y < k.y0) k.y0 = p.y;
          if (p.y > k.y1) k.y1 = p.y;
          if (g.cap > top) top = g.cap;
        });
      });
    });
    Object.keys(ink).forEach(function(cap) {
      lift[cap] = (ink[top].y0 + ink[top].y1 - ink[cap].y0 - ink[cap].y1) / 2;
    });
    return lift;
  }

  // Sets the text out. getFont(id, bold, italic) gives { font, fauxItalic }.
  // opts: lineSpacing (1 = normal), letterSpacing (% of letter height),
  // tolerance (mm). Returns, line by line, contours to fill and to outline,
  // and the open strokes, plus the characters no font had.
  function layout(paragraphs, getFont, opts) {
    var tol = opts.tolerance || 0.02, lineSpacing = opts.lineSpacing > 0 ? opts.lineSpacing : 1;
    var track = (opts.letterSpacing || 0) / 100;
    var missing = [], baseline = 0;
    var lines = paragraphs.map(function(par, index) {
      var cap = par.chars.reduce(function(m, c) { return Math.max(m, c.cap); }, 0) || par.cap || DEFAULTS.cap;
      // 1.6 letter heights from one line to the next: a font's usual leading.
      if (index) baseline -= cap * 1.6 * lineSpacing;
      var x = 0, width = 0, prev = null, glyphs = [], bars = [], bar = null;
      par.chars.forEach(function(c) {
        var got = getFont(c.font, c.bold, c.italic), font = got.font, ch = c.ch;
        if (ch !== ' ' && ch !== ' ' && !font.has(ch)) {
          var other = getFont(DEFAULTS.font, c.bold, c.italic);
          if (other.font.has(ch)) { got = other; font = got.font; }
          else { if (missing.indexOf(ch) < 0) missing.push(ch); ch = ' '; }
        }
        var scale = c.cap / font.capUnits;
        if (prev && prev.font === font && prev.cap === c.cap) x += font.kerning(prev.ch, ch) * scale;
        var advance = font.advance(ch === ' ' ? ' ' : ch) * scale;
        if (ch !== ' ' && ch !== ' ') glyphs.push({ font: font, ch: ch, cap: c.cap, x: x, scale: scale, slant: got.fauxItalic ? 0.21 : 0, fill: !font.stroke && c.style === 'fill', stroke: font.stroke });
        if (c.underline) {
          var fill = !font.stroke && c.style === 'fill';
          if (bar && bar.fill === fill && bar.cap === c.cap && Math.abs(bar.end - x) < c.cap) bar.end = x + advance;
          else { bar = { x: x, end: x + advance, cap: c.cap, fill: fill, stroke: font.stroke }; bars.push(bar); }
        } else bar = null;
        x += advance;
        width = x;
        x += c.cap * track;
        prev = { font: font, cap: c.cap, ch: ch };
      });
      return { align: par.align, middle: par.middle, width: width, cap: cap, y: baseline, glyphs: glyphs, bars: bars };
    });

    var widest = lines.reduce(function(m, l) { return Math.max(m, l.width); }, 0);
    return {
      missing: missing,
      lines: lines.map(function(line) {
        var shift = line.align === 'center' ? (widest - line.width) / 2 : line.align === 'right' ? widest - line.width : 0;
        // shapes: the same contours as fill, letter by letter.
        var out = { fill: [], outline: [], strokes: [], shapes: [], glyphs: [] };
        var drawn = line.glyphs.map(function(g) {
          return g.font.paths(g.ch, tol / g.scale).map(function(path) {
            return path.map(function(p) { return { x: shift + g.x + (p.x + p.y * g.slant) * g.scale, y: line.y + p.y * g.scale }; });
          });
        });
        var lift = line.middle ? middleLifts(line, drawn) : {};
        line.glyphs.forEach(function(g, i) {
          var up = lift[g.cap] || 0, paths = drawn[i];
          if (up) paths.forEach(function(path) { path.forEach(function(p) { p.y += up; }); });
          var into = g.stroke ? out.strokes : g.fill ? out.fill : out.outline;
          into.push.apply(into, paths);
          // (inlays: each glyph's contours together, with its style)
          if (paths.length) out.glyphs.push({ style: g.stroke ? 'stroke' : g.fill ? 'fill' : 'outline', paths: paths });
          if (g.fill && !g.stroke && paths.length) out.shapes.push(paths);
        });
        line.bars.forEach(function(b) {
          var y = line.y + (lift[b.cap] || 0) - b.cap * 0.22, t = b.cap * 0.09, a = shift + b.x, z = shift + b.end;
          if (b.stroke) { out.strokes.push([{ x: a, y: y }, { x: z, y: y }]); out.glyphs.push({ style: 'stroke', paths: [[{ x: a, y: y }, { x: z, y: y }]] }); }
          // Anticlockwise or clockwise as the font's own outlines, either
          // fills; drawn clockwise, as TrueType's outer contours are.
          else {
            var rule = [{ x: a, y: y }, { x: z, y: y }, { x: z, y: y - t }, { x: a, y: y - t }];
            (b.fill ? out.fill : out.outline).push(rule);
            if (b.fill) out.shapes.push([rule]);
            out.glyphs.push({ style: b.fill ? 'fill' : 'outline', paths: [rule] });
          }
        });
        return out;
      })
    };
  }

  // --------------------------- Merged outlines ---------------------------
  function box(path) {
    var b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    for (var i = 0; i < path.length; i++) {
      var p = path[i];
      if (p.x < b.x0) b.x0 = p.x;
      if (p.x > b.x1) b.x1 = p.x;
      if (p.y < b.y0) b.y0 = p.y;
      if (p.y > b.y1) b.y1 = p.y;
    }
    return b;
  }
  // The edge of everything the contours cover together (nonzero winding, as
  // fonts fill): where script letters overlap, the lines inside are dropped.
  // Returns open polylines; one that ends where it began is closed.
  function unionOutline(contours) {
    var edges = [], boxes = contours.map(box);
    contours.forEach(function(path, i) {
      path.forEach(function(p, j) {
        var q = path[(j + 1) % path.length];
        edges.push({ a: p, b: q, cuts: [], x0: Math.min(p.x, q.x), x1: Math.max(p.x, q.x), y0: Math.min(p.y, q.y), y1: Math.max(p.y, q.y), i: i });
      });
    });
    // Where edges cross or touch.
    var byX = edges.slice().sort(function(m, n) { return m.x0 - n.x0; });
    for (var m = 0; m < byX.length; m++) {
      var e = byX[m];
      for (var n = m + 1; n < byX.length && byX[n].x0 <= e.x1 + 1e-9; n++) {
        var f = byX[n];
        if (f.y0 > e.y1 + 1e-9 || f.y1 < e.y0 - 1e-9) continue;
        var rx = e.b.x - e.a.x, ry = e.b.y - e.a.y, sx = f.b.x - f.a.x, sy = f.b.y - f.a.y;
        var den = rx * sy - ry * sx;
        if (Math.abs(den) < 1e-12) continue;
        var t = ((f.a.x - e.a.x) * sy - (f.a.y - e.a.y) * sx) / den;
        var u = ((f.a.x - e.a.x) * ry - (f.a.y - e.a.y) * rx) / den;
        if (t < -1e-9 || t > 1 + 1e-9 || u < -1e-9 || u > 1 + 1e-9) continue;
        if (t > 1e-7 && t < 1 - 1e-7) e.cuts.push(t);
        if (u > 1e-7 && u < 1 - 1e-7) f.cuts.push(u);
      }
    }
    function inside(x, y) {
      var w = 0;
      for (var i = 0; i < contours.length; i++) {
        var b = boxes[i];
        if (x < b.x0 || x > b.x1 || y < b.y0 || y > b.y1) continue;
        var path = contours[i];
        for (var j = 0; j < path.length; j++) {
          var p = path[j], q = path[(j + 1) % path.length];
          if ((p.y <= y) === (q.y <= y)) continue;
          if (p.x + (y - p.y) / (q.y - p.y) * (q.x - p.x) > x) w += q.y > p.y ? 1 : -1;
        }
      }
      return w !== 0;
    }
    var chains = [], chain = null, contour = -1;
    edges.forEach(function(e) {
      if (e.i !== contour) { contour = e.i; chain = null; }
      var ts = [0].concat(e.cuts.sort(function(a, b) { return a - b; }), [1]);
      var at = function(t) { return { x: e.a.x + (e.b.x - e.a.x) * t, y: e.a.y + (e.b.y - e.a.y) * t }; };
      for (var k = 0; k + 1 < ts.length; k++) {
        if (ts[k + 1] - ts[k] < 1e-7) continue;
        var p = at(ts[k]), q = at(ts[k + 1]);
        var len = Math.hypot(q.x - p.x, q.y - p.y);
        if (len < 1e-7) continue;
        var nx = -(q.y - p.y) / len * 1e-5, ny = (q.x - p.x) / len * 1e-5;
        var mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
        if (inside(mx + nx, my + ny) === inside(mx - nx, my - ny)) { chain = null; continue; }
        if (!chain) { chain = [p]; chains.push(chain); }
        chain.push(q);
      }
    });
    return joinChains(chains);
  }
  // Pieces that meet end to start become one, so the beam runs on.
  function joinChains(chains) {
    var key = function(p) { return Math.round(p.x * 1e4) + ',' + Math.round(p.y * 1e4); };
    var starts = {};
    chains.forEach(function(c, i) { (starts[key(c[0])] = starts[key(c[0])] || []).push(i); });
    var used = [], out = [];
    chains.forEach(function(c, i) {
      if (used[i]) return;
      used[i] = true;
      var line = c.slice();
      for (;;) {
        var next = (starts[key(line[line.length - 1])] || []).filter(function(j) { return !used[j]; })[0];
        if (next === undefined) break;
        used[next] = true;
        line.push.apply(line, chains[next].slice(1));
      }
      out.push(line);
    });
    return out;
  }

  // ----------------------------- Placing it -----------------------------
  // Where the middle of a w by h block sits from the point named by origin.
  function originOffset(origin, w, h) {
    var x = /left/.test(origin) ? w / 2 : /right/.test(origin) ? -w / 2 : 0;
    var y = /front/.test(origin) ? h / 2 : /back/.test(origin) ? -h / 2 : 0;
    return { x: x, y: y };
  }

  return {
    FONTS: FONTS, DEFAULTS: DEFAULTS, fontInfo: fontInfo, fontFile: fontFile,
    strokeFont: strokeFont, outlineFont: outlineFont, flattenPath: flattenPath, thicken: thicken,
    paragraphsFromDelta: paragraphsFromDelta, layout: layout, box: box, unionOutline: unionOutline, joinChains: joinChains,
    originOffset: originOffset
  };
}
export const textCore = makeTextCore();
