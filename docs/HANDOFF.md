# Handoff · circular-labyrinth

Updated 5 Dec 2026, after S10 (PR #7). Phase 3 (Elements and decoration) has begun.

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18, even-step inverted heights, a glass grand dome with a 13′ oculus and a golden sphere. Design holds presets, saved designs, JSON and PNG export, the form, roofs, six center pieces, five wall styles, three material sets, ivy, torches, floor lights, drainage, entrance direction, mirror, latitude and Walk the path.

## This session (S10)
- **Materials** section in Design replaces the dock palette select: `#stone` (travertine, limestone, sandstone, granite, marble, basalt, onyx, plus board-formed concrete), `#metal` (bronze, brass, silver, gold, copper, steel) and `#pattern` (ashlar, incertum, herring, spiral). Data: `STONES`, `METALS`, `PATTERNS`. `applyStone()` rebuilds wall and floor textures, `applyMetal()` recolours `M.metal`, `M.accent` and `M.screen`; `applyMaterials()` does both.
- `makeStone(p, mode, tile, S, SY)` gained modes `incertum` (jittered Voronoi), `herring` (bricks 1 : 2, 4φ repeat) and `fibo` (squares 8·5·3·2·1·1 in a 13′ × 8′ repeat, spiral line in the metal's ink). Patterns change the floor (`M.walk`); walls stay ashlar except `incertum`. The plaza keeps its own pavers.
- Metal colours the center inlay line (`makeInlay(mode, ink)`).
- **Center image**: `#imgBtn`, `#imgFile`, `#imgClear`, option `image` in `#inlay`. Cropped square, 1024 px, set in a metal ring, stored as a JPEG in `localStorage` `phiCircle2.image`. Not in Copy JSON; a design asking for it without an image falls back to the sunflower.
- Design JSON is `v: 2`, with `stone`, `metal`, `pattern`. Old `palette` values map through `LEGACY_PALETTE` in saved state, My presets and pasted JSON.

## Known problems
- Night bloom from flames and the Tesla coil can still look strong on some screens (S12).
- The spoke arcade is a recess in the same stone, so it reads mostly by shading.
- Below about 40′ the paths are under 5′: garden scale. The plaza, its trees and the plan frame stay sized for 89′.
- The spiral paving squares are 8′ at most, so on 10′ paths only part of the spiral shows at once.
- Not yet ported to square-labyrinth: S7 controls, the S8 mirror, the S9 presets, JSON and PNG, and the S10 materials (`stone`, `metal`, `pattern`, `imgBtn`, `imgFile`, `imgClear`, `applyStone`, `applyMetal`, `STONES`, `METALS`, `PATTERNS`).

## Next
S11 (Sonnet · high): water features and drainage.
