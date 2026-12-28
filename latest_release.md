Seventh beta of **inlays**: one fix. If you cut pockets with an end mill, please update.

- **Fixed:** in a pocket or stroke only slightly wider than the end mill, the finishing pass could plunge to the full
  depth in one go. That happened with the Balanced and Smooth finishes, for example a 6.76 mm square with a 1/4" bit or
  a 3.6 mm one with a 1/8" bit. These are now cut in normal step-downs. Beta.6 fixed this for narrow strokes, but still
  missed these sizes.
- The README pictures show the current dialog.

New in beta.6: signs with an end mill, signs cut in reading order, every V-bit angle you own, the V-bit's tip width, and
saved programs that open again.

**Beta:** cut your first inlay or sign in scrap. This fix, end mill signs, the cutting order and the tip width have been
checked in simulation, not yet in wood. The spindle power figures are estimates not yet checked by a cut.
