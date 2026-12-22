Second beta of **inlays**: type text, make signs, and the V-bit angle you pick is used.

- **Type text** instead of opening a drawing: the editor from QuickLaser's Text tab (a font per selection, Letter
  Height, bold, italic, underline, alignment, your own .ttf/.otf/.woff fonts kept in the browser). The letters are the
  drawing, so they inlay as any drawing does. Reachable with a drawing open too.
- **Make: Inlay | Sign.** A sign is one board: V-carved by width (no plug), single-line letters and a drawing's open
  lines engraved, and letters set to Outline followed just inside their edge. Place the text with a 9-point origin and
  X/Y offsets.
- **V-bit angle:** with depth by width, the angle you pick is used even when its bit doesn't reach the full max depth.
  It carves as deep as it reaches, and an end mill clears the floor. Before, a deep blank max (a third of the board)
  could quietly switch to another angle.
- The pocket and the plug always get the same V-bit and the same depth (rounding on the mirrored plug could tip a
  borderline drawing to another bit).
- G-code comments are wrapped to 79 characters and keep to plain ASCII.

**Beta:** cut your first inlay or sign in scrap. The spindle power figures are estimates not yet checked by a cut.
