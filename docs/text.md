# Text: a plan

**Status (2026-12-20):** built on branch `feat/text`: sections 1 to 3 (the editor, text as the drawing, Pocket / Plug /
Surface on text, and Sign with V-Carve, Engrave and Outline), checked in the harness and by `tests/text.test.js`.
Not yet: the Sign section drawing, reading a text back from a program's
header, Outline's On the line choice (Outline is always just inside the edge), Help.

**Text** in inlays: type words, pick a font and a size, and the letters become the drawing. From there they are
inlaid (Pocket, Plug, Surface, as any drawing), V-carved as a sign, engraved along single-line strokes, or outlined.
Signs, names on boxes, dates on cutting boards, and text inlays with nothing drawn in another program.

Two sources:

- **The words and fonts** come from QuickLaser's Text tab (stmoha/ncsender-plugin-quicklaser, `quicklaser/text/`,
  read only), a fork of siganberg's QuickCut that adds laser tabs at build time. The editor is QuickLaser's, so
  typing works the same in both plugins.
- **The cutting** is inlays' own: its pocket program is already a V-carve (depth by width, square corners, an end
  mill floor and the V-bit's rest, `src/core/inlay.js`, `medial.js`, `paths.js`), and the old 2D planner's
  On the line cut (`online`, `src/core/plan2d.js`) is still in the core.

This plan started as one for QuickCut (`ncsender-plugin-quickcut`, branch `docs/text-plan`, `docs/text.md`), kept
there for later. Text came here first: no license question, the V-carve and the programs are here, and esbuild
packs the libraries.

## 0. License and credit

- **inlays is GPL-3.0.** QuickLaser carries QuickCut's license: GPL-3.0, or a commercial license from ncSender
  (`LICENSE`: "Copyright (c) 2024 ncSender"; `plugin.json`: author "stmoha (based on QuickCut by ncSender)"). inlays
  takes the code under its GPL-3.0 option, which is all inlays needs. The dual-license question was QuickCut's
  (code going into siganberg's repo), not ours.
- **Credit kept.** Each file taken from QuickLaser gets a header: "From QuickLaser's Text tab, by stmoha
  (github.com/stmoha/ncsender-plugin-quicklaser), based on QuickCut by ncSender; GPL-3.0", plus a line saying what
  inlays changed. README gets a Credits line for stmoha and ncSender. The user is already talking with stmoha; tell
  them when it lands, and send fixes back to QuickLaser where they apply.
- **Each font and library keeps its LICENSE file** next to it in the zip, as QuickLaser does:
  - Fonts: OFL (Roboto, Open Sans, Lato, Merriweather, Playfair Display, Oswald, Bebas Neue, Dancing Script,
    Pacifico, Roboto Mono, Allerta Stencil, Stardos Stencil, each with its `LICENSE-<font>`), MIT (Hershey Serif and
    Script, `LICENSE-hersheytext`). EMS Readability and EMS Tech are OFL too, but QuickLaser has their license only
    in the SVG's `<metadata>`: add a `LICENSE-ems` (the OFL text and that credit) beside them.
  - opentype.js: MIT. Quill: BSD-3-Clause (and its bundled notice, `LICENSE-quill-bundled.txt`).
  - Already here: clipper-lib (Boost), delaunator (ISC), pdf.js (Apache-2.0).
- **No new license in the repo.** inlays stays GPL-3.0 only.

## 1. Where text plugs in

Today a drawing enters like this (`src/ui/app.js`):

1. `openFile(file, last)` reads the bytes; `N.readDxf`, `readSvg` (page, `src/ui/svg.js`) or `N.readPdf` give
   `shapes`: `{ pts: [[x, y]...] (mm, Y up), closed, color, layer, filled }`.
2. `N.joinPaths` joins loose lines into closed shapes: `S.raw`.
3. `sized(keep)` turns, flips and scales `S.raw`, then `N.analyze2d(shapes)` (`src/core/plan2d.js`: moved to 0, 0,
   loops, nesting) for the page, and `engine('load', { shapes })` for the worker.
4. `replan()` sends `engine('plan', ...)`, which runs `N.planInlay(a, tools, job, part, limits)`. Its region `S` is
   `inlayRegion(a, mirror)`: the closed loops, even-odd, mirrored left to right for the plug.
5. `remember()` keeps `{ name, bytes, job, scale, orient }` in IndexedDB (`src/ui/store.js`, recent drawings).

**Text is a second way into step 2.** The letters' outlines are closed loops, so they become `S.raw` and everything
after it is unchanged:

- `textShapes(built)` (new, `src/core/text.js`): QuickLaser's `build()` output to inlays' shapes. Outline fonts:
  each contour `{ pts, closed: true, layer: 'text', style: 'vcarve' | 'outline' }`. Single-line fonts: each stroke
  `{ pts, closed: false, layer: 'text-line' }`. Underlines are filled bars (outline) or strokes (single line), as in
  QuickLaser.
- `openText(doc)` (new, in `app.js`, beside `openFile`): lays out the Quill delta, calls `textShapes`, sets
  `S.raw`, `S.fileName` (the first words, e.g. "Text: TONY"), `S.source = 'text'`, then `sized()` as a file does.
  No `joinPaths` (the contours are already closed; strokes stay open on purpose).
- Overlapping glyphs (script fonts, tight kerning) are joined with QuickLaser's `unionOutline` before they reach
  `analyze2d`, and the even-odd union in `inlayRegion` keeps counters (the holes in O, A, B) as holes.
- The plug comes out mirrored by `inlayRegion(a, true)`, so a text plug reads backwards, as it must.
- Turn and flip (`S.orient`) and the size slider (`rescale`) still work on text, but the letter height is set in the
  editor: the Size card shows text's box and leaves scaling to the editor (a 10 mm cap scaled 1.5x is not a 15 mm
  cap in the editor's numbers).
- **Recent drawings:** a text record is `{ name, doc (the delta), text: { origin, offset, angle, ... }, job }`
  under `part:text:<hash of the delta>`, no bytes. `store.mine` lists it (today it keeps only `.dxf|.svg|.pdf|.ai`
  names). `openRecent` opens it with `openText`.
- **Where the typing happens:** step 1 (Drawing) gets a switch on the drop zone and on the open drawing's card:
  **Drawing | Text**. Text shows the editor where the drop zone was; the drawing view beside it shows the letters
  as they will be cut, updated as you type.

## 2. What carries over from QuickLaser

`quicklaser/text/text-core.cjs` has no page code (QuickLaser's `quicklaser-text.test.cjs` runs it under node):

| Piece | What it does | Use |
| --- | --- | --- |
| `FONTS`, `fontInfo`, `fontFile` | 4 single-line fonts (EMS Readability, EMS Tech, Hershey Serif, Hershey Script) and 12 outline fonts in .woff, faux italic where a font has none | as is |
| `strokeFont`, `outlineFont`, `flattenPath` | SVG stroke fonts; opentype.js outlines (Y up), flattened to a tolerance | as is |
| `paragraphsFromDelta`, `layout` | Quill's delta to lines: alignment, kerning, font/size/bold/italic/underline/style per run, cap height, `missing` | as is; `qlstyle` values `fill` / `outline` read as V-Carve / Outline |
| `unionOutline`, `joinChains` | overlapping glyphs made one outline | as is |
| `thicken` | strokes made into thin outlines | **not used** (decided against, section 3) |
| `originOffset`, `build` placement | 9-point origin + Offset X/Y + angle, about the text's box | the angle and box as is; the origin becomes inlays' Zero (section 4) |
| `hatch`, `sweepRun`, `fillSettings`, scan offset, overscan, `gcode`, writer | laser fill and output | **not used** |
| `comment` | ASCII-only G-code comments | inlays' `gcode.js` writer has its own; use one |

It becomes an ES module (`src/core/text.js` or `src/core/textcore.js`), with the laser parts left out and the
header in section 0. Its tests come with it (`tests/text.test.js`).

**The editor works as in QuickLaser** (`quicklaser/text/text-tab.js`, `text-tab.css`), so the two plugins type text
the same way, save the same format (Quill's delta) and a fix in one can go to the other. You type in a Quill box and
format any part of it, as in a word processor:

- **Font** per selection: the menu shows each font in its own face, grouped Single line / Sans / Serif / Monospace /
  Script / Stencil; type a letter to jump. **Add font** reads a .ttf/.otf/.woff and keeps it in IndexedDB.
- **Size** (cap height) per selection, in mm or inches.
- **Bold**, **Italic**, **Underline** per selection.
- **Align** per line: left, center, right. Line spacing and letter spacing.
- **Style** per selection: QuickLaser's **Fill | Outline** buttons become **V-Carve | Outline**. Single-line fonts
  have no inside, so they always engrave (QuickLaser greys the buttons for them; same here).
- **Preview card**: X0 Y0 at one of 9 points of the text's box, Offset X / Y, Angle.

What changes from QuickLaser's tab is only what a router and inlays need: the Laser and Fill cards give way to inlays'
own steps (Stock & Zero, Operations, Preview & Load), and the program comes from inlays' planners. The `qlt-` ids
and classes become `ncc-txt-` to match inlays' CSS; the formats keep their names (`qlfont`, `qlsize`, `qlstyle`) so a
delta copied between the plugins means the same.

### Libraries and fonts in the zip

- **Quill** (210 KB) and **opentype.js** (250 KB): npm devDependencies (`quill`, `opentype.js`), copied by
  `build.mjs` into `lib/` with their LICENSE files, the way pdf.js is (`lib/pdf.min.mjs`, `lib/LICENSE-pdfjs.txt`).
  Not bundled into `lib/ncinlay.js`: they load only when Text is opened, so a drawing user doesn't pay for them.
  Pin the versions QuickLaser uses (its `vendor/`), so a delta behaves the same in both.
- **Fonts** (1.2 MB: 4 SVG, 33 .woff, 13 LICENSE files, plus `LICENSE-ems`): a top-level `fonts/` folder, committed. The release
  workflow's rsync (`.github/workflows/release-build.yml`) copies everything not excluded, so `fonts/` and the new
  `lib/` files ship with no change there; `docs/` stays out. Check `testzip.py` packs them too.
- **Loading:** through ncSender's icon endpoint, as `config.html` and `src/ui/pdfjs.js` already load `lib/`:
  `host.file('fonts/roboto-latin-400-normal.woff')`, i.e. `/api/plugins/com.tmuka.ncinlay/icon?file=<name>`, with
  `&v=<BUILD>` so a new release isn't served from cache. Only the fonts in use are fetched, then kept on the page
  (QuickLaser's `window.__qlText` cache, here `window.__nciText`).
- The menu's samples need each font as a CSS `FontFace` (QuickLaser draws a short SVG sample per font: no font file
  is fetched just to show the menu).

## 3. Outputs

inlays' Part switch (**Pocket | Plug | Surface**, `PARTS` in `app.js`) gains a fourth: **Sign**. For text and for any
drawing.

| Part | What it cuts | Fonts | Program |
| --- | --- | --- | --- |
| **Pocket** | the letters V-carved into the dark board, depth by width, floor by end mill | outline | as now (`planInlay(..., 'pocket')`) |
| **Plug** | the letters, mirrored, standing on the light board | outline | as now (`'plug'`) |
| **Surface** | the glued plugs taken flush | outline | as now (`'surface'`) |
| **Sign** (new) | V-Carve letters, Outline letters and single-line strokes in one board, no plug | all | section 3.1 |

**Text inlays come for free:** the letters are `S`, so Pocket, Plug and Surface run on them as on a drawing.
In an inlay every letter is inlaid, whatever its V-Carve | Outline style (an outline can't be inlaid). Single-line
letters can't be inlaid either: the plan warns ("Single-line letters are engraved, not inlaid: pick an outline font,
or make them Sign"). **Thicken** (strokes grown into outlines of a typed width) was decided against (2026-12-21):
the outline fonts inlay better, and a Sign engraves single-line letters.

### 3.1 Sign: V-carve only, Engrave, Outline

One board, Z zero on its top, one program (two with an end mill floor and no tool changer, as section 3.2).

- **V-Carve** (the editor's V-Carve style; the default): the Pocket's depth-by-width V-carve with no glue gap and no
  plug, on the V-Carve letters only. The same code as Pocket, factored out of `planPart`:
  `planVCarve(S, tools, { maxDepth, vbit, endMill, material })`, returning ops:
  1. **Walls**: the V-bit's tip on the floor's outline F = S inset by d x k (k = tan of the half angle, d = Max
     Depth), laps down to d (`inlayv`, `vContour`); each outside corner climbed along its bisector on the last lap,
     so corners come out square (`cornerWalks`, `g.corners`).
  2. **Narrow places**: centre lines of S (`centreLines`, Delaunay of outline points 0.15 mm apart), each point as
     deep as its half-width / k (no deeper than d), skipping what the walls hold (`keep`); `inlaycentre`, `vOpen`.
  3. **Floor** (only where S is wider than 2 d k): an end mill clears F at d, the fastest that fits; the V-bit then
     takes what it can't reach (`restLoops`, `inlayrest`, `vRest`).
  - **Max Depth** for a sign is its own field (blank: the V-bit alone, as deep as each place's width allows, up to
    the bit's reach, no floor: the usual "V-carve without a flat bit"). Pocket keeps deriving its blank Max Depth
    from the boards (`depthPlan`: pocket board / 3). `depthPlan` takes the sign's value; nothing else changes in it.
  - Pocket must give the same program after the factoring (compare all three programs on the fixtures and TONY).
- **Engrave** (single-line fonts, always): the bit along each stroke at Depth, in passes (Depth of Cut), with the
  `online` op (`onLine` in `paths.js`). With a V-bit the line is 2 x depth x k wide (shown in the run note). Open
  strokes are what `online` already takes (it cuts open lines in the old 2D planner).
- **Outline** (the editor's Outline style): the bit along the letters' edge at Depth. Inner (`inside`, the bit inside
  the letters) or On the line (`online` on the closed loop): one choice in the Sign card, Inner by default.
- A pen or drag knife (straight entry): Engrave and Outline only, at Z0 or the typed depth, no ramps (as ncCut2D's
  2D planner treats them).
- **Tools:** V-Carve takes the V-bit (role `vbit`) and the end mill (role `clear`, optional). Engrave and Outline
  take one tool (new role `line`): the V-bit by default, any flat, V-bit, pen or drag knife allowed (`toolChoices`
  for `online`). Picks keyed by role, as the inlay's.
- **Drawings get Sign too:** a dropped drawing's closed shapes are V-Carve, its open lines Engrave. A drawing has no
  per-letter style, so its closed shapes are all V-Carve (Outline per shape could come later through the old
  planner's per-shape choice, `choiceFor`).

### 3.2 Two tools

V-Carve with an end mill floor is two tools: with a tool changer (`limits.atc`), one program; without one, the end
mill's floor is off by default (V-bit only, with a note on the time saved by turning it on), or Save writes two
programs, as Pocket does today. Engrave and Outline with a tool other than the V-bit: the same rule.

## 4. Dialog

- **Step 1, Drawing | Text** (section 1). Text's cards:
  - **Text**: QuickLaser's editor and toolbar.
  - **Place**: QuickLaser's Preview card. **X0 Y0** is inlays' Zero (the same 9 names, `ZERO_POINTS` and
    QuickLaser's `ORIGINS` match) about the text's box: picking it here sets `job.zero.xy`, and Stock & Zero shows the
    same choice. **Offset X / Y** moves the text from that point (the stock's margin stays round it). **Angle** turns
    the letters before they become the drawing (any angle; the quarter turns and flips of the Size card still work).
  - Then the cards a drawing gets: section, Size (the text's box, read only), Inlay (with Sign), plan hints.
- **Steps 2 to 4** (Stock & Zero, Operations, Preview & Load) as now; Sign has one board (no plug board, no Surface).
- **Drawing view**: the letters as they'll be cut, X0 Y0, the box's width and height. For V-Carve, the carve shaded
  by depth (dark = deep), and red where a letter is too thin to carve (narrower than the bit's tip flat, or under
  0.05 mm deep). The section drawing (`src/ui/section.js`) gets a Sign version: one board, the V-bit in the deepest
  place.
- **Run note**: time (from the moves), deepest point, the V's width at the top, glyphs no font has (QuickLaser's
  `missing`), and the travel check as now.
- **Speed**: layout runs on input after a pause (QuickLaser: 120 ms), and planning in the engine (Web Worker) after
  it, as `replan` does. Layout itself (`text-core`) has no DOM, so it can move to the worker if the Pi needs it:
  the page sends the delta and the font bytes, the worker returns shapes. Fonts are cached per page.
- **Saving**: the delta (words and formatting) and the Place settings go in the job (`job.text`), in the recent
  record and in each program's header comment, as QuickLaser saves them. Reading them back from a program's header
  waits for inlays' "re-open a pair from a file's comment block" (not built yet, see `PLAN.md`).

## 5. Order of work

1. **Bring in QuickLaser's core and editor:** `text-core.cjs` as an ES module with its tests, `text-tab.js` and CSS
   as a step 1 panel, Quill and opentype.js through `build.mjs` into `lib/`, `fonts/` with every LICENSE. Credit
   headers (section 0). `openText` into `S.raw` (section 1). Check: TONY typed in Roboto plans as Pocket, Plug and
   Surface like the TONY drawing.
2. **Sign: Engrave and Outline** (no V-carve code needed): the `line` role, `online` / `inside` ops, a test build on
   the Pi (`testzip.py`, `install.sh`, only once the user asks for it).
3. **Sign: V-Carve**, V-bit only: `planVCarve` factored out of `planPart`, Pocket's programs unchanged.
4. **V-Carve with an end mill floor**, and the two-tool rule (section 3.2).
5. **Help**, README section with a screenshot, `latest_release.md`; harness at 1920 x 1080, 1080 x 1920 and
   1200 x 1920 (cards balanced, no overlaps, no page errors, `blocked` 0).
6. **Independent review** (a fresh, read-only background agent asked for real bugs with evidence), then a PR on
   tmuka/ncsender-plugin-inlay (ask before pushing).

## 6. Checks

- Programs simulated on a height map (as `tests/inlay.test.js` does):
  - no cut outside the letters by more than 0.01 mm
  - depth at sampled points = half-width / k (within 0.02 mm), capped at Max Depth
  - the text plug seats in the text pocket (the inlay test, on typed text)
  - no rapid below Z0; plunges at the Plunge Rate
- Every font, bold and italic, mm and inch, every origin and a few angles: builds without error, printable ASCII,
  lines of 79 characters or fewer, no `!`, `?` or `~` even in comments (the words themselves go in the header:
  "Hello!" must be written without its `!`).
- Missing glyphs (emoji, accents a single-line font lacks) are listed, not dropped silently.
- Pocket, Plug and Surface on the existing fixtures (`el.dxf`, `badge.svg`, `badge.pdf`, `ornament.dxf`) and TONY:
  the same G-code before and after the `planVCarve` factoring.
- Pi timing: typing a 20-character line in Roboto, under ~150 ms a key to paint; a 100 mm sign planned and its
  toolpaths made in under 1 s, V-bit only.

## 7. Publishing: the trade-off

inlays is public on GitHub since 2026-12-19 (tmuka/ncsender-plugin-inlay, pre-release v0.1.0-beta.1) but **not in
the registry**, so other ncSender users can't find or update it from the Plugin Manager. Text reaches them only
after the registry PR (one PR, once; ask before pushing). In QuickCut, Text would have reached every QuickCut user,
at the cost of the dual-license question, a single-file config.html and a shared V-carve library. Here it ships
sooner and simpler, to fewer people, until inlays is listed.

## Open questions

- **Shared fonts with QuickLaser:** QuickLaser keeps fonts you add in IndexedDB `ncsender.quicklaser.fonts`. Both
  plugins run on ncSender's page origin, so inlays could read and write the same store, and a font added in one
  shows in the other. Ask stmoha; until then inlays reads QuickLaser's store and writes its own
  (`ncsender.inlays.fonts`)? Or one store both own?
- ~~Thicken single-line letters for inlays~~: no (2026-12-21); outline fonts for inlays, a Sign for single-line letters.
- **Sign for drawings:** Outline per shape, or only V-Carve and Engrave?
- **Offset X / Y vs inlays' stock margin:** the offset moves the text within the stock (stock grows), or moves the
  zero (stock unchanged)? The first keeps QuickLaser's meaning.
- **One delta format:** if QuickLaser's formats change (new `qlstyle` values), inlays should read old and new; agree
  the names with stmoha.
- Spoilboard Toolbox has its own single-line font (`STROKE_FONT`) for labels; switch it to the Hershey/EMS fonts
  later, or leave it.
