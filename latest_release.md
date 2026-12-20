First beta of **inlays**: V-bit inlays inside ncSender, from one drawing.

- **Pocket** for the dark wood: an end mill clears the floor, the V-bit cuts the sloped wall. Narrow places go as
  deep as their width lets the V-bit go (a V-carve), and the V-bit clears what the end mill can't reach.
- **Plug** for the light wood, mirrored: the V-bit cuts the plug's wall inside a cleared ring (a lip to saw or trim),
  standing a glue gap above the pocket floor. Optionally cut out through the lip, with tabs.
- **Surface**: after gluing, takes the plugs' backing off flush with the pocket board, with the fastest bit that fits.
- Speeds and feeds from ncsender-feeds 0.3.0, with passes held to what the spindle can turn (Spindle power under
  Finish, 2.2 kW unless changed).
- Previews each cut on a model of its stock, checks for collisions, loads or saves all three programs.

**Beta:** cut your first inlay in scrap. The spindle power figures are estimates not yet checked by a cut.
