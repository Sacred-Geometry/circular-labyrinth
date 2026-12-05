# Handoff · circular-labyrinth

Updated 5 Dec 2026, after S15. Phase 3 (Elements and decoration) continues.

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18, even-step inverted heights, a glass grand dome with a 13′ oculus and a golden sphere. Design holds presets, saved designs, JSON and PNG export, the form, roofs, six center pieces, six wall styles (hedge and shrub walls among them), materials (stone, metal, pattern), ivy, seasonal vines and cornice planters, torches, floor lights, drainage, water, entrance direction, mirror, latitude, Rain and Walk the path.

## This session (S15)
- **Planting** section in Design: `#tVines`, `#tPlanters`; **Shrub walls, low** is a new Walls option (`infill: shrub`). Design JSON gains `vines`, `planters` (still `v: 2`). The sun season select now reads Winter, Spring (value 80, was "Equinox"), Summer, Autumn (new, value 266), and the season also drives the planting.
- Section `// ---------- planting ----------`: one model for all foliage. Items (`plantItem`) carry a height fraction `yF` and a random rank `u` in instanced meshes (`REF.seasonal`); `setSeasonal()` / `applySeason()` re-lay matrices and colours on a season change, no rebuild. `SEASONS` holds reach (winter 1/φ², spring 1/φ, summer and autumn full wall), leaf density, colours and petals.
- `buildVines`: 108 vines at the default (21 · 13 · 8 · 5 piers a ring, both faces, plus the spoke faces, one per 8′), stems as thin instanced cylinders, ivy leaves, a few flowers. `buildShrubs`: blob chains 5′ high, φ² thick (spacing 1.5′) along each ring (not the ring that carries the dome) and spoke; flowers in spring and summer. `buildPlanters`: one φ³ ft stone trough over every arcade bay (never on a pier, so clear of the coils), soil, shrub blobs, flowers and trailing ivy; none on the dome-bearing ring; shown on stone and colonnade cornices.
- `setInfill()` handles visibility: vines hide in colonnade and shrub modes (they show on hedge walls), planters hide with the stone cornice, shrub groups show only in shrub mode.
- Hedge walls no longer stop at 13′: they follow the full ring height (I4). New presets Vine court and Shrub garden; Pantheon and Glass pavilion turn vines and planters off. Specs and notes have a `Planting` row (`plantSpec()`).
## Known problems
- The plasma globes and ring coils are lit by their arc lines and emissive glass only (no point lights), and the globes use one shared transparent material, so they show little against bright daylight.
- Wind chimes make no sound, and the banner cloth is a shader bend, not a simulation.
- Only 6 point lights serve all the torches, so the light pools do not follow each torch's own ignition.
- The spoke arcade is a recess in the same stone, so it reads mostly by shading.
- Below about 40′ the paths are under 5′: garden scale; the plaza and plan frame stay sized for 89′. Spiral paving squares are 8′ at most.
- The reflecting ring mirrors the sky through the environment map only: no planar reflection of the walls.
- README still lists the S8 to S10 features and none of S11 to S13 (S20 is the README pass).
- Plaza trees, grass and the sky do not follow the season; only the planting does. Torches and plasma fixtures stay on hidden stone walls in hedge and shrub modes (sconces float; coils and banners hide with the stone).
- Not yet ported to square-labyrinth: S7 controls, the S8 mirror, the S9 presets, JSON and PNG, the S10 materials and the S11 water and the S12 torch controls and the S13 wind elements and S14 plasma and S15 planting (`buildVines`, `buildShrubs`, `buildPlanters`, `setSeasonal`, `plantSpec`, `buildPlasma`, `plasmaSpec`, `buildWater`, `setRain`, `buildRain`, `holeSpots`, `buildTorches`, `rebuildTorches`, `setWind`, `windTick`, `buildBanners`, `buildChimes`).
## Next
S16 (Sonnet · high): Statues library.
