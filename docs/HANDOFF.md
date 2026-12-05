# Handoff · circular-labyrinth

Updated 5 Dec 2026, after S11 (PR #9). Phase 3 (Elements and decoration) continues.

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18, even-step inverted heights, a glass grand dome with a 13′ oculus and a golden sphere. Design holds presets, saved designs, JSON and PNG export, the form, roofs, six center pieces, five wall styles, materials (stone, metal, pattern), ivy, torches, floor lights, drainage, water, entrance direction, mirror, latitude, Rain and Walk the path.

## This session (S11)
- **Water** section in Design, four options, all off by default: `#tRills`, `#tReflect`, `#tSpouts`, `#tCascade`. `buildWater()` (called from `buildMonument()` and on each toggle) rebuilds only `REF.water`; `waterRills`, `waterReflect`, `waterSpouts`, `waterCascade` build the parts. Layout helpers: `rillRuns()`, `poolGeo()`, `zAt()`; `SCUPPERS` = 13.
- Rills: two, in the east and west spoke corridors, 1/φ wide between 1/φ² curbs, head basin to grate, flowing outward. Reflecting ring: φ² wide, φ² off the plinth, open on the entrance causeway. Spouts: 8 on the corridor-facing spoke walls, falling into the wall-foot slot drains. Cascade: 13 scuppers and φ-wide sheets on ring 0 (the drum under a grand dome). Hidden with hedge or colonnade spoke walls (spouts) or a hedge outer wall (cascade) in `setInfill()`.
- **Rain** view (`data-v="rain"`, `#rainHud`, `#rainRate`): `setRain()`, `buildRain()`, `updateRainHud()`. Rain streaks fall only where the sky is open, a catch circle sits under the oculus, `M.drain` and `M.sump` glow, blue dots run the network, and the HUD gives gal/min for the oculus and roof. The roof is ghosted (`ghostRoof()`).
- `holeSpots(d)` gives the 34 golden-angle drain positions to both `buildDrains()` and the rain view. `buildRoof()` now also returns `a`, `ro`, `ys` and `hAt(r)`.
- Design JSON is still `v: 2`, with optional `rills`, `reflect`, `spouts`, `cascade`. New preset **Water court**.

## Known problems
- Night bloom from flames and the Tesla coil can still look strong on some screens (S12).
- The spoke arcade is a recess in the same stone, so it reads mostly by shading.
- Below about 40′ the paths are under 5′: garden scale. The plaza, its trees and the plan frame stay sized for 89′.
- The spiral paving squares are 8′ at most, so on 10′ paths only part of the spiral shows at once.
- The reflecting ring mirrors the sky through the environment map only: no planar reflection of the walls.
- README still lists the S8 to S10 features and none of S11 (S20 is the README pass).
- Not yet ported to square-labyrinth: S7 controls, the S8 mirror, the S9 presets, JSON and PNG, the S10 materials and the S11 water (`buildWater`, `setRain`, `buildRain`, `holeSpots`, the four toggles).

## Next
S12 (Sonnet · medium): torches, braziers and a night program.
