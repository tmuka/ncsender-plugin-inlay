# Signs with an end mill: a plan

**Status (2026-12-26):** built on branch `feat/end-mill-signs`; simulated, not yet cut in wood.

**Is it sensible? Yes, for signs.** A stencil font is drawn for it: every letter is made of strokes of nearly one width,
and wood bridges hold the middles of A, O, 8. So an end mill can cut the letters to a flat floor, or right through the
board (a cut-out sign, or a stencil to paint through), and nothing falls out. A V-bit alone can do neither.

It is not for inlays. A straight-walled inlay needs the pocket's and the plug's corners rounded to match and has no
taper to close the joint; that would be its own project.

## What was measured

Both stencil fonts in the plugin, every letter. "Smallest letters": the height of a capital at which the bit still
enters every part of A-Z, a-z and 0-9 and only rounds the strokes' ends (`enters` in `src/core/inlay.js`; its limit was
set by eye on drawings of what each bit leaves). The dialog works it out for the words typed, often a little less.

| Font | 1/16" bit | 1/8" bit | 1/4" bit | Wood bridges |
| --- | --- | --- | --- | --- |
| Allerta Stencil | 21 mm | 41 mm (1.6") | 82 mm (3.2") | 5.5 % of the height (lowercase y 4 %) |
| Stardos Stencil Bold | 33 mm | 66 mm (2.6") | 132 mm (5.2") | 3.4 to 6 % (V the thinnest) |
| Stardos Stencil | 40 mm | 79 mm (3.1") | 159 mm (6.3") | 2 to 6 % (M the thinnest) |

- **Loose middles:** none in A-Z, a-z, 0-9 of either font. Only `#` has one. Roboto Bold and Bebas Neue have them in A, B,
  D, O, P, Q, R, 0, 4, 6, 8, 9.
- **Bridges are thin when small:** Allerta at 50 mm leaves 2.8 mm of wood, at 100 mm 5.6 mm.
- **Any bold font works at a depth** (not through): Roboto Bold's capitals and digits fit a 1/8" bit from about 27 mm.

Cutting time for WORKSHOP in Allerta, softwood, Balanced, with the bits in the Pi's Tool Library (estimated from the
toolpaths, not run on the machine):

| Letters | V-carve, as now | End mill, 3 mm deep | End mill, through 12 mm |
| --- | --- | --- | --- |
| 50 mm | 4.5 min | 8 min (1/8") | 30 min (1/8") |
| 100 mm | 15 min | 5 min (1/4") | 15 min (1/4") |

So it pays for big letters, for a flat painted floor, and for cutting through. For small letters the V-carve stays better.

## What the user sees

The **Sign** card in step 1 gets one choice at the top, with a picture for each, as the start screen has:

**Cut with: V-bit | End mill**

With **End mill**:

- **Depth**: a number (3 mm to start with), or **Through the board**.
- The V-bit angle, tip width and Max depth fields go away: they mean nothing here.
- Which bit is used, and the smallest these words can be with it.
- Line depth stays, for single-line letters and Outline ones.

It works on any drawing's closed shapes, not only text. Steps 2 to 4 stay as they are.

## What it warns about

- **Too small for the bit:** "Parts of the letters are narrower than the 1/8" bit and stay uncut. Make them about 41 mm
  tall, or use a smaller bit." The height is worked out from the letters in use.
- **Loose middles** (Through only): "3 middles will fall out (as in O and A). Use a Stencil font, or don't cut through."
  Typed text gets a button that sets a stencil font.
- **Thin bridges** (Through only): the narrowest wood between two cuts, when it is under 3 mm. It also catches letters
  set too close together. 3 mm is a starting guess, to settle in wood.
- **Bit too short** for the board (the 1/16" Flat's flutes are 4.8 mm, so it can't go through 12 mm).

## How it is built

- **Settings:** `inlay.sign.cut` ('vbit' as now, or 'endmill'), `sign.flatDepth` (3), `sign.through` (false). Also in
  `src/core/saved.js`'s list of what is read back, so a saved program reopens with them. Old jobs have none: V-bit.
- **Planner:** `planFlatSign` in `src/core/inlay.js`, called by `planInlay` for a sign set to End mill. Region:
  `signRegion(a)`. One `pocket` op (role `letters`) and, where it saves time, the second end mill (role `letters2`).
  The bit: the three biggest that get
  everywhere (`enters`) are timed and the fastest is used. `clearing` (`twoBits` and its helpers) and `signLines` moved
  out of `planPart` so both call them. Lines
  use the small end mill here instead of the V-bit, so the program needs no V-bit at all.
- **Through** is the same op to `-throughDepth` (0.3 mm into the spoilboard). The whole letter is cleared, so no loose
  strip of wood is left to catch the bit. Following only the outline would save about a quarter on 100 mm letters
  (11 min instead of 15), but leaves narrow strips to hold with tabs: later, if big letters call for it.
- **Checks to let through:** `tooDeep` and the "board no thicker than its cut" warning hold Load back today; a
  through sign means to go below the board. Step 4 says instead how far it goes into the spoilboard.
- **Bits:** no bit under 1 mm is chosen by itself (the library has a 0.6 mm engraver). Any can be picked in Operations.
- **Unchanged:** the V-carved sign, Pocket, Plug and Surface give the same programs as before, byte for byte.

## Order of work

1. Settings, `planFlatSign` at a depth, the choice in the Sign card.
2. Through: the depth, the loose-middle and bridge warnings, the step 4 checks.
3. The "smallest letters" line, the stencil font button, pictures, README.
4. Independent review, fixes, then a test version on the Pi (asked first).

## Checks

- Simulated on a height map, both fonts, 1/8" and 1/4" bits: nothing cut outside the letters, the floor flat at its depth,
  inside corners rounded by the bit's radius and no more, every bridge left standing at full height.
- Through: the board open everywhere a letter is, and no fast move below its top.
- The smallest-letters figure: at that height every part of the word is cut; 10 % smaller, the warning shows.
- The programs from before (all parts, the fixtures): identical.
- In the dialog at 1920 x 1080 and 1080 x 1920, in mm and inches; a saved end mill sign reopens as one.
- **On the machine:** one word at 3 mm deep and one through thin plywood, to settle the 3 mm bridge figure.

## Left for later

- Tabs or bridges added to a normal font, so Roboto could be cut through.
- A small V-bit chamfer round the letters' top edge (the core has the operation; it needs a second bit).
- Cutting the sign's own outline (a rounded board, holes to hang it).
- Straight-walled inlays.

## After the independent review (2026-12-26)

- **Tight strokes:** where a stroke is only just wider than the bit, the roughing pass (0.2 mm off the walls) doesn't fit, and
  the finishing pass cut it at full depth. Such places are now cleared first, in normal step-downs (`unroughed` in
  `src/core/paths.js`). V-carved signs that use an end mill for the floor get this too; pockets and plugs were not affected.
- **Which bit fits** is judged the same whatever the text's angle or size. Specks no bit could cut are named, and no longer
  decide the bit for the rest. The smallest size is worked out at that size, since details too fine to count now may count then.
- **The second, smaller bit** (role `letters2`) is checked for reach and fit like the first.
- **Known limit:** letters that touch (TT and ry in Stardos Stencil Bold) count as one shape with a narrow neck, so a finer bit
  or bigger letters are asked for than needed. More letter spacing puts it right. Tips sharper than about 18 degrees do the same.
