import test from 'node:test';
import assert from 'node:assert/strict';
import { sectionGeometry } from '../src/core/section.js';
import { renderSection } from '../src/ui/section.js';
import { INLAY_DEFAULTS } from '../src/core/inlay.js';

const k60 = Math.tan(Math.PI / 6);
const L = (v) => `${Math.round(v * 100) / 100} mm`;
const inch = (v) => `${Math.round((v / 25.4) * 1000) / 1000} in`;
// The earlier defaults (glue gap 0.2, extra 1, 6 mm boards) keep these numbers; the new ones are checked below
const OLD = { gap: 0.2, extra: 1, pocket: { thickness: 6 }, plug: { thickness: 6 } };
const settings = (over = {}) => ({ ...INLAY_DEFAULTS, ...OLD, ...over, pocket: { ...INLAY_DEFAULTS.pocket, ...OLD.pocket, ...over.pocket }, plug: { ...INLAY_DEFAULTS.plug, ...OLD.plug, ...over.plug } });

test('section: the defaults give the plug 2.8 mm of wall, 1 mm of foot, 2.2 mm of backing', () => {
  const g = sectionGeometry(settings(), k60);
  assert.ok(Math.abs(g.db - 2.8) < 1e-9 && Math.abs(g.dm - 3.8) < 1e-9 && Math.abs(g.backing - 2.2) < 1e-9);
  assert.ok(Math.abs(g.W0 - (2 * 3 * k60 + 6)) < 1e-9, 'a 6 mm floor in the pocket');
  assert.deepEqual(g.issues, []);
});

test('section: the plug touches the pocket wall: its face corners are on the wall line', () => {
  for (const over of [{}, { depth: 5, gap: 0.4 }, { angle: 90, depth: 2 }]) {
    const k = over.angle === 90 ? 1 : k60;
    const g = sectionGeometry(settings(over), k);
    const [face] = g.plug;                  // the plug's face corner, left
    assert.ok(Math.abs(face[0] - face[1] * k) < 1e-9, 'x = depth * k on the left wall');
    assert.ok(Math.abs(face[1] - (g.d - g.g)) < 1e-9, 'the face sits g above the floor');
    // The pocket board's wall runs from the surface corner (0, 0) to the floor corner (d k, d)
    const floor = g.board[2];
    assert.ok(Math.abs(floor[0] - g.d * k) < 1e-9 && Math.abs(floor[1] - g.d) < 1e-9);
  }
});

test('section: the extra height, the lip and the backing stand above the surface', () => {
  const g = sectionGeometry(settings({ extra: 1.5, pad: 4, plug: { thickness: 8 } }), k60);
  const top = Math.min(...g.plug.map((p) => p[1]));
  assert.ok(Math.abs(top - -(1.5 + (8 - (2.8 + 1.5)))) < 1e-9, 'slab top = -(extra + backing)');
  const xs = g.plug.map((p) => p[0]);
  assert.ok(Math.abs(Math.min(...xs) - -4) < 1e-9 && Math.abs(Math.max(...xs) - (g.W0 + 4)) < 1e-9, 'the lip each side');
});

test('section: odd settings are held to something drawable, and the issues say so', () => {
  const g = sectionGeometry(settings({ gap: 9 }), k60);
  assert.ok(g.g < g.d, 'the gap stays under the depth');
  assert.ok(sectionGeometry(settings({ depth: 7, pocket: { thickness: 6 } }), k60).issues.includes('pocket'));
  assert.ok(sectionGeometry(settings({ plug: { thickness: 4 } }), k60).issues.includes('backing'));
  assert.doesNotThrow(() => sectionGeometry({ depth: NaN, pocket: {}, plug: {} }, k60), 'unparsed text while typing');
});

test('section drawing: labels carry the settings in the user\'s units, and follow them', () => {
  const a = renderSection(settings(), k60, L), b = renderSection(settings({ depth: 4, extra: 2, pad: 3 }), k60, L);
  for (const t of ['3 mm deep', '1 mm surface', '0.2 mm glue gap', '6 mm lip', '60° V', 'plug depth 2.8 mm']) assert.ok(a.includes(t), t);
  for (const t of ['4 mm deep', '2 mm surface', '3 mm lip']) assert.ok(b.includes(t), t);
  assert.ok(renderSection(settings(), k60, inch).includes('0.118 in deep'));
  assert.ok(renderSection(settings({ angle: 90 }), 1, L).includes('90° V'));
});

test('section drawing: the cut-out and tabs show; a lip of 0 and no extra drop their dimensions', () => {
  assert.ok(!renderSection(settings(), k60, L).includes('ncc-fig-tab'));
  const tabs = renderSection(settings({ cutout: 'tabs' }), k60, L);
  assert.ok(tabs.includes('ncc-fig-path') && tabs.includes('ncc-fig-tab') && tabs.includes('with tabs'));
  const free = renderSection(settings({ cutout: 'free' }), k60, L);
  assert.ok(free.includes('ncc-fig-path') && !free.includes('ncc-fig-tab'));
  const pills = (svg) => [...svg.matchAll(/pill-text">([^<]*)</g)].map((m) => m[1]);
  assert.ok(pills(renderSection(settings(), k60, L)).some((t) => /lip/.test(t)) && pills(renderSection(settings(), k60, L)).some((t) => /surface/.test(t)));
  const bare = pills(renderSection(settings({ pad: 0, extra: 0 }), k60, L));
  assert.ok(!bare.some((t) => /lip|surface/.test(t)), bare.join(' | '));
});

test('section drawing: each board looks like its material; the same material goes darker for the plug', () => {
  const tops = (svg) => [...svg.matchAll(/<stop offset="0" stop-color="(#[0-9a-f]{6})"/g)].map((m) => m[1]);
  const mixed = tops(renderSection(settings({ pocket: { material: 'softwood' }, plug: { material: 'hardwood' } }), k60, L));
  assert.deepEqual(mixed, ['#f4e3b8', '#c99a6b'], 'softwood board, hardwood plug, each as its own look');
  const same = tops(renderSection(settings({ pocket: { material: 'hardwood' }, plug: { material: 'hardwood' } }), k60, L));
  assert.equal(same[0], '#c99a6b');
  assert.notEqual(same[1], same[0], 'the plug in the same wood is darker, so the two read apart');
  // Plastic looks like plastic and has no grain
  assert.ok(!renderSection(settings({ pocket: { material: 'acrylic' }, plug: { material: 'acrylic' } }), k60, L).includes('clip-path'));
  assert.ok(renderSection(settings({ pocket: { material: 'hardwood' } }), k60, L).includes('clip-path'), 'wood has grain');
});

test('defaults follow the Cutting It Close guide: glue gap 0.02", surface gap 0.1", a 0.6" plug board', () => {
  assert.ok(Math.abs(INLAY_DEFAULTS.gap - 0.5) < 0.05 && Math.abs(INLAY_DEFAULTS.extra - 2.5) < 0.05);
  assert.ok(Math.abs(INLAY_DEFAULTS.plug.thickness - 15) < 0.5 && INLAY_DEFAULTS.pocket.thickness > 15);
  const g = sectionGeometry(INLAY_DEFAULTS, k60);
  assert.ok(Math.abs(g.db - 2.5) < 1e-9, 'plug depth = pocket depth less the glue gap');
  assert.ok(g.backing > 9, 'the plug board leaves plenty behind the lip');
  assert.deepEqual(g.issues, [], 'no warning with the defaults');
});

test('section: cut out, the plug has no lip (its side is the V-bit\'s path); not cut out, the lip stays', () => {
  const lipOf = (c) => { const g = sectionGeometry(settings({ pad: 6, cutout: c }), k60); const xs = g.plug.map((p) => p[0]); return [Math.min(...xs), Math.max(...xs) - g.W0]; };
  assert.deepEqual(lipOf('off').map((v) => Math.round(Math.abs(v))), [6, 6]);
  assert.deepEqual(lipOf('free').map((v) => Math.round(Math.abs(v) * 1000) / 1000), [0, 0]);
  assert.deepEqual(lipOf('tabs').map((v) => Math.round(Math.abs(v) * 1000) / 1000), [0, 0]);
  const pills = (svg) => [...svg.matchAll(/pill-text">([^<]*)</g)].map((m) => m[1]);
  assert.ok(pills(renderSection(settings({ cutout: 'off' }), k60, L)).some((t) => /lip/.test(t)));
  assert.ok(!pills(renderSection(settings({ cutout: 'free' }), k60, L)).some((t) => /lip/.test(t)), 'no lip pill when cut out');
});
