# Ancient Temple Bridge — environment design (reference sketch)

Source: `resources/bridge-sketch.jpg` (user-supplied, 2026-12-15).

Sketch modules → game implementation (`src/main.js`):
- Straight Bridge — main endless stone causeway (flagstones, torch posts)
- Left/Right Turn (90°) — perpendicular spur bridges branching sideways
  to the cliffs every other segment (visual module; track stays straight
  so controls/collision are unchanged)
- Broken Bridge (Gap) — `gap` obstacle: black pit, jagged rocks,
  splintered planks, hanging broken planks + ropes, coin arc over it
- Low Arch (Passage) — stone arch gates over the track with gold sun
  disc, torches and hanging vines; hero runs underneath
- Stairs (Up) — side staircases descending the cliffs beside each arch
- Carved stone railings — inset dark panels with gold sun emblems and
  moss between torch posts
- Obstacle Items: Spiked Log (new: iron bands + spikes), Crate (new:
  stacked wooden crates w/ X-brace), Stone Block (`rock`), Low Wall
  (`wall`), Fire Torch (`fire`), Spike Trap (`spikes`)
- Environment: Temple Pillar (arch pillars), Banner (temple banners),
  Statue/Rock (boulders), Vine (hanging vine spheres on arches)
- Setting: deep valley below (canyon walls, river at −42 m, waterfall
  ribbons + foam, horizontal mist layers), foggy mountain layers and a
  big destination temple silhouetted on the horizon
