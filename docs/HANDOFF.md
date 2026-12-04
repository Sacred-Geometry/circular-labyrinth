# Handoff · circular-labyrinth

Updated 4 Dec 2026, after S7 (PR #1).

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18 (φ ft walls, 10 ft paths), even-step inverted heights, a glass grand dome with a 13′ oculus, and a golden sphere. Options include the profile presets, the roofs, the finishes, six center pieces, the wall styles, ivy, torches, floor lights, drainage, the entrance direction, latitude and Walk the path.

## This session (S7)
- **Base diameter**: 21′ to 89′ in whole feet. The plan scales with it; heights do not.
- **Wall : path**: stops at 1 : 3 · 4 · 4.24 (φ³) · 5 · 6 · 6.18 (10/φ, default) · 6.85 (φ⁴) · 7 · 8. The center chamber keeps its 89′ proportion and the walls and paths share the rest, so 1 : 3 is close to the study model.
- **Ring height sliders**: they snap to Fibonacci 3 to 55. The five profiles are presets; moving a slider selects Custom.
- **Domes**: a dome is offered only when its ring is at least 11′-2⅞″, enough for a 10′ doorway, and a Fibonacci apex of 55′ or less fits above it. The grand dome is limited to a hemisphere and must clear the inner rings; the center dome may rise at most φ³ × its radius. The Roof note explains why a dome is off.
- The layout is now computed in `setLayout(dia, ratioIndex)`; `layoutRoute()` rebuilds the route and the views. `buildBase()` and `buildPeople()` can be rebuilt. `domeFit(kind)` decides when a dome is offered.

## Known problems
- Night bloom from flames and the Tesla coil can still look strong on some screens (S12).
- Spoke walls are plain stone (S8).
- Below about 40′ the paths are under 5′, so it is a garden-scale model. Center pieces shrink, but torches, ivy and people stay human size.
- The plaza, its trees and the plan sheet's frame stay sized for 89′.

## Next
S8 (Sonnet · medium): mirror option (turn left first) and spoke-wall detailing. Port the S7 controls to square-labyrinth with the same ids: `dia`, `ratio`, `h0`–`h3`, `ratioNote`, `sizeLine`.
