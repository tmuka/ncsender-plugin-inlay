# inlays

V-bit inlays inside ncSender: one drawing, two programs.

- **Pocket** for the dark wood: a flat end mill clears the floor, then a V-bit cuts the sloped wall.
- **Plug** for the light wood: the drawing mirrored, a V-bit cuts the plug's sloped wall inside a cleared
  floor round it (a lip of backing for a bandsaw or flush trim router), and the plug stands a little proud so you can
  plane or sand it flush after gluing. Optionally cut the plug out through the lip, with or without tabs.
- A third program, **Surface**, takes the plugs' backing off flush with the pocket board after gluing, as the guide does.
- Each part has its own wood, thickness, stock and zero. Both use the same V-bit so the walls match.
- Opens DXF, SVG, PDF and Illustrator drawings (shapes to inlay: letters, a logo). Tools come from your Tool
  Library; speeds and feeds from the material.
- Narrow places: as deep as each place's width lets the V-bit go (a V-carve), so thin strokes and sharp corners
  stay crisp; the V-bit clears what the end mill can't reach.
- Speeds and feeds from [ncsender-feeds](https://github.com/tmuka/ncsender-feeds), with passes held to what your
  spindle can turn (Spindle power, 2.2 kW unless you change it).
- Draws the pocket and the plug in section as you change the settings: depth, glue gap, surface gap, lip, V angle, and the cut-out.
- Previews each cut on a model of its stock and checks for collisions. **Load into ncSender** loads the part you are
  looking at; **Save both programs to File Manager** saves the pair.

**Beta.** Tested in the dev harness and on one machine; cut your first inlay in scrap. The geometry and the plan are
in [docs/PLAN.md](docs/PLAN.md), with what it does not do yet (straight-bit inlays, plugs as separate pieces for
AutoFit). Started from
[ncCut2D](https://github.com/tmuka/ncsender-plugin-nccut2d) (itself from ncCAM and ncLaser, GPL-3.0).
