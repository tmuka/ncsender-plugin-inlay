// The inlay in section (the settings as a drawing): the pocket board with its V pocket, and the plug seated in
// it, a glue gap above the floor, its backing slab standing a surface gap above the board, with
// the lip round it. Millimetres, y down: 0 is the pocket board's surface. Pure numbers: the dialog draws them
// (ui/section.js) as the settings change, and the tests check them.

export function sectionGeometry(inlay, k) {
  const num = (v, min, fallback) => (Number.isFinite(v) && v >= min ? v : fallback);
  const d = num(inlay.depth, 0.1, 3);
  const g = Math.min(num(inlay.gap, 0, 0.5), d - 0.05);
  const e = num(inlay.extra, 0, 2.5);
  const padLip = num(inlay.pad, 0, 6);
  // Cut out along its foot, the plug has no lip: its side is the V-bit's path. Not cut out, the lip stays in the board.
  const lip = inlay.cutout && inlay.cutout !== 'off' ? 0 : padLip;
  const Tp = num(inlay.pocket?.thickness, 0.5, 19), Tg = num(inlay.plug?.thickness, 0.5, 15);
  const db = d - g;          // the plug's sloped wall: as tall as the pocket's less the gap
  const dm = db + e;         // the plug's cut: the wall and the straight foot
  const W0 = 2 * d * k + 6;  // the opening at the surface: a stroke with a 6 mm floor
  const backing = Math.max(0, Tg - dm);
  const side = Math.max(8, padLip + 3); // pocket board past the opening, each side
  const dk = d * k, bk = db * k;
  // The pocket board's outline, and the plug's (with its backing slab and lip)
  const board = [[-side, 0], [0, 0], [dk, d], [W0 - dk, d], [W0, 0], [W0 + side, 0], [W0 + side, Tp], [-side, Tp]];
  const plug = [[bk, db], [0, 0], [0, -e], [-lip, -e], [-lip, -e - backing], [W0 + lip, -e - backing], [W0 + lip, -e], [W0, -e], [W0, 0], [W0 - bk, db]];
  return {
    d, g, e, lip, Tp, Tg, db, dm, W0, backing, k,
    board, plug,
    x0: -side, x1: W0 + side, y0: -e - backing, y1: Tp,
    // The things worth telling the user
    issues: [
      ...(d >= Tp ? ['pocket'] : []),     // the pocket is as deep as its board
      ...(backing < 1 ? ['backing'] : []), // the plug's board leaves under 1 mm behind the lip
    ],
  };
}
