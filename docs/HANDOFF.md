# Handoff · circular-labyrinth

Updated 4 Dec 2026, after S8 (PR #3).

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18 (φ ft walls, 10 ft paths), even-step inverted heights, a glass grand dome with a 13′ oculus, and a golden sphere. Options include the base diameter, wall : path ratio, Fibonacci ring heights, profile presets, the roofs, the finishes, six center pieces, the wall styles, ivy, torches, floor lights, drainage, the entrance direction, the first turn (mirror), latitude and Walk the path.

## This session (S8)
- **Mirror**: `#mirror` select ("First turn inside", Right · as drawn / Left · mirrored plan) in the Site section. `setMirror()` sets `world.scale.x` to -1; the walk route, views, plan sheet (`scale(-1 1)` inside the rotate group), specs and design notes follow. Saved in `KEYS`. Sun, sky and the N arrow are not mirrored.
- **Spoke walls (I3)**: `faceArcade()` adds a raised sheet with arched recesses to each spoke face, using the rings' tier rule (`nT`, `rise`) and bays of about 10′ with opening : pier = φ : 1, plus a sill course. `spokeWalls()` also adds dentils under the cornice. The detail is stone only; the hedge and colonnade wall styles are unchanged.

## Known problems
- Night bloom from flames and the Tesla coil can still look strong on some screens (S12).
- The spoke arcade is a recess in the same stone, so it reads mostly by shading. A darker or lit recess would help.
- Below about 40′ the paths are under 5′, so it is a garden-scale model. Center pieces shrink, but torches, ivy and people stay human size.
- The plaza, its trees and the plan sheet's frame stay sized for 89′.
- Not yet ported to square-labyrinth: the S7 controls (`dia`, `ratio`, `h0`–`h3`, `ratioNote`, `sizeLine`) and the S8 mirror (`mirror`, `setMirror`).

## Next
S9 (Sonnet · high): presets and saved designs, like the Yin Yang Generator.
