# Handoff · circular-labyrinth

Updated 5 Dec 2026, after S13. Phase 3 (Elements and decoration) continues.

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18, even-step inverted heights, a glass grand dome with a 13′ oculus and a golden sphere. Design holds presets, saved designs, JSON and PNG export, the form, roofs, six center pieces, five wall styles, materials (stone, metal, pattern), ivy, torches, floor lights, drainage, water, entrance direction, mirror, latitude, Rain and Walk the path.

## This session (S13)
- **Wind** section in Design: `#windDir` (8 compass points, wind *from*, default SW), `#windStr` (calm, light, fresh, strong, gale; default light), `#tBanners`, `#tChimes`. All four are in the design JSON (`windDir`, `windStr`, `banners`, `chimes`, still `v: 2`).
- `setWind()` (called from `setBearing()`) turns the fixed compass into the monument's frame and sets the shared uniforms `WU`. `windTick(dt, t)` runs in `loop()`: it adds gusts, advances the cloth phase, spins the sculpture and turns its vane. Calm stops all motion, so the page idles.
- `buildBanners()`: 13 banners (φ² × φ⁴ ft) hung from the outer cornice over the piers, bent in the vertex shader (`M.banner`). They are hidden when ring 0's stone is hidden (hedge, colonnade).
- `buildChimes()`: one chime per open arcade bay (66 at the default), five bars in φ^(−½) steps, shader sway (`M.chime`, follows the metal choice). Shown only with Open arcades.
- Center piece `kinetic`: 13′ mast, rotors of 8 · 5 · 3 arms at 3′ · 5′ · 8′, vane at the top. `buildCenter()` now returns `rotors` and `vane`; `ringWall()` also returns `openings`, `tiers`, `hw`.
- Banners and chimes cast no shadows (the shadow map is static and would not follow the shader bend).

## Known problems
- Wind chimes make no sound, and the banner cloth is a shader bend, not a simulation.
- Only 6 point lights serve all the torches, so the light pools do not follow each torch's own ignition.
- The spoke arcade is a recess in the same stone, so it reads mostly by shading.
- Below about 40′ the paths are under 5′: garden scale. The plaza, its trees and the plan frame stay sized for 89′.
- The spiral paving squares are 8′ at most, so on 10′ paths only part of the spiral shows at once.
- The reflecting ring mirrors the sky through the environment map only: no planar reflection of the walls.
- README still lists the S8 to S10 features and none of S11 to S13 (S20 is the README pass).
- Not yet ported to square-labyrinth: S7 controls, the S8 mirror, the S9 presets, JSON and PNG, the S10 materials and the S11 water and the S12 torch controls and the S13 wind elements (`buildWater`, `setRain`, `buildRain`, `holeSpots`, `buildTorches`, `rebuildTorches`, `setWind`, `windTick`, `buildBanners`, `buildChimes`).

## Next
Next unticked step in `docs/BUILD-PLAN.md`.
