# V-carved signs: the order they are cut in, and where the time goes

**Status (2026-12-26): built** (`src/core/order.js`, `byLetter` and `vOpen` in `src/core/paths.js`, `widerVbit` in
`src/core/inlay.js`). Measured afterwards on the same sign, with the finished board the same as before in simulation:

| V-bit | Before | After |
| --- | --- | --- |
| 1/4" 60 degrees | 13.3 min | 12.8 min |
| 1/4" 90 degrees | 11.4 min | 10.9 min |
| 11/16" 90 degrees | 8.9 min | 7.6 min |
| 1-1/4" 120 degrees | 4.7 min | 4.1 min |

- Text is cut in the order it was typed, whatever its angle; a drawing's shapes in rows from the top, unless that means over
  half again as much travel as going to the nearest next.
- The plan keeps its list of operations; `p.order` says which stretch of which operation's moves runs when, and the
  program, the times, the simulation and the playback all follow it (`cutRuns`).
- Skipping repeat passes applies to an inlay's pocket and plug too. Their order is as it was.
- The suggestion takes a V-bit of the same angle over a faster one of another. It plans and times up to four programs, so it
  runs in a worker of its own, ended when anything changes: planning never waits for it.
- With mixed styles, the V-carved letters come first, then the single-line ones, then the outlined ones, each in order.

What follows is the review and plan as written before that.

Measured on VERY CREATIVE in Allerta Stencil, 3" (76 mm) letters, 816 mm wide, hardwood, with the V-bits in the Pi's
Tool Library. Times are worked out from the toolpaths, not timed on the machine.

## What it does now

With a 1/4" 60 degree V-bit: 13.3 minutes, in four trips over the whole sign.

| Pass | Time |
| --- | --- |
| Walls, up to 3 laps each | 3.6 min |
| Narrow places, along their middle | 0.4 min |
| The flat floor, in rings 0.4 mm apart | 8.2 min |
| Down the middle of what the rings leave | 1.1 min |

Each trip starts at whichever shape comes first in the drawing (a middle letter here), goes to the nearest one next, runs
to one end, then comes back for the other half. No reason for that but the code: "nearest next" was written for holes and
pockets scattered over a board.

## Does another order matter more?

- **Shallow to deep: yes, but within a letter.** Each wall is cut in levels, so the bit never takes the full depth at once,
  and the walls come before the floor's rings, which only shave a band beside what is cut. That must stay.
- **One depth over the whole sign, then the next: no.** It would cross the sign once for each level and gain nothing on a
  solid board that is held down.
- **An end mill first, then the V-bit: yes**, when both are used: one tool change instead of one for each letter.
- Otherwise the order is free. So: **left to right, top line first, each letter finished before the next.**

## What would save time

| Change | Now | After |
| --- | --- | --- |
| 1. A V-bit wider than the strokes, 11/16" 90 degrees | 13.3 min | 8.9 min |
| ... or 1-1/4" 120 degrees (5.2 mm deep at most) | 13.3 min | 4.7 min |
| 2. No second pass where the wood is already cut (that 90 degree bit) | 8.9 min | about 7.7 min |
| ... Roboto letters, the same bit | 12.0 min | about 8.4 min |
| 3. Letter by letter, left to right (1/4" 60 degrees) | 13.3 min | 12.8 min |

1. **The bit.** The strokes are 8.4 mm wide and the bit 6.35 mm, so it can't make the V in one go: it stops at 5.5 mm and
   shaves a 2 mm floor, ring by ring. It also leaves fine ridges in that floor, up to about 0.35 mm by the geometry. A
   wider bit cuts the whole V along the middle of the stroke, with no floor. The dialog should say so, with the time
   saved and a button, as it does for a wider lip. It should not change the bit by itself: the angle changes the look.
2. **Repeated passes.** Down the middle of a stroke, every level runs the path's whole length, even where an earlier
   level already reached the bottom. Only the parts still to be cut need the next level.
3. **The order.** It saves little time, but it is easier to follow, and a stopped job leaves whole letters done.

## How

- `vOpen` (`src/core/paths.js`): each level cuts only the stretches still above their depth, lifting over the
  rest where that is quicker than running on.
- Reading order: shapes in rows (top first), left to right in each. For signs, V-carved or end milled. A drawing whose
  shapes are scattered keeps "nearest next" when that travels clearly less, but starts at the front left.
- The V-bit's passes are grouped by letter: walls, narrow places, rings, middles, then the next letter. The Operations
  list still shows them as they are now, each with its switch.
- Inlays: left as they are at first. The pocket and plug are proven only in simulation, and order adds nothing to the fit.

## Checks

- Same depth at every point of the board as before (the height map, before and after), on text and on the fixtures.
- No fast moves through wood; no level deeper than its share at any point.
- Letters come out in reading order on two lines of text, with mixed sizes and with single-line letters.
- The times above, again, on VERY CREATIVE.
