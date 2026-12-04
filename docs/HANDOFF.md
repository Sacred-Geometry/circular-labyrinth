# Handoff · circular-labyrinth

Updated 4 Dec 2026, after S9 (PR #5). Phase 2 (Shared design core) is complete.

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18 (φ ft walls, 10 ft paths), even-step inverted heights, a glass grand dome with a 13′ oculus, and a golden sphere. Options include the base diameter, wall : path ratio, Fibonacci ring heights, profile presets, the roofs, the finishes, six center pieces, the wall styles, ivy, torches, floor lights, drainage, the entrance direction, the first turn (mirror), latitude and Walk the path. Design also holds presets, saved designs, JSON and PNG export.

## This session (S9)
- **Presets** section at the top of Design (`#preset`): Classic pyramid, Pantheon, Glass pavilion, Garden hedge, Night fire (`PRESETS`, full designs over `CFG_DEFAULT`). They don't touch entrance direction, mirror or latitude unless listed (Pantheon sets latitude).
- **My presets**: `#presetName`, `#presetSave`, `#presetDel` (two clicks to delete). Stored in `localStorage` key `phiCircle2.presets` as `[{name, cfg}]`, up to 30, cached in `MYC`.
- **Copy JSON / Paste JSON** (`#cfgCopy`, `#cfgPaste`, `#cfgBox`, `#cfgApply`): a design is a flat object, `{app, v, dia, ratio, heights, roof, finish, oculus, centerPiece, inlay, infill, palette, bearing, mirror, lat, season, time, torches, drains, ivy, floor}`. `getConfig()` writes it, `cleanConfig()` whitelists and range-checks pasted input, `applyConfig()` applies a partial or full design and rebuilds once. `syncPreset()` runs from `save()` and shows Custom when the settings match nothing.
- **Export PNG** (`#pngBtn`, `exportPNG()`): current view, view offset cleared, canvas resolution, no labels. Works as a download on Pages.
- Outside audits ran at the milestone. One note held up (re-parsing storage on every save) and is fixed.

## Known problems
- Night bloom from flames and the Tesla coil can still look strong on some screens (S12).
- The spoke arcade is a recess in the same stone, so it reads mostly by shading.
- Below about 40′ the paths are under 5′: garden scale. The plaza, its trees and the plan frame stay sized for 89′, and the walk starts 26′ outside the wall at any diameter.
- Not yet ported to square-labyrinth: S7 controls, the S8 mirror, and the S9 presets, JSON and PNG (`preset`, `presetName`, `presetSave`, `presetDel`, `cfgBox`, `getConfig`, `cleanConfig`, `applyConfig`, `exportPNG`).

## Next
S10 (Sonnet · high): stone, metal and pattern library. Phase 3 begins.
