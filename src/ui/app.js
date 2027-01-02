// The inlays wizard: Drawing (the inlay's settings), Stock & Zero (each part's
// wood), Operations, Preview & Load. Two programs from one drawing: the pocket
// and the plug; the Pocket | Plug switch picks which one is shown.
import { Color } from 'three';
import * as N from '../core/index.js';
import { Viewer, OP_COLORS, STOCK_COLORS } from './viewer.js';
import * as store from './store.js';
import { readSvg } from './svg.js';
import { renderSection } from './section.js';
import { loadPdfjs } from './pdfjs.js';
import { TextEditor } from './text.js';
import { wireUnitFields, wireSteppers, textToMm, formatMm } from 'ncsender-unit-input';

// Add Chamfer to top surfaces: width in mm (as ncCAM)
const CHAMFER = { size: 1, min: 0.5, max: 6, step: 0.5 };

const STEPS = ['Drawing', 'Stock & Zero', 'Operations', 'Preview & Load'];
const PARTS = { pocket: 'Pocket', plug: 'Plug', surface: 'Surface' };
// A sign is one part of its own (Make: Inlay | Sign); its board is the job's inlay.sign
const PART_NAMES = { ...PARTS, sign: 'Sign' };
const isSign = (job) => job?.inlayPart === 'sign';
const isFlat = (job) => isSign(job) && job.inlay?.sign?.cut === 'endmill'; // a sign cut with an end mill, not V-carved
// Text's own settings (the delta and how it is set out), kept with the job in Recent drawings
const TEXT_DEFAULTS = { doc: null, lineSpacing: 1, letterSpacing: 0, angle: 0 };
// The Surface program is for the pocket board once the plugs are glued in: its thickness is that board's, but what
// it cuts is the plug board's backing, so its wood is the plug's
const boardOf = (part) => (part === 'surface' ? 'pocket' : part);
const woodOf = (part) => (part === 'surface' ? 'plug' : part);

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clock = (sec) => { const s = Math.max(0, Math.round(sec)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

const svg = (body, size = 18, extra = '') => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${body}</svg>`;
// Chamfer width: default and range, in mm

// The start screen's pictures: what each choice makes, and where the shapes come from
const WOOD = { dark: '#4a3020', darkEdge: '#2e1d12', light: '#ead2a0', lightEdge: '#c9a86e', mid: '#c99a6b', midEdge: '#8f6640', groove: '#3a2414' };
const PIC = {
  inlay: `<svg class="ncc-pic" viewBox="0 0 240 124" aria-hidden="true">
    <rect x="8" y="6" width="224" height="68" rx="7" fill="${WOOD.dark}"/>
    <text x="120" y="56" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="44" font-weight="700" fill="${WOOD.light}" letter-spacing="2">INLAY</text>
    <rect x="8" y="88" width="224" height="28" rx="3" fill="${WOOD.dark}"/>
    ${[52, 120, 188].map((x) => `<polygon points="${x - 16},88 ${x + 16},88 ${x + 7},106 ${x - 7},106" fill="${WOOD.light}" stroke="${WOOD.lightEdge}" stroke-width="1"/>`).join('')}
  </svg>`,
  sign: `<svg class="ncc-pic" viewBox="0 0 240 124" aria-hidden="true">
    <rect x="8" y="6" width="224" height="68" rx="7" fill="${WOOD.mid}"/>
    <text x="120" y="56" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="44" font-weight="700" fill="${WOOD.groove}" stroke="${WOOD.midEdge}" stroke-width="1.2" letter-spacing="2">SIGN</text>
    <rect x="8" y="88" width="224" height="28" rx="3" fill="${WOOD.mid}"/>
    ${[52, 120, 188].map((x) => `<polygon points="${x - 14},88 ${x + 14},88 ${x},108" fill="${WOOD.groove}"/>`).join('')}
  </svg>`,
  // (how a sign is cut: the board from the side, with the bit)
  vbit: `<svg class="ncc-pic" viewBox="0 0 240 84" aria-hidden="true">
    <path d="M8 42H44L62 66L80 42H98L122 74L146 42H232V80H8Z" fill="${WOOD.mid}"/>
    <path d="M106 4h32v18l-16 21-16-21z" fill="currentColor" opacity="0.55" transform="translate(0 31)"/><rect x="113" y="4" width="18" height="32" fill="currentColor" opacity="0.55"/>
  </svg>`,
  endmill: `<svg class="ncc-pic" viewBox="0 0 240 84" aria-hidden="true">
    <path d="M8 42H40V60H78V42H106V60H138V42H168V80H8Z M200 42H232V80H200Z" fill="${WOOD.mid}"/>
    <rect x="106" y="4" width="32" height="56" fill="currentColor" opacity="0.55"/><path d="M106 22l32-12M106 38l32-12M106 54l32-12" stroke="var(--color-surface)" stroke-width="3"/>
  </svg>`,
  text: `<svg class="ncc-pic" viewBox="0 0 240 124" aria-hidden="true">
    <rect x="8" y="6" width="224" height="112" rx="10" fill="currentColor" opacity="0.08"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${20 + i * 26}" y="16" width="20" height="14" rx="3" fill="currentColor" opacity="0.18"/>`).join('')}
    <rect x="128" y="16" width="92" height="14" rx="3" fill="currentColor" opacity="0.18"/>
    <text x="22" y="92" font-family="Georgia, 'Times New Roman', serif" font-size="56" font-style="italic" fill="currentColor">Aa</text>
    <text x="112" y="92" font-family="Arial, Helvetica, sans-serif" font-size="56" font-weight="700" fill="currentColor" opacity="0.75">Bb</text>
    <rect x="200" y="50" width="3" height="50" fill="var(--color-accent)"/>
  </svg>`,
  drawing: `<svg class="ncc-pic" viewBox="0 0 240 124" aria-hidden="true">
    <rect x="8" y="6" width="224" height="112" rx="10" fill="currentColor" opacity="0.08"/>
    <path d="M70 20h62l26 26v62a6 6 0 0 1-6 6H70a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6z" fill="none" stroke="currentColor" stroke-width="3" opacity="0.6"/>
    <path d="M132 20v26h26" fill="none" stroke="currentColor" stroke-width="3" opacity="0.6"/>
    <path d="M82 92c10-30 22-30 30-12s20 18 30-14" fill="none" stroke="var(--color-accent)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="96" cy="58" r="7" fill="none" stroke="var(--color-accent)" stroke-width="3"/>
    ${['DXF', 'SVG', 'PDF', 'AI'].map((t, i) => `<g transform="translate(172 ${26 + i * 22})"><rect width="44" height="16" rx="4" fill="currentColor" opacity="0.15"/><text x="22" y="12" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="700" fill="currentColor">${t}</text></g>`).join('')}
  </svg>`,
};

const ICONS = {
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>', 16, 'stroke-width="2.2"'),
  circles: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/>', 16),
  next: svg('<path d="M9 6l6 6-6 6"/>', 16, 'stroke-width="2.4"'),
  part: svg('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>', 20),
  upload: svg('<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>', 28),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>'),
  warn: svg('<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/>'),
  check: svg('<path d="M5 12l5 5 9-10"/>', 12, 'stroke-width="3.2"'),
  cross: svg('<path d="M6 6l12 12M18 6L6 18"/>', 12, 'stroke-width="3.2"'),
  play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
  pause: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  load: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', 16, 'stroke-width="2.4"'),
  face: svg('<path d="M3 9h18M3 15h18"/>'),
  pocket: svg('<rect x="4" y="6" width="16" height="12" rx="2"/>'),
  corners: svg('<path d="M4 10V6a2 2 0 012-2h4M20 14v4a2 2 0 01-2 2h-4"/>'),
  hole: svg('<circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/>'),
  drill: svg('<path d="M12 3v14M8 13l4 8 4-8"/>'),
  step: svg('<path d="M3 18h6v-6h6V6h6"/>'),
  cutout: svg('<rect x="3" y="5" width="18" height="14" rx="2" stroke-dasharray="3 2.5"/>'),
  rough3d: svg('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/>'),
  finish3d: svg('<path d="M3 18c3 0 4-9 9-9s6 9 9 9"/>'),
  thread: svg('<path d="M8 4h8M8 8l8-2M8 12l8-2M8 16l8-2M8 20h8M8 4v16M16 4v16"/>'),
  chamfer: svg('<path d="M4 20V9l5-5h11v16z"/><path d="M9 4v5H4" stroke-dasharray="2 2"/>'),
  rest3d: svg('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/><circle cx="12" cy="17" r="1.5"/>'),
};


export function mountApp(root, host, engine) {
  const api = {
    get: async (p) => { const r = await fetch(host.base + p); if (!r.ok) throw new Error(`${p}: ${r.status}`); return r.json(); },
    post: (p, body) => fetch(host.base + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    put: (p, body) => fetch(host.base + p, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  };
  // ncSender keeps the plugin's settings (Save to File Manager's switch, as
  // QuickCut keeps its own); a PUT replaces them all
  const SETTINGS = '/api/plugins/com.tmuka.ncinlay/settings';
  let prefs = {};
  // false when ncSender didn't keep it
  // Remember a tab value typed or stepped, to start the next drawing with it
  const rememberTab = (key) => savePrefs({ tabs: { ...prefs.tabs, [key]: S.job.tabs[key] } });
  // The spindle's rated power, kW (ncSender doesn't know it): the feeds keep each pass within it. Kept in the
  // plugin's settings; 2.2, the common water-cooled spindle, until typed.
  const SPINDLE_KW = 2.2;
  const spindleKw = () => (prefs.spindleKw > 0 ? prefs.spindleKw : SPINDLE_KW);
  // A V-bit's flat tip, mm across, by tool (the Tool Library has no field for it): kept in the plugin's settings
  const applyTips = () => { for (const t of S.tools) if (t.kind === 'vbit' || t.kind === 'chamfer') t.tip = Math.max(0, +prefs.tips?.[t.id] || 0); };
  let sending = Promise.resolve();
  const savePrefs = (patch) => {
    prefs = { ...prefs, ...patch };
    // One after another, each with all there is by then: two quick changes would otherwise each leave the other out
    const sent = sending.then(async () => {
      try {
        const res = await api.put(SETTINGS, prefs);
        if (!res.ok) throw new Error(`ncSender said ${res.status}`);
        return true;
      } catch (e) {
        console.warn('[inlays] settings save failed:', e);
        return false;
      }
    });
    sending = sent;
    return sent;
  };

  const S = {
    step: 1, maxStep: 1,
    fileName: '', loading: '', error: '',
    up: 'top', analysis: null, part: null,
    // Size: scale in the file's X, Y, Z; lock keeps them together
    orient: { turn: 0, fx: false, fy: false }, scale: null, rot: null, lock: true, fileSize: null, meshKind: null,
    tools: [], numbering: 'slot', safeZ: null, safeZCommand: false, connected: false, units: 'mm',
    limits: {}, travel: null,
    job: null, plan: null, planning: false, result: null, simChecks: null,
    toast: '',
    recent: [], partKey: null,
    // The drawing: as read (raw), at S.scale (a: analyze2d), its decision
    // groups, the shapes selected
    raw: null, a: null, groups: [], sel: new Set(), info: null,
    // Where the drawing comes from: a file, or typed (Text: its settings, and the key it is kept under)
    source: 'file', text: null, textKey: null,
    // Programs saved in File Manager's inlays folder (they open again), what to say about the one opened, and the
    // fonts its text needs that this browser doesn't have
    programs: [], openedFrom: '', openNotes: [], noFont: [],
  };
  const viewer = new Viewer();
  // The Text editor: one element kept across redraws, as the viewer is
  const textEd = new TextEditor(host, { imperial: () => S.units === 'in', onChange: () => textSoon() });
  // A slot past the magazine is still a change by hand
  const inMagazine = (t) => !!t.toolNumber && (!S.slots || t.toolNumber <= S.slots);
  // Sizes in the user's units (ncSender's Units setting); mm inside
  const n = (v, d) => N.units.num(v, S.units, d);
  const L = (v, d) => N.units.len(v, S.units, d);
  // Length fields take any unit (1/4", 6mm, 1in+4mm: ncsender-unit-input,
  // as QuickCut): shown and read in the machine's units, kept in mm
  const imperial = () => S.units === 'in';
  // The part on show: its wood and thickness are the job's (what steps 2-4 read)
  const syncMaterial = () => { const b = S.job.inlay[boardOf(S.job.inlayPart)], w = S.job.inlay[woodOf(S.job.inlayPart)]; S.job.material = w.material; S.job.stock.thickness = b.thickness; };
  // The job as it is with that part on show
  const jobFor = (part) => ({ ...S.job, units: S.units, inlayPart: part, material: S.job.inlay[woodOf(part)].material, stock: { ...S.job.stock, thickness: S.job.inlay[boardOf(part)].thickness } });
  // The program's name in its first line: an inlay's says which part
  const headName = (part) => (part === 'sign' ? S.fileName : `${S.fileName} - ${part}`);
  const fmt = (mm) => formatMm(mm, imperial());
  const mmOf = (t) => { const v = textToMm(t.value, imperial()); return v != null && Number.isFinite(v) && v > 0 ? v : null; };
  let planSeq = 0;

  // ---------- startup ----------
  // Whether ncSender runs $SAFEZ; a program waits for the answer (5 s at most)
  const safeZReady = N.ncSenderHasSafeZ(host.base).then((ok) => { S.safeZCommand = ok; });
  (async () => {
    const [settings, tools, fw, state, mine, plugins] = await Promise.all([
      api.get('/api/settings').catch(() => ({})),
      api.get('/api/tools').catch(() => []),
      api.get('/api/firmware').catch(() => null),
      api.get('/api/server-state').catch(() => null),
      api.get(SETTINGS).catch(() => null),
      api.get('/api/plugins').catch(() => null),
    ]);
    prefs = mine && typeof mine === 'object' ? mine : {};
    // Spoilboard Toolbox's stock thickness (its Stock T, saved in its own units), when it is installed and on
    try {
      const sbt = (Array.isArray(plugins) ? plugins : plugins?.plugins || []).find((p) => p.id === 'com.tmuka.spoilboard-toolbox');
      if (sbt && sbt.enabled !== false) {
        const sb = await api.get('/api/plugins/com.tmuka.spoilboard-toolbox/settings');
        const t = parseFloat(sb?.stockT);
        S.stockT = t > 0 ? t * (sb.units === 'imperial' ? 25.4 : 1) : 0;
      }
    } catch { S.stockT = 0; }
    S.saveToFm = !!prefs.saveToFileManager;
    S.circles = !!prefs.circles;
    S.make = prefs.make === 'sign' ? 'sign' : 'inlay';
    S.units = N.units.unitsFrom(settings?.unitsPreference);
    S.numbering = settings?.tool?.numbering === 'toolId' ? 'toolId' : 'slot';
    S.slots = Math.max(0, Number(settings?.tool?.count) || 0);
    const probe = settings?.tool?.probe ? Number(settings?.tool?.probeToolNumber) || 99 : null;
    const sz = Number(settings?.safeZHeight);
    S.safeZ = Number.isFinite(sz) ? sz : null;
    S.tools = N.normalizeTools(Array.isArray(tools) ? tools : tools?.tools);
    applyTips();
    S.numbering = N.makeNumbering(S.numbering, S.tools, S.slots, probe);
    const fs = fw?.settings || {};
    const val = (k) => { const v = parseFloat(fs[k]?.value); return Number.isFinite(v) && v > 0 ? v : null; };
    // grblHAL can have several spindles ($395, $511-$513, M104 Q): ask which
    // one is in use and its range, while the machine is idle; else settings
    const ms = state?.machineState;
    const grblHal = !!fs['395'] || /grblhal/i.test(state?.greetingMessage || '');
    const idle = ms?.connected && ms?.status === 'Idle' && (!state?.senderStatus || state.senderStatus === 'idle');
    const spindles = grblHal && idle ? N.parseSpindles(await N.askSpindles({ base: host.base })) : [];
    S.limits = { ...N.spindleRange(fs, spindles), maxFeed: Math.min(val('110') || Infinity, val('111') || Infinity, Infinity), maxPlunge: val('112') || undefined, spindleKw: spindleKw() };
    // A tool changer plugin keeps the tools (Settings > Tool Changer): tool changes are cheap, so two end mills pay
    S.limits.atc = !!String(settings?.tool?.source || '').trim();
    if (!Number.isFinite(S.limits.maxFeed)) delete S.limits.maxFeed;
    // X/Y acceleration (mm/s2): how fast it can go round a narrow hole
    const accel = Math.min(val('120') || Infinity, val('121') || Infinity);
    if (Number.isFinite(accel)) S.limits.accel = accel;
    S.maxRapid = Math.min(val('110') || 5000, val('111') || 5000);
    if (val('130') && val('131')) S.travel = { x: val('130'), y: val('131'), z: val('132') };
    S.connected = !!state?.machineState?.connected;
    // The V-bit in the spindle now (ncSender's tool number, numbered as the Tool Library is): the default V-bit
    const inSpindle = Number(ms?.tool);
    S.loadedVbit = inSpindle > 0 ? S.tools.find((t) => (t.kind === 'vbit' || t.kind === 'chamfer') && t.angle > 0 && t.angle < 180 && Number(N.toolNumber(t, S.numbering)) === inSpindle) || null : null;
    render();
    listPrograms();
    S.recent = await store.recent();
    if (S.recent.length && !S.a && !S.loading) openRecent(S.recent[0].key);
  })();

  // ---------- engine calls ----------
  // last: the saved drawing to open again ({ name, bytes, job, scale })
  // Each open supersedes the one before: an older one stops at its next step
  let loadSeq = 0;
  const DRAWING = /\.(dxf|svg|pdf|ai)$/i, PROGRAM = /\.(nc|gcode|gco|gc|ngc|tap|cnc|txt)$/i;
  // What couldn't be opened, and why. The project that was open stays: said over it too
  function notOpened(why) {
    if (!S.a) { S.error = why; return render(); }
    S.error = ''; S.openNotes = [...S.openNotes.filter((x) => !x.failed), { bad: true, failed: true, text: `Not opened, so this is still ${S.source === 'text' ? 'your text' : S.fileName}. ${why}` }];
    flash(`Not opened. ${why}`);
  }
  async function openFile(file, last = null) {
    if (!file && !last) return;
    const seq = ++loadSeq, gone = () => seq !== loadSeq;
    const name = last ? last.name : file.name;
    if (!last && PROGRAM.test(name)) return openProgram(name, () => file.text());
    if (!DRAWING.test(name)) { const why = /\.(step|stp|stl|3mf)$/i.test(name) ? 'That’s a 3D part: open it in ncCAM. inlays reads drawings: DXF, SVG, PDF or AI.' : 'Open a DXF, SVG, PDF or AI drawing, or a program saved by inlays (.nc).'; return notOpened(why); }
    S.fromRecent = !file && !last?.from; // a drawing kept in this browser, not read from the file just now
    S.openedFrom = last?.from || ''; S.openNotes = last?.notes || []; S.noFont = [];
    S.source = 'file'; S.text = null; S.textKey = null;
    ++planSeq; S.planning = false; S.bytes = null; S.partKey = null; // (a plan still running for the last drawing or text is dropped, and saves nothing under its key)
    S.fileName = name; S.loading = `Reading ${name}…`; S.error = ''; S.plan = null; S.result = null; S.a = null; S.part = null; S.sel = new Set();
    S.step = 1; S.maxStep = 1;
    render();
    try {
      const bytes = last ? last.bytes : await file.arrayBuffer();
      if (gone()) return;
      // The same file opened again: its settings from last time
      const key = store.partKey(name, bytes);
      if (!last && S.recent.some((r) => r.key === key)) {
        const kept = await store.load(`part:${key}`);
        if (gone()) return;
        if (kept?.bytes && sameBytes(kept.bytes, bytes)) last = { ...kept, bytes };
      }
      const ext = name.split('.').pop().toLowerCase();
      let r;
      if (ext === 'dxf') r = N.readDxf(new TextDecoder().decode(bytes));
      else if (ext === 'svg') r = readSvg(new TextDecoder().decode(bytes));
      else r = await N.readPdf(new Uint8Array(bytes.slice(0)), await loadPdfjs(host));
      if (gone()) return;
      // Loose lines that meet become closed shapes
      const joined = N.joinPaths(r.shapes);
      if (!joined.shapes.length) throw new Error('No lines or shapes were found in this drawing. Text must be converted to curves (outlines) first.');
      const skipped = Object.entries(r.skipped || {}).filter(([, v]) => v > 0).map(([k, v]) => `${v} ${k}`);
      S.info = { units: r.units, notes: skipped.length ? `Not drawn: ${skipped.join(', ')} (convert text and hatches to curves to cut them).` : '' };
      S.raw = joined.shapes;
      S.bytes = bytes.slice(0); S.partKey = key;
      S.scale = last?.scale || 1;
      S.orient = { turn: 0, fx: false, fy: false, ...last?.orient };
      await sized(last?.job);
      if (gone()) return;
      remember();
    } catch (e) {
      if (gone()) return;
      S.error = e.message || String(e);
      S.fileName = ''; S.a = null;
    }
    S.loading = '';
    render();
  }

  // A program inlays saved opens as the project it was made from (core/saved.js): the drawing or the words, and every
  // setting. read(): its text.
  async function openProgram(name, read) {
    const seq = ++loadSeq, gone = () => seq !== loadSeq;
    S.loading = `Opening ${name}\u2026`; S.error = ''; render();
    try {
      const rec = await N.openSaved(await read());
      if (gone()) return;
      if (!rec) throw new Error(`${name} has no inlays project in it. Programs saved by inlays 0.1.0-beta.6 or later open here; for an older one, open its drawing.`);
      const notes = [], over = rec.job.toolOverride && typeof rec.job.toolOverride === 'object' ? rec.job.toolOverride : {};
      // A tool is kept by its number in the Tool Library: on another machine that may be another tool
      const lost = [];
      for (const [role, id] of Object.entries(over)) {
        const was = rec.tools[id], t = S.tools.find((x) => x.id === id);
        const fits = t && (role !== 'vbit' || ((t.kind === 'vbit' || t.kind === 'chamfer') && t.angle > 0));
        if (fits && was && was.name === t.name && Math.abs(was.diameter - t.diameter) < 0.01) continue;
        delete over[role];
        lost.push({ role, name: was?.name || `tool ${id}` });
      }
      rec.job.toolOverride = over;
      const v = lost.find((x) => x.role === 'vbit'), others = lost.filter((x) => x.role !== 'vbit').map((x) => x.name);
      // (the V-bit it was cut with, and its tip then: said by madeNote as long as this one differs)
      const bit = v ? null : S.tools.find((t) => t.id === over.vbit);
      rec.job.made = v ? { name: v.name } : bit ? { id: bit.id, name: bit.name, tip: rec.tip } : null;
      if (others.length) notes.push({ text: `Not in this Tool Library, so picked again: ${[...new Set(others)].join(', ')}.` });
      const kept = { ...rec, from: name, notes };
      S.loading = '';
      if (rec.text) {
        const bytes = new TextEncoder().encode(JSON.stringify(rec.text)).buffer;
        return await openText({ ...kept, key: `text:${store.partKey('saved', bytes)}` }); // (the same program opened twice is one text in Recent)
      }
      if (!rec.bytes) throw new Error(`${name} has settings in it but no drawing.`);
      return await openFile(null, kept);
    } catch (e) {
      if (gone()) return;
      S.loading = '';
      notOpened(e.message || String(e));
    }
  }
  // A project opened from a program: one part may be cut already, with the V-bit it was made with. Another bit, or
  // another tip width, and the other part won't fit it
  function madeNote() {
    const m = S.job?.made, sign = isSign(S.job);
    if (!m) return '';
    const fine = (v) => L(v, imperial() ? 3 : 2), used = S.plan?.inlay?.usedVbit, bit = S.tools.find((t) => t.id === used);
    if (m.id == null) return `It was made with ${m.name}, which isn\u2019t in this Tool Library${bit ? `: ${bit.name} is used now` : ''}.${sign ? '' : ' If one part is already cut, the other won\u2019t fit it unless it is cut with the same V-bit.'}`;
    if (sign || !bit) return '';
    if (bit.id !== m.id) return `It was made with ${m.name}; ${bit.name} is used now. If one part is already cut, the other won\u2019t fit it unless it is cut with the same V-bit.`;
    if (Math.abs((bit.tip || 0) - (m.tip || 0)) > 0.005) return `It was made for a ${fine(m.tip || 0)} tip on ${bit.name}; the tip width is now ${fine(bit.tip || 0)}. If one part is already cut, set it back before cutting the other.`;
    return '';
  }
  // The programs in File Manager's inlays folder, newest first
  async function listPrograms() {
    try {
      const tree = (await api.get('/api/gcode-files'))?.tree || [];
      const folder = tree.find((e) => e.type === 'folder' && e.path === 'inlays');
      const out = [];
      const walk = (list) => { for (const e of list || []) { if (e.type === 'folder') walk(e.children); else if (PROGRAM.test(e.path)) out.push(e); } };
      walk(folder?.children);
      const at = (e) => Date.parse(e.uploadedAt) || 0;
      S.programs = out.sort((x, y) => at(y) - at(x)).slice(0, 100);
    } catch { S.programs = []; }
    if (S.step === 1) render();
  }
  const openFromManager = (path) => openProgram(path.replace(/^.*\//, ''), async () => {
    const r = await api.get(`/api/gcode-files/file?path=${encodeURIComponent(path)}`);
    return String(r?.content ?? '');
  });
  // The project, for the program to carry (the engine adds the settings it planned with)
  const projectOf = () => ({ name: S.fileName, scale: S.scale || 1, orient: S.orient, ...(S.source === 'text' ? { text: { ...S.text, doc: textEd.wholeDoc(), fonts: { ...S.text.fonts, ...textEd.ownFonts() } } } : { bytes: S.bytes }) });
  // Text set in a font this browser doesn't have would be cut in another one: a problem to fix first
  const withFonts = (plan) => {
    if (S.source === 'text' && S.noFont.length && plan) plan.warnings.unshift({ kind: 'notool', text: `This text uses ${S.noFont.map((f) => `\u201c${f}\u201d`).join(' and ')}, a font that isn\u2019t in this browser, so it is shown in ${N.textCore.fontInfo(N.textCore.DEFAULTS.font).name}. Add the font file with Add font\u2026, or pick another font.` });
    return plan;
  };

  // The drawing at S.scale: analysed here (to draw and choose) and in the
  // engine (to plan). keep: a job to keep (reopened, or resized)
  async function sized(keep) {
    const o = S.orient, plain = S.scale === 1 && !o.turn && !o.fx && !o.fy;
    // Flip, then turn a quarter at a time (counter-clockwise), then scale
    const at = ([x, y]) => { let u = o.fx ? -x : x, v = o.fy ? -y : y; for (let i = 0; i < o.turn; i++) [u, v] = [-v, u]; return [u * S.scale, v * S.scale]; };
    const [ax, ay] = at([1, 0]), [bx, by] = at([0, 1]);
    const shapes = plain ? S.raw : N.transformShapes(S.raw, [ax, ay, bx, by, 0, 0]);
    const before = S.groups;
    S.a = N.analyze2d(shapes);
    S.groups = N.groups2d(S.a);
    // Group keys carry sizes: after a resize, each group's choice follows its
    // shapes to their new key
    if (keep?.groups && before?.length) {
      const moved = {};
      for (const g of S.groups) {
        const old = before.find((o) => o.idx.includes(g.idx[0]));
        if (old && keep.groups[old.key]) moved[g.key] = keep.groups[old.key];
      }
      keep = { ...keep, groups: moved };
    }
    S.shapes = shapes;
    await engine('load', { shapes });
    const fresh = N.defaultJob(S.a, 6);
    fresh.inlay = N.inlayOf({});
    fresh.inlayPart = S.make === 'sign' ? 'sign' : 'pocket'; // (as chosen on the start screen or last time)
    // What was last typed or chosen carries to the next drawing: the tabs and where Z zero is
    if (prefs.tabs) for (const k of ['count', 'height', 'length']) if (prefs.tabs[k] > 0) fresh.tabs[k] = prefs.tabs[k];
    if (prefs.zeroZ === 'top' || prefs.zeroZ === 'bed') fresh.zero.z = prefs.zeroZ;
    if (keep?.material) keep = { ...keep, material: N.materialKey(keep.material) };
    S.job = keep ? { ...fresh, ...keep, stock: { ...fresh.stock, ...keep.stock, ...(keep.stock?.fit !== false ? { width: fresh.stock.width, depth: fresh.stock.depth } : {}) }, groups: keep.groups || {}, shapes: keep.shapes || {} } : fresh;
    S.job.inlay = N.inlayOf(S.job);
    S.job.inlayPart = { plug: 'plug', male: 'plug', surface: 'surface', sign: 'sign' }[S.job.inlayPart] || 'pocket';
    syncMaterial();
    // Shapes are numbered as read: a saved per-shape choice past the end is stale
    for (const i of Object.keys(S.job.shapes)) if (+i >= S.a.shapes.length) delete S.job.shapes[i];
    S.sel = new Set([...S.sel].filter((i) => i < S.a.shapes.length));
    await replan();
  }

  let sizing = Promise.resolve();
  function rescale(scale) {
    sizing = sizing.then(async () => {
      S.loading = 'Resizing the drawing…'; render();
      try { S.scale = scale; S.result = null; S.maxStep = Math.min(S.maxStep, 3); await sized(S.job); remember(); } catch (e) { S.error = e.message || String(e); }
      S.loading = '';
      render();
    });
    return sizing;
  }

  // ---------- Text ----------
  // A new text, or one kept in this browser (kept: its record and key)
  async function openText(kept = null) {
    const seq = ++loadSeq; ++planSeq; S.planning = false; // (a drawing still being read, or a plan still running, is dropped)
    S.source = 'text'; S.error = ''; S.fromRecent = false; S.loading = '';
    S.openedFrom = kept?.from || ''; S.openNotes = kept?.notes || []; S.noFont = [];
    S.text = { ...TEXT_DEFAULTS, ...kept?.text };
    S.textKey = kept?.key || `text:${Date.now().toString(36)}`;
    S.a = null; S.raw = null; S.plan = null; S.part = null; S.result = null; S.sel = new Set(); S.step = 1; S.maxStep = 1;
    S.job = kept?.job || null; S.bytes = null; S.partKey = S.textKey;
    S.fileName = kept?.name || 'Text';
    render();
    clearTimeout(textTimer); ++textSeq; // (letters still being set out for the text before)
    try { await textEd.setDoc(S.text.doc); } catch (e) { if (seq !== loadSeq) return; S.error = e.message || String(e); render(); return; }
    if (seq === loadSeq) buildText(); // (another text, drawing or program opened since)
  }
  // Typing: the letters are set out again a moment after the last key
  let textTimer = null, textSeq = 0;
  function textSoon() { stopWider(); clearTimeout(textTimer); textTimer = setTimeout(buildText, 300); }
  async function buildText() {
    if (S.source !== 'text') return;
    const seq = ++textSeq, t = S.text;
    let r;
    try { r = await textEd.build({ lineSpacing: t.lineSpacing, letterSpacing: t.letterSpacing, angle: t.angle }); } catch (e) { S.error = e.message || String(e); render(); return; }
    if (seq !== textSeq || S.source !== 'text') return;
    t.doc = textEd.getDoc();
    S.noFont = textEd.lostFonts(t.fonts);
    S.error = '';
    S.fileName = `${N.textName(t.doc?.ops) || 'Text'}.text`;
    S.info = { units: 'mm', notes: r.missing.length ? `No font here has ${r.missing.join(' ')}: left out.` : '' };
    S.bytes = new TextEncoder().encode(JSON.stringify(t)).buffer; S.partKey = S.textKey;
    S.result = null; S.simChecks = null;
    if (!r.shapes.length) { ++planSeq; S.a = null; S.raw = null; S.plan = null; S.part = null; S.planning = false; render(); return; } // (a plan still running is dropped)
    S.raw = r.shapes; S.scale = 1; S.orient = { turn: 0, fx: false, fy: false };
    await sized(S.job);
    remember();
  }

  // A job with no V-bit picked takes the one in the spindle, and the angle buttons say its angle, until an angle is
  // picked or "Choose it for me" (vbitAuto: the plan picks, for this job from then on)
  function preferLoadedVbit() {
    const j = S.job, t = S.loadedVbit;
    if (!j || !t || j.vbitAuto) return;
    // (a bit picked in Operations stays; one taken from the spindle follows what is in it now)
    if (j.toolOverride?.vbit != null && (j.vbitLoaded !== j.toolOverride.vbit || j.toolOverride.vbit === t.id)) return;
    j.toolOverride = { ...j.toolOverride, vbit: t.id };
    j.vbitLoaded = t.id;
    j.inlay.angle = t.angle;
  }
  async function replan(paths = false) {
    paths ||= S.step === 4; // (a drawing that finished loading after Next: step 4 waits for the toolpaths)
    if (!sameAs(S.wider)) S.wider = null;
    if (!paths) stopWider();
    // Nothing is planned until the stock's thickness is given
    if (!S.a || !(S.job?.stock.thickness > 0)) { S.plan = null; S.part = null; render(); return; }
    preferLoadedVbit();
    const seq = ++planSeq;
    S.planning = true;
    if (paths) S.result = null;
    render();
    if (paths) await safeZReady;
    const started = performance.now();
    try {
      const r = await engine('plan', {
        tools: S.tools, job: { ...S.job, units: S.units }, limits: S.limits, paths,
        gcodeOptions: { name: headName(S.job.inlayPart), project: paths ? projectOf() : null, numbering: S.numbering, safeZHeightMm: S.safeZ, safeZCommand: S.safeZCommand },
        timing: { maxRapid: S.maxRapid || 5000 },
      });
      if (seq !== planSeq) return;
      // How long this took here: a small computer gets a note when it's slow
      S.slow = slowNote(performance.now() - started, paths) ?? (paths ? null : S.slow);
      S.plan = withFonts(r.plan);
      S.part = r.part;
      remember();
      if (paths) { S.result = r; S.simChecks = null; }
      widerSoon();
    } catch (e) {
      if (seq === planSeq) S.error = e.message || String(e);
    }
    if (seq === planSeq) { S.planning = false; render(); goPending(); }
  }

  // A V-carved sign: whether a wider V-bit would be faster, asked once the plan has been still for a moment. It plans
  // and times several programs, so it has a worker of its own, ended when anything changes (or after WIDER_MOST).
  const WIDER_MOST = 45000;
  let widerTimer = 0, widerWorker = null, widerRun = 0, widerAsked = null;
  const aboutNow = () => ({ a: S.a, tools: S.tools, job: JSON.stringify(S.job) });
  const sameAs = (w) => !!w && w.a === S.a && w.tools === S.tools && w.job === JSON.stringify(S.job);
  // (still about what is planned: the same drawing, settings and tools)
  const widerNow = () => (S.wider?.id != null && sameAs(S.wider) ? S.wider : null);
  function stopWider() { clearTimeout(widerTimer); widerRun++; widerWorker?.terminate(); widerWorker = null; widerAsked = null; }
  function widerSoon() {
    if (sameAs(S.wider) || sameAs(widerAsked)) return; // (asked already, whatever the answer)
    stopWider();
    if (!engine.side || !isSign(S.job) || isFlat(S.job) || !S.plan?.inlay?.shapes?.F?.length) { S.wider = null; return; }
    const run = widerRun, about = aboutNow(), shapes = S.shapes;
    widerAsked = about;
    widerTimer = setTimeout(async () => {
      let w = null, call = null;
      try {
        call = await engine.side();
        if (!call) return;
        if (run !== widerRun) { call.worker.terminate(); return; }
        widerWorker = call.worker;
        widerTimer = setTimeout(stopWider, WIDER_MOST);
        await call('load', { shapes });
        w = await call('wider', { tools: S.tools, job: { ...S.job, units: S.units }, limits: S.limits });
      } catch { /* no suggestion */ }
      if (run !== widerRun) return;
      stopWider();
      if (!sameAs(about)) return;
      S.wider = { ...w, ...about };
      if (!w || S.step === 4) return;
      // (drawing the dialog again would drop what is being typed in a field: once that is done)
      const field = root.getRootNode().activeElement;
      if (field && root.contains(field) && /^(INPUT|SELECT|TEXTAREA)$/.test(field.tagName)) field.addEventListener('blur', () => setTimeout(() => { if (widerNow() && !S.planning) render(); }, 50), { once: true });
      else render();
    }, 700);
  }

  // ncCAM works in the browser that shows it. On a small computer (a
  // Raspberry Pi running ncSender) planning can take a while; ncSender's
  // own page opened from a laptop's browser plans there instead.
  const SLOW = { plan: 6000, paths: 15000, tip: 5000 };
  const smallHere = () => {
    const small = /aarch64|arm64|armv\d|raspberry/i.test(navigator.userAgent || '') || (navigator.hardwareConcurrency || 8) <= 4;
    const here = /^(localhost|127\.|\[?::1)/.test(location.hostname || 'localhost') || !/^https?:$/.test(location.protocol);
    return small && here;
  };
  function slowNote(ms, paths) {
    if (!smallHere() || ms < (paths ? SLOW.paths : SLOW.plan)) return null;
    return `${paths ? 'Making the toolpaths' : 'Planning'} took ${Math.round(ms / 1000)} s on this small computer. inlays runs in the browser that shows it: open ncSender in a browser on a laptop or desktop (this machine's address, port 8090) and it works there, usually several times faster. Programs still save to this machine.`;
  }

  // Busy: a spinner, the seconds so far (quietly), and on a small computer,
  // after a few seconds, where it would be faster
  function busyBox(label, style = '') {
    return `<div class="ncc-busy" ${style ? `style="${style}"` : ''}><div class="ncc-busy-in"><div class="ncc-busy-row"><span class="ncc-spin"></span>${esc(label)}<span class="ncc-elapsed" data-elapsed></span></div>
      <div class="ncc-busy-tip" data-slowtip hidden>Slow for your parts? Open ncSender in a browser on a laptop or desktop (this machine's address, port 8090): inlays works there, usually several times faster.</div></div></div>`;
  }
  let busyStart = null;
  const ticker = setInterval(() => {
    // Closed: let this instance go
    if (!root.isConnected) { clearInterval(ticker); stopWider(); return; }
    const busy = S.loading || S.planning || S.saving || (S.result && !S.simChecks && S.step === 4);
    if (!busy) { busyStart = null; return; }
    busyStart ??= performance.now();
    const ms = performance.now() - busyStart, sec = Math.floor(ms / 1000);
    root.querySelectorAll('[data-elapsed]').forEach((e) => { e.textContent = sec >= 2 ? ` ${sec} s` : ''; });
    if (ms >= SLOW.tip && smallHere()) root.querySelectorAll('[data-slowtip]').forEach((e) => { e.hidden = false; });
  }, 500);

  // The part and its settings for next time, first in the recent parts
  let saveTimer = null;
  function remember() {
    if (!S.bytes || !S.job) return;
    clearTimeout(saveTimer);
    const record = { name: S.fileName, bytes: S.bytes, job: S.job, scale: S.scale, orient: S.orient, savedAt: Date.now(), ...(S.source === 'text' ? { text: S.text } : {}) };
    const key = S.partKey, first = S.recent[0]?.key !== key;
    saveTimer = setTimeout(async () => {
      S.recent = await store.keep(record, S.recent, key);
      if (first) render();
    }, 400);
  }
  async function openRecent(key) {
    const kept = await store.load(`part:${key}`);
    if (kept?.text) return openText({ ...kept, key });
    if (kept?.bytes) return openFile(null, kept);
    S.recent = await store.forget(key, S.recent);
    S.error = 'That drawing is no longer kept in this browser.';
    render();
  }
  function sameBytes(a, b) {
    if (a.byteLength !== b.byteLength) return false;
    const x = new Uint8Array(a), y = new Uint8Array(b);
    for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
    return true;
  }
  // Recent parts other than the one open
  function recentList() {
    const open = S.bytes ? S.partKey : null;
    return S.recent.filter((r) => r.key !== open);
  }
  function when(ms) {
    const d = (Date.now() - ms) / 86400000;
    if (d < 1) return 'today';
    if (d < 2) return 'yesterday';
    if (d < 30) return `${Math.floor(d)} days ago`;
    return new Date(ms).toLocaleDateString();
  }

  // ---------- rendering ----------
  let steppers = null;
  // Step, least and most of the - value + fields, in the units shown
  const stepSpec = (el, imp) => {
    if (el.dataset.tabcount !== undefined) return { step: 1, min: 1, max: 12 };
    if (el.dataset.tabsize) return imp ? { step: 0.02, min: 0.02, max: 0.4 } : { step: 0.5, min: 0.5, max: 10 };
    if (el.dataset.chamfersize !== undefined) return imp ? { step: 0.02, min: 0.02, max: 0.236 } : { step: 0.5, min: 0.5, max: 6 };
    if (el.dataset.tip !== undefined) return imp ? { step: 0.002, min: 0, max: 0.1 } : { step: 0.05, min: 0, max: 2.5 };
    if (el.dataset.zeroOff) return { step: imp ? 0.0625 : 1, min: imp ? -40 : -1000, max: imp ? 40 : 1000 };
    return { step: imp ? 0.0625 : 1, min: 0 };
  };
  function render() {
    if (!root.isConnected) return;
    const caret = textEd.keepFocus(); // (the editor is moved below: its caret, or the field in it, gets the focus back)
    const scrolled = root.querySelector('[data-keep-scroll]');
    const keepTop = scrolled ? scrolled.scrollTop : 0;
    // The page itself scrolls on a tall dialog (steps 1 and 2 in portrait):
    // a tap on + must not throw it back to the top. Only on the same step.
    const body = root.querySelector('.ncc-body');
    const bodyTop = body && root.dataset.step === String(S.step) ? body.scrollTop : 0;
    root.dataset.step = S.step;
    const step = S.step;
    const lede = [
      isFlat(S.job) && S.a ? 'Cut in one board with an end mill, to a flat floor or right through. Lines are engraved, Outline letters followed.' : isSign(S.job) && S.a ? 'V-carved in one board, as deep as each place\u2019s width lets the V-bit go. Lines are engraved, Outline letters followed.' : S.a ? 'Every closed shape is inlaid: a pocket in one wood and a plug in another. Set how deep, and how snug.' : S.source === 'text' ? 'Type the words and pick a font and size: for all the text, or select words or letters for theirs.' : 'Pick an inlay or a sign, then type text or open a drawing (or drop one here).',
      isSign(S.job) ? 'Pick the board\u2019s wood, and where zero is.' : 'Pick the wood for the part you are looking at. The pocket and the plug are cut from different boards.',
      'Tools are picked from your Tool Library. Change any of them, or just continue.',
      'Watch the cut play through. When it looks right, load it.',
    ][step - 1];
    const title = [isSign(S.job) && S.a ? 'The sign' : S.a ? 'The inlay' : S.source === 'text' ? 'Type your text' : 'What are you making?', 'What are you cutting it from?', 'Here’s the plan', S.simChecks && !S.simChecks.ok ? 'Check the warnings' : 'Ready to cut'][step - 1];
    // One bar across the top: the name, the steps as a breadcrumb (a step reached goes back to it), the
    // connection and Close. (A left rail took 220 px of every screen for four links.)
    root.innerHTML = `
      <section class="ncc-main">
        <header class="ncc-topbar">
          <div class="ncc-brand" title="V-bit inlays: a pocket and its plug">inlays<span class="ncc-beta">Beta</span></div>
          ${S.a || S.source === 'text' || S.loading ? '<button type="button" class="ncc-start-over" data-act="start" title="Back to the start: Inlay or Sign, then type text or open a drawing. What you have open now stays under Recent.">' + ICONS.plus + 'Start over</button>' : ''}
          <nav class="ncc-crumbs" aria-label="Steps"><ol>${STEPS.map((name, i) => {
            const n = i + 1, cls = n === step ? 'on' : n < S.maxStep || (n < step) ? 'done' : '';
            return `<li><button class="ncc-step ${cls}" type="button" data-go="${n}" ${n <= S.maxStep ? '' : 'disabled'} ${n === step ? 'aria-current="step"' : ''} title="${esc(name)}"><span class="ncc-num">${cls === 'done' ? '✓' : n}</span><span class="ncc-step-name">${esc(name)}</span></button></li>`;
          }).join('')}</ol></nav>
          <div class="ncc-conn" title="${S.connected ? 'Connected' : 'Not connected'}"><span class="ncc-dot ${S.connected ? 'ok' : ''}"></span><span class="ncc-conn-t">${S.connected ? 'Connected' : 'Not connected'}</span></div>
          <button class="ncc-close" type="button" data-act="close">${ICONS.close}Close</button>
        </header>
        <div class="ncc-top">
          <div><h1>${esc(title)}</h1><p class="ncc-lede">${esc(lede)}</p></div>
        </div>
        <div class="ncc-body ${step === 3 ? 'fixed' : ''}">${[stepDrawing, stepStock, stepOps, stepPreview][step - 1]()}</div>
        <div class="ncc-foot">${footer()}</div>
      </section>
      ${S.toast ? `<div class="ncc-toast" role="status">${esc(S.toast)}</div>` : ''}`;
    const again = root.querySelector('[data-keep-scroll]');
    if (again) again.scrollTop = keepTop;
    // - value + buttons on the length fields (wired again for each redraw)
    if (steppers) steppers.unwire();
    steppers = wireSteppers(root, { selector: 'input[data-unit], input[data-tabcount]', imperial, stepOf: stepSpec });
    const ts = root.querySelector('[data-text-editor]');
    if (ts) { ts.replaceWith(textEd.el); textEd.restoreFocus(caret); } else textEd.closeMenu();
    const slot = root.querySelector('[data-viewer]');
    if (slot) {
      slot.replaceWith(viewer.el);
      const busy = S.loading || (step === 4 && !S.result) ? busyBox(S.loading || 'Making toolpaths…') : '';
      viewer.el.querySelectorAll('.ncc-busy, .ncc-overlay').forEach((e) => e.remove());
      viewer.el.insertAdjacentHTML('beforeend', (step === 4 ? previewOverlay() : '') + busy);
      viewer.fit();
      if (step === 2) showZeroView();
      if (step === 3) showOpsView();
      if (step === 4 && S.result) showPreview();
    }
    paintDrawing();
    if (S.saving) lock();
    // After the viewer is in place, so the page is as tall as it was
    const body2 = root.querySelector('.ncc-body');
    if (body2 && bodyTop) body2.scrollTop = bodyTop;
  }

  // The green button while it is working: a spinner and what for, with the seconds so far
  const working = (label) => `<span class="ncc-spin" aria-hidden="true"></span>${esc(label)}<span class="ncc-elapsed" data-elapsed></span>`;

  function footer() {
    const back = `<button class="ncc-back" type="button" data-go="${S.step - 1}" ${S.step > 1 ? '' : 'disabled'}>Back</button>`;
    if (S.step === 1) {
      // A red problem (a board too thin, a glue gap too big) holds Next back, and says so here: the problems
      // themselves are at the bottom of the settings, out of sight on a short screen
      const bads = S.planning ? [] : badsOf(S.plan), why = !S.a ? '' : !(S.job?.stock.thickness > 0) ? 'Give the stock’s thickness first.' : S.plan && !S.plan.ops.length ? 'Nothing is set to be cut.' : '';
      const note = bads.length ? `<span class="ncc-foot-note ncc-bad">${bads.length === 1 ? 'A problem to fix before going on.' : `${bads.length} problems to fix before going on.`} <button type="button" class="ncc-link" data-act="show-bad">Show</button></span>` : why ? `<span class="ncc-foot-note">${why}</span>` : '';
      return `${back}${note}<button class="ncc-next ${S.loading || S.planning ? 'busy' : ''}" type="button" data-go="2" ${S.plan && S.plan.ops.length && !bads.length && !S.loading && !S.planning ? '' : 'disabled'}>${S.loading || S.planning ? working(S.loading ? 'Reading…' : 'Planning…') : `Next: Stock ${ICONS.next}`}</button>`;
    }
    if (S.step === 2) return `${back}<button class="ncc-next" type="button" data-go="3">Next: Operations ${ICONS.next}</button>`;
    if (S.step === 3) {
      const any = S.plan && S.plan.ops.some((o) => o.enabled);
      return `${back}<button class="ncc-next ${S.planning ? 'busy' : ''}" type="button" data-go="4" ${any && !S.planning ? '' : 'disabled'}>${S.planning ? working('Planning…') : `Make toolpaths ${ICONS.next}`}</button>`;
    }
    if (S.saving) return `${back}<button class="ncc-next busy" type="button" disabled>${working(S.saving)}</button>`;
    const bad = S.simChecks && !S.simChecks.ok;
    return `${back}${bad ? '<span class="ncc-foot-note ncc-bad">Fix the problems above before loading.</span>' : ''}<label class="ncc-save-fm" title="Load into ncSender also saves ${isSign(S.job) ? 'the program' : 'the pocket, plug and surface programs'} in File Manager \u203a inlays. Remembered for next time."><input type="checkbox" data-savefm ${S.saveToFm ? 'checked' : ''}><span>${isSign(S.job) ? 'Save to File Manager' : 'Save all three to File Manager'}</span></label><button class="ncc-next ${!S.result || !S.simChecks ? 'busy' : ''}" type="button" data-act="load" ${S.result && S.simChecks && !bad ? '' : 'disabled'}>${!S.result ? working('Making toolpaths…') : !S.simChecks ? working('Checking…') : `${ICONS.load}Load into ncSender`}</button>`;
  }

  // ---------- step 1 ----------
  // The drawing flat, each shape in its cut's colour; the decisions beside it
  const CUT_COLORS = { outside: OP_COLORS.cutout, inside: OP_COLORS.inside, pocket: OP_COLORS.pocket, online: OP_COLORS.online, vcarve: OP_COLORS.vcarve, off: '#8a94a3' };
  const ACCEPT = '.dxf,.svg,.pdf,.ai,.nc,.DXF,.SVG,.PDF,.AI,.NC';
  function stepDrawing() {
    if (S.source === 'text') return stepTyped();
    if (!S.a && !S.loading) return startScreen();
    const a = S.a;
    return `
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div class="ncc-file">
          <div style="display: flex; align-items: center; gap: 12px; min-width: 0">
            <div class="ncc-drop-icon" style="width: 38px; height: 38px; border-radius: 10px">${ICONS.part}</div>
            <div style="min-width: 0"><div class="ncc-file-name">${esc(S.fileName)}</div>
            <div class="ncc-file-sub ncc-mono">${a ? `${n(a.size[0])} × ${L(a.size[1])} · ${a.shapes.length} shape${a.shapes.length === 1 ? '' : 's'}` : '&nbsp;'}</div>
            ${S.openedFrom && a ? `<div class="ncc-file-sub">Opened from ${esc(S.openedFrom)}</div>` : ''}
            ${S.fromRecent && a ? '<div class="ncc-file-sub">The copy kept in this browser: open the file again (or drop it here) to pick up edits.</div>' : ''}</div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center">
          ${recentList().length ? `<select class="ncc-select ncc-recent-pick" data-recent aria-label="Recent drawings" ${S.loading ? 'disabled' : ''}><option value="">Recent drawings…</option>${recentList().map((r) => `<option value="${esc(r.key)}">${esc(r.name)} · ${when(r.savedAt)}</option>`).join('')}</select>` : ''}
          </div>
        </div>
        <div class="ncc-drawing" data-drawing>${a ? drawingSvg() : busyBox(S.loading || 'Reading…', 'position: static; flex: 1')}</div>
        <div class="ncc-row-sub" style="margin: 0">${isSign(S.job) ? `Closed shapes are ${isFlat(S.job) ? 'cut out' : 'V-carved'}, open lines engraved. The rulers count from X0 Y0.` : 'Closed shapes are inlaid (a hole inside a shape stays wood). Open lines are left out. The rulers count from the pocket\u2019s X0 Y0 (the plug is cut mirrored).'}</div>
      </div>
      <div class="ncc-col ncc-side" data-keep-scroll="cuts">
        ${a ? `<div class="ncc-side-a">${makeCard()}${isSign(S.job) ? sizeCard() : `${sectionCard()}${sizeCard()}`}</div><div class="ncc-side-b">${isSign(S.job) ? signCard() : inlayCard()}${planHints(true)}</div>` : ''}
      </div>`;
  }

  // Nothing open yet: what to make (Inlay or Sign), and where its shapes come from (typed text or a drawing). A
  // drawing dropped anywhere on the dialog opens too.
  function startScreen() {
    const make = S.make === 'sign' ? 'sign' : 'inlay';
    const choice = (v, title, sub) => `<button type="button" class="ncc-choice" data-make="${v}" aria-pressed="${make === v}">${PIC[v]}<span class="ncc-choice-t">${make === v ? ICONS.check : ''}${title}</span><span class="ncc-choice-s">${sub}</span></button>`;
    const recent = recentList();
    return `<div class="ncc-drop ncc-start" data-drop>
        <div class="ncc-start-groups"><div class="ncc-start-group">
        <div class="ncc-start-h">1 · Make</div>
        <div class="ncc-choices" role="group" aria-label="Make">
          ${choice('inlay', 'Inlay', 'Light letters or shapes set into dark wood. A V-carved pocket in one board, a matching plug (mirrored) in the other: glue it in and surface it flush. Three programs.')}
          ${choice('sign', 'Sign', 'Letters in one board: V-carved, or cut with an end mill to a flat floor or right through (stencil fonts). Single-line letters and lines are engraved. One program.')}
        </div></div>
        <div class="ncc-start-group"><div class="ncc-start-h">2 · Start from</div>
        <div class="ncc-choices">
          <button type="button" class="ncc-choice" data-act="text-new">${PIC.text}<span class="ncc-choice-t">Type text</span><span class="ncc-choice-s">Type words and pick fonts. With nothing selected a change applies to all the text; select words or letters to change only them.</span></button>
          <button type="button" class="ncc-choice" data-act="open-file">${PIC.drawing}<span class="ncc-choice-t">Open a drawing</span><span class="ncc-choice-s">A DXF, SVG, PDF or AI file from Fusion, Inkscape, Illustrator, LibreCAD or QCAD, or drop it anywhere here. A program saved by inlays (.nc) opens too, as it was.</span></button><input type="file" accept="${ACCEPT}" data-file hidden>
        </div></div></div>
        ${S.error ? `<div class="ncc-hint bad" style="max-width: 760px">${ICONS.warn}<span>${esc(S.error)}</span></div>` : ''}
        ${recent.length ? `<div class="ncc-recent"><div class="ncc-recent-h">Or pick up where you left off <span>kept in this browser</span></div>
          ${recent.map((r) => `<div class="ncc-recent-row"><button class="ncc-recent-open" type="button" data-recent-open="${esc(r.key)}"><span class="ncc-file-name">${esc(r.name)}</span><span class="ncc-file-sub">${when(r.savedAt)}</span></button><button class="ncc-recent-x" type="button" data-forget="${esc(r.key)}" aria-label="Forget ${esc(r.name)}" title="Forget">${ICONS.close}</button></div>`).join('')}</div>` : ''}
        ${S.programs.length ? `<div class="ncc-recent"><div class="ncc-recent-h">Or change a program you saved <span>from File Manager \u203a inlays</span></div>
          <select class="ncc-select" data-program aria-label="Open a saved program" ${S.loading ? 'disabled' : ''}><option value="">Open a saved program\u2026</option>${S.programs.map((p) => `<option value="${esc(p.path)}">${esc(p.path.replace(/^inlays\//, ''))}${p.uploadedAt ? ` \u00b7 ${when(Date.parse(p.uploadedAt))}` : ''}</option>`).join('')}</select></div>` : ''}
        ${S.tools.length ? '' : `<div class="ncc-hint" style="max-width: 760px">${ICONS.info}<span>Your Tool Library is empty. Add your V-bits and end mills in Settings → Tool Library so inlays can pick them.</span></div>`}
      </div>`;
  }

  // Step 1 for typed text: the editor over the letters as they will be cut; where they go, and what to make
  function stepTyped() {
    const a = S.a, j = S.job;
    const pick = recentList().length ? `<select class="ncc-select ncc-recent-pick" data-recent aria-label="Recent drawings and texts"><option value="">Recent\u2026</option>${recentList().map((r) => `<option value="${esc(r.key)}">${esc(r.name)} \u00b7 ${when(r.savedAt)}</option>`).join('')}</select>` : '';
    return `
      <div class="ncc-card ncc-viewcard ncc-grow ncc-txt-card">
        <div class="ncc-file">
          <div style="min-width: 0"><div class="ncc-file-name">Text</div>
            <div class="ncc-file-sub ncc-mono">${a ? `${n(a.size[0])} \u00d7 ${L(a.size[1])}` : '&nbsp;'}</div>${S.openedFrom ? `<div class="ncc-file-sub">Opened from ${esc(S.openedFrom)}</div>` : ''}</div>
          <div style="display: flex; gap: 8px; align-items: center">${pick}</div>
        </div>
        <div data-text-editor></div>
        <div class="ncc-drawing" data-drawing>${a ? drawingSvg() : `<div class="ncc-txt-empty">${S.error ? esc(S.error) : S.info?.notes ? esc(S.info.notes) : 'The letters show here as they will be cut.'}</div>`}</div>
        ${a && S.info?.notes ? `<div class="ncc-hint bad">${ICONS.warn}<span>${esc(S.info.notes)}</span></div>` : ''}
      </div>
      <div class="ncc-col ncc-side" data-keep-scroll="cuts">
        ${a && j ? `<div class="ncc-side-a">${placeCard()}${makeCard()}${isSign(j) ? '' : sectionCard()}</div><div class="ncc-side-b">${isSign(j) ? signCard() : inlayCard()}${planHints(true)}</div>` : makeCard()}
      </div>`;
  }

  // Inlay | Sign: what the drawing (or the text) is made into
  function makeCard() {
    const sign = S.job ? isSign(S.job) : S.make === 'sign';
    const c = (v, t) => { const on = (v === 'sign') === sign; return `<button type="button" class="ncc-choice mini" data-make="${v}" aria-pressed="${on}">${PIC[v]}<span class="ncc-choice-t">${on ? ICONS.check : ''}${t}</span></button>`; };
    return `<div class="ncc-card"><div class="ncc-label">Make</div><div class="ncc-choices mini" role="group" aria-label="Make">${c('inlay', 'Inlay')}${c('sign', 'Sign')}</div>
      <div class="ncc-row-sub">${sign ? S.job && isFlat(S.job) ? 'One board: cut with an end mill, single-line letters and open lines engraved, Outline letters followed along their edge. One program.' : 'One board: V-carved as deep as each place\u2019s width allows, single-line letters and open lines engraved, Outline letters followed along their edge. One program.' : 'Two boards: a pocket and its plug (mirrored), glued in and surfaced flush. Three programs.'}</div></div>`;
  }

  // Text's Place card (QuickLaser's): which point is X0 Y0, the offsets from it, the spacing and the angle
  function placeCard() {
    const z = S.job.zero, t = S.text;
    const dot = (o) => `<button type="button" data-zero="${o}" aria-pressed="${z.xy === o}" title="X0 Y0 at the ${esc(zeroName(o))} of the stock" aria-label="${esc(zeroName(o))}"></button>`;
    const off = (k, label, title) => `<div class="ncc-field"><label for="ncc-off-${k}">${label} (${S.units})</label><input id="ncc-off-${k}" class="ncc-input ncc-mono" type="text" data-unit="length" autocomplete="off" spellcheck="false" data-zero-off="${k}" value="${fmt(+z[k] || 0)}" title="${title}"></div>`;
    const opt = (k, label, attrs, title) => `<div class="ncc-field"><label for="ncc-txt-${k}">${label}</label><input id="ncc-txt-${k}" class="ncc-input ncc-mono" type="number" ${attrs} data-txt-opt="${k}" value="${t[k]}" title="${title}"></div>`;
    return `<div class="ncc-card">
        <div class="ncc-label">Place</div>
        <div class="ncc-txt-place">
          <div><div class="ncc-txt-origin-label">X0 Y0 is at</div><div class="ncc-txt-origin">${N.ZERO_POINTS.map(dot).join('')}</div></div>
          <div class="ncc-fields two" style="flex: 1">${off('dx', 'Offset X', 'Moves the text right of the point picked.')}${off('dy', 'Offset Y', 'Moves the text back from the point picked.')}</div>
        </div>
        <div class="ncc-fields">${opt('lineSpacing', 'Line Spacing', 'min="0.5" max="4" step="0.1"', '1 is normal. Larger puts more room between lines.')}${opt('letterSpacing', 'Letter Spacing (%)', 'min="-30" max="200" step="5"', 'Extra room between letters, as a percentage of their height.')}${opt('angle', 'Angle (\u00b0)', 'step="1"', 'Turns the whole text, counter-clockwise.')}</div>
        <div class="ncc-row-sub">X0 Y0 is that point of the stock (the text and ${L(S.job.inlay.margin)} round it)${+z.dx || +z.dy ? `, with the text moved ${L(+z.dx || 0)} in X and ${L(+z.dy || 0)} in Y from it` : ''}.</div>
      </div>`;
  }

  // A sign's settings: its board, how deep the V-carve and the lines go, the V-bit
  function signCard() {
    const i = S.job.inlay, g = i.sign, p = S.plan?.inlay;
    const field = (key, label, sub, blank = false, placeholder = '') => `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">${label}</div><div class="ncc-row-sub">${sub}</div></div><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="${label} (${S.units})" data-inlay="sign.${key}" ${blank ? 'data-blank-ok' : ''} value="${g[key] > 0 ? fmt(g[key]) : ''}" placeholder="${placeholder}"></div>`;
    const mats = `<select class="ncc-select" data-inlay-mat="sign" aria-label="Wood for the sign">${Object.entries(N.MATERIALS).map(([k, m]) => `<option value="${k}" ${g.material === k ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select>`;
    const flat = isFlat(S.job);
    const auto = p?.dmax, need = p && p.d < p.dmax - 1e-6 ? ` This one needs only ${L(p.deep)}: no place is wider.` : '';
    const line = S.plan?.ops?.find((o) => o.role === 'line');
    const v = S.plan?.ops?.find((o) => o.role === 'vbit');
    const cut = (k, t) => `<button type="button" class="ncc-choice mini" data-sign-cut="${k}" aria-pressed="${(k === 'endmill') === flat}">${PIC[k]}<span class="ncc-choice-t">${(k === 'endmill') === flat ? ICONS.check : ''}${t}</span></button>`;
    return `<div class="ncc-card">
        <div class="ncc-label">Sign</div>
        <div class="ncc-row-title" style="font-weight: 500; margin-bottom: 6px">Cut with</div>
        <div class="ncc-choices mini" role="group" aria-label="Cut with">${cut('vbit', 'V-bit')}${cut('endmill', 'End mill')}</div>
        <div class="ncc-row-sub">${flat ? 'Straight walls and a flat floor, or cut right through. Made for bold and stencil fonts; inside corners come out as round as the bit.' : 'V-carved: sloped walls, sharp corners, as deep as each place is wide.'}</div>
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Board</div></div>${mats}</div>
        ${field('thickness', 'Thickness', 'Measure it.')}
        ${flat ? `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">How deep</div><div class="ncc-row-sub">${g.through ? `Through the board and ${L(S.job.throughDepth ?? 0.3, S.units === 'in' ? 3 : 1)} into the spoilboard. Hold the board down all round: the letters are cleared away, not dropped out.` : 'A flat floor, the same depth everywhere.'}</div></div>
          <div class="ncc-seg" role="group" aria-label="How deep"><button type="button" class="${g.through ? '' : 'sel'}" data-sign-through="">To a depth</button><button type="button" class="${g.through ? 'sel' : ''}" data-sign-through="1">Through</button></div></div>
        ${g.through ? '' : field('flatDepth', 'Depth', 'From the top of the board.')}
        ${flatBitNote()}` : field('maxDepth', 'Max depth', `The deepest the V-carve goes; wider places get a flat floor there, cleared by an end mill. Blank: half the board, or as far as the V-bit reaches${auto ? `: ${L(auto)}` : ''}.${need}`, true, auto ? fmt(auto) : 'auto')}
        ${field('lineDepth', 'Line depth', `How deep engraved lines and outlines go${line ? `: ${esc(line.tool.name)}, ${L(line.width)} wide` : ''}.`)}
        ${flat ? `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Two end mills</div><div class="ncc-row-sub">${twoBitsNote(i.twoBits || 'auto')}</div></div>${twoBitsSwitch(i)}</div>` : `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">V-bit angle</div><div class="ncc-row-sub">${v ? `Using ${esc(v.tool.name)} (${Math.round(v.tool.angle)}\u00b0). A sharper bit carves deeper for the same width.` : 'The nearest in your Tool Library.'}</div></div>
          ${angleSwitch(i.angle)}</div>`}
        ${tipField()}
      </div>`;
  }
  // An end mill sign's bit, and the smallest letters it can cut
  function flatBitNote() {
    const p = S.plan?.inlay, op = S.plan?.ops?.find((o) => o.role === 'letters2') || S.plan?.ops?.find((o) => o.role === 'letters');
    if (!p || p.cut !== 'endmill' || !op) return '';
    const need = smallest();
    return `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">End mill: ${esc(op.tool.name)}</div><div class="ncc-row-sub">${need ? `${need}. ` : ''}Pick another in Operations.</div></div></div>`;
  }
  // How big the drawing (or the letters, when they are all one size) must be for a bit to get everywhere in it
  function smallest() {
    const by = S.plan?.inlay?.least;
    if (!(by > 0)) return '';
    const up = (v, step) => Math.ceil(v / step - 1e-6) * step;
    const sizes = S.source === 'text' ? new Set((textEd.wholeDoc()?.ops || []).filter((o) => typeof o.insert === 'string' && o.insert.trim()).map((o) => +o.attributes?.qlsize)) : new Set();
    const cap = sizes.size === 1 ? [...sizes][0] : 0;
    if (cap > 0) return `These words in this font can be as small as ${L(up(cap * by, imperial() ? 1.27 : 1), 2)} tall with it`;
    return by <= 1 ? `The drawing can be as small as ${Math.ceil(by * 100 - 1e-6)} % of this size with it` : `The drawing must be ${Math.ceil(by * 100 - 1e-6)} % of this size for it to get everywhere`;
  }
  // The V-bit angles in the Tool Library (30, 60 and 90 when it has none), and the one asked for
  function angleSwitch(asked) {
    const own = S.tools.filter((t) => (t.kind === 'vbit' || t.kind === 'chamfer') && t.angle > 0 && t.angle < 180).map((t) => Math.round(t.angle));
    const list = [...new Set([...(own.length ? own : [30, 60, 90]), Math.round(asked)])].sort((a, b) => a - b);
    if (list.length > 5) return `<select class="ncc-select" data-inlay-angle-pick aria-label="V-bit angle">${list.map((x) => `<option value="${x}" ${x === Math.round(asked) ? 'selected' : ''}>${x}\u00b0</option>`).join('')}</select>`;
    return `<div class="ncc-seg" role="group" aria-label="V-bit angle">${list.map((x) => `<button type="button" class="${Math.round(asked) === x ? 'sel' : ''}" data-inlay-angle="${x}">${x}\u00b0</button>`).join('')}</div>`;
  }
  const twoBitsSwitch = (i) => `<div class="ncc-seg" role="group" aria-label="Two end mills">${[['auto', 'Auto'], ['on', 'Yes'], ['off', 'No']].map(([v, l]) => `<button type="button" class="${(i.twoBits || 'auto') === v ? 'sel' : ''}" data-inlay-twobits="${v}">${l}</button>`).join('')}</div>`;

  const legend = () => ['outside', 'inside', 'pocket', 'online', 'vcarve', 'off'].map((k) => `<span style="white-space: nowrap"><span class="ncc-swatch" style="background: ${CUT_COLORS[k]}"></span> ${esc(N.CUT_NAMES[k])}</span>`).join(' ');

  // The drawing card's picture: its slot only. paintDrawing fills it once it is on the page, at the card's size in
  // screen pixels, so the rulers' numbers stay a size you can read; drawn again when the card is resized.
  function drawingSvg() {
    return `<svg class="ncc-rl" data-drawing-svg role="img" aria-label="The drawing, with rulers from X0 Y0 and its width and height"></svg>
      <button type="button" class="ncc-circles" data-act="circles" aria-pressed="${!!S.circles}" title="Rings over the grid, a round number across each, from ${S.job?.zero.xy === 'center' ? 'X0 Y0' : 'the middle of the drawing'}: see what fits a round blank">${ICONS.circles}Circles</button>`;
  }

  // Where the drawing sits on the machine, in the drawing's mm: what is cut, the stock round it and X0 Y0. The
  // pocket's and the sign's plans say exactly. Otherwise (the plug, which is mirrored; the surface; nothing planned
  // yet) as the pocket would be: what's cut and the margin round it.
  function drawingPlace() {
    const a = S.a, j = S.job, sign = isSign(j);
    let cut = { x0: 0, y0: 0, x1: a.size[0], y1: a.size[1] };
    if (!sign) {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      a.shapes.forEach((s, i) => { if (a.loops[i]) for (const [x, y] of s.pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } });
      if (x1 > x0) cut = { x0, y0, x1, y1 };
    }
    const p = S.plan, part = p?.inlay?.part;
    if (p?.stock && p.zero && (part === 'sign' || part === 'pocket')) return { cut, stock: p.stock, zero: p.zero };
    const m = +j.inlay?.margin || 0;
    const stock = { minX: cut.x0 - m, minY: cut.y0 - m, maxX: cut.x1 + m, maxY: cut.y1 + m };
    return { cut, stock, zero: N.zeroPoint(stock, j.zero) };
  }

  // The inlay in one colour, holes showing through (even-odd); open lines dashed grey (left out). Round it, as
  // QuickLaser's preview: rulers along the front and the left counting from X0 Y0 in the user's units, a faint grid,
  // the stock's edge, X0 Y0 with its X and Y arrows, and the drawing's width and height.
  let drawingRO = null;
  function paintDrawing() {
    const svg = root.querySelector('[data-drawing-svg]');
    if (!svg || !S.a) return;
    const W = svg.clientWidth, H = svg.clientHeight;
    if (!W || !H) return;
    if (!drawingRO && typeof ResizeObserver === 'function') drawingRO = new ResizeObserver(() => { const el = root.querySelector('[data-drawing-svg]'); if (el && el._at !== `${el.clientWidth}x${el.clientHeight}`) paintDrawing(); });
    if (drawingRO && svg._at === undefined) { drawingRO.disconnect(); drawingRO.observe(svg); }
    svg._at = `${W}x${H}`;
    const a = S.a, { cut, stock, zero } = drawingPlace();
    const f2 = (v) => (Math.round(v * 1000) / 1000).toString();
    // From X0 Y0, Y up on the machine, down in the SVG
    const X = (x) => x - zero.x, Y = (y) => -(y - zero.y);
    let box = null;
    let bx0 = Math.min(X(stock.minX), X(cut.x0), 0), bx1 = Math.max(X(stock.maxX), X(cut.x1), 0);
    let by0 = Math.min(stock.minY, cut.y0, zero.y) - zero.y, by1 = Math.max(stock.maxY, cut.y1, zero.y) - zero.y;
    // Room for the rulers (left 40 px, front 20 px) and the size marks (above and to the right); never less than
    // 75 mm across, so a small drawing looks small
    const left = 68, right = 44, top = 36, bottom = 46;
    const scaleOf = (...b) => Math.max((b[1] - b[0]) / Math.max(W - left - right, 40), (b[3] - b[2]) / Math.max(H - top - bottom, 40), 75 / W);
    let px = scaleOf(bx0, bx1, by0, by1);
    const inch = S.units === 'in', unit = inch ? 25.4 : 1;
    // Circles: room for the first ring round all that is cut
    const rings = S.circles ? ringsFor(cut, zero, inch, px, (c, r) => scaleOf(...(box = [Math.min(bx0, c[0] - r), Math.max(bx1, c[0] + r), Math.min(by0, c[1] - r), Math.max(by1, c[1] + r)]))) : null;
    if (rings) { px = rings.px; [bx0, bx1, by0, by1] = box; }
    const vl = (bx0 + bx1) / 2 - (left + (W - left - right) / 2) * px;
    const vt = -(by0 + by1) / 2 - (top + (H - top - bottom) / 2) * px;
    const vr = vl + W * px, vb = vt + H * px;
    svg.setAttribute('viewBox', [vl, vt, W * px, H * px].map(f2).join(' '));
    // The drawing
    const sign = isSign(S.job), outl = (i) => sign && a.shapes[i].style === 'outline';
    const path = (pts, closed) => pts.map((q, k) => `${k ? 'L' : 'M'}${f2(X(q[0]))} ${f2(Y(q[1]))}`).join('') + (closed ? 'Z' : '');
    const closed = a.shapes.map((s, i) => (a.loops[i] && !outl(i) ? path(s.pts, true) : '')).join('');
    const edges = a.shapes.map((s, i) => (a.loops[i] && outl(i) ? path(s.pts, true) : '')).join('');
    const open = a.shapes.map((s, i) => (a.loops[i] ? '' : path(s.pts, false))).join('');
    const sw = (k) => f2(k * px);
    const art = `<g class="ncc-rl-art"><path d="${closed}" fill="${OP_COLORS.inlayv}" fill-opacity="0.22" fill-rule="evenodd" stroke="${OP_COLORS.inlayv}" stroke-width="${sw(1.6)}"/>
      ${edges ? `<path d="${edges}" fill="none" stroke="${OP_COLORS.online}" stroke-width="${sw(2)}" stroke-linejoin="round"/>` : ''}
      ${open ? (sign ? `<path d="${open}" fill="none" stroke="${OP_COLORS.online}" stroke-width="${sw(2.5)}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${open}" fill="none" stroke="#8a94a3" stroke-width="${sw(1.4)}" stroke-dasharray="${sw(5)} ${sw(4)}"/>`) : ''}</g>`;
    // The stock's edge
    const st = `<rect class="ncc-rl-stock" x="${f2(X(stock.minX))}" y="${f2(Y(stock.maxY))}" width="${f2(stock.maxX - stock.minX)}" height="${f2(stock.maxY - stock.minY)}" stroke-width="${sw(1)}" stroke-dasharray="${sw(6)} ${sw(4)}"/>`;
    // Rulers and grid, in the user's units: a major tick at least 56 px apart
    const steps = inch ? [0.25, 0.5, 1, 2, 5, 10, 20, 50, 100] : [5, 10, 20, 50, 100, 200, 500, 1000, 2000];
    const step = steps.find((v) => (v * unit) / px >= 56) || steps[steps.length - 1];
    const parts = inch ? 4 : 5, d = step / parts;
    const strip = 20 * px, side = 40 * px, low = vb - strip, inner = vl + side;
    let grid = '', ticks = '', nums = '';
    const num = (x, y, anchor, text) => { nums += `<text class="ncc-rl-num" text-anchor="${anchor}" x="${f2(x)}" y="${f2(y)}" font-size="${f2(11 * px)}">${text}</text>`; };
    const each = (from, to, put) => { for (let k = Math.ceil(from / (d * unit)); k * d * unit <= to; k++) put(k * d * unit, k % parts === 0, String(+(k * d).toFixed(3))); };
    each(inner, vr, (x, major, text) => {
      ticks += `M${f2(x)} ${f2(low)}v${f2((major ? 7 : 4) * px)}`;
      if (!major) return;
      grid += `M${f2(x)} ${f2(vt)}V${f2(low)}`;
      num(x, vb - 4 * px, 'middle', text);
    });
    each(-low, -vt, (v, major, text) => {
      ticks += `M${f2(inner)} ${f2(-v)}h${f2(-(major ? 7 : 4) * px)}`;
      if (!major) return;
      grid += `M${f2(inner)} ${f2(-v)}H${f2(vr)}`;
      num(inner - 9 * px, -v + 4 * px, 'end', text);
    });
    const rulers = `<rect class="ncc-rl-ruler" x="${f2(vl)}" y="${f2(low)}" width="${f2(vr - vl)}" height="${f2(strip)}"/>
      <rect class="ncc-rl-ruler" x="${f2(vl)}" y="${f2(vt)}" width="${f2(side)}" height="${f2(low - vt)}"/>
      <path class="ncc-rl-tick" d="${ticks}" stroke-width="${sw(1)}"/>${nums}
      <text class="ncc-rl-num ncc-rl-unit" x="${f2(vl + 6 * px)}" y="${f2(vb - 5 * px)}" font-size="${f2(11 * px)}">${inch ? 'in' : 'mm'}</text>`;
    // X0 Y0: a line right across each way, the X and Y arrows and its name (on the stock's side of the point, off
    // the rulers: a front-left zero has it above and to the right)
    const zeroLabel = () => {
      const right = (stock.minX + stock.maxX) / 2 >= zero.x - 1e-6, up = (stock.minY + stock.maxY) / 2 >= zero.y - 1e-6;
      return `<text class="ncc-rl-label" text-anchor="${right ? 'start' : 'end'}" x="${f2((right ? 9 : -9) * px)}" y="${f2((up ? -9 : 20) * px)}" font-size="${f2(13 * px)}">X0 Y0</text>`;
    };
    // X0 Y0: a line right across each way, the X and Y arrows and its name
    const zm = `<path class="ncc-rl-cross" d="M${f2(vl)} 0H${f2(vr)}M0 ${f2(vt)}V${f2(vb)}" stroke-width="${sw(1)}" stroke-dasharray="${sw(6)} ${sw(5)}"/>
      <path class="ncc-rl-x" d="M0 0h${f2(30 * px)}" stroke-width="${sw(3)}"/><path class="ncc-rl-y" d="M0 0v${f2(-30 * px)}" stroke-width="${sw(3)}"/>
      <circle class="ncc-rl-zero" r="${f2(5 * px)}" stroke-width="${sw(1.5)}"/>
      ${zeroLabel()}`;
    // How wide and how tall what's cut is
    const x0 = X(cut.x0), x1 = X(cut.x1), yt = Y(cut.y1), yf = Y(cut.y0), over = yt - 8 * px, sideX = x1 + 8 * px;
    const ln = (p, q, r, s) => `M${f2(p)} ${f2(q)}L${f2(r)} ${f2(s)}`;
    const dims = `<path class="ncc-rl-dim" stroke-width="${sw(1)}" d="${ln(x0, over, x1, over)}${ln(x0, over - 4 * px, x0, over + 4 * px)}${ln(x1, over - 4 * px, x1, over + 4 * px)}${ln(sideX, yt, sideX, yf)}${ln(sideX - 4 * px, yt, sideX + 4 * px, yt)}${ln(sideX - 4 * px, yf, sideX + 4 * px, yf)}"/>
      <text class="ncc-rl-label" text-anchor="middle" x="${f2((x0 + x1) / 2)}" y="${f2(over - 5 * px)}" font-size="${f2(13 * px)}">${esc(L(cut.x1 - cut.x0))}</text>
      <text class="ncc-rl-label" text-anchor="middle" transform="translate(${f2(sideX + 15 * px)} ${f2((yt + yf) / 2)}) rotate(-90)" font-size="${f2(13 * px)}">${esc(L(cut.y1 - cut.y0))}</text>`;
    const [ringsUnder, ringNames] = rings ? ringsSvg(rings, [vl, vt, vr, vb]) : ['', ''];
    svg.innerHTML = `<path class="ncc-rl-grid" d="${grid}" stroke-width="${sw(1)}"/>${st}${ringsUnder}${art}${ringNames}${zm}${rulers}${dims}${rings ? `<text class="ncc-rl-label" x="${f2(inner + 8 * px)}" y="${f2(vt + 18 * px)}" font-size="${f2(13 * px)}">Fits a ${rings.fit} circle</text>` : ''}`;
  }

  // Circles over the grid, 1 in (10 mm) bigger across each or the next round number with room for it. Round X0 Y0
  // when that is the stock's middle (a round blank's), else round the middle of what is cut. fit: the smallest circle
  // from there that holds all of it. Coordinates from X0 Y0, Y up.
  function ringsFor(cut, zero, inch, px, scale) {
    const a = S.a, sign = isSign(S.job);
    const c = S.job.zero.xy === 'center' ? [0, 0] : [(cut.x0 + cut.x1) / 2 - zero.x, (cut.y0 + cut.y1) / 2 - zero.y];
    let far = 0;
    const reach = (pts, more) => { for (const [x, y] of pts) far = Math.max(far, Math.hypot(x - zero.x - c[0], y - zero.y - c[1]) + more); };
    a.shapes.forEach((s, i) => { if (sign || a.loops[i]) reach(s.pts, 0); });
    // (an engraved line is as wide as its groove)
    if (sign) for (const o of S.plan?.ops || []) if (o.role === 'line' && o.enabled) for (const l of o.lines) reach(l.pts, o.width / 2);
    // As it is said: rounded up, to hold all of it (but for 0.01 mm, a curve's flattening)
    const u = inch ? 0.0254 : 0.1, fit = Math.max(1, Math.ceil((2 * far - 0.01) / u)) * u;
    const steps = (inch ? [1, 2, 5, 10, 20, 50] : [10, 20, 50, 100, 200, 500, 1000]).map((v) => v * (inch ? 25.4 : 1));
    for (const step of steps) {
      const holds = Math.max(1, Math.ceil(fit / step - 1e-6)) * step, p = Math.max(px, scale(c, holds / 2));
      if (step / 2 / p >= 24 || step === steps.at(-1)) return { c, step, holds, fit: `${(fit / (inch ? 25.4 : 1)).toFixed(inch ? 3 : 1).replace(/\.?0+$/, '')} ${inch ? 'in' : 'mm'}`, px: p, inch };
    }
  }
  // The ring that holds all of it stands out; each is named where it crosses the line up and to the right. The rings
  // (to go under the drawing) and the names (over it).
  function ringsSvg({ c, step, holds, px, inch }, [vl, vt, vr, vb]) {
    const f2 = (v) => (Math.round(v * 1000) / 1000).toString(), [x, y] = [c[0], -c[1]];
    const reach = Math.max(...[[vl, vt], [vr, vt], [vl, vb], [vr, vb]].map(([u, v]) => Math.hypot(u - x, v - y)));
    let out = '', names = '';
    for (let d = step; d / 2 < reach; d += step) {
      const r = d / 2, on = Math.abs(d - holds) < 1e-6, k = r * Math.SQRT1_2;
      out += `<circle class="${on ? 'on' : ''}" cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" stroke-width="${f2((on ? 2 : 1) * px)}"/>`;
      names += `<text class="ncc-rl-label ${on ? 'on' : ''}" text-anchor="middle" x="${f2(x + k)}" y="${f2(y - k + 4 * px)}" font-size="${f2(12 * px)}">${+(d / (inch ? 25.4 : 1)).toFixed(3)}${inch ? '\u2033' : ''}</text>`;
    }
    const q = reach * Math.SQRT1_2;
    return [`<g class="ncc-rl-rings"><path d="M${f2(x - reach)} ${f2(y)}H${f2(x + reach)}M${f2(x)} ${f2(y - reach)}V${f2(y + reach)}M${f2(x - q)} ${f2(y - q)}L${f2(x + q)} ${f2(y + q)}M${f2(x - q)} ${f2(y + q)}L${f2(x + q)} ${f2(y - q)}" stroke-width="${f2(px)}"/>${out}</g>`, `<g class="ncc-rl-rings">${names}</g>`];
  }

  const depthText = (c) => (c.cut === 'off' ? '' : c.depth === null || c.depth === undefined ? ' · through' : ` · ${L(c.depth)} deep`);

  function shapeName(i) {
    const a = S.a, c = a.circles[i];
    if (!a.loops[i]) return 'Line';
    if (c) return `Ø${L(2 * c.r)} circle`;
    const b = N.bounds([a.shapes[i]]);
    return `${n(b.w)} × ${L(b.h)} shape`;
  }

  function groupName(g) {
    const k = g.idx.length, many = k > 1 ? `${k} × ` : '';
    if (g.kind === 'outline') return k > 1 ? `Outline (${k} shapes joined)` : 'Outline';
    if (g.kind === 'line') return k > 1 ? `${k} lines` : 'A line';
    if (g.kind === 'counterbore') {
      const { sizes, step, last } = g.label;
      return `${many}Ø${L(sizes[step])} ${last ? 'hole through the' : step ? 'inner step of the' : 'outer step of the'} counterbore${k > 1 ? 's' : ''} (${sizes.map((d) => n(d)).join(' / ')})`;
    }
    if (g.kind === 'circle') return `${many}Ø${L(g.label.d)} circle${k > 1 ? 's' : ''}`;
    return `${many}${n(g.label.w)} × ${L(g.label.h)} ${g.kind === 'rect' ? 'rectangle' : 'shape'}${k > 1 ? 's' : ''}`;
  }

  // The cuts a shape can take: an open line only on the line
  const CUT_SHORT = { outside: 'Outer', inside: 'Inner', pocket: 'Clear', online: 'On line', vcarve: 'V-carve', off: 'Off' };
  const cutsFor = (closed) => (closed ? ['outside', 'inside', 'pocket', 'online', 'vcarve', 'off'] : ['online', 'vcarve', 'off']);
  // A cut and depth chooser: data-k says what it sets (group key or 'sel')
  function chooser(k, c, closed) {
    // Every choice in view: radios drawn as a segmented toggle (the change event, value and data-cut are as a select's)
    const opts = cutsFor(closed).map((x) => `<label class="${c.cut === x ? 'sel' : ''}" title="${esc(N.CUT_NAMES[x])}"><input type="radio" name="cut-${esc(k)}" value="${x}" data-cut="${esc(k)}" ${c.cut === x ? 'checked' : ''}>${esc(CUT_SHORT[x])}</label>`).join('');
    const through = c.depth === null || c.depth === undefined;
    const depthIn = c.cut === 'off' ? '' : `${c.cut === 'vcarve' ? '' : `<label class="ncc-chk"><input type="checkbox" data-through="${esc(k)}" ${through ? 'checked' : ''}> Through</label>`}
      ${through && c.cut !== 'vcarve' ? '' : `<input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Depth (${S.units})" data-depth="${esc(k)}" value="${fmt(c.depth)}"><span class="ncc-unit">${S.units} deep</span>`}`;
    return `<div class="ncc-choose"><div class="ncc-cutseg" role="radiogroup" aria-label="Cut">${opts}</div>${depthIn}</div>`;
  }

  function decisionsCard() {
    const gOf = N.groupOf(S.groups);
    const rows = S.groups.map((g) => {
      const c = N.choiceFor(S.a, S.job, g.idx[0], gOf);
      const own = g.idx.filter((i) => S.job.shapes[i]).length;
      return `<div class="ncc-decide" data-hover="${esc(g.key)}">
        <div class="ncc-decide-name"><span class="ncc-swatch" style="background: ${CUT_COLORS[c.cut]}"></span>${esc(groupName(g))}${own ? `<small> · ${own} set on ${own > 1 ? 'their' : 'its'} own</small> <button type="button" class="ncc-link" data-act="group-reset" data-group="${esc(g.key)}">Reset</button>` : ''}</div>
        ${chooser(g.key, c, g.kind !== 'line')}
      </div>`;
    }).join('');
    return `<div class="ncc-card"><div class="ncc-label">What to cut</div>${rows}</div>`;
  }

  function selectionCard() {
    if (!S.sel.size) return '';
    const idx = [...S.sel], gOf = N.groupOf(S.groups);
    const c = N.choiceFor(S.a, S.job, idx[0], gOf);
    const closed = idx.every((i) => S.a.loops[i]);
    const own = idx.some((i) => S.job.shapes[i]);
    return `<div class="ncc-card ncc-sel-card">
        <div class="ncc-row"><div class="ncc-row-title">${idx.length > 1 ? `${idx.length} shapes selected` : esc(shapeName(idx[0]))}</div><button type="button" class="ncc-link" data-act="unselect">Clear</button></div>
        ${chooser('sel', c, closed)}
        ${own ? '<button type="button" class="ncc-link" data-act="sel-reset">Back to its group’s choice</button>' : '<div class="ncc-row-sub">A change here applies to the selected shapes only.</div>'}
      </div>`;
  }

  // The stock's thickness: no guess; nothing is planned until it's given
  function thicknessCard() {
    const t = S.job.stock.thickness;
    const v = t ? fmt(t) : '';
    return `<div class="ncc-card ${t ? '' : 'ncc-need'}">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock thickness</div><div class="ncc-row-sub">${t ? '“Through” cuts go this deep and a little into the spoilboard.' : 'How thick is the board? Measure it: every “through” cut depends on it.'}</div></div>
        <div style="display: flex; align-items: center; gap: 6px"><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Stock thickness (${S.units})" data-thick data-blank-ok value="${v}" placeholder="?"><span class="ncc-unit">${S.units}</span>${S.stockT > 0 ? `<button type="button" class="ncc-pill" data-stock-t title="Use ${fmt(S.stockT)} ${S.units}, the stock thickness in Spoilboard Toolbox. A through cut goes a little deeper." aria-label="Use the stock thickness from Spoilboard Toolbox, ${fmt(S.stockT)} ${S.units}">Stock</button>` : ''}</div></div>
      </div>`;
  }

  // A V-bit picked in the operations list is the pocket's, the plug's and the surface's: say so, and the way back
  function vbitPickedCard() {
    const id = S.job.toolOverride?.vbit;
    if (id == null || isFlat(S.job)) return '';
    const t = S.tools.find((x) => x.id === id), spindle = S.job.vbitLoaded === id;
    return `<div class="ncc-card"><div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">${spindle ? 'V-bit in the spindle' : 'V-bit picked'}: ${esc(t ? t.name : `tool ${id}`)}</div><div class="ncc-row-sub">One V-bit for the pocket, the plug and the surface, so the walls fit. A steeper or wider bit changes how deep and how narrow the walls can be.</div></div><button type="button" class="ncc-btn muted" data-act="vbit-auto">Choose it for me</button></div></div>`;
  }

  // Which V-bit the plan uses: the nearest to the angle asked (at a fixed depth, among those that reach it; by width
  // any bit can cut it, as deep as it reaches). A steeper bit (30 degrees) keeps thin strokes, which a wide one cannot
  // cut at depth.
  const vbitNote = () => {
    const op = S.plan?.ops?.find((o) => o.role === 'vbit');
    if (!op) return 'The nearest in your Tool Library that reaches the depth. Both parts use the same bit.';
    const asked = S.job.inlay.angle;
    if (S.job.toolOverride?.vbit != null && S.job.vbitLoaded === S.job.toolOverride.vbit) return `Using ${esc(op.tool.name)} (${Math.round(op.tool.angle)}\u00b0), the V-bit in the spindle now${isSign(S.job) ? '' : ', for the pocket, the plug and the surface'}. Pick an angle to choose another.`;
    if (S.job.toolOverride?.vbit != null) return `Using ${esc(op.tool.name)} (${Math.round(op.tool.angle)}\u00b0), picked in Operations for the pocket, the plug and the surface.`;
    const guess = op.tool.angleGuessed ? ` Its angle isn\u2019t in the Tool Library (taper angle) or its name, so ${Math.round(op.tool.angle)}\u00b0 is a guess: set it there, or both parts are cut for the wrong wall.` : '';
    return `Using ${esc(op.tool.name)} (${Math.round(op.tool.angle)}\u00b0)${Math.round(op.tool.angle) === asked || op.tool.angleGuessed ? '' : `: no ${asked}\u00b0 bit in your Tool Library${S.job.inlay.depthBy === 'fixed' ? ' reaches the depth' : ''}`}. Both parts use it.${guess}`;
  };

  // The V-bit's flat tip: its walls are the same, but it can't reach a point, so both parts are planned for it
  // (a sign's lines can have a V-bit of their own)
  function tipField() {
    const line = S.plan?.ops?.find((o) => o.role === 'line')?.tool;
    return [...new Set([S.plan?.inlay?.usedVbit, line?.angle > 0 && (line.kind === 'vbit' || line.kind === 'chamfer') ? line.id : null])].map(tipFieldOf).join('');
  }
  function tipFieldOf(id) {
    const t = id != null ? S.tools.find((x) => x.id === id) : null;
    if (!t) return '';
    const run = imperial() ? 1.27 : 1, wide = 2 * run * Math.tan((t.angle * Math.PI) / 360), h = S.plan.inlay.h || 0, fine = (v) => L(v, imperial() ? 3 : 2);
    const what = t.tip > 0 ? `Planned for: ${isSign(S.job) ? 'the walls and the letters\u2019 width stay true, and points narrower than the tip come out round' : 'the pocket\u2019s grooves stop ' + fine(h) + ' short of a point, and the plug\u2019s ridges are cut to match'}.` : 'Blank: a perfect point. Real bits end in a small flat, which cuts everything a little wide' + (isSign(S.job) ? '.' : ' and leaves a line round the plug.');
    return `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">V-bit tip width</div><div class="ncc-row-sub">The flat at the point of ${esc(t.name)}. ${what} To measure it: cut a straight line ${L(run)} deep in scrap. A perfect point leaves it ${fine(wide)} wide at the top: enter how much wider yours is.</div></div><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="V-bit tip width (${S.units})" data-tip="${esc(id)}" data-blank-ok value="${t.tip > 0 ? fmt(t.tip) : ''}" placeholder="0"></div>`;
  }

  // The settings as a drawing, redrawn as they change (while typing, before the value is committed)
  const sectionK = (inlay) => S.plan?.inlay?.k ?? Math.tan(((inlay.angle || 60) * Math.PI) / 360);
  // (by width, the section shows the deepest the pocket goes)
  // (a blank lip: the plug's plan's, or 6 mm)
  const sectionOf = (inlay) => {
    const pad = padSet(inlay) ? +inlay.pad : S.plan?.inlay?.part === 'plug' ? S.plan.inlay.pad : 6;
    return { ...inlay, pad, ...(byWidth(inlay) ? { depth: S.plan?.inlay?.byWidth ? S.plan.inlay.d : inlay.maxDepth > 0 ? inlay.maxDepth : inlay.depth } : {}) };
  };
  const sectionCard = (inlay = S.job.inlay) => `<div class="ncc-card ncc-section-card"><div class="ncc-section${S.sectionBig ? ' ncc-section-big' : ''}" data-section title="Click to enlarge"><button type="button" class="ncc-zoom-open" data-act="section-big" aria-label="Enlarge the section drawing" title="See it over the whole window">\u2922</button><div data-section-svg>${renderSection(sectionOf(inlay), sectionK(inlay), L)}</div></div></div>`;

  // The Pocket | Plug switch (steps 2, 3 and 4 show one part at a time)
  const partSwitch = () => isSign(S.job) ? '<div class="ncc-seg" role="group" aria-label="Part"><button type="button" class="sel" data-part="sign">Sign</button></div>' : `<div class="ncc-seg" role="group" aria-label="Part">${Object.entries(PARTS).map(([k, v]) => `<button type="button" class="${S.job.inlayPart === k ? 'sel' : ''}" data-part="${k}">${v}</button>`).join('')}</div>`;
  function setPart(v) {
    S.job.inlayPart = v; syncMaterial();
    S.result = null; S.simChecks = null; PLAY.playing = false;
    if (S.step === 4) { render(); replan(true); } else changed();
  }

  // The inlay's settings: the pocket and how snug the plug is, and each part's wood
  function inlayCard() {
    const i = S.job.inlay;
    const field = (key, label, sub) => `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">${label}</div><div class="ncc-row-sub">${sub}</div></div><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="${label} (${S.units})" data-inlay="${key}" value="${fmt(key.includes('.') ? i[key.split('.')[0]][key.split('.')[1]] : i[key])}"></div>`;
    const mats = (part) => `<select class="ncc-select" data-inlay-mat="${part}" aria-label="Wood for the ${part}">${Object.entries(N.MATERIALS).map(([k, m]) => `<option value="${k}" ${i[part].material === k ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select>`;
    return `<div class="ncc-card">
        <div class="ncc-label">Inlay</div>
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Depth</div><div class="ncc-row-sub">${byWidth(i) ? 'By width: a V-carve. Each place as deep as its width lets the V-bit go, narrow strokes along their centre lines, so none is left out and thin drawings carve fast. Wide areas stop at the max and get a flat floor.' : 'Fixed: one depth everywhere, the floor cleared flat. Shapes narrower than the V at that depth are left out.'}</div></div>
          <div class="ncc-seg" role="group" aria-label="Depth">${[['width', 'By width'], ['fixed', 'Fixed']].map(([v, l]) => `<button type="button" class="${(byWidth(i) ? 'width' : 'fixed') === v ? 'sel' : ''}" data-inlay-depthby="${v}">${l}</button>`).join('')}</div></div>
        ${byWidth(i) ? maxDepthField(i) : field('depth', 'Pocket depth', 'How deep the pocket goes. A V-bit this deep must be wide enough.')}
        ${field('gap', 'Glue gap', 'The plug sits this far above the pocket floor: room for glue, and it never bottoms out. The plug\u2019s V wall is the pocket depth less this. Where a stroke is too narrow for a floor (by width), the plug\u2019s ridge stops 0.1 mm short of the groove\u2019s bottom instead.')}
        ${field('extra', 'Surface gap', 'The plug\u2019s backing stands this far above the pocket board, so glue doesn\u2019t bond them there. Surface it flush after gluing.')}
        ${lipField(i)}
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Cut the plug out</div><div class="ncc-row-sub">${{ off: 'No: the lip stays in the board. Saw the plug free inside the cleared lip before gluing: the board beyond it stands as high as the plug\u2019s face and would hold it out of the pocket.', free: 'Along the plug\u2019s foot (the V-bit\u2019s path), so it mates into the pocket as cut.', tabs: 'Along the plug\u2019s foot, leaving 4 tabs to snap or saw.' }[i.cutout] || ''}</div></div>
          <div class="ncc-seg" role="group" aria-label="Cut the plug out">${[['off', 'No'], ['free', 'Cut out'], ['tabs', 'With tabs']].map(([v, l]) => `<button type="button" class="${i.cutout === v ? 'sel' : ''}" data-inlay-cutout="${v}">${l}</button>`).join('')}</div></div>
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">V-bit angle</div><div class="ncc-row-sub">${vbitNote()}</div></div>
          ${angleSwitch(i.angle)}</div>
        ${tipField()}
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Two end mills</div><div class="ncc-row-sub">${twoBitsNote(i.twoBits || 'auto')}</div></div>
          ${twoBitsSwitch(i)}</div>
      </div>
      <div class="ncc-card">
        <div class="ncc-label">The two boards</div>
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Pocket</div></div>${mats('pocket')}</div>
        ${field('pocket.thickness', 'Thickness', 'Measure it: the pocket and the stock depend on it.')}
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Plug</div></div>${mats('plug')}</div>
        ${field('plug.thickness', 'Thickness', 'At least the plug\u2019s height plus about 3 mm behind it.')}
        ${standingField(i)}
        <div class="ncc-row-sub" style="margin-top: 8px">Order of work: cut the pocket, then the plug (Z zero on top of each board). ${i.cutout === 'off' ? 'Saw the plug free inside its cleared lip. ' : ''}Glue it in face down. Once dry, run Surface with Z zero on the pocket board\u2019s surface.</div>
      </div>`;
  }

  // The drawing's size: a scale, or inches for a file drawn in them
  function sizeCard() {
    const a = S.a, raw = N.bounds(S.raw);
    const unitless = S.info?.units == null || S.info?.units === 'unitless';
    const pct = Math.round(S.scale * 10000) / 100;
    return `<div class="ncc-card">
        <div class="ncc-fields two">${['X', 'Y'].map((ax, k) => `<div class="ncc-field"><label for="ncc-size${k}">${ax} (${S.units})</label><input id="ncc-size${k}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-size="${k}" value="${fmt(a.size[k])}"></div>`).join('')}</div>
        <div class="ncc-seg" style="padding: 3px; margin-top: 8px" role="group" aria-label="Turn or flip the drawing">
          <button type="button" data-orient="turn" title="Turn the drawing a quarter turn counter-clockwise (swaps X and Y)">${S.orient.turn ? `Turned ${S.orient.turn * 90}\u00b0` : 'Turn 90\u00b0'}</button>
          <button type="button" class="${S.orient.fx ? 'sel' : ''}" data-orient="fx" title="Mirror the drawing left to right (X)">Flip X</button>
          <button type="button" class="${S.orient.fy ? 'sel' : ''}" data-orient="fy" title="Mirror the drawing front to back (Y)">Flip Y</button>
        </div>
        <div class="ncc-row-sub">${pct === 100 ? 'As drawn' : `Scaled to ${pct}%`}${S.info?.units ? ` · the file says ${esc(S.info.units)}` : ''}.${pct !== 100 ? ' <button type="button" class="ncc-link" data-scale="reset">Back to the drawing’s size</button>' : ''}</div>
        ${unitless && pct === 100 && Math.max(raw.w, raw.h) < 50 ? `<div class="ncc-hint">${ICONS.info}<span>Only ${n(Math.max(raw.w, raw.h))} across and the file has no unit: it may be in inches. <button type="button" class="ncc-link" data-scale="inch">Make it inches (× 25.4)</button></span></div>` : ''}
        ${S.info?.notes ? `<div class="ncc-hint">${ICONS.info}<span>${esc(S.info.notes)}</span></div>` : ''}
      </div>`;
  }

  const byWidth = (i) => i.depthBy !== 'fixed';
  const padSet = (i) => i.pad != null && i.pad !== '' && Number.isFinite(+i.pad);
  // The lip: blank for the plan's own (6 mm, or wider when a bigger end mill then clears around the plug faster)
  function lipField(i) {
    const p = S.plan?.inlay, auto = p?.part === 'plug' && p.padAuto ? p.pad : null;
    const what = 'The floor is cleared this far past the plug\u2019s foot (at least 3 mm, and wider than the cutter). Cut out, the plug is cut along its foot with no lip, so it mates into the pocket as it is; not cut out, the lip stays in the board for you to saw or flush-trim.';
    const sub = padSet(i) ? what : `${what} Blank: 6 mm, or wider when that lets a bigger end mill clear around the plug a fifth faster${auto != null ? ` (the plug: ${L(auto)})` : ''}.`;
    return `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Lip around the plug</div><div class="ncc-row-sub">${sub}</div></div><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Lip around the plug (${S.units})" data-inlay="pad" data-blank-ok value="${padSet(i) ? fmt(+i.pad) : ''}" placeholder="${auto != null ? fmt(auto) : 'auto'}"></div>`;
  }
  // A V-carve's max depth: blank for the plan's own (from the boards and the bit), shown as the placeholder
  function maxDepthField(i) {
    const p = S.plan?.inlay, auto = p?.dmax;
    const deepest = p && p.byWidth && p.d < p.dmax - 1e-6 ? ` This drawing needs only ${L(p.deep)}: no place is wider.` : '';
    const sub = i.maxDepth > 0 ? `The deepest a V-carve goes. Blank: a third of the pocket board, or as far as the V-bit reaches.${deepest}` : `Blank: a third of the pocket board, or as far as the V-bit reaches${auto ? `: ${L(auto)}` : ''}.${deepest}`;
    return `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Max depth</div><div class="ncc-row-sub">${sub}</div></div><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Max depth (${S.units})" data-inlay="maxDepth" data-blank-ok value="${i.maxDepth > 0 ? fmt(i.maxDepth) : ''}" placeholder="${auto ? fmt(auto) : 'auto'}"></div>`;
  }

  // For Surface: how high the plugs stand above the pocket board once glued (blank: from the plug board as typed)
  function standingField(i) {
    const p = S.plan?.inlay, auto = (i.extra ?? 2.5) + Math.max(0, (i.plug?.thickness ?? 0) - (p?.dm ?? 0));
    return `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Plugs stand</div><div class="ncc-row-sub">For Surface: how high the glued plugs stand above the pocket board. Measure it: blank uses the plug board as typed${p ? ` (about ${L(auto)})` : ''}, and a board thicker than typed would meet the first pass in a fast move.</div></div><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Plugs stand (${S.units})" data-inlay="standing" data-blank-ok value="${i.standing > 0 ? fmt(i.standing) : ''}" placeholder="${p ? fmt(auto) : 'auto'}"></div>`;
  }

  // What the Two end mills switch does here
  function twoBitsNote(v) {
    const atc = !!S.limits?.atc;
    const what = 'A big end mill for the bulk, then the small one for what it leaves, when that saves a fifth of the time and 30 s.';
    if (v === 'on') return `${what} Always${atc ? '' : ': you change the bit by hand'}.`;
    if (v === 'off') return 'One end mill clears each area.';
    return `${what} ${atc ? 'On: your tool changer makes the change.' : 'Off: no tool changer here (Yes to use it anyway).'}`;
  }

  function planHints() {
    const slow = S.slow ? `<div class="ncc-hint">${ICONS.info}<span>${esc(S.slow)}</span></div>` : '';
    const made = madeNote();
    const opened = [...S.openNotes, ...(made ? [{ bad: true, text: made }] : [])].map((x) => `<div class="ncc-hint ${x.bad ? 'bad' : ''}">${x.bad ? ICONS.warn : ICONS.info}<span>${esc(x.text)}</span></div>`).join('');
    if (!S.plan) return slow + opened;
    // (a sign cut through: middles that fall out are as red as a missing tool, but don't hold the program back)
    const red = (x) => x.kind === 'notool' || x.kind === 'loose';
    const more = (x) => { const op = x.kind === 'small' && S.plan.ops.find((o) => o.role === 'letters'); const need = op && x.scale ? smallest() : ''; return need ? ` ${need}. Or pick a smaller bit in Operations.` : ''; };
    const w = isSign(S.job) && !isFlat(S.job) ? widerNow() : null, mins = (s) => (s < 90 ? `${Math.round(s)} s` : `${(s / 60).toFixed(s < 600 ? 1 : 0)} min`);
    const wider = w ? `<div class="ncc-hint">${ICONS.info}<span>The strokes are wider than this V-bit, so it leaves a flat floor ${S.plan.ops.some((o) => o.role === 'clear' && o.enabled) ? 'that an end mill clears' : 'and shaves it in rings'}. The ${esc(w.name)} cuts the whole V down the middle: about ${mins(w.seconds)} instead of ${mins(w.was)}, up to ${L(w.deep, S.units === 'in' ? 3 : 1)} deep instead of ${L(w.wasDeep, S.units === 'in' ? 3 : 1)}, with no flat floor. <button type="button" class="ncc-link" data-act="wider">Use it</button></span></div>` : '';
    return slow + opened + wider + S.plan.warnings.map((x) => `<div class="ncc-hint ${red(x) ? 'bad' : ''}">${red(x) ? ICONS.warn : ICONS.info}<span>${esc(x.text)}${more(x)}${x.kind === 'loose' && S.source === 'text' ? ' <button type="button" class="ncc-link" data-act="stencil">Use Allerta Stencil</button>' : ''}${x.kind === 'lip' ? ` <button type="button" class="ncc-link" data-lip="${x.pad}">Use it</button>` : x.kind === 'twobits' ? ` <button type="button" class="ncc-link" data-inlay-twobits="on">Use it</button>` : ''}</span></div>`).join('');
  }

  let shownPart = null;

  // ---------- step 2 ----------
  function stepStock() {
    const j = S.job, st = S.plan?.stock || {};
    const mats = Object.entries(N.MATERIALS).map(([k, m]) => `<button class="ncc-pick ncc-mat ${j.material === k ? 'sel' : ''}" type="button" data-material="${k}"><span class="ncc-mat-swatch" style="background: ${STOCK_COLORS[k]}"></span>${esc(m.name)}<small>${esc(m.note)}</small></button>`).join('');
    const field = (key, label, value) => `<div class="ncc-field"><label for="ncc-${key}">${label}</label><input id="ncc-${key}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" ${key === 'thickness' && j.inlayPart !== 'surface' ? `data-inlay="${j.inlayPart}.thickness"` : 'disabled'} value="${fmt(value)}"></div>`;
    // Two even columns: what the stock is on the left, where zero is on the right
    return `
      <div class="ncc-col ncc-half">
        <div class="ncc-card">${partSwitch()}<div class="ncc-row-sub">${{ pocket: 'The pocket is cut in this board, face up.', plug: 'The plug is cut in this board from its face, mirrored left to right: turn it over to glue it in.', surface: 'After the plugs are glued in: this takes their backing and the surface gap off, flush with the pocket board. Its thickness is the pocket board\u2019s (Z zero on its surface); the wood it cuts is the plug board\u2019s backing, so the wood here is the plug\u2019s.', sign: 'The sign is cut in this board, face up.' }[j.inlayPart]}</div></div>
        <div class="ncc-card ncc-mat-card"><div class="ncc-label">Material</div><div class="ncc-picks ncc-mats">${mats}</div></div>
        <div class="ncc-card">
          <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock</div><div class="ncc-row-sub">${esc(PART_NAMES[j.inlayPart])}: the cut area and ${L(j.inlay.margin)} on every side.</div></div></div>
          <div class="ncc-fields">${field('width', `Width X (${S.units})`, st.width)}${field('depth', `Depth Y (${S.units})`, st.depth)}${field('thickness', `Thickness Z (${S.units})`, st.thickness ?? j.stock.thickness)}</div>
        </div>
        ${planHints(false)}
      </div>
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-zero-card"><div class="ncc-label">Where is zero?</div>${zeroPicker(st)}
          <div style="font-size: 14px">X Y zero: <strong>${esc(zeroName(j.zero.xy))}</strong> of the stock${zeroShift()}</div>
          ${j.inlayPart === 'surface'
            ? '<div style="font-size: 14px">Z zero: <strong>the pocket board\u2019s surface</strong>, not the top of the plugs. The cut comes down to it.</div>'
            : `<div class="ncc-seg" role="group" aria-label="Z zero">
            <button type="button" class="${j.zero.z === 'top' ? 'sel' : ''}" data-z="top">Z0 on top of stock</button>
            <button type="button" class="${j.zero.z === 'bed' ? 'sel' : ''}" data-z="bed">Z0 on the bed</button>
          </div>`}
        </div>
      </div>`;
  }

  const toggleRow = (key, title, sub, on) => `<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">${esc(title)}</div><div class="ncc-row-sub">${esc(sub)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${on}" aria-label="${esc(title)}" data-toggle="${key}"></button></div>`;

  // Text's Offset X / Y, said where zero is (the work is moved that far from the point picked)
  const zeroShift = () => { const z = S.job.zero; return +z.dx || +z.dy ? `, the work moved ${L(+z.dx || 0)} in X and ${L(+z.dy || 0)} in Y from it` : ''; };
  function zeroName(xy) {
    return { 'back-left': 'back left corner', 'back-center': 'back edge, middle', 'back-right': 'back right corner', 'left-center': 'left edge, middle', center: 'center', 'right-center': 'right edge, middle', 'front-left': 'front left corner', 'front-center': 'front edge, middle', 'front-right': 'front right corner' }[xy];
  }

  // Tab size: the job's, or the material's defaults (older saved jobs)
  const tabSize = () => ({ ...N.tabDefaults(S.job.material), ...Object.fromEntries(['height', 'length'].filter((k) => S.job.tabs[k] != null).map((k) => [k, S.job.tabs[k]])) });
  // Steps of 0.5 mm, or 0.02 in on a 0.01 in grid
  const tab = () => (S.units === 'in' ? { min: 0.508, max: 10.16, step: 0.508, grid: 0.254 } : { min: 0.5, max: 10, step: 0.5, grid: 0.1 });
  function tabStepper(key, title, less, more) {
    const v = tabSize()[key];
    return `<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">${title}</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-tabsize="${key}" aria-label="${title} (${S.units})" value="${fmt(v)}"></div>`;
  }

  // The zero picker is the 3D view (showZeroView); this is its slot
  function zeroPicker(st) {
    return `<div class="ncc-zero"><div data-viewer></div></div>
      <div class="ncc-row-sub ncc-mono" style="text-align: center; margin: 0">${n(st.width)} \u00d7 ${n(st.depth)} \u00d7 ${L(st.thickness)} stock \u00b7 tap a point for zero, an arrow to turn the part</div>`;
  }

  let shownZero = null;
  function showZeroView() {
    const st = S.plan?.stock;
    if (!st) return;
    const points = N.ZERO_POINTS.map((key) => ({ key, ...N.zeroPoint(st, { xy: key, z: 'top' }) }));
    const accent = getComputedStyle(root).getPropertyValue('--color-accent').trim() || '#4c6ef5';
    // Same stock: keep the camera where the operator turned it
    const key = `${S.part?.positions?.length}|${st.width}|${st.depth}|${st.thickness}`;
    viewer.keepCamera = shownZero === key;
    viewer.showZero({ stock: st, part: S.part, points, selected: S.job.zero.xy, zFace: S.job.inlayPart === 'surface' ? 'top' : S.job.zero.z, color: STOCK_COLORS[S.job.material], accent });
    shownZero = key;
    shownPart = null; shownResult = null;
    viewer.onPick = null;
    viewer.onMarker = (k) => { if (k !== S.job.zero.xy) { S.job.zero.xy = k; changed(); } };
    viewer.onAxis = null;
  }

  // ---------- step 3 ----------
  function stepOps() {
    const p = S.plan;
    if (!p) return busyBox('Planning\u2026', 'position: static; flex: 1');
    const rows = p.ops.map((o) => {
      const choices = toolChoices(o);
      return `<div class="ncc-op ${o.enabled ? '' : 'off'} ${S.focusOp === o.id ? 'focus' : ''}" data-focus="${o.id}">
        <div class="ncc-op-icon" style="background: color-mix(in srgb, ${OP_COLORS[o.kind]} 16%, transparent); color: ${OP_COLORS[o.kind]}">${ICONS[o.kind] || ICONS.pocket}</div>
        <div class="ncc-op-text"><div class="ncc-op-title">${esc(o.label)}</div><div class="ncc-op-sub ncc-mono">${esc(o.detail)}</div></div>
        <select class="ncc-select" data-tool="${o.role || o.id}" aria-label="Tool for ${esc(o.label)}">${choices.map((t) => `<option value="${t.id}" ${t.id === o.tool.id ? 'selected' : ''}>T${N.toolNumber(t, S.numbering)} \u00b7 ${esc(t.name)}</option>`).join('')}</select>
        <button class="ncc-toggle" type="button" role="switch" aria-checked="${o.enabled}" aria-label="${esc(o.label)}" data-op="${S.plan?.inlay?.part || S.job.inlayPart || 'pocket'}:${o.id}"></button>
      </div>`;
    }).join('');
    const used = N.toolsUsed(p);
    // Speeds of the tool that does most of the cutting
    const count = new Map();
    for (const o of p.ops) if (o.enabled && o.kind !== 'face') count.set(o.tool.id, (count.get(o.tool.id) || 0) + 1);
    const main = [...count].sort((a, b) => b[1] - a[1])[0]?.[0];
    const mainOp = p.ops.find((o) => o.enabled && o.tool.id === main) || p.ops.find((o) => o.enabled);
    const f = mainOp?.feeds;
    const pair = `<div class="ncc-pair">
          <div class="ncc-card"><div class="ncc-label">Finish</div>
            <div class="ncc-seg" role="group" aria-label="Finish">${Object.entries(N.FINISHES).map(([k, v]) => `<button type="button" class="${S.job.finish === k ? 'sel' : ''}" data-finish="${k}">${v.name}</button>`).join('')}</div>
            <div class="ncc-row-sub">${{ fast: 'Bigger steps, no finishing pass.', balanced: `Leaves ${L(0.2, S.units === 'in' ? 3 : 1)} on the walls, then a clean finishing pass.`, smooth: 'Lighter steps and a finishing pass, for the best walls.' }[S.job.finish]}${isSign(S.job) ? '' : ' The plug\u2019s clearing and cut-out are waste and always cut Fast.'}</div>
            <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Spindle power</div><div class="ncc-row-sub">Its rated power. Each pass is kept to what the spindle has at its speed (less below its top speed), so a big bit cuts shallower.${f?.powerLimited ? ' This one is held back by it.' : ''}</div></div><span style="display: flex; align-items: center; gap: 6px"><input class="ncc-input ncc-mono ncc-depth" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="Spindle power (kW)" data-spindle-kw value="${spindleKw()}"><span class="ncc-unit">kW</span></span></div>
            ${f ? `<div class="ncc-mono ncc-row-sub" style="line-height: 1.6">${esc(mainOp.tool.name)}<br>${esc(N.MATERIALS[S.job.material].name)}${f.rpm > 0 ? ` \u00b7 ${f.rpm.toLocaleString()} RPM` : ' \u00b7 no spindle'}<br>${S.units === 'in' ? `${n(f.feed, 1)} in/min` : `${f.feed.toLocaleString()} mm/min`} \u00b7 ${L(f.stepdown, S.units === 'in' ? 3 : 2)} per pass</div>` : ''}
          </div>
          <div class="ncc-card"><div class="ncc-label">Tools for this job</div>
            ${used.map((t) => `<div class="ncc-row"><span style="min-width: 0"><span class="ncc-mono" style="color: var(--color-accent)">T${N.toolNumber(t, S.numbering)}</span> ${esc(t.name)}</span><span class="ncc-slot ${inMagazine(t) ? '' : 'hand'}">${inMagazine(t) ? `Slot ${t.toolNumber}` : 'By hand'}</span></div>`).join('') || '<div class="ncc-row-sub">No operations switched on.</div>'}
            ${used.some((t) => !t.toolNumber) ? `<div class="ncc-row-sub">By hand: not in the magazine, so you\u2019ll be asked to load it.</div>` : ''}
          </div>
        </div>`;
    // Landscape: list | drawing over Finish + Tools. Portrait: the drawing
    // stays on top and only the list (Finish + Tools at its end) scrolls.
    return `<div class="ncc-plan">
        <div class="ncc-plan-list" data-keep-scroll="ops"><div class="ncc-card">${partSwitch()}</div>${vbitPickedCard()}<div class="ncc-ops">${rows}</div>${planHints(false)}<div class="ncc-plan-pair-in">${pair}</div></div>
        <div class="ncc-card ncc-viewcard ncc-plan-view"><div data-viewer></div></div>
        <div class="ncc-plan-pair">${pair}</div>
      </div>`;
  }

  // Step 3's view: every operation on the part in its color; the tapped one
  // stands out, the rest fade.
  function showOpsView() {
    const ops = (S.plan?.ops || []).filter((o) => o.enabled && o.kind !== 'face');
    const overlays = ops.flatMap((o) => {
      const dim = S.focusOp && S.focusOp !== o.id;
      if (o.kind === 'chamfer') return o.show.map((v) => ({ loops: v.loops, z: v.z + 0.05, color: OP_COLORS.chamfer, opacity: dim ? 0.2 : 1, top: v.z }));
      const loops = o.region || o.loops || (o.lines || []).map((l) => l.pts) || [];
      return { loops, z: o.kind === 'cutout' ? o.zTop + 0.05 : Math.max(o.zBottom, 0) + 0.05, color: OP_COLORS[o.kind], dashed: o.kind === 'cutout', open: o.kind === 'inlaycentre' || (o.kind === 'online' && o.lines.some((l) => !l.closed)), opacity: dim ? 0.2 : 1, top: o.zTop };
    });
    viewer.keepCamera = shownPart === S.part?.positions;
    viewer.showPart(S.part, overlays);
    shownPart = S.part?.positions;
    shownResult = null; shownZero = null;
    viewer.onFrame = null; viewer.onMarker = null; viewer.onPick = null;
  }

  // Chamfer the top edges (ncCAM's option), cut with a V-bit
  function chamferCard() {
    const c = S.job.chamfer, on = c?.size > 0;
    const size = on ? c.size : CHAMFER.size;
    const edges = c?.edges || 'all';
    const sub = !on ? 'Off: edges stay sharp.' : S.plan.ops.some((o) => o.kind === 'chamfer') ? 'A V-bit runs along each top edge the cuts made, after the cut-out.' : 'No edge can be chamfered: see the notes below.';
    return `<div class="ncc-card" style="margin-top: 10px">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Add Chamfer to top surfaces</div><div class="ncc-row-sub">${esc(sub)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${on}" aria-label="Add Chamfer to top surfaces" data-toggle="chamfer"></button></div>
        ${on ? `<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Width</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-chamfersize aria-label="Chamfer width (${S.units})" value="${fmt(size)}"></div>
        <div class="ncc-seg" role="group" aria-label="Which edges">${Object.entries({ all: 'All edges', outside: 'Outside', inside: 'Pockets & holes' }).map(([k, v]) => `<button type="button" class="${edges === k ? 'sel' : ''}" data-chamfer-edges="${k}">${v}</button>`).join('')}</div>` : ''}
      </div>`;
  }

  // The bits an op can take: every one of its kind in the Tool Library, in the magazine or not (one not in it is
  // loaded by hand). Surface is a pocket op but faces a flat, so it takes surfacing bits too.
  function toolChoices(o) {
    const kinds = o.role === 'line' ? ['vbit', 'chamfer', 'flat', 'pen', 'drag knife'] : o.kind === 'drill' ? ['drill'] : o.kind === 'face' || o.role === 'surface' ? ['surfacing', 'flat'] : o.kind === 'finish3d' ? ['ball', 'flat'] : o.kind === 'chamfer' || o.kind === 'vcarve' || o.role === 'vbit' ? ['vbit', 'chamfer'] : o.kind === 'thread' ? ['threadmill'] : ['online', 'cutout', 'inside'].includes(o.kind) ? ['flat', 'pen', 'drag knife'] : ['flat'];
    const list = S.tools.filter((t) => kinds.includes(t.kind) && !(t.kind === 'flat' && (t.diameter < 0.5 || /laser|pin\b/i.test(t.name))) && (o.angle == null || Math.abs(t.angle / 2 - o.angle) <= 1.5)).sort((a, b) => b.diameter - a.diameter);
    return list.some((t) => t.id === o.tool.id) ? list : [o.tool, ...list];
  }

  // ---------- step 4 ----------
  function stepPreview() {
    const r = S.result;
    const p = r?.plan;
    const used = p ? N.toolsUsed(p) : [];
    const changes = p ? p.ops.filter((o) => o.enabled).reduce((n, o, i, a) => n + (i > 0 && a[i - 1].tool.id !== o.tool.id ? 1 : 0), 0) : 0;
    return `
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div data-viewer></div>
        <div class="ncc-play" data-playbar>${playbar()}</div>
      </div>
      <div class="ncc-col ncc-side">
        <div class="ncc-card">${partSwitch()}</div>
        <div class="ncc-card ncc-stats">
          <div class="ncc-stat"><b class="ncc-mono">${p ? Math.max(1, Math.round(r.seconds / 60)) : '–'}<span> min</span></b><span>Run time</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${used.length || '–'}</b><span>Tools</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${p ? changes : '–'}</b><span>Tool changes</span></div>
        </div>
        ${p ? `<div class="ncc-card"><div class="ncc-label">Stock and zero</div>
          <div class="ncc-row-sub" style="margin: 0">Stock <span class="ncc-mono">${L(p.stock.width)} \u00d7 ${L(p.stock.depth)} \u00d7 ${L(p.stock.thickness)}</span> (X \u00d7 Y \u00d7 Z)</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">X Y zero: ${esc(zeroName(S.job.zero.xy))} of the stock${zeroShift()}</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">Z zero: ${S.job.inlayPart === 'surface' ? 'on the pocket board\u2019s surface' : S.job.zero.z === 'bed' ? 'on the bed' : 'on top of the stock'}</div>
        </div>` : ''}
        <div class="ncc-card ncc-fill"><div class="ncc-label">Checked</div>${checks()}</div>
        ${S.slow ? `<div class="ncc-hint">${ICONS.info}<span>${esc(S.slow)}</span></div>` : ''}
        <div class="ncc-card">
          <div class="ncc-mono ncc-row-sub" style="margin: 0">${esc(programName())}${r ? ` · ${(r.gcode.split('\n').length - 1).toLocaleString()} lines` : ''}</div>
          ${r ? `<div class="ncc-row-sub" style="margin: 0">${r.kept ? 'The program carries its drawing and settings: open the .nc file in inlays to change it later, on any computer.' : 'This drawing is too big for the program to carry, so the .nc file can\u2019t be opened in inlays again: keep the drawing.'}</div>` : ''}
        </div>
      </div>`;
  }

  const programName = (part = S.job.inlayPart) => `${(S.fileName || 'drawing').replace(/\.(dxf|svg|pdf|ai|text)$/i, '')} - ${part}.nc`;

  function checks() {
    const c = S.simChecks;
    if (!c) return `<div class="ncc-row-sub">${S.result ? 'Checking…' : 'Waiting for the toolpaths…'}<span class="ncc-elapsed" data-elapsed></span></div>`;
    return c.items.map((i) => `<div class="ncc-check"><span class="ncc-ck ${i.state}">${i.state === 'bad' ? ICONS.cross : i.state === 'info' ? '!' : ICONS.check}</span><span>${esc(i.text)}</span></div>`).join('');
  }

  // ---------- playback ----------
  const PLAY = { ops: [], runs: [], moves: null, opOf: null, cum: null, total: 0, t: 0, i: 1, playing: false, speed: 5, hm: null, stamps: [], colors: [], cursor: null, goal: null };

  function playbar() {
    if (!S.result) return '';
    const p = S.result.plan;
    const ops = p.ops.filter((o) => o.enabled && o.track);
    const total = PLAY.total || 1;
    // (drawn once before showPreview takes the new program up: what PLAY has until then is the last one's)
    const taken = shownResult === S.result, runs = taken ? PLAY.runs : [];
    const cur = ops[taken ? Math.max(0, PLAY.opIndexAt?.(PLAY.t) ?? 0) : 0];
    return `<button class="ncc-playbtn" type="button" data-act="play" aria-label="${PLAY.playing ? 'Pause' : 'Play'}">${PLAY.playing ? ICONS.pause : ICONS.play}</button>
      <div class="ncc-track">
        <div class="ncc-bar" data-scrub ${runs.length > 60 ? 'style="gap: 0"' : ''} role="slider" aria-label="Position in the program" aria-valuemin="0" aria-valuemax="${Math.round(total)}" aria-valuenow="${Math.round(PLAY.t)}">
          ${runs.map((r) => `<i style="width: ${(r.seconds / total) * 100}%; background: ${OP_COLORS[p.ops[r.oi].kind]}"></i>`).join('')}
          <b style="width: ${(PLAY.t / total) * 100}%"></b><em style="left: ${(PLAY.t / total) * 100}%"></em>
        </div>
        <div class="ncc-row" style="font-size: 12px; color: var(--color-text-secondary)"><span data-pb="step">${stepText(ops, cur)}</span><span class="ncc-mono" data-pb="clock">${clock(PLAY.t)} / ${clock(total)}</span></div>
      </div>
      <div class="ncc-seg" style="padding: 3px" role="group" aria-label="Speed">${[[1, 'Slow'], [5, 'Normal'], [25, 'Fast']].map(([v, l]) => `<button type="button" style="padding: 6px 8px" class="${PLAY.speed === v ? 'sel' : ''}" data-speed="${v}">${l}</button>`).join('')}</div>`;
  }

  function previewOverlay() {
    return `<div class="ncc-overlay tr">
      <button class="ncc-chip ${viewer.paths?.visible !== false && S.showPaths ? 'on' : ''}" type="button" data-act="paths">Toolpaths</button>
      <button class="ncc-chip ${S.showPart ? 'on' : ''}" type="button" data-act="ghost">Part</button>
    </div>`;
  }

  let shownResult = null;
  function showPreview() {
    if (shownResult === S.result) { syncOverlays(); return; }
    shownResult = S.result;
    shownPart = null; shownZero = null;
    viewer.onMarker = null; viewer.onPick = null;
    const p = S.result.plan;
    const ops = p.ops.filter((o) => o.enabled && o.track);
    // A coarser grid on a small computer: half the cutting to show
    let cell = N.HeightMap.cellFor(p.stock, smallHere() ? 380 * 380 : 520 * 520);
    // A chamfer a fraction of a millimetre wide is only a few cells across on
    // that grid and shows as ridges: ten cells across it, as far as 1400 x
    // 1400 cells (900 x 900 on a small computer)
    const ch = p.ops.find((o) => o.enabled !== false && o.kind === 'chamfer');
    if (ch && ch.size > 0) cell = Math.min(cell, Math.max(ch.size / (smallHere() ? 6 : 10), Math.max(p.stock.width, p.stock.depth) / (smallHere() ? 900 : 1400)));
    PLAY.ops = ops;
    PLAY.hm = N.edgeMap(new N.HeightMap(p.stock, cell));
    // A pen's ink and a drag knife's slit read against any stock: strong, dark marks
    PLAY.colors = p.ops.map((o) => { const c = new Color(o.tool.kind === 'pen' ? '#1d3fae' : o.tool.kind === 'drag knife' ? '#1a1410' : OP_COLORS[o.kind]); if (o.tool.kind === 'pen' || o.tool.kind === 'drag knife') c.ink = true; return c; });
    PLAY.stamps = p.ops.map((o) => N.toolStamp(o.tool, cell));
    // One list of moves with the time each one ends
    let n = 0;
    for (const o of ops) n += o.track.length / 4;
    PLAY.moves = new Float32Array(n * 4); PLAY.opOf = new Uint16Array(n); PLAY.cum = new Float64Array(n);
    let k = 0, t = 0, prev = null;
    const rapid = S.maxRapid || 5000;
    // In the order they run: a sign goes from operation to operation letter by letter (p.order: stretches of moves)
    PLAY.runs = (p.order || p.ops.map((o, i) => [i, 0, Infinity])).filter(([oi]) => ops.includes(p.ops[oi])).map(([oi, from, to]) => ({ oi, from, to, seconds: 0 }));
    for (const run of PLAY.runs) {
      const { oi } = run, o = p.ops[oi], t0 = t;
      for (let i = run.from * 4; i < Math.min(o.track.length, run.to * 4); i += 4, k++) {
        PLAY.moves.set(o.track.subarray(i, i + 4), k * 4);
        PLAY.opOf[k] = oi;
        if (prev) {
          const d = Math.hypot(o.track[i] - prev[0], o.track[i + 1] - prev[1], o.track[i + 2] - prev[2]);
          t += (d / (o.track[i + 3] > 0 ? o.track[i + 3] : rapid)) * 60;
        }
        prev = [o.track[i], o.track[i + 1], o.track[i + 2]];
        PLAY.cum[k] = t;
      }
      run.seconds = t - t0;
    }
    PLAY.total = t;
    PLAY.opIndexAt = (time) => { const i = Math.min(n - 1, lowerBound(PLAY.cum, time)); return ops.indexOf(p.ops[PLAY.opOf[i]]); };
    PLAY.t = 0; PLAY.i = 1; PLAY.cursor = null; PLAY.toolOp = -1; PLAY.snaps = []; PLAY.goal = null; PLAY.cutT = 0;
    viewer.showStock(PLAY.hm, STOCK_COLORS[p.job.material] || STOCK_COLORS.mdf, S.part);
    // Fit the stock and everywhere a cutting edge goes (a facing bit runs
    // well past a small part's edges), so the bit never fills the view
    {
      const hm = PLAY.hm, lo = [hm.x0, hm.y0, hm.bottom], hi = [hm.x0 + (hm.nx - 1) * hm.cell, hm.y0 + (hm.ny - 1) * hm.cell, hm.top];
      for (const o of ops) {
        const r = o.tool.diameter / 2;
        for (let i = 0; i < o.track.length; i += 4) {
          if (o.track[i + 3] === 0) continue;
          lo[0] = Math.min(lo[0], o.track[i] - r); hi[0] = Math.max(hi[0], o.track[i] + r);
          lo[1] = Math.min(lo[1], o.track[i + 1] - r); hi[1] = Math.max(hi[1], o.track[i + 1] + r);
        }
      }
      viewer.frame(lo, hi);
    }
    viewer.showPaths(ops);
    S.showPaths = S.showPaths ?? false;
    syncOverlays();
    placeTool(0);
    // Speed so the whole job plays in about 40 s at 20x
    // Slow is the machine's own pace, Normal 5x, Fast 25x; a long job is
    // sped up so Normal never takes more than 10 minutes
    PLAY.speed = [1, 5, 25].includes(prefs.playSpeed) ? prefs.playSpeed : 5;
    PLAY.rate = Math.max(1, PLAY.total / 600 / 5);
    viewer.onFrame = frame;
    runChecks(p);
    // Waits for Play: the uncut stock first
    PLAY.playing = false;
    updatePlaybar();
  }

  function syncOverlays() {
    if (viewer.paths) viewer.paths.visible = !!S.showPaths;
    if (viewer.partGhost) viewer.partGhost.visible = !!S.showPart;
  }

  function lowerBound(arr, v) {
    let lo = 0, hi = arr.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (arr[m] < v) lo = m + 1; else hi = m; }
    return lo;
  }

  const moveAt = (k) => ({ x: PLAY.moves[k * 4], y: PLAY.moves[k * 4 + 1], z: PLAY.moves[k * 4 + 2], r: PLAY.moves[k * 4 + 3] === 0 });

  // Cuts everything up to time t, or what fits before `deadline` (then the
  // rest on the next frames); returns the rows that changed and whether it
  // got to t.
  function advance(t, deadline = Infinity) {
    const hm = PLAY.hm, n = PLAY.cum.length;
    let j0 = Infinity, j1 = -1;
    const touch = (a, b, oi) => {
      const rad = (S.result.plan.ops[oi].tool.diameter / 2) / hm.cell + 3;
      const ja = Math.floor((Math.min(a.y, b.y) - hm.y0) / hm.cell - rad), jb = Math.ceil((Math.max(a.y, b.y) - hm.y0) / hm.cell + rad);
      j0 = Math.min(j0, Math.max(0, ja)); j1 = Math.max(j1, Math.min(hm.ny - 1, jb));
    };
    let count = 0;
    while (PLAY.i < n && PLAY.cum[PLAY.i] <= t) {
      if ((++count & 31) === 0 && performance.now() > deadline) { PLAY.cutT = PLAY.cum[PLAY.i - 1]; return [j0, j1, false]; }
      // The stock as it is at each operation's start and every tenth of the
      // program: going back replays only from the nearest (a sign changes operation for every letter: only the tenths)
      if (!PLAY.cursor && ((PLAY.runs.length <= PLAY.ops.length && PLAY.opOf[PLAY.i] !== PLAY.opOf[PLAY.i - 1]) || Math.floor((PLAY.cum[PLAY.i] / PLAY.total) * 10) > Math.floor((PLAY.cum[PLAY.i - 1] / PLAY.total) * 10))) snapshot();
      const a = PLAY.cursor || moveAt(PLAY.i - 1), b = moveAt(PLAY.i), oi = PLAY.opOf[PLAY.i];
      if (!b.r) { N.cutMoveExact(hm, S.result.plan.ops[oi].tool, a, b, oi); touch(a, b, oi); }
      PLAY.cursor = null;
      PLAY.i++;
    }
    // Part way along the next move
    if (PLAY.i < n && t > PLAY.cum[PLAY.i - 1]) {
      const a = PLAY.cursor || moveAt(PLAY.i - 1), b = moveAt(PLAY.i), oi = PLAY.opOf[PLAY.i];
      const t0 = PLAY.cum[PLAY.i - 1], f = (t - t0) / (PLAY.cum[PLAY.i] - t0 || 1);
      const start = moveAt(PLAY.i - 1);
      const m = { x: start.x + (b.x - start.x) * f, y: start.y + (b.y - start.y) * f, z: start.z + (b.z - start.z) * f };
      if (!b.r) { N.cutMoveExact(hm, S.result.plan.ops[oi].tool, a, m, oi); touch(a, m, oi); }
      PLAY.cursor = m;
    }
    PLAY.cutT = t;
    return [j0, j1, true];
  }

  function placeTool(t) {
    const n = PLAY.cum.length;
    if (!n) return;
    const i = Math.min(n - 1, lowerBound(PLAY.cum, t));
    const oi = PLAY.opOf[i];
    if (oi !== PLAY.toolOp) {
      const op = S.result.plan.ops[oi];
      viewer.setTool(op.tool, op.zTop - op.zBottom);
      PLAY.toolOp = oi;
    }
    // Where the tool is at t (the stock may still be catching up)
    const a = moveAt(Math.max(0, i - 1)), b = moveAt(i), t0 = i > 0 ? PLAY.cum[i - 1] : 0;
    const f = i > 0 ? Math.max(0, Math.min(1, (t - t0) / (PLAY.cum[i] - t0 || 1))) : 1;
    viewer.moveTool(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, a.z + (b.z - a.z) * f);
  }

  let lastFrame = 0, lastBar = 0, lastStock = 0;
  const dirty = [Infinity, -1];
  // ms of cutting a frame: little while dragging (it stays smooth), a lot
  // once let go (it catches up about as fast as cutting it all at once)
  const CUT_BUDGET = { drag: 12, catchUp: 250 };
  function frame(now) {
    const dt = lastFrame ? Math.min(0.1, (now - lastFrame) / 1000) : 0;
    lastFrame = now;
    if (!PLAY.cum) return;
    if (PLAY.playing) { PLAY.t = Math.min(PLAY.total, PLAY.t + dt * PLAY.speed * PLAY.rate); PLAY.goal = PLAY.t; }
    if (PLAY.goal == null) return;
    // The stock catches up a slice a frame, so the view never freezes
    const [j0, j1, done] = advance(PLAY.goal, performance.now() + (PLAY.dragging || PLAY.playing ? CUT_BUDGET.drag : CUT_BUDGET.catchUp));
    // Redrawing the stock costs as much as cutting: while catching up, a
    // few times a second; playing, every frame
    dirty[0] = Math.min(dirty[0], j0); dirty[1] = Math.max(dirty[1], j1);
    if (done || PLAY.playing || now - lastStock > 250) {
      viewer.refreshStock(dirty[0], dirty[1], PLAY.colors);
      dirty[0] = Infinity; dirty[1] = -1; lastStock = now;
    }
    if (done) PLAY.goal = null;
    if (!PLAY.playing) return;
    placeTool(PLAY.t);
    if (PLAY.t >= PLAY.total) { PLAY.playing = false; updatePlaybar(); }
    else if (now - lastBar > 200) { lastBar = now; updatePlaybar(); }
  }

  // The stock as it is when each operation starts, so going back only
  // replays from the nearest one
  const SNAP_KEYS = ['h', 'op', 'sx', 'sy', 'wx', 'wy', 'gap', 'deep'];
  function snapshot() {
    if (PLAY.snaps.some((sn) => sn.i === PLAY.i)) return;
    PLAY.snaps.push({ i: PLAY.i, data: SNAP_KEYS.map((k) => PLAY.hm[k].slice()) });
  }

  function seek(t) {
    t = Math.max(0, Math.min(PLAY.total, t));
    // Going back from where the stock is cut to: from the nearest snapshot
    if (t < (PLAY.cutT ?? 0)) {
      const sn = PLAY.snaps.filter((x) => PLAY.cum[x.i - 1] <= t).sort((a, b) => b.i - a.i)[0];
      if (sn) { SNAP_KEYS.forEach((k, q) => PLAY.hm[k].set(sn.data[q])); PLAY.i = sn.i; }
      else {
        PLAY.hm.h.fill(PLAY.hm.top); PLAY.hm.op.fill(0); PLAY.hm.sx.fill(0); PLAY.hm.sy.fill(0); PLAY.hm.wx.fill(0); PLAY.hm.wy.fill(0); PLAY.hm.gap.fill(Infinity); PLAY.hm.deep.fill(-Infinity);
        PLAY.i = 1;
      }
      PLAY.cursor = null;
      PLAY.cutT = PLAY.i > 1 ? PLAY.cum[PLAY.i - 1] : 0;
      viewer.refreshStock(0, PLAY.hm.ny - 1, PLAY.colors);
    }
    // The tool and the bar go there now; the stock follows a slice a frame
    PLAY.goal = t;
    PLAY.t = t;
    placeTool(t);
    updatePlaybar();
  }

  const stepText = (ops, cur) => (cur ? `Step ${ops.indexOf(cur) + 1} of ${ops.length} · ${esc(cur.label)} · T${N.toolNumber(cur.tool, S.numbering)}` : '');

  // Built once per program, then only the moving parts change: replacing
  // the buttons every frame lost clicks that pressed one copy and released
  // on the next.
  function updatePlaybar() {
    const bar = root.querySelector('[data-playbar]');
    if (!bar) return;
    if (bar._result !== S.result || bar._total !== PLAY.total || !bar.querySelector('[data-scrub]')) { bar.innerHTML = playbar(); bar._result = S.result; bar._total = PLAY.total; return; }
    const ops = S.result.plan.ops.filter((o) => o.enabled && o.track);
    const total = PLAY.total || 1, pct = `${(PLAY.t / total) * 100}%`;
    const cur = ops[Math.max(0, PLAY.opIndexAt?.(PLAY.t) ?? 0)];
    const scrub = bar.querySelector('[data-scrub]');
    scrub.querySelector('b').style.width = pct;
    scrub.querySelector('em').style.left = pct;
    scrub.setAttribute('aria-valuenow', String(Math.round(PLAY.t)));
    const set = (el, v) => { if (el && el.innerHTML !== v) el.innerHTML = v; };
    set(bar.querySelector('[data-pb="step"]'), stepText(ops, cur));
    set(bar.querySelector('[data-pb="clock"]'), `${clock(PLAY.t)} / ${clock(total)}`);
    const play = bar.querySelector('[data-act="play"]');
    const label = PLAY.playing ? 'Pause' : 'Play';
    if (play.getAttribute('aria-label') !== label) { play.setAttribute('aria-label', label); play.innerHTML = PLAY.playing ? ICONS.pause : ICONS.play; }
    for (const btn of bar.querySelectorAll('[data-speed]')) btn.classList.toggle('sel', +btn.dataset.speed === PLAY.speed);
  }

  // Operations that go below the stock's bottom, other than a cut-out or a sign cut through (which go there on purpose)
  const tooDeep = (p) => p.ops.filter((o) => o.enabled && o.kind !== 'cutout' && !o.through && o.zBottom < (p.stock.bottom ?? 0) - 1e-6);

  // What holds a program back (Load, and saving an inlay's others), each in words or ''
  const hitText = (p, hits) => (hits?.length ? `${hits.length} fast move${hits.length > 1 ? 's go' : ' goes'} into the material (${[...new Set(hits.map((c) => p.ops.find((o) => o.id === c.op)?.label))].join(', ')}).` : '');
  const travelText = (p) => (S.travel && (p.stock.width > S.travel.x || p.stock.depth > S.travel.y) ? `The stock is bigger than your machine’s travel (${n(S.travel.x)} × ${L(S.travel.y)}).` : '');
  const deepText = (p) => { const deep = tooDeep(p); return deep.length ? `${deep.map((o) => o.label).join(', ')} go${deep.length > 1 ? '' : 'es'} below the bottom of the ${L(p.stock.thickness)} board, into the spoilboard. Use thicker wood or a shallower depth.` : ''; };

  // The whole program cut once, up front, for the checks.
  function runChecks(p) {
    setTimeout(() => {
      if (S.result?.plan !== p) return;
      // Simulated in the engine's worker with the toolpaths, off this page
      const items = [], hit = hitText(p, S.result?.collisions), travel = travelText(p), deep = deepText(p);
      items.push(hit ? { state: 'bad', text: hit } : { state: 'ok', text: 'No fast moves through the material' });
      if (S.travel) items.push(travel ? { state: 'bad', text: travel } : { state: 'ok', text: 'The stock fits inside your machine’s travel' });
      const used = N.toolsUsed(p);
      items.push(used.every((t) => t.fluteLength)
        ? { state: 'ok', text: 'Every tool is long enough for its depth' }
        : { state: 'info', text: 'Some tools have no cutting length in the Tool Library, so their depth isn’t checked.' });
      // The plan's own problems (no tool, a glue gap past the depth, a board too thin): a program with one is not loaded
      for (const w of p.warnings.filter((x) => x.kind === 'notool')) items.push({ state: 'bad', text: w.text });
      // Below the board's bottom (the cut-out aside, which is meant to): the board is too thin for its cut
      if (deep) items.push({ state: 'bad', text: deep });
      if (p.ops.some((o) => o.through && o.enabled)) items.push({ state: 'ok', text: `The cut goes ${L(p.job.throughDepth ?? 0.3, S.units === 'in' ? 3 : 1)} into the spoilboard` });
      const cut = p.ops.find((o) => o.kind === 'cutout' && o.enabled);
      if (cut) items.push({ state: 'ok', text: `The cut-out goes ${L(p.job.throughDepth, S.units === 'in' ? 3 : 1)} into the spoilboard${p.job.tabs.enabled ? `, with ${p.job.tabs.count} tabs` : ''}` });
      if (p.warnings.some((w) => w.kind === 'undercut')) items.push({ state: 'info', text: 'Some features are on the other side. Cut this side, then turn the part over and make a program for that side. Pins (the Spoilboard Toolbox plugin can set them up) put it back in the same place.' });
      S.simChecks = { ok: !items.some((i) => i.state === 'bad'), items };
      render();
    }, 50);
  }

  // ---------- events ----------
  // The red warnings of a plan: what holds the next step back
  function badsOf(plan) { return (plan?.warnings || []).filter((x) => x.kind === 'notool'); }
  // A new angle asked for: the bit picked before no longer stands
  function askAngle(v) { S.job.inlay.angle = v; delete S.job.toolOverride.vbit; S.job.vbitAuto = true; return changed(); }
  // Bring the first red warning into sight
  function showBad() {
    const el = root.querySelector('.ncc-body .ncc-hint.bad');
    if (!el) return;
    el.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
    el.classList.remove('ncc-flash'); void el.offsetWidth; el.classList.add('ncc-flash');
  }

  // A tap on Next (or Back) while a typed number is still in its field: the field commits on the way (its change
  // event, before the click), the page is planned again and redrawn, and the tap lands on a button that is no
  // longer there. Remembered at pointerdown, and done once the plan is in; any other tap forgets it.
  root.addEventListener('pointerdown', (e) => { const g = e.target.closest?.('[data-go]'); S.goAfter = g ? +g.dataset.go : null; }, true);
  function goPending() {
    const n = S.goAfter;
    S.goAfter = null;
    if (n == null || S.error || S.planning || S.loading) return;
    if (S.step === 1 && n === 2) {
      if (badsOf(S.plan).length) return showBad();
      if (!S.plan?.ops.length) return;
    }
    if (n === 4 && !S.plan?.ops.some((o) => o.enabled)) return;
    go(n);
  }

  const go = (n) => {
    S.goAfter = null;
    if (n < 1 || n > 4 || n > S.maxStep + 1) return;
    if (n === 4 && S.step !== 4) { PLAY.playing = false; S.step = 4; S.maxStep = 4; render(); replan(true); return; }
    S.step = n; S.maxStep = Math.max(S.maxStep, n);
    if (n !== 4) PLAY.playing = false;
    render();
  };

  const changed = () => { S.openNotes = S.openNotes.filter((x) => !x.failed); S.maxStep = Math.min(S.maxStep, Math.max(S.step, 3)); S.result = null; replan(false); };

  // The section drawing, as QuickCut's previews: a click on a value goes to the setting it is typed in (an
  // enlarged drawing closes first); a click on a blank spot, or the corner button, enlarges it over the dialog
  // and back. Caught before the other click handlers.
  const setSectionBig = (big) => {
    S.sectionBig = big;
    root.querySelector('[data-section]')?.classList.toggle('ncc-section-big', big);
  };
  const settingFor = (field) => {
    if (field === 'angle') return root.querySelector('[data-inlay-angle].sel') || root.querySelector('[data-inlay-angle]');
    if (field === 'cutout') return root.querySelector('[data-inlay-cutout].sel') || root.querySelector('[data-inlay-cutout]');
    if (field.endsWith('.thickness')) return root.querySelector(`input[data-inlay="${field}"]`);
    if (field === 'depth' && byWidth(S.job.inlay)) return root.querySelector('input[data-inlay="maxDepth"]');
    return root.querySelector(`input[data-inlay="${field}"]`);
  };
  // A wider lip, as the plan suggests: a bigger end mill clears around the plug, faster
  root.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-lip]');
    if (!b) return;
    const v = parseFloat(b.dataset.lip);
    if (!(v > 0)) return;
    S.job.inlay.pad = v;
    changed();
  });
  root.addEventListener('click', (e) => {
    const sec = e.target.closest?.('[data-section]');
    if (!sec) return;
    e.stopPropagation();
    const dim = e.target.closest('[data-field]');
    if (dim) {
      const el = settingFor(dim.getAttribute('data-field'));
      if (!el) return;
      e.preventDefault();
      setSectionBig(false);
      el.focus();
      if (el.select) el.select();
      el.scrollIntoView?.({ block: 'nearest' });
      return;
    }
    setSectionBig(!S.sectionBig);
  }, true);
  // Esc closes the enlarged drawing, not the dialog: ncSender closes the dialog from a window keydown listener,
  // so this one runs first (capture) and stops it. Page-wide: it goes once this dialog is gone.
  const sectionEsc = (e) => {
    if (!root.isConnected) { window.removeEventListener('keydown', sectionEsc, true); return; }
    if (e.key === 'Escape' && S.sectionBig) { e.stopPropagation(); e.preventDefault(); setSectionBig(false); }
  };
  window.addEventListener('keydown', sectionEsc, true);

  root.addEventListener('click', (e) => {
    const rb = e.target.closest('[data-act="circles"]');
    if (rb) { S.circles = !S.circles; rb.setAttribute('aria-pressed', String(S.circles)); paintDrawing(); return savePrefs({ circles: S.circles }); }
    // A shape in the drawing: select it (shift: add or remove); the empty
    // drawing: clear
    const shape = e.target.closest('[data-shape]');
    if (shape || e.target.closest('[data-drawing]')) {
      const i = shape ? +shape.dataset.shape : null;
      if (i === null) S.sel = new Set();
      else if (e.shiftKey || e.metaKey || e.ctrlKey) { if (S.sel.has(i)) S.sel.delete(i); else S.sel.add(i); }
      else S.sel = S.sel.size === 1 && S.sel.has(i) ? new Set() : new Set([i]);
      return render();
    }
    const row = e.target.closest('[data-focus]');
    if (row && !e.target.closest('button, select')) { S.focusOp = S.focusOp === row.dataset.focus ? null : row.dataset.focus; render(); return; }
    const t = e.target.closest('button, [data-scrub]');
    if (!t || t.disabled) return;
    const d = t.dataset;
    if (d.go) return go(+d.go);
    if (d.stockT !== undefined) { if (S.stockT > 0) S.job.stock.thickness = S.stockT; return changed(); }
    if (d.material) { S.job.inlay[woodOf(S.job.inlayPart)].material = d.material; syncMaterial(); return changed(); }
    if (d.part) return d.part === S.job.inlayPart ? undefined : setPart(d.part);
    if (d.inlayCutout) { S.job.inlay.cutout = d.inlayCutout; return changed(); }
    if (d.inlayTwobits) { S.job.inlay.twoBits = d.inlayTwobits; return changed(); }
    if (d.inlayDepthby) { S.job.inlay.depthBy = d.inlayDepthby; return changed(); }
    if (d.inlayAngle) return askAngle(+d.inlayAngle);
    if (d.act === 'text-new') return openText();
    if (d.act === 'open-file') return root.querySelector('[data-file]')?.click();
    if (d.act === 'start' || d.act === 'text-close') { ++loadSeq; S.openedFrom = ''; S.openNotes = []; S.noFont = []; listPrograms(); ++textSeq; ++planSeq; S.planning = false; S.loading = ''; S.source = 'file'; S.text = null; S.textKey = null; S.job = null; S.a = null; S.raw = null; S.plan = null; S.part = null; S.result = null; S.simChecks = null; S.fileName = ''; S.bytes = null; S.partKey = null; S.error = ''; S.fromRecent = false; S.sel = new Set(); S.step = 1; S.maxStep = 1; return render(); }
    // Inlay | Sign: kept for next time; on the start screen (no job yet) only the choice changes
    if (d.make) {
      const m = d.make === 'sign' ? 'sign' : 'inlay';
      if (m !== S.make) { S.make = m; savePrefs({ make: m }); }
      if (!S.job) return render();
      return (m === 'sign') === isSign(S.job) ? render() : setPart(m === 'sign' ? 'sign' : 'pocket');
    }
    if (d.signCut) { S.job.inlay.sign.cut = d.signCut === 'endmill' ? 'endmill' : 'vbit'; return changed(); }
    if (d.signThrough !== undefined) { S.job.inlay.sign.through = !!d.signThrough; return changed(); }
    if (d.act === 'stencil') return textEd.setFont('allerta-stencil');
    if (d.act === 'show-bad') return showBad();
    if (d.act === 'wider' && widerNow()) { S.job.toolOverride = { ...S.job.toolOverride, vbit: S.wider.id }; delete S.job.vbitLoaded; S.job.inlay.angle = S.wider.angle; S.wider = null; return changed(); }
    if (d.act === 'vbit-auto') { delete S.job.toolOverride.vbit; S.job.vbitAuto = true; return changed(); }
    if (d.zero) { S.job.zero.xy = d.zero; return changed(); }
    if (d.z) { S.job.zero.z = d.z; savePrefs({ zeroZ: d.z }); return changed(); }
    if (d.finish) { S.job.finish = d.finish; return changed(); }
    if (d.toggle === 'fit') {
      const st = S.plan?.stock;
      S.job.stock.fit = !S.job.stock.fit;
      if (!S.job.stock.fit && st) Object.assign(S.job.stock, { width: st.width, depth: st.depth, thickness: st.thickness });
      return changed();
    }
    if (d.orient) {
      const o = S.orient;
      if (d.orient === 'turn') o.turn = (o.turn + 1) % 4; else o[d.orient] = !o[d.orient];
      return rescale(S.scale);
    }
    if (d.scale === 'reset') return rescale(1);
    if (d.scale === 'inch') return rescale(N.units.INCH);
    if (d.act === 'unselect') { S.sel = new Set(); return render(); }
    if (d.act === 'group-reset') { const g = S.groups.find((x) => x.key === d.group); if (g) for (const i of g.idx) delete S.job.shapes[i]; return changed(); }
    if (d.act === 'sel-reset') { for (const i of S.sel) delete S.job.shapes[i]; return changed(); }
    if (d.toggle === 'tabs') { S.job.tabs.enabled = !S.job.tabs.enabled; return changed(); }
    if (d.toggle === 'chamfer') {
      const c = S.job.chamfer || {};
      S.job.chamfer = c.size > 0 ? { ...c, last: c.size, size: 0 } : { edges: 'all', ...c, size: c.last || CHAMFER.size };
      return changed();
    }
    if (d.chamferEdges) { S.job.chamfer.edges = d.chamferEdges; return changed(); }
    if (d.op) { S.job.disabled[d.op] = !S.job.disabled[d.op]; return changed(); }
    if (d.speed) { PLAY.speed = +d.speed; savePrefs({ playSpeed: PLAY.speed }); return updatePlaybar(); }
    if (d.act === 'play') {
      if (PLAY.t >= PLAY.total) seek(0);
      PLAY.playing = !PLAY.playing; lastFrame = 0;
      return updatePlaybar();
    }
    if (d.act === 'paths') { S.showPaths = !S.showPaths; syncOverlays(); t.classList.toggle('on', S.showPaths); return; }
    if (d.act === 'ghost') { S.showPart = !S.showPart; syncOverlays(); t.classList.toggle('on', S.showPart); return; }
    if (d.act === 'close') return close();
    if (d.recentOpen) return openRecent(d.recentOpen);
    if (d.forget) return store.forget(d.forget, S.recent).then((l) => { S.recent = l; render(); });
    if (d.act === 'load') return loadProgram();
  });

  // Scrubbing the bar
  root.addEventListener('pointerdown', (e) => {
    const bar = e.target.closest('[data-scrub]');
    if (!bar || !PLAY.cum) return;
    const was = PLAY.playing;
    PLAY.playing = false;
    PLAY.dragging = true;
    // The bar is redrawn on every seek, so measure the one on screen now;
    // at most one seek per frame while dragging
    const at = (x) => { const r = root.querySelector('[data-scrub]').getBoundingClientRect(); if (r.width > 0) seek(((x - r.left) / r.width) * PLAY.total); };
    at(e.clientX);
    let pending = null;
    const move = (ev) => {
      if (pending === null) requestAnimationFrame(() => { const x = pending; pending = null; at(x); });
      pending = ev.clientX;
    };
    const up = () => { PLAY.dragging = false; window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); PLAY.playing = was && PLAY.t < PLAY.total; lastFrame = 0; updatePlaybar(); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  });

  // The section drawing follows what is typed, field by field, without waiting for Enter
  root.addEventListener('input', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement) || !t.dataset.inlay) return;
    const slot = root.querySelector('[data-section]');
    if (!slot) return;
    const draft = JSON.parse(JSON.stringify(S.job.inlay));
    root.querySelectorAll('input[data-inlay]').forEach((el) => {
      const v = textToMm(el.value, imperial());
      if (v == null || !Number.isFinite(v) || v < 0) return;
      const [k1, k2] = el.dataset.inlay.split('.');
      if (k2) draft[k1][k2] = v; else draft[k1] = v;
    });
    (slot.querySelector('[data-section-svg]') || slot).innerHTML = renderSection(sectionOf(draft), sectionK(draft), L);
  });

  // The caret stays in the text (as the text tools)
  root.addEventListener('mousedown', (e) => { if (e.target.closest('.ncc-circles')) e.preventDefault(); });

  root.addEventListener('change', (e) => {
    if (e.target.matches('[data-savefm]')) {
      S.saveToFm = e.target.checked;
      // Not kept: on for this program only, and said so
      savePrefs({ saveToFileManager: S.saveToFm }).then((ok) => ok || flash('Couldn’t remember Save to File Manager for next time.'));
      return;
    }
    const t = e.target;
    // A unit field commits each value once: Enter commits it, then the
    // browser's own change event can follow before the dialog redraws
    if (t.matches('input[data-unit]')) {
      if (t.dataset.done === t.value) return;
      t.dataset.done = t.defaultValue = t.value;
    }
    if (t.matches('[data-file]')) { const f = t.files[0]; t.value = ''; return openFile(f); } // cleared, so the same file picked again still fires
    if (t.matches('[data-recent]')) return t.value && openRecent(t.value);
    if (t.matches('[data-program]')) return t.value && openFromManager(t.value);
    // A V-bit's flat tip (blank or 0: a perfect point): the tool's own, for every drawing
    if (t.dataset.inlayAnglePick !== undefined) return askAngle(+t.value);
    if (t.dataset.tip !== undefined) {
      const bit = S.tools.find((x) => String(x.id) === t.dataset.tip), v = t.value.trim() ? textToMm(t.value, imperial()) : 0;
      if (!bit || v == null || !Number.isFinite(v) || v < 0) return render();
      const tips = { ...prefs.tips };
      if (v > 0) tips[bit.id] = Math.min(v, bit.diameter / 2); else delete tips[bit.id];
      prefs = { ...prefs, tips }; applyTips();
      savePrefs({ tips }).then((ok) => ok || flash('Couldn\u2019t remember the tip width for next time.'));
      return changed();
    }
    // Typed or stepped: the number of tabs, a tab's size, the chamfer's width
    if (t.dataset.tabcount !== undefined) {
      const v = Math.round(parseFloat(t.value.replace(',', '.')));
      if (!Number.isFinite(v)) return render();
      S.job.tabs.count = Math.max(1, Math.min(12, v));
      rememberTab('count');
      return changed();
    }
    if ((t.dataset.inlay === 'maxDepth' || t.dataset.inlay === 'pad' || t.dataset.inlay === 'standing') && !t.value.trim()) { S.job.inlay[t.dataset.inlay] = null; return changed(); } // blank: the plan's own
    if (t.dataset.inlay === 'sign.maxDepth' && !t.value.trim()) { S.job.inlay.sign.maxDepth = null; return changed(); }
    // Text: the offsets from X0 Y0 (any sign), and the spacing and angle (the letters are set out again)
    if (t.dataset.zeroOff) {
      const v = textToMm(t.value, imperial());
      if (v == null || !Number.isFinite(v)) return render();
      S.job.zero[t.dataset.zeroOff] = v;
      return changed();
    }
    if (t.dataset.txtOpt) {
      const v = parseFloat(t.value.replace(',', '.'));
      if (!Number.isFinite(v) || !S.text) return render();
      const k = t.dataset.txtOpt;
      S.text[k] = k === 'lineSpacing' ? Math.max(0.5, Math.min(4, v)) : k === 'letterSpacing' ? Math.max(-30, Math.min(200, v)) : v;
      return buildText();
    }
    if (t.dataset.inlay) {
      const v = textToMm(t.value, imperial()), [k1, k2] = t.dataset.inlay.split('.');
      if (v != null && Number.isFinite(v) && v >= (k1 === 'gap' || k1 === 'extra' || k1 === 'pad' ? 0 : 0.01)) { if (k2) S.job.inlay[k1][k2] = v; else S.job.inlay[k1] = v; }
      syncMaterial();
      return changed();
    }
    if (t.dataset.spindleKw !== undefined) {
      const v = parseFloat(t.value.replace(',', '.'));
      if (!(v > 0 && v <= 50)) return render();
      S.limits = { ...S.limits, spindleKw: v };
      savePrefs({ spindleKw: v });
      return changed();
    }
    if (t.dataset.inlayMat) { S.job.inlay[t.dataset.inlayMat].material = t.value; syncMaterial(); return changed(); }
    if (t.dataset.tabsize) {
      const v = mmOf(t), k = tab();
      if (!v) return render();
      S.job.tabs[t.dataset.tabsize] = Math.max(k.min, Math.min(k.max, Math.round(v / k.grid) * k.grid));
      rememberTab(t.dataset.tabsize);
      return changed();
    }
    if (t.dataset.chamfersize !== undefined) {
      const v = mmOf(t), c = S.job.chamfer;
      if (!v) return render();
      c.size = Math.max(CHAMFER.min, Math.min(CHAMFER.max, v)); c.last = c.size;
      return changed();
    }
    if (t.dataset.tool) { S.job.toolOverride[t.dataset.tool] = +t.value || t.value; if (t.dataset.tool === 'vbit') delete S.job.vbitLoaded; return changed(); }
    if (t.dataset.size) {
      const k = +t.dataset.size, v = mmOf(t);
      if (!(v && S.a?.size[k] > 0)) return render();
      const f = v / S.a.size[k];
      if (Math.abs(f - 1) < 1e-9) return render();
      return rescale(S.scale * f);
    }
    // The stock's thickness (step 1 and Stock & Zero)
    if (t.matches('[data-thick]')) {
      const v = mmOf(t);
      if (v) S.job.stock.thickness = v;
      return changed();
    }
    // A cut or depth for a group (its key) or the selection ('sel')
    const k = t.dataset.cut ?? t.dataset.through ?? t.dataset.depth;
    if (k !== undefined) {
      const targets = k === 'sel' ? [...S.sel].map((i) => (S.job.shapes[i] ||= {})) : [(S.job.groups[k] ||= {})];
      if (k === 'sel') {
        // Each selected shape starts from what it has now
        const gOf = N.groupOf(S.groups);
        [...S.sel].forEach((i, q) => { const c = N.choiceFor(S.a, { ...S.job, shapes: {} }, i, gOf); if (targets[q].cut === undefined) Object.assign(targets[q], { cut: c.cut, depth: c.depth }); });
      } else {
        const g = S.groups.find((x) => x.key === k), c = N.choiceFor(S.a, { ...S.job, groups: {}, shapes: {} }, g.idx[0], null);
        if (targets[0].cut === undefined) Object.assign(targets[0], { cut: c.cut, depth: c.depth });
      }
      for (const o of targets) {
        if (t.dataset.cut !== undefined) {
          o.cut = t.value;
          // Through for the profiles; a depth for clearing and lines
          o.depth = t.value === 'pocket' || t.value === 'online' || t.value === 'vcarve' ? (o.depth ?? S.job.depths[t.value]) : (t.value === 'off' ? o.depth : null);
        } else if (t.dataset.through !== undefined) o.depth = t.checked ? null : Math.max(0.1, Math.min(S.job.depths[o.cut] || S.job.depths.pocket, (S.job.stock.thickness || 6) - 0.5));
        else {
          const v = mmOf(t);
          if (v) o.depth = v;
        }
      }
      return changed();
    }
    if (t.dataset.stock) {
      const v = mmOf(t);
      if (v) S.job.stock[t.dataset.stock] = v;
      return changed();
    }
  });

  // Unit fields: typed units become the machine's on leaving or Enter, and
  // arrow keys step. A stepped value commits on leaving or Enter (the
  // browser's change event only follows typing). A change that was already
  // committed redrew the dialog, so its old field isn't here any more.
  wireUnitFields(root, { imperial });
  const commitUnit = (t) => { if (t?.isConnected && t.matches('input[data-unit]') && t.value !== t.defaultValue) t.dispatchEvent(new Event('change', { bubbles: true })); };
  root.addEventListener('focusout', (e) => commitUnit(e.target));
  root.addEventListener('keydown', (e) => { if (e.key === 'Enter') commitUnit(e.target); });

  // A drawing dropped anywhere on the dialog opens, also over one that is open (an edited file replaces it); the
  // browser would otherwise open the dropped file in the page
  const hasFiles = (e) => Array.from(e.dataTransfer?.types || []).includes('Files');
  root.addEventListener('dragover', (e) => { if (!hasFiles(e)) return; e.preventDefault(); root.querySelector('[data-drop]')?.classList.add('over'); });
  root.addEventListener('dragleave', (e) => { const z = e.target.closest('[data-drop]'); if (z) z.classList.remove('over'); });
  root.addEventListener('drop', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    if (S.saving) return;
    root.querySelector('[data-drop]')?.classList.remove('over');
    openFile(e.dataTransfer.files[0]);
  });

  function flash(text) {
    S.toast = text; render();
    setTimeout(() => { if (S.toast === text) { S.toast = ''; render(); } }, 2600);
  }

  // While a program loads and saves, only Close works: what is saved is what was on show when Load was pressed
  const LOCKED = '.ncc-body, .ncc-crumbs, .ncc-start-over, .ncc-back';
  const lock = () => { for (const e of root.querySelectorAll(LOCKED)) e.inert = !!S.saving; };
  function showSaving(label) {
    S.saving = label;
    const foot = root.querySelector('.ncc-foot');
    if (foot) foot.innerHTML = footer();
    lock();
  }

  // Loads the program; with Save to File Manager ticked, also saves it, and an inlay's other two with it (as
  // QuickCut: the save is done before the dialog closes, or it would be abandoned)
  async function loadProgram() {
    if (S.saving || !S.result) return;
    const sign = isSign(S.job), now = S.job.inlayPart, r = S.result, name = programName();
    // All of it taken now: closing the dialog lets the saving finish, whatever is opened after it
    const jobs = !S.saveToFm ? [] : [{ part: now, name, r }];
    if (jobs.length && !sign) for (const part of ['pocket', 'plug', 'surface']) if (part !== now) jobs.push({ part, name: programName(part), ask: structuredClone(planFor(part)) });
    const shapes = jobs.length > 1 ? structuredClone(S.shapes) : null;
    showSaving('Loading\u2026');
    try {
      const res = await api.post('/api/gcode-files/load-temp', { filename: name, content: r.gcode });
      if (!res.ok) throw new Error(`ncSender said ${res.status}`);
    } catch (e) {
      S.saving = '';
      return flash(`Couldn’t load the program: ${e.message}`);
    }
    if (jobs.length) {
      // After any other save still going (this dialog closed during it, and opened again): both would pick one name
      const before = window.__nciSaving || Promise.resolve();
      const all = before.then(() => saveAll(jobs, shapes, sign));
      window.__nciSaving = all.catch(() => {});
      const failed = await all;
      if (failed.length) alert(`The program was loaded, but not everything was saved to File Manager.\n\n${failed.join('\n')}`);
    }
    if (root.isConnected) close();
  }

  // What the engine needs to make a part's program, as it is now
  const planFor = (part) => ({
    tools: S.tools, job: jobFor(part), limits: S.limits, paths: true,
    gcodeOptions: { name: headName(part), project: projectOf(), numbering: S.numbering, safeZHeightMm: S.safeZ, safeZCommand: S.safeZCommand },
    timing: { maxRapid: S.maxRapid || 5000 },
  });

  // Each program made and saved; what went wrong, in words. An inlay's others are made in a worker of their own, with
  // the drawing as it was.
  async function saveAll(jobs, shapes, sign) {
    const failed = [];
    let maker = null;
    try {
      for (const { part, name, r, ask } of jobs) {
        showSaving(sign ? 'Saving\u2026' : `Saving the ${part}\u2026`);
        try {
          let made = r;
          if (!made) {
            if (!maker) { maker = (await engine.side?.()) || engine; await maker('load', { shapes }); }
            made = await maker('plan', ask);
            const p = made.plan, why = [hitText(p, made.collisions), travelText(p), ...p.warnings.filter((w) => w.kind === 'notool').map((w) => w.text), deepText(p)].filter(Boolean);
            if (why.length) throw new Error(why.join(' '));
            if (!p.ops.some((o) => o.enabled)) continue; // (all of it switched off: no program)
          }
          await saveProgram(name, made.gcode);
        } catch (e) { failed.push(sign ? e.message || String(e) : `The ${part}: ${e.message || e}`); }
      }
    } finally { if (maker && maker !== engine) maker.worker?.terminate(); }
    return failed;
  }

  // Under the first free name; not again when its newest copy is the same program (loaded twice, or an inlay's
  // three programs loaded one after the other)
  async function saveProgram(name, gcode) {
    const { path, newest } = await freePath(name);
    if (newest) {
      const old = await api.get(`/api/gcode-files/file?path=${encodeURIComponent(newest)}`).catch(() => null);
      if (old?.content === gcode) return;
    }
    const saved = await api.post('/api/gcode-files/file/save', { path, content: gcode });
    if (!saved.ok) throw new Error(`save failed (${saved.status})`);
  }

  // The first name not taken in File Manager's inlays folder, from one
  // listing (asking for each name logged a 404 for every free one), and the newest copy under this name
  async function freePath(name) {
    const stem = name.replace(/\.nc$/, ''), taken = new Map(); // (in lower case: some computers' folders take Oak and OAK for one name)
    const walk = (list) => { for (const e of list || []) { if (e.type === 'folder') walk(e.children); else taken.set(e.path.toLowerCase(), e); } };
    walk((await api.get('/api/gcode-files'))?.tree);
    const at = (e) => Date.parse(e.uploadedAt) || 0;
    let newest = null, free = null;
    for (let n = 1; n < 1000; n++) {
      const path = `inlays/${n < 2 ? name : `${stem} (${n}).nc`}`, e = taken.get(path.toLowerCase());
      if (!e) free ||= path;
      else if (!newest || at(e) >= at(newest)) newest = e;
    }
    if (!free) throw new Error('too many saved copies');
    return { path: free, newest: newest?.path || null };
  }

  function close() {
    PLAY.playing = false;
    window.postMessage({ type: 'close-plugin-dialog' }, '*');
  }

  render();
  // For the headless checks in dev/
  window.__ncinlay = { S, PLAY, viewer, seek: (t) => seek(t) };
}

function circle(c, n = 48) {
  return Array.from({ length: n }, (_, i) => [c.x + (c.d / 2) * Math.cos((i / n) * 2 * Math.PI), c.y + (c.d / 2) * Math.sin((i / n) * 2 * Math.PI)]);
}
