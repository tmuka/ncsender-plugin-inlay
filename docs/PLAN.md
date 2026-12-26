# inlays: plan

One drawing in, two programs out: a **pocket** for the dark wood and a **plug** (mirrored) for the
light wood. Each part has its own stock, material, zero and tools, so each is its own program.

Started 2026-12-16 from ncCut2D (tmuka/ncsender-plugin-nccut2d, itself from ncCAM and ncLaser; GPL-3.0). The
idea and the photos are the user's: letters "EL" in walnut with maple plugs, V-bit, sloped walls, flat floor.

## What an inlay is

A V-bit inlay relies on the V-bit cutting the same sloped wall on both parts. The pocket's wall slopes inward
going down; the plug's wall slopes outward going down; seat the plug and the walls touch.

```
 pocket (dark wood), cut from the top        plug (light wood), cut from the top, mirrored

 surface ───┐                  ┌─── surface    plug face ┌──────┐
             \                /                          /        \      (face is the cut surface;
              \              /                          /          \      it goes into the pocket)
 floor ────────└────────────┘                  floor ──┘            └──  (background cleared to dm)
```

Glue the plug in face down, let it dry, then plane or sand the backing off: the plug is flush and the
walls close up.

## Geometry

Let S be the drawing's region (closed shapes, nested even-odd: a shape inside a shape is a hole), the V-bit's
half angle α, and k = tan α. A 90° bit has k = 1; a 60° bit has k = 0.577. Wall run per depth is k.

Settings (the dialog's "Inlay" card):

| name | meaning | default |
| --- | --- | --- |
| d | pocket depth (the floor) | 3 mm |
| g | glue gap: the plug's face sits this far above the pocket floor | 0.2 mm |
| e | extra plug height: the plug stands proud of the surface by about this, sanded off later | 1 mm |
| pad (the lip) | how far the plug's cleared floor reaches past the plug (at least 3 mm and the cutters' width); with no cut-out it is the lip left in the board | 6 mm |
| cutout | the plug: off (lip stays in the board), free (cut out along its foot), tabs (4 tabs) | off |

**Pocket** (stock thickness Tf, zero on top):

1. F = S inset by d·k. Flat end mill clears F to depth d (a pocket, the walls at F).
2. V-bit, tip at depth d, follows F's outline. Its cone at the top surface reaches S: it cuts the wedge
   between F's vertical wall and the sloped wall. One pass; the end mill took the bulk.

**Plug** (stock thickness Tm; the drawing mirrored left-right, so it reads right when the plug is turned over):

1. P = S inset by (d − g)·k. This is the plug's face outline (a little larger than F: it sits g above the floor).
2. dm = d − g + e: the depth of the cut, which is the plug's height.
3. B = P outset by dm·k. This is the plug's outline at the bottom of the cut.
4. Flat end mill clears a ring round B, (B outset by the ring) minus B, to depth dm. The walls at B. The ring is `pad` wide
   but never under 3 mm and never narrower than the end mill that clears it (the bit that clears a 6 mm ring, plus
   0.2 mm). With nothing cleared beside the V-bit's path (a lip of 0, or too small for any end mill) the V-bit cut a
   groove with wood standing on both sides (seen on the Pi, test.2); the ring prevents it.
5. V-bit, tip at depth d - g, follows B's outline (outside, as an outside cut). Its cone at the top surface reaches P.
6. Optional cut-out (last, it frees the piece): the end mill cuts the plug out **along its foot, B: the V-bit's
   path, where the plug is widest and its wall ends** (the red line in the user's screenshot, 2026-12-16), with or without
   tabs. The piece's side is then flush with the wall the V-bit made, so it mates into the pocket as cut. An earlier version cut
   out at `pad` beyond B and left a flange wider than the pocket's opening (the yellow line), which needed trimming. The
   cleared floor round B is `pad` wide, at least 3 mm and wider than both the clearing end mill and the cut-out end mill
   (so the kerf lies wholly in the cleared floor). Not cut out, the `pad` lip stays in the board for a bandsaw or a flush trim
   router. Tabs are no taller than 60 % of the backing (T - dm).

Why it fits: the pocket's outline at depth z is S inset by z·k; the plug's outline at height h above its face
is P outset by h·k. Seat the plug with its face at depth d − g: the pocket's outline there is S inset by (d − g)·k = P,
the same as the plug's at its face, and the walls stay the same distance apart all the way up. So the plug touches
at every height, and sits g above the floor.

Checks: d·k ≤ the V-bit's radius, and d (and dm) ≤ its flute length, else the bit can't make the wall.
Tm − dm should be at least about 1.5 mm, or the plug's backing is too thin.

Corners: a V-bit following the offset outline cuts sharp corners where the drawing has them (its cone sweeps an
arc round a convex corner of the path). The end mill leaves rounded corners at the *floor* edge of the pocket
only where F is tighter than its radius; the V-bit pass reaches those.

## A V-bit's flat tip

(2026-12-25, `tool.tip`, kept by tool in the plugin's settings as `tips`.) A real V-bit ends in a flat, r = tip / 2 across the
middle. Its sides are those of a perfect cone whose point is h = r / k below the flat. So the plan is made with that perfect
cone and each V-bit move is lifted by h (`lift`): the walls are exactly as before. What the missing point leaves is dealt with:

- The drawing is opened and closed by r first (`tipShape`): the flat can't enter a stroke or a corner tighter than itself, nor a
  gap between two letters on the plug. Both parts use that outline (warned when it fills a gap or a hole, kind 'filled'). A sign is only opened.
- Pocket floor: the V-bit's rings go to the full depth once the flat is r off the wall. The wall's foot keeps a step h high, so the
  glue gap must be at least h + RIDGE (warned, kind 'gap').
- Plug wall: the flat runs r outside the foot at the foot's depth (h further down the same slope), so the wall reaches the foot.
- Narrow grooves end in a flat h short of a point; the plug's ridges get their tops taken off along their centre lines
  (`inlaytop`, `ridgeTops`), or the plug would stand on them. By h along a straight stroke; less where a ridge climbs out of a
  corner: the flat goes no lower than the deepest pocket groove cut within 2r of it (h everywhere cut a hole in each corner).
- A sign shows the step at the wall's foot, so the wall is cut once more with the flat's rim on the floor's edge, at the floor's
  depth (`inlayfoot`). A tip as wide as an inlay's pocket is deep is refused.

Simulated and put together (E and L, L, star, stripes; 60 and 90 degrees), the seam left open is as with a perfect point (0.05 mm on a
0.05 mm grid) for tips of 0.1 to 0.3 mm, and no spot in a corner is wider open than about 0.1 mm more than with one; the same bits with the tip ignored leave 0.09 to 0.20 mm.

## What is reused from ncCut2D

Readers (DXF, SVG, PDF, AI), geometry (Clipper offsets), the pocket and finishing-wall toolpaths, V-bit tool
data (angle, flute length) from the Tool Library, feeds by material, the simulation and 3D preview, G-code,
the wizard, remembered drawings, Save to File Manager.

## What is new

- `src/core/inlay.js`: `planInlay(a, tools, job, part)` for `'pocket'` and `'plug'`: the plan, in the same shape as
  `plan2d`'s, so toolpaths, G-code, the part model and the preview work unchanged.
- `inlayv` operation in `paths.js`: a V-bit along a loop at one depth, ramping in along the wall, one pass.
- Two parts in the dialog: step 1 holds the Inlay card (depth, gap, extra, pad, each part's thickness and material);
  Preview & Load has a Pocket | Plug switch, and Load can load either or save both.

## Output files

Two programs and Surface: `<name> - pocket.nc`, `<name> - plug.nc`, `<name> - surface.nc`. With Save to File Manager on, they go
to File Manager › inlays.

**Reopening** (2026-12-25, `src/core/saved.js`): every program carries the project it was made from between the last retract and
M30, in comment lines: the drawing's file (or the text's delta), scale and turns, the job, the names of the tools picked, the
V-bit used and its tip width. zlib (its checksum refuses a damaged block), then letters only, 32 of them, 5 bits each: ncSender
and the firmwares look for M6, T5, G54 and the like, some without leaving comments out first, and none can be spelled without
a digit. Up to 400,000 letters (5200 lines); a bigger drawing is left out and the dialog says so. What is read back is
taken as settings only (each of its kind and in range, or its default), since a program can come from anyone. The V-bit is stored as picked, so the
one in the spindle doesn't replace it; a tool is matched by its name as well as its id. A font of the user's own is
named, not stored: without it the text is a problem that holds Next back.

## Built so far (2026-12-16)

- `planInlay` and the `inlayv` op, with tests that simulate both programs and seat the plug in the pocket
  (a ring fits to the grid; an L binds in the plug's inside corner with a 1/8" bit, as warned, and fits with a 1 mm bit).
- The dialog: step 1 has the Inlay card (depth, gap, extra height, clearing, V-bit angle) and each board's wood and
  thickness; steps 2 to 4 have a Pocket | Plug switch; Load loads the part on show; **Save both programs to File
  Manager** saves the pair. Tried in the dev harness (`node dev/serve.mjs`, fixture `tests/fixtures/el.dxf`).
- One finding that changed the geometry: the plug's V wall must be only d - g tall, not the whole cut. The extra
  height is a vertical foot the end mill cuts. With the V wall cut to the full height the cone is too fat at the plug's
  face and the inside corners (counters) came out 0.5 mm tight.

- **Live section drawing** (2026-12-16, step 1, top of the right column; pinned while that column scrolls, in the flow when
  the dialog is portrait): the pocket board and the plug seated in it, drawn from the settings as they are typed (the
  `input` event, before Enter), with dimension pills for the depth, the extra height, the glue gap, the lip, the V angle,
  and the cut-out (dashed) with tabs. The boards look like their material, QuickCut's `MATERIAL_LOOK` colours and
  grain; the plug in the same material is drawn darker so the two read apart. Geometry: `src/core/section.js`
  (`sectionGeometry`, tested); drawing: `src/ui/section.js` (`renderSection`); CSS: `.ncc-fig-*` in config.html.

- **Three programs** (2026-12-16, after reading the Cutting It Close / Sienci guide, pasted by the user, and Vectric's
  inlay docs): Pocket, Plug and **Surface**: once the plugs are glued in, a flat end mill takes their backing and the
  surface gap off flush with the pocket board (the guide's step 5), round the plugs only. Its Z zero is the pocket board's
  surface, not the top of the plugs; XY zero is the pocket's.
- **Defaults from the guide:** glue gap 0.5 mm (0.02"), **surface gap** 2.5 mm (0.1"; was "extra plug height"), plug
  depth = pocket depth less the glue gap (0.23" in the guide), pocket board 19 mm and plug board 15 mm (the guide's 0.6").
  The dialog shows the plug depth. Vectric's page gives 0.02 to 0.2 mm as common glue gaps; the guide uses a bigger one on purpose
  (tolerance for small errors, no hollow sound).
- **Angle:** 30, 60 or 90 degrees is the preferred angle; the bit used is the nearest in the Tool Library that reaches the
  depth, and the dialog says which. The guide uses a 30 degree bit (a steep wall keeps thin strokes: at 0.25" deep the wall runs
  out 0.067" a side, against 0.14" for 60 degrees).
- **One tool per step across programs:** a tool picked in Operations is stored by the step's role (`vbit`, `clear`, `cutout`,
  `surface`), so it applies to the same step in every program: pocket, plug and surface use one V-bit. A picked V-bit also drives the
  geometry (the wall's slope) of all three, and the plan warns if it cannot make the wall. "Choose it for me" undoes it.
- Lasers and pins that the Tool Library carries as 'flat' tools are never picked as end mills.

- **Lip around the plug: auto** (2026-12-16, `inlay.pad` blank, the default). The plug is planned at 6 mm; if the
  wider-lip tip fires (a bigger end mill clears round the plug a fifth and 20 s faster, checked with toolpaths), it
  is planned again at that width and says so (warning kind 'lipauto'). A typed lip is used as typed (the tip stays).

- **Independent review, 2026-12-16** (a fresh agent, read-only; fixed in the commit after 34477c9):
  - rapids through the plug: a blocked link between rings lifted 1 mm over the last level, under the letters
    (el fixture: 3; TONY: 6). Now zTop + 1. "Save all three" refuses a program with collisions, as Load does.
    ncCut2D's paths.js has the same line (not fixed there).
  - an end mill picked in Operations was swapped in after the plan: the V-bit's rest and the plug's ring were sized
    for the automatic bit (TONY with a 1/4": 677 mm2 of pocket floor uncut). Now planned with the picked bit.
  - Surface: the plug board's wood (was the pocket's), a surfacing bit allowed (TONY 672 s to 44 s), no finishing
    pass round its walls, the area is the plugs + the lip + 3 mm, and "Plugs stand" (measured) sets its top; blank,
    it warns that it trusts the plug board's thickness as typed.
  - auto max depth from the pocket board only (a plug board typed between the cuts re-planned the plug for another
    pocket); the program header says the pocket depth, V-bit, glue and surface gaps.
  - plug V-bit passes capped at the cone's reach; deep V passes (walls, centre lines) cut a step-down at a time;
    V-bit ramps at 15 degrees.
  - two end mills offered as a tip without a tool changer (saves 3 min or more; TONY plug 18 min).
  - off switches per part (two parts could share an op id); wording (plug board 3 mm behind, Finish card, cut-out
    No says to saw inside the cleared lip, an order of work).
  - V-bit rings for narrow pocket floors (built after the review): the end mills that fit (3 biggest + the usual pick)
    and the V-bit alone are each timed with what they leave to the V-bit's rings, the fastest used when a fifth and
    30 s faster. Pocket only: there every edge of what's left is already cut (wall pass or end mill), so each ring
    is a band step x depth; the plug's ring has solid wood at its outer edge. TONY x2 by width: 2103 s to 1028 s
    (V-bit only); the spur pocket: 1/4" + V rest 242 s (1/8" alone 519, two end mills 276).

- **Review round 1, 2026-12-17** (a fresh agent; "not satisfied"). Fixed:
  - a plug board too thin for the depth: flagged (bad) on the pocket as well as the plug; step 4 marks any op but
    the cut-out going below its board's bottom as bad, which holds Load and Save all three back.
  - ridges past the V-bit's last ring (up to step/k - g over the plug's face, 0.19 mm at 60 deg): a pass down the
    centre lines of what the rings take (`inlaymid`), one level, and a half-step ring when they run out.
  - a narrow arm joining a floor (the el fixture's E, 0.32 mm): centre lines are split into points 0.2 mm apart
    before keep, so an edge half under the floor keeps its other half.
  - plug centre lines into gap tips in fixed mode too; V passes in levels of equal area (about 6 mm2 each, a full
    V's area is depth^2 k), feeds sized by the cone's width; rest rings ramp in along the ring at 15 degrees.
  - Surface: the wood picker sets the plug board's wood; its area is the plug's real cleared ring (plan.inlay.ring).
  - a glue gap no smaller than the depth: refused (bad warning). A guessed V angle (no taper angle, no angle in the
    name) is said so in the V-bit note.
  - the plug weighs end mills that fit its ring, each with the V-bit's rings for what it leaves; with a blank lip,
    the next two end mills up are also planned with a lip just wide enough for them and timed (TONY's plug 2724 s
    to 704 s without a tool changer).
  Not changed: a clearing bit picked for one part applies to the other part's matching step (the user asked for
  that earlier).

- **Review round 2, 2026-12-17** (a fresh agent; "not satisfied": TONY, el, ornament clean, but a notch family
  was not). Fixed:
  - narrow legs meeting a wide floor at a notch (by width; 35 of 45 variants up to 0.9 mm short): corner climbs
    take their bisector from points 0.3 mm away, merge corners across the loop's start, and move each point across
    the walk to the true centre line (inside S only); centre lines are built on S 0.01 mm in (round joins), so they
    reach between two inside corners. Sweep: 0 of 45 short.
  - centre lines split for keep are bridged over skipped stretches under 3 mm (TONY: 339 pieces to 25).
  - a V-bit-only floor over 100 mm across was left standing in the middle (the rings stopped 50 mm in).
  - bad ('notool') plan warnings fail step 4's checks and Save all three.
  - links lifted over the part go to the usual 3 mm clearance; rest rings are cut area by area from the edge in.
  - planning: bucketed distances for the plug's rings; the region, the shapes and the plug's ring (for Surface)
    kept per drawing. Wording: Surface's wood, the drop screen, the glue gap's 0.1 mm for narrow strokes.
  Not done (ideas): per-stretch level counts for the plug's V wall (about 12 %), a setting for RIDGE.

## Known limits (prototype)

- **Narrow places: depth by width** (built 2026-12-16, `inlay.depthBy` 'width', the default; 'fixed' is the old way,
  which drops parts narrower than 2 d k, warned). A V-carve: the pocket is S inset by t k at each depth t, no deeper
  than the max (`maxDepth`, blank: a third of the pocket board and the V-bit's reach; not the plug board, which
  is checked and warned on both parts). d is the deepest it really goes (less than the max when no place is that wide).
  Wide areas get the floor and wall pass as before; narrow places get the V-bit down their centre lines
  (`inlaycentre`, src/core/medial.js: Delaunay of points 0.15 mm apart on the outline, triangle circle centres,
  lines kept where the two outline points are 20 degrees or more apart round the circle; depth from the true
  distance, 0.01 mm short). A centre point is skipped only when one place the wall pass cuts holds its whole cone
  (the floor within d k - r, or a corner climb point as much deeper as it is far). The plug's foot is S inset by
  0.1 k, so a narrow stroke's ridge stops 0.1 mm short of the groove's bottom; the plug's background gets centre
  lines too where its rest rings can't reach a gap's tip. The user's outlined TONY: pocket 648 s fixed 3 mm to 152 s
  (6.3 mm max, one tool); Fusion's engrave of it is 30 s (one centre-line pass, no floor). Seats at a 0.07 mm grid.
  The plug gets slower as the depth grows (its background is cleared deeper): 26 to 43 min, nearly all the 1/8".
- **Where the end mill can't reach** (2026-12-16, the user's TONY plug: webs between letters held it up). The V-bit
  clears it (`inlayrest`): rings in from the edge of what the end mill left. Pocket: tip at depth d, rings at most
  1.8 g k apart, so the floor between them is below the plug's face. Plug: tip at db + (distance from the foot B -
  0.05) / k, no deeper than dm: as deep as it goes without touching the plug's wall (0.05 mm clear for runout),
  which takes everything outside the foot down to the pocket board's surface or lower. Tested by simulating and
  seating close letters, an L and an E; the pass never cuts inside the foot (to the 0.1 mm grid).
  The end mill is then the biggest that leaves no more than 1 % of the area beyond what the smallest would leave
  (no longer: the smallest whenever any corner is left; on big curved drawings that was always, from rounding).
- **Waste is cut hard.** The plug's cleared floor and its cut-out are waste (the Surface program takes them off):
  Fast feeds and steps, no finishing pass. A tip offers a wider lip when that lets a bigger end mill clear around
  the plug at least 20 % and 20 s faster (times from the toolpaths), with a "Use it" button.
- **Spindle power and Surface's bit** (2026-12-17). Feeds come from ncsender-feeds 0.3.0, which holds a pass to what
  the spindle can turn (Operations, Spindle power, 2.2 kW unless changed; `limits.spindleKw`): the user's 2" T13 in
  hardwood went from 12.7 mm passes to 1.63 mm. Surface then uses the fastest bit that fits, not the biggest:
  every surfacing bit and end mill up to 12.8 mm gets a quick figure (passes x area / stepover / feed), the best
  three are timed from their toolpaths, and the bigger is kept when within 5 % of the fastest. On TONY with the
  user's tools the 2" stays fastest (31 s; the 1" Insert Face Mill 53 s): at the same RPM the power evens out the
  surfacing bits' removal, and the wider stepover wins. A smaller bit wins when the big one is held back by
  something else, e.g. a single-insert fly cutter's short flute with no power limit (the test).
- **Two end mills** (2026-12-16, `twoBits`: auto / on / off). A big end mill takes the bulk and the one that would
  have cleared alone takes what it leaves (the `cleanup` op: the leftover grown by the small bit's width, inside the
  area), then the V-bit. Picked from a quick figure (volume over removal rate), confirmed with the toolpaths (the tool
  change counted); used when it saves a fifth and 30 s. Auto is on when ncSender's `settings.tool.source` is set (a
  tool changer plugin keeps the tools). A big pocket with a narrow spur, 1/4" + 1/8": 519 s to 276 s; the plug seats.
  The lip tip compares against the plan as it is (one bit or two) and looks at bits bigger than the ring's.
- **Plugs as separate pieces for AutoFit** (not built): with the cut-out on, each piece could be its own program so
  AutoFit (siganberg's, one program per part) packs them on the plug board. To decide.
- The plug's lip and optional cut-out (2026-12-16, asked for by the user after trying test.1 on the Pi).
- Straight-bit inlays, the assembled preview and a Load that loads both: below.

## Prototype scope (V-bit only)

Done in the first pass: planner, the V-bit pass, tests that simulate both parts and check the plug fits the pocket,
G-code for both, and the dialog switch. Left out on purpose:

- **Straight bit inlays** (no taper): the pocket's walls are straight, and the plug needs its outside corners rounded to the
  pocket's corner radius, and a clearance. Next.
- Tab count is fixed at 4 in the dialog (the planner takes `inlay.tabs`).
- **Assembled preview** (the plug in the pocket).
- **Several colours / layers** to different woods (one drawing, three woods).
- **Pruning ncCut2D's other cuts** (outside, inside, chamfer, tabs): the prototype carries them; delete once
  the dialog is settled.
- A gentler entry for the V-bit than a straight plunge on the wall's line (ramp along it).

## Open questions

- Default glue gap and extra height: 0.2 mm and 1 mm are guesses; the user's hand-cut example decides.
- Which V-bit angle the user wants by default: 60° (steeper, tighter fit, deeper) or 90°.
- Whether the plug's face should be inset slightly more (a tolerance) for tight pockets.

## Status

See the notes at the end of the repo's `.claude/CLAUDE.md` (local).
