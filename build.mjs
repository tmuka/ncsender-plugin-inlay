// Bundles src/ into lib/ncinlay.js and copies pdf.js (loaded only for PDF/AI).
// node build.mjs
import { build } from 'esbuild';
import { copyFileSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

mkdirSync('lib', { recursive: true });
const tag = `${JSON.parse(readFileSync('manifest.json', 'utf8')).version}-${Date.now().toString(36)}`;
await build({
  entryPoints: ['src/index.js'],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['chrome110'],
  minify: true,
  legalComments: 'eof',
  external: ['fs', 'path', 'crypto', 'url', 'ws'],
  define: { __BUILD__: JSON.stringify(tag) },
  outfile: 'lib/ncinlay.js',
});
const pdf = 'node_modules/pdfjs-dist';
copyFileSync(`${pdf}/build/pdf.min.mjs`, 'lib/pdf.min.mjs');
copyFileSync(`${pdf}/build/pdf.worker.min.mjs`, 'lib/pdf.worker.min.mjs');
copyFileSync(`${pdf}/LICENSE`, 'lib/LICENSE-pdfjs.txt');
// Text: Quill (the editor) and opentype.js (fonts), loaded only when Text is opened; the same builds QuickLaser
// ships. The fonts themselves are in fonts/, each with its license.
copyFileSync('node_modules/quill/dist/quill.js', 'lib/quill.js');
copyFileSync('node_modules/quill/dist/quill.js.LICENSE.txt', 'lib/quill.js.LICENSE.txt');
copyFileSync('node_modules/quill/dist/quill.core.css', 'lib/quill.core.css');
copyFileSync('node_modules/quill/LICENSE', 'lib/LICENSE-quill.txt');
copyFileSync('node_modules/opentype.js/dist/opentype.min.js', 'lib/opentype.min.js');
copyFileSync('node_modules/opentype.js/LICENSE', 'lib/LICENSE-opentype.txt');

// config.html loads lib/ncinlay.js again only when the build changes
const html = readFileSync('config.html', 'utf8').replace(/var BUILD = '[^']*';/, `var BUILD = '${tag}';`);
writeFileSync('config.html', html);
const size = readFileSync('lib/ncinlay.js').length;
console.log(`lib/ncinlay.js ${(size / 1024).toFixed(0)} KB, build ${tag}, sha ${createHash('sha1').update(readFileSync('lib/ncinlay.js')).digest('hex').slice(0, 8)}`);
