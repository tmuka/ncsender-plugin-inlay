// The Text editor: from QuickLaser's Text tab (text-tab.js) by stmoha
// (https://github.com/stmoha/ncsender-plugin-quicklaser), based on QuickCut by
// ncSender; GPL-3.0. The same editor, so the two plugins type text the same way
// and save the same delta: a Quill box, the font menu (each font in its own
// face, your own fonts kept in this browser), Letter Height, bold, italic,
// underline, alignment, and QuickLaser's Fill | Outline, here V-Carve | Outline.
// Added: Center up and down (qlvalign, on a line as align is).
// Changed for inlays: it is one element the dialog keeps across its redraws
// (as the 3D view), the laser cards and Generate are left out, and what it
// builds is a drawing's shapes (src/core/text.js) for inlays' own steps.
//
// The editor's formats keep QuickLaser's names (qlfont, qlsize, qlstyle) and
// its web font names (qlt-<font>), so a delta means the same in both plugins
// and either can register them on the page.
import { textCore as core, textShapes } from '../core/text.js';
import { union } from '../core/clip.js';
import { textToMm, formatMm } from 'ncsender-unit-input';

const USER_FONTS_DB = 'ncsender.quicklaser.fonts'; // QuickLaser's: a font added in either shows in both
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const fixed = (v) => +v.toFixed(3);
// Kept on the page, so reopening the dialog doesn't read everything again
const shared = window.__nciText || (window.__nciText = { fonts: {}, user: {}, libs: null, samples: {}, faces: {} });

function pathData(paths, close) {
  return paths.map((p) => 'M' + p.map((q) => `${fixed(q.x)} ${fixed(-q.y)}`).join('L') + (close ? 'Z' : '')).join('');
}

export class TextEditor {
  // host: { file(name) }. imperial(): the machine's units. onChange(): the text or its look changed.
  constructor(host, { imperial, onChange }) {
    this.host = host;
    this.imperial = imperial;
    this.onChange = onChange || (() => {});
    this.quill = null;
    this.look = {};
    this.emptied = -1; // where a line was just emptied
    this.opening = null;
    this.doc = null; // the delta to show once the editor is up
    this.currentFont = core.DEFAULTS.font;
    this.cursor = 0;
    this.lastFormat = {};
    const el = (this.el = document.createElement('div'));
    el.className = 'ncc-txt';
    const tool = (id, label, title) => `<button type="button" class="ncc-txt-tool" data-txt="${id}" title="${title}" aria-label="${title}" aria-pressed="false">${label}</button>`;
    const alignIcon = (a) => {
      const x = a === 'left' ? [4, 4, 4] : a === 'center' ? [4, 7, 5] : [4, 10, 6];
      return `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M${x[0]} 7h16M${x[1]} 12h10M${x[2]} 17h14"/></svg>`;
    };
    el.innerHTML = `
      <div class="ncc-txt-toolbar">
        <div class="ncc-txt-fontbox"><input type="text" readonly class="ncc-input ncc-txt-font" role="combobox" aria-expanded="false" aria-label="Font" title="Font. Single line fonts are engraved along their strokes.">
          <span class="ncc-txt-font-shown"></span><div class="ncc-txt-font-menu" role="listbox" hidden></div></div>
        <label class="ncc-txt-size"><span>Letter Height</span><input class="ncc-input ncc-mono" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" data-txt-size title="Height of the capital letters."></label>
        <button type="button" class="ncc-txt-tool ncc-txt-wide" data-txt="add-font" title="Use a .ttf, .otf or .woff font file of your own. It is kept in this browser.">Add font&hellip;</button>
        <input type="file" data-txt-file accept=".ttf,.otf,.woff" hidden>
      </div>
      <div class="ncc-txt-toolbar">
        <span class="ncc-txt-group">${tool('bold', '<b>B</b>', 'Bold')}${tool('italic', '<i>I</i>', 'Italic')}${tool('underline', '<u>U</u>', 'Underline')}</span>
        <span class="ncc-txt-group">${tool('left', alignIcon('left'), 'Align left')}${tool('center', alignIcon('center'), 'Align centre')}${tool('right', alignIcon('right'), 'Align right')}</span>
        <span class="ncc-txt-group">${tool('middle', '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20" stroke-width="1.5" stroke-dasharray="2 3"/><path d="M4 16V8h3.5v8zM10.5 20V4h4v16zM17.5 16V8H21v8z"/></svg>', 'Center up and down: letters of different heights in a line are centered on the tallest, instead of standing on one baseline')}</span>
        <span class="ncc-txt-group">${tool('fill', 'Carve', 'Carve the letters: V-carved, or cut with an end mill if the sign is (an inlay inlays them)')}${tool('outline', 'Outline', 'Follow the edge of each letter (a sign only)')}</span>
      </div>
      <div class="ncc-txt-editor"></div>
      <p class="ncc-txt-hint"></p>`;
    this.q = (s) => el.querySelector(s);
    this.fontInput = this.q('.ncc-txt-font');
    this.fontMenu = this.q('.ncc-txt-font-menu');
    this.fontShown = this.q('.ncc-txt-font-shown');
    this.hint(HINT);
    this.wire();
    this.showFont(this.currentFont);
  }

  file(name) { return this.host.file(name) + (window.NcInlay?.build ? `&v=${encodeURIComponent(window.NcInlay.build)}` : ''); }
  async fetchFile(name, as) {
    const r = await fetch(this.file(name));
    if (!r.ok) throw new Error(`${name} is missing from the plugin (${r.status})`);
    return r[as]();
  }

  // ------------------------------- Libraries -------------------------------
  loadLibraries() {
    const add = (source) => { const s = document.createElement('script'); s.textContent = source; document.head.appendChild(s); };
    return shared.libs || (shared.libs = Promise.all([
      window.Quill ? null : this.fetchFile('lib/quill.js', 'text'), this.fetchFile('lib/quill.core.css', 'text'), window.opentype ? null : this.fetchFile('lib/opentype.min.js', 'text'),
    ]).then(([quill, css, ot]) => {
      const style = document.createElement('style');
      style.textContent = css;
      document.head.appendChild(style);
      if (quill) add(quill);
      if (ot) add(ot);
    }).catch((err) => { shared.libs = null; throw err; }));
  }

  // --------------------------------- Fonts ---------------------------------
  fontList() {
    return core.FONTS.map((f) => ({ id: f.id, name: f.name, group: f.group }))
      .concat(Object.keys(shared.user).sort().map((id) => ({ id, name: shared.user[id].name, group: 'Your fonts' })));
  }
  fontName(id) { const f = core.fontInfo(id) || shared.user[id]; return f ? f.name : ''; }
  face(id, data, weight, style) {
    const f = new FontFace(`qlt-${id}`, data, { weight, style });
    return f.load().then((loaded) => { document.fonts.add(loaded); }, () => {});
  }
  loadFile(info, id, file) {
    if (!shared.fonts[file]) {
      shared.fonts[file] = (info.single
        ? this.fetchFile(`fonts/${file}`, 'text').then((svg) => core.strokeFont(svg))
        : this.fetchFile(`fonts/${file}`, 'arrayBuffer').then((data) => {
          const font = core.outlineFont(window.opentype.parse(data.slice(0)));
          return this.face(id, data, /-700-/.test(file) ? '700' : '400', /-italic/.test(file) ? 'italic' : 'normal').then(() => font);
        })).then((font) => { shared.fonts[file] = font; return font; }, (err) => { delete shared.fonts[file]; throw err; });
    }
    return Promise.resolve(shared.fonts[file]);
  }
  // Enough of a font to show its name in the menu
  loadRegular(id) {
    const info = core.fontInfo(id);
    return info ? this.loadFile(info, id, core.fontFile(info, false, false).file) : this.loadFont(id);
  }
  // A single line font made into a web font, so the editor shows it as it is: its strokes given a little width
  strokeFace(id, font) {
    const ot = window.opentype, cap = font.capUnits, upm = Math.round(cap / 0.7);
    const glyphs = [new ot.Glyph({ name: '.notdef', advanceWidth: Math.round(font.advance(' ')), path: new ot.Path() })];
    font.chars.forEach((ch) => {
      if (Array.from(ch).length !== 1) return;
      const path = new ot.Path(), code = ch.codePointAt(0);
      // One outline per letter: the browser fills this font even-odd, so where a stroke goes back over itself (EMS
      // Readability's T bar, its Y stem) the two pieces would cancel and that part of the letter vanish
      const pieces = core.thicken(font.paths(ch, cap / 150), cap * 0.045).map((shape) => shape.map((p) => [p.x, p.y]));
      union(pieces).forEach((loop) => {
        loop.forEach(([x, y], i) => path[i ? 'lineTo' : 'moveTo'](Math.round(x), Math.round(y)));
        path.close();
      });
      glyphs.push(new ot.Glyph({ name: `u${code.toString(16)}`, unicode: code, advanceWidth: Math.round(font.advance(ch)), path }));
    });
    const made = new ot.Font({ familyName: `qlt-${id}`, styleName: 'Regular', unitsPerEm: upm, ascender: Math.round(upm * 0.8), descender: -Math.round(upm * 0.2), glyphs });
    return this.face(id, made.toArrayBuffer(), '400', 'normal');
  }
  // Reads a font and all its styles, once
  loadFont(id) {
    const info = core.fontInfo(id);
    if (!info) {
      const mine = shared.user[id];
      if (!mine) return Promise.resolve();
      if (!mine.font) { mine.font = core.outlineFont(window.opentype.parse(mine.data.slice(0))); this.face(id, mine.data.slice(0), '400', 'normal'); }
      return Promise.resolve();
    }
    const files = {};
    [false, true].forEach((b) => [false, true].forEach((i) => { files[core.fontFile(info, b, i).file] = true; }));
    return Promise.all(Object.keys(files).map((file) => this.loadFile(info, id, file))).then((got) => {
      if (!info.single) return;
      return shared.faces[id] || (shared.faces[id] = Promise.resolve().then(() => this.strokeFace(id, got[0]))
        .catch((err) => console.warn(`[inlays] the editor cannot show ${info.name}:`, err)));
    });
  }
  getFont = (id, bold, italic) => {
    const info = core.fontInfo(id);
    if (!info && shared.user[id]?.font) return { font: shared.user[id].font, fauxItalic: italic };
    const f = core.fontFile(info || core.fontInfo(core.DEFAULTS.font), bold, italic);
    return { font: shared.fonts[f.file], fauxItalic: f.fauxItalic };
  };
  // Fonts added from a file are kept by this browser (QuickLaser's store)
  fontStore(mode, work) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open(USER_FONTS_DB, 1);
      open.onupgradeneeded = () => open.result.createObjectStore('fonts', { keyPath: 'id' });
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const tx = open.result.transaction('fonts', mode), result = work(tx.objectStore('fonts'));
        tx.oncomplete = () => { open.result.close(); resolve(result && result.result); };
        tx.onerror = () => reject(tx.error);
      };
    });
  }
  loadUserFonts() {
    return this.fontStore('readonly', (store) => store.getAll()).then((all) => {
      (all || []).forEach((f) => { if (!shared.user[f.id]) shared.user[f.id] = { name: f.name, data: f.data }; });
      if (!this.fontMenu.hidden) this.drawMenu();
    }).catch((err) => console.warn('[inlays] your fonts could not be read:', err));
  }

  // A font's name drawn in it; null until the font is read
  sample(id) {
    if (shared.samples[id]) return shared.samples[id];
    const info = core.fontInfo(id);
    const ready = (i) => { const f = shared.fonts[core.fontFile(i, false, false).file]; return !!(f && f.paths); };
    if (!(info ? ready(info) : shared.user[id]?.font)) return null;
    // The font that stands in for a letter this one lacks may not be read yet: the letter is then left out, and the
    // sample made again later (QuickLaser 0.14.0)
    const whole = ready(core.fontInfo(core.DEFAULTS.font));
    const get = whole ? this.getFont : (other, bold, italic) => this.getFont(id, bold, italic);
    const chars = Array.from(this.fontName(id)).map((ch) => ({ ch, font: id, cap: 10, style: 'fill' }));
    const set = core.layout([{ align: 'left', cap: 10, chars }], get, { tolerance: 0.1 }), line = set.lines[0];
    let width = 1;
    line.fill.concat(line.strokes).forEach((p) => p.forEach((q) => { if (q.x + 1 > width) width = q.x + 1; }));
    const made = `<svg class="ncc-txt-sample" viewBox="-0.5 -13.5 ${fixed(width)} 18" style="width:${Math.round((width * 26) / 18)}px"><path class="f" d="${pathData(line.fill, true)}"/><path class="s" d="${pathData(line.strokes)}"/></svg>`;
    if (whole || !set.missing.length) shared.samples[id] = made;
    return made;
  }
  showFont(id) {
    this.currentFont = id;
    this.fontInput.value = id ? this.fontName(id) : 'Mixed fonts';
    this.fontShown.innerHTML = (id && this.sample(id)) || esc(this.fontInput.value);
  }
  highlight(index, scroll) {
    const items = this.fontMenu.querySelectorAll('.ncc-txt-font-item');
    if (!items.length) return;
    this.cursor = (index + items.length) % items.length;
    items.forEach((e, i) => e.classList.toggle('on', i === this.cursor));
    if (scroll) items[this.cursor].scrollIntoView({ block: 'nearest' });
  }
  drawMenu() {
    let group = '';
    this.fontMenu.innerHTML = this.fontList().map((f) => {
      const head = f.group === group ? '' : `<div class="ncc-txt-font-group">${esc((group = f.group))}</div>`;
      return `${head}<div class="ncc-txt-font-item" role="option" data-font="${f.id}" title="${esc(f.name)}" aria-label="${esc(f.name)}" aria-selected="${f.id === this.currentFont}">${this.sample(f.id) || esc(f.name)}</div>`;
    }).join('');
  }
  openMenu() {
    if (!this.fontMenu.hidden) return;
    const at = this.fontList().map((f) => f.id).indexOf(this.currentFont);
    this.fontMenu.hidden = false;
    this.fontInput.setAttribute('aria-expanded', 'true');
    this.drawMenu();
    this.highlight(Math.max(0, at), true);
    this.ready().then(() => Promise.all(this.fontList().map((f) => this.loadRegular(f.id).catch(() => {})))).then(() => {
      if (this.fontMenu.hidden) { this.showFont(this.currentFont); return; } // (closed before the fonts were read: the box still shows its sample)
      const top = this.fontMenu.scrollTop;
      this.drawMenu();
      this.fontMenu.scrollTop = top;
      this.highlight(this.cursor);
      this.showFont(this.currentFont);
    }).catch((err) => this.hint(err.message, true));
  }
  closeMenu() {
    this.fontMenu.hidden = true;
    this.fontInput.setAttribute('aria-expanded', 'false');
  }
  pickFont(id) {
    this.closeMenu();
    this.ready().then(() => this.loadFont(id)).then(() => this.applyFormat('qlfont', id)).catch((err) => this.hint(err.message, true));
  }

  // --------------------------------- Editor ---------------------------------
  defaultCap() { return this.imperial() ? 12.7 : core.DEFAULTS.cap; }
  ready() {
    if (this.quill) return Promise.resolve();
    return this.opening || (this.opening = this.loadLibraries()
      .then(() => this.loadUserFonts())
      .then(() => Promise.all([this.loadFont(core.DEFAULTS.font), ...fontsIn(this.doc).map((id) => this.loadFont(id))]))
      .then(() => {
        registerFormats(); // (each time: the page may have an older build's from before an update)
        const q = (this.quill = new window.Quill(this.q('.ncc-txt-editor'), {
          formats: ['bold', 'italic', 'underline', 'align', 'qlvalign', 'qlfont', 'qlsize', 'qlstyle'],
          modules: { toolbar: false, history: { userOnly: true }, keyboard: { bindings: this.shortcuts() } },
          placeholder: 'Type your text\u2026',
        }));
        // Text with no size of its own shows at the default height
        q.root.style.fontSize = `${this.defaultCap() * 2.4}px`;
        if (this.doc) q.setContents(this.doc, 'silent');
        q.history.clear();
        q.on('text-change', (delta) => { this.keepLook(delta); this.noteLook(delta); this.showFormat(); this.onChange(); });
        q.on('selection-change', (range) => { if (range) { this.noteLook(); this.showFormat(); } });
        this.noteLook();
        this.showFormat();
      })
      .catch((err) => { this.opening = null; this.hint(`The text editor could not start: ${err.message}`, true); throw err; }));
  }
  // The text to show (a saved one, reopened)
  setDoc(doc) {
    this.doc = doc;
    if (this.quill) return Promise.all(fontsIn(doc).map((id) => this.loadFont(id))).then(() => { if (this.doc !== doc) return; this.look = {}; this.emptied = -1; this.quill.setContents(doc || { ops: [] }, 'silent'); this.noteLook(); this.showFormat(); });
    return this.ready();
  }
  getDoc() { return this.quill ? this.quill.getContents() : this.doc; }
  // The text with every size written out: where none is set it is the machine's default (mm or inches), which another
  // machine's may not be
  wholeDoc() {
    return { ops: (this.getDoc()?.ops || []).map((op) => {
      if (typeof op.insert !== 'string' || op.attributes?.qlsize) return op;
      return { insert: op.insert, attributes: { qlsize: String(this.defaultCap()), ...op.attributes } };
    }) };
  }
  paragraphs() { return core.paragraphsFromDelta(this.wholeDoc().ops); }
  // The user's own fonts in the text, by id, with their names (kept with a saved project)
  ownFonts() {
    const out = {};
    for (const id of fontsIn(this.getDoc())) if (shared.user[id]) out[id] = shared.user[id].name;
    return out;
  }
  // The names of the fonts in the text that this browser doesn't have (names: as saved with the text)
  lostFonts(names) {
    return fontsIn(this.getDoc()).filter((id) => !core.fontInfo(id) && !shared.user[id]).map((id) => String(names?.[id] || id.replace(/^user-/, '')));
  }
  // The letters as a drawing's shapes (src/core/text.js), every font they use read first
  async build(opts) {
    await this.ready();
    const text = this.paragraphs(), need = { [core.DEFAULTS.font]: true };
    text.forEach((p) => p.chars.forEach((c) => { need[c.font] = true; }));
    await Promise.all(Object.keys(need).map((id) => this.loadFont(id)));
    return textShapes(text, this.getFont, opts);
  }
  // A redraw of the dialog moves this element: the caret goes back where it was
  // (Letter Height or the font box too: a height half typed would otherwise lose its change, an open menu its blur)
  keepFocus() {
    const q = this.quill, a = document.activeElement;
    // (the move itself blurs the font box, which would close its open menu)
    this.moving = true;
    Promise.resolve().then(() => { this.moving = false; });
    if (q && q.hasFocus()) return { range: q.getSelection() };
    if (!a || a === this.el || !this.el.contains(a)) return null;
    return { field: a, start: a.selectionStart, end: a.selectionEnd, menuTop: this.fontMenu.scrollTop };
  }
  restoreFocus(k) {
    if (!k) return;
    if (k.range && this.quill) { this.quill.focus(); this.quill.setSelection(k.range, 'silent'); return; }
    if (k.field?.isConnected) {
      k.field.focus({ preventScroll: true });
      if (!this.fontMenu.hidden) this.fontMenu.scrollTop = k.menuTop;
      try { if (k.start != null) k.field.setSelectionRange(k.start, k.end); } catch { /* (not a text field) */ }
    }
  }

  // The look of the letter at the cursor (the last one, without a cursor): what is typed next takes it. Kept while
  // there is no text to have it: letters deleted and typed again keep their size and font (a line emptied keeps its
  // own, not the line's above).
  noteLook(delta) {
    const q = this.quill, text = q.getText(), range = q.getSelection();
    let at = Math.min(range ? range.index + range.length : text.length, text.length);
    if (delta?.ops.some((op) => op.insert)) this.emptied = -1;
    else if (delta?.ops.some((op) => op.delete)) {
      at = 0; // (where it was cut: the cursor isn't there yet)
      for (const op of delta.ops) { if (op.delete) break; at += op.retain || 0; }
      this.emptied = (at === 0 || text[at - 1] === '\n') && text[at] === '\n' ? at : -1;
    }
    if (at === this.emptied) return;
    let i = at - 1;
    while (i >= 0 && text[i] === '\n') i--;
    if (i < 0 && !/[^\n]/.test(text)) return;
    const f = q.getFormat(i < 0 ? text.search(/[^\n]/) : i, 1);
    this.look = Object.fromEntries(LETTER_LOOK.filter((k) => f[k] && !Array.isArray(f[k])).map((k) => [k, f[k]]));
  }
  // Letters typed where there are none to follow (an empty box, a new line) lack what Quill dropped of the cursor's look
  // (all deleted; the dialog redrawn): they take it from before. Text pasted with a look of its own keeps that.
  keepLook(delta) {
    const q = this.quill, look = this.look;
    if (!Object.keys(look).length || q.history?.ignoreChange) return;
    const text = q.getText();
    let at = 0;
    for (const op of delta.ops) {
      if (op.retain) at += op.retain;
      if (typeof op.insert !== 'string') { if (op.insert) at += 1; continue; }
      const end = at + op.insert.length;
      if (/[^\n]/.test(op.insert) && LETTER_LOOK.every((k) => !op.attributes?.[k] || op.attributes[k] === look[k]) && (at === 0 || text[at - 1] === '\n') && (end >= text.length || text[end] === '\n')) q.formatText(at, op.insert.length, look, 'user');
      at = end;
    }
  }

  // Cmd or Ctrl with B, I, U, as Quill has them, but where a line is empty they turn what is typed next on or off from
  // what the toolbar shows
  shortcuts() {
    const of = (name) => ({ key: name[0], shortKey: true, handler: (range, context) => {
      const q = this.quill, empty = !range.length && context.empty;
      const on = !(empty ? this.look[name] : context.format[name]);
      if (empty) { if (on) this.look[name] = true; else delete this.look[name]; }
      q.format(name, on, 'user');
      this.showFormat();
      return false;
    } });
    return { bold: of('bold'), italic: of('italic'), underline: of('underline') };
  }

  // Nothing selected (only a cursor): all the text, and what is typed next. Words or letters selected: only them.
  // Alignment goes to whole lines: every line, or the selected ones.
  applyFormat(name, value) {
    const q = this.quill;
    if (!q) return;
    const range = q.getSelection(true);
    if (range.length) q.format(name, value, 'user');
    else {
      const all = q.getLength();
      if (name === 'align' || name === 'qlvalign') q.formatLine(0, all, name, value, 'user');
      else { if (all > 1) q.formatText(0, all, name, value, 'user'); q.format(name, value, 'user'); }
    }
    if (LETTER_LOOK.includes(name)) { if (value) this.look[name] = value; else delete this.look[name]; }
    this.showFormat(name, value);
    this.onChange();
  }
  // All the text in one font, whatever is selected
  async setFont(id) {
    try {
      await this.ready(); await this.loadFont(id);
      const n = this.quill.getLength();
      if (n > 1) this.quill.formatText(0, n, 'qlfont', id, 'user');
      this.look.qlfont = id;
      this.showFormat(); this.onChange();
    } catch (err) { this.hint(err.message, true); }
  }
  hint(text, bad = false) {
    const el = this.q('.ncc-txt-hint');
    clearTimeout(this.hintTimer);
    el.textContent = text;
    el.classList.toggle('bad', !!bad);
    if (text !== HINT) this.hintTimer = setTimeout(() => this.hint(HINT), 5000);
  }
  // The toolbar shows what the selection has, or with nothing selected what all the text has; blank where it's mixed
  showFormat(name, value) {
    const q = this.quill;
    if (!q) return;
    const range = q.getSelection();
    const whole = q.getLength() > 1 ? q.getFormat(0, q.getLength() - 1) : null;
    let format = range?.length ? q.getFormat(range) : whole || { ...(range ? q.getFormat(range) : this.lastFormat), ...Object.fromEntries(LETTER_LOOK.map((k) => [k, this.look[k]])) };
    if (name && !(range && range.length)) format = { ...format, [name]: value };
    this.lastFormat = format;
    const one = (v, fallback) => (Array.isArray(v) ? '' : v || fallback);
    const font = one(format.qlfont, core.DEFAULTS.font);
    this.showFont(font);
    const cap = one(format.qlsize, this.defaultCap());
    const size = this.q('[data-txt-size]');
    if (document.activeElement !== size) size.value = cap === '' ? '' : formatMm(Number(cap), this.imperial());
    const info = core.fontInfo(font);
    const press = (id, on, off) => { const b = this.q(`[data-txt="${id}"]`); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.disabled = !!off; };
    press('bold', format.bold === true, info ? !info.bold : !!shared.user[font]);
    press('italic', format.italic === true);
    press('underline', format.underline === true);
    ['left', 'center', 'right'].forEach((a) => press(a, one(format.align, 'left') === a));
    press('middle', format.qlvalign === 'middle');
    const single = !!info?.single;
    press('fill', !single && one(format.qlstyle, 'fill') === 'fill', single);
    press('outline', !single && format.qlstyle === 'outline', single);
  }

  wire() {
    const { fontInput, fontMenu } = this;
    fontInput.addEventListener('mousedown', () => { if (fontMenu.hidden) this.openMenu(); else this.closeMenu(); });
    fontInput.addEventListener('blur', () => { if (!this.moving) this.closeMenu(); });
    fontInput.addEventListener('keydown', (e) => {
      const list = this.fontList(), k = e.key;
      if (k === 'ArrowDown' || k === 'ArrowUp') {
        e.preventDefault();
        if (fontMenu.hidden) this.openMenu(); else this.highlight(this.cursor + (k === 'ArrowDown' ? 1 : -1), true);
      } else if (k === 'Enter' || k === ' ') {
        e.preventDefault();
        if (fontMenu.hidden) this.openMenu(); else this.pickFont(list[this.cursor].id);
      } else if (k === 'Escape' && !fontMenu.hidden) {
        e.preventDefault();
        e.stopPropagation(); // ncSender would close the whole dialog
        this.closeMenu();
      } else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !fontMenu.hidden) {
        // The next font starting with that letter
        for (let step = 1; step <= list.length; step++) {
          const i = (this.cursor + step) % list.length;
          if (list[i].name.charAt(0).toLowerCase() === k.toLowerCase()) { this.highlight(i, true); break; }
        }
      }
    });
    // The box keeps the focus while the menu is clicked or scrolled
    fontMenu.addEventListener('mousedown', (e) => e.preventDefault());
    fontMenu.addEventListener('click', (e) => { const item = e.target.closest('.ncc-txt-font-item'); if (item) this.pickFont(item.getAttribute('data-font')); });
    // Buttons leave the selection where it is
    this.el.querySelectorAll('.ncc-txt-tool').forEach((b) => b.addEventListener('mousedown', (e) => e.preventDefault()));
    this.el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-txt]');
      if (!b || b.disabled) return;
      const id = b.dataset.txt;
      if (id === 'add-font') return this.q('[data-txt-file]').click();
      if (['bold', 'italic', 'underline'].includes(id)) return this.applyFormat(id, b.getAttribute('aria-pressed') !== 'true');
      if (['left', 'center', 'right'].includes(id)) return this.applyFormat('align', id === 'left' ? false : id);
      if (id === 'middle') return this.applyFormat('qlvalign', b.getAttribute('aria-pressed') === 'true' ? false : 'middle');
      if (id === 'fill' || id === 'outline') return this.applyFormat('qlstyle', id);
    });
    const size = this.q('[data-txt-size]');
    const sizeChanged = () => {
      const mm = textToMm(size.value, this.imperial());
      if (mm > 0 && mm <= 1000) this.applyFormat('qlsize', String(+mm.toFixed(3)));
      else this.showFormat();
    };
    size.addEventListener('change', sizeChanged);
    size.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); size.blur(); } });
    this.q('[data-txt-file]').addEventListener('change', (e) => {
      const input = e.target, file = input.files && input.files[0];
      if (!file) return;
      file.arrayBuffer().then((data) => this.ready().then(() => {
        const parsed = window.opentype.parse(data.slice(0));
        const name = file.name.replace(/\.(ttf|otf|woff)$/i, '');
        const id = `user-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        shared.user[id] = { name, data, font: core.outlineFont(parsed) };
        delete shared.samples[id];
        return this.face(id, data.slice(0), '400', 'normal').then(() => {
          // (a font the text already names, missing here until now: its letters take it, the others stay)
          if (fontsIn(this.getDoc()).includes(id)) { this.showFormat(); this.onChange(); } else this.applyFormat('qlfont', id);
          return this.fontStore('readwrite', (store) => { store.put({ id, name, data }); });
        });
      })).catch((err) => alert(`That font file could not be read: ${err.message}`)).then(() => { input.value = ''; });
    });
  }
}

const HINT = 'With nothing selected, a change applies to all the text. Select words or letters to change only them.';

// What each letter has of its own (the rest is its line's)
const LETTER_LOOK = ['qlfont', 'qlsize', 'qlstyle', 'bold', 'italic', 'underline'];

function fontsIn(doc) {
  const ids = {};
  (doc?.ops || []).forEach((op) => { if (op.attributes?.qlfont) ids[op.attributes.qlfont] = true; });
  return Object.keys(ids);
}

// What the editor shows for each of the formats (QuickLaser's, the same names and looks). These stay registered
// after the dialog closes, so they use nothing from this opening of it.
function registerFormats() {
  const Parchment = window.Quill.import('parchment');
  const make = (name, show, scope = Parchment.Scope.INLINE) => {
    const Format = class extends Parchment.Attributor {
      add(node, value) { if (!super.add(node, value)) return false; show(node, value); return true; }
      remove(node) { super.remove(node); show(node, null); }
    };
    window.Quill.register({ [`formats/${name}`]: new Format(name, `data-${name}`, { scope }) }, true);
  };
  make('qlfont', (node, id) => { node.style.fontFamily = id ? `"qlt-${id}", ${/script/.test(id) ? 'cursive' : /serif/.test(id) ? 'serif' : 'sans-serif'}` : ''; });
  make('qlsize', (node, mm) => { node.style.fontSize = mm ? `${Math.max(13, Math.min(96, mm * 2.4))}px` : ''; });
  make('qlvalign', () => {}, Parchment.Scope.BLOCK); // (shown by config.html's [data-qlvalign])
  make('qlstyle', (node, style) => { if (style) node.setAttribute('data-look', style); else node.removeAttribute('data-look'); });
}
