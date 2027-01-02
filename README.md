# inlays

V-bit inlays inside ncSender: one drawing, two programs.

![The start screen: make an inlay or a sign, from typed text or a drawing](docs/images/start.png)

- **Pocket** for the dark wood: a flat end mill clears the floor, then a V-bit cuts the sloped wall.
- **Plug** for the light wood: the drawing mirrored, a V-bit cuts the plug's sloped wall inside a cleared
  floor round it (a lip of backing for a bandsaw or flush trim router), and the plug stands a little proud so you can
  plane or sand it flush after gluing. Optionally cut the plug out through the lip, with or without tabs.
- A third program, **Surface**, takes the plugs' backing off flush with the pocket board after gluing, as the guide does.
- Each part has its own wood, thickness, stock and zero. Both use the same V-bit so the walls match.
- Opens DXF, SVG, PDF and Illustrator drawings (shapes to inlay: letters, a logo). Tools come from your Tool
  Library; speeds and feeds from the material.
- **Start screen:** pick Inlay or Sign (pictures show the difference), then type text or open a drawing (or drop
  one anywhere). **New** comes back to it; what you made last stays under Recent.
- The steps run along the top (a step reached goes back to it), so the drawing and its settings get the whole width;
  on a wide or portrait screen the settings sit in two columns, so there is less to scroll.
- **Type text** instead of opening a drawing: the editor from QuickLaser's Text tab (font, Letter Height, bold,
  italic, underline, alignment, your own .ttf/.otf/.woff fonts kept in the browser). With nothing selected a change
  applies to all the text; select words or letters to change only them. **Center up and down** centers letters of
  different heights on the tallest (a monogram), instead of standing them on one baseline. The letters are the
  drawing, so they inlay as any drawing does.
- **Make: Inlay | Sign.** A sign is one board: V-carved by width (no plug), single-line letters and a drawing's open
  lines engraved, and letters set to Outline followed just inside their edge.
- **Signs are cut as they read:** text letter by letter as typed, shapes in rows from the top, each finished before the next.
  When the strokes are wider than the V-bit, a wider one from your Tool Library is suggested, with the time it saves.
- **A sign cut with an end mill:** straight walls to a flat floor, or right through the board. Made for stencil fonts
  (Allerta Stencil, Stardos Stencil), whose bridges hold the middles of A and O. It says how small the letters can be
  for the bit, which middles would fall out in another font, and when the wood between two cuts is thin.
- Narrow places: as deep as each place's width lets the V-bit go (a V-carve), so thin strokes and sharp corners
  stay crisp; the V-bit clears what the end mill can't reach.
- **V-bit tip width:** a real V-bit ends in a small flat, not a point. Enter how wide it is (the dialog says how to measure
  it with one line in scrap) and the pocket and the plug are planned for it, so they still close. Kept for each bit.
- **Programs open again:** each program carries its drawing (or text) and every setting, in comments at its end. Open the
  .nc file, or pick it from File Manager on the start screen, in any browser, and change it or cut the other part. A font of
  your own is not in the file: the browser that opens it needs the font too. A drawing over about 250 KB compressed is left out.
- Speeds and feeds from [ncsender-feeds](https://github.com/tmuka/ncsender-feeds), with passes held to what your
  spindle can turn (Spindle power, 2.2 kW unless you change it).
- Draws the pocket and the plug in section as you change the settings: depth, glue gap, surface gap, lip, V angle (any angle in your Tool Library), and the cut-out.
- Previews each cut on a model of its stock and checks for collisions. **Load into ncSender** loads the part you are
  looking at. Tick **Save all three to File Manager** beside it (a sign: **Save to File Manager**) and Load saves the
  set too; the tick is remembered.
- **Circles** lays rings over the drawing's grid, 1 in or 10 mm bigger across each, and says the smallest circle it all
  fits: for round blanks.

**Beta.** Tested in the dev harness and on one machine; cut your first inlay in scrap. The geometry and the plan are
in [docs/PLAN.md](docs/PLAN.md), with what it does not do yet (straight-bit inlays, plugs as separate pieces for
AutoFit). Started from
[ncCut2D](https://github.com/tmuka/ncsender-plugin-nccut2d) (itself from ncCAM and ncLaser, GPL-3.0). Text's design and
what it does not do yet are in [docs/text.md](docs/text.md).

## Screenshots

| | |
|---|---|
| ![Typed text as an inlay: the editor, the Make card and the section drawing](docs/images/inlay-text.png) | ![The pocket, cut in the preview](docs/images/inlay-pocket.png) |
| **Type text:** the editor, Inlay or Sign, and the pocket and plug drawn in section. | **Pocket:** the V-bit cuts the letters' walls. |
| ![The plug, mirrored, cut in the preview](docs/images/inlay-plug.png) | ![A drawing opened as a sign](docs/images/sign-drawing.png) |
| **Plug:** the letters mirrored and left standing, the floor cleared round them. | **Sign from a drawing:** closed shapes V-carved, open lines engraved. |
| ![The sign, cut in the preview](docs/images/sign-toolpaths.png) | |
| **Sign:** one board, one program. | |

Taken in the dev harness with `node dev/screenshots.mjs` (needs `node dev/serve.mjs` running).

## Credits

- Text's fonts, layout and editor are from [QuickLaser](https://github.com/stmoha/ncsender-plugin-quicklaser)'s Text
  tab, by stmoha, based on QuickCut by ncSender (used under its GPL-3.0 license).
- Fonts in `fonts/`, each with its license file: SIL Open Font License (Roboto, Open Sans, Lato, Oswald, Bebas Neue,
  Merriweather, Playfair Display, Roboto Mono, Dancing Script, Pacifico, Allerta Stencil, Stardos Stencil, and Evil Mad
  Scientist's EMS Readability and EMS Tech), MIT (Hershey Serif and Script, from hersheytext).
- Libraries: [Quill](https://quilljs.com) (BSD-3-Clause) and [opentype.js](https://opentype.js.org) (MIT), loaded
  only when Text is opened, with clipper-lib (Boost), delaunator (ISC), pdf.js (Apache-2.0) and three.js (MIT). Their
  licenses are in `lib/`.
