// node dev/make-fixtures.mjs -> tests/fixtures/ornament.dxf, badge.svg
import { writeFileSync, mkdirSync } from 'node:fs';
import { ornament, dxf, lwpoly } from '../tests/dxf.js';
mkdirSync('tests/fixtures', { recursive: true });
writeFileSync('tests/fixtures/ornament.dxf', ornament());
writeFileSync('tests/fixtures/badge.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="80mm" height="50mm" viewBox="0 0 80 50">
  <style>.cut { fill: none; stroke: #ff0000; stroke-width: .2 } .eng { fill: #000; stroke: none }</style>
  <rect class="cut" x="1" y="1" width="78" height="48" rx="6"/>
  <circle class="cut" cx="8" cy="8" r="2"/>
  <path class="eng" d="M14 36 L24 16 L34 36 Z M38 36 L48 16 L58 36 Z"/>
  <path d="M10 42 C25 38 55 46 70 42" fill="none" stroke="#0000ff" stroke-width=".3"/>
  <g transform="translate(62 14) rotate(45)"><rect class="eng" x="-4" y="-4" width="8" height="8"/></g>
  <text x="40" y="12" font-size="5">TEXT</text>
</svg>
`);
// Two block letters, E and L, 40 mm tall with 8 mm strokes: an inlay to try
const E = [[0, 0], [26, 0], [26, 8], [8, 8], [8, 18], [22, 18], [22, 24], [8, 24], [8, 32], [26, 32], [26, 40], [0, 40]];
const Lt = [[34, 0], [60, 0], [60, 8], [42, 8], [42, 40], [34, 40]];
writeFileSync('tests/fixtures/el.dxf', dxf({ entities: [lwpoly('LETTERS', E, true), lwpoly('LETTERS', Lt, true)] }));
console.log('fixtures written');
