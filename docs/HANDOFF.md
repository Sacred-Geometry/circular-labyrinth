# Handoff · circular-labyrinth

Updated 5 Dec 2026, after S12 (PR #11). Phase 3 (Elements and decoration) continues.

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18, even-step inverted heights, a glass grand dome with a 13′ oculus and a golden sphere. Design holds presets, saved designs, JSON and PNG export, the form, roofs, six center pieces, five wall styles, materials (stone, metal, pattern), ivy, torches, floor lights, drainage, water, entrance direction, mirror, latitude, Rain and Walk the path.

## This session (S12)
- **Torches and night** section in Design: `#torchStyle` (sconce, brazier, lantern), `#flameColor` (warm, gas blue), `#torchCount` (`TORCH_COUNTS`: 13·8·5·3, 21·13·8·5, 34·21·13·8), `#tSeq` (dusk sequence), `#glow` (bloom, 0 to 100, default 50, saved locally but not in the design JSON) and `#duskPlay` (sweeps the sun 4 pm to 9:30 pm over 12 s).
- `buildTorches()` reads the three selects; `rebuildTorches()` rebuilds only the torch group. Each flame plane carries an `aThr` attribute: the dusk sequence lights torches outer circuit first, inward, at night 0.12 to 0.82. The flame shader takes `uNight` and `uBlue`. `torchSpec()` adds a Torches row to the specs.
- I5: flame brightness and bloom are lower (strength 0.22 × night, Tesla 0.2, threshold 0.9) and scaled by Night glow.
- Design JSON is still `v: 2`, with optional `torchStyle`, `flameColor`, `torchCount`, `seq`. Daytime flames are now off while the sequence is on.

## Known problems
- Only 6 point lights serve all the torches, so the light pools do not follow each torch's own ignition.
- The spoke arcade is a recess in the same stone, so it reads mostly by shading.
- Below about 40′ the paths are under 5′: garden scale. The plaza, its trees and the plan frame stay sized for 89′.
- The spiral paving squares are 8′ at most, so on 10′ paths only part of the spiral shows at once.
- The reflecting ring mirrors the sky through the environment map only: no planar reflection of the walls.
- README still lists the S8 to S10 features and none of S11 or S12 (S20 is the README pass).
- Not yet ported to square-labyrinth: S7 controls, the S8 mirror, the S9 presets, JSON and PNG, the S10 materials and the S11 water and the S12 torch controls (`buildWater`, `setRain`, `buildRain`, `holeSpots`, `buildTorches`, `rebuildTorches`).

## Next
S13 (Sonnet · medium): wind elements.
