# Handoff · circular-labyrinth

Updated 5 Dec 2026, after S14. Phase 3 (Elements and decoration) continues.

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18, even-step inverted heights, a glass grand dome with a 13′ oculus and a golden sphere. Design holds presets, saved designs, JSON and PNG export, the form, roofs, six center pieces, five wall styles, materials (stone, metal, pattern), ivy, torches, floor lights, drainage, water, entrance direction, mirror, latitude, Rain and Walk the path.

## This session (S14)
- **Plasma** section in Design: `#arcRate` (still, slow, lively, storm; default lively = 0.07 s, as the old center coil), `#arcColor` (violet, blue, white, rose, green), `#tCoils`, `#tGlobes`, `#tFence`. All are in the design JSON (`arcRate`, `arcColor`, `coils`, `globes`, `fence`, still `v: 2`).
- `buildPlasma(grp, rings, bearK, d)` (section `// ---------- plasma ----------`): small coils (21 · 13 · 8 · 5 per ring, on piers where the ring is arcaded) on the cornice tops, skipping the ring that carries the dome (so none on the outer ring at the default); a glass globe on a plinth on the sill of every open arcade bay (66 at the default, only with Open arcades). Fences are six posts and two rails (`fenceAt`). Arcs are two shared `LineSegments` (coils, globes) redrawn by one `anims` entry at the arc rate.
- `arcCol()`, `arcDt()`, `setArcLook()` also drive the center Tesla coil (glow sprite, light, arc color and rate). Rate changes are live; color, coil and globe toggles call `rebuild`; the fence toggle only flips visibility in `setInfill()`.
- With globes on, `buildChimes(grp, rings, clear)` hangs the chimes 2.1′ shorter (60 instead of 66 at the default; bays too short to clear them get none).
- Specs: new `Plasma` row and a line in the design notes (`plasmaSpec()`).

## Known problems
- The plasma globes and ring coils are lit by their arc lines and emissive glass only (no point lights), and the globes use one shared transparent material, so they show little against bright daylight.
- Wind chimes make no sound, and the banner cloth is a shader bend, not a simulation.
- Only 6 point lights serve all the torches, so the light pools do not follow each torch's own ignition.
- The spoke arcade is a recess in the same stone, so it reads mostly by shading.
- Below about 40′ the paths are under 5′: garden scale. The plaza, its trees and the plan frame stay sized for 89′.
- The spiral paving squares are 8′ at most, so on 10′ paths only part of the spiral shows at once.
- The reflecting ring mirrors the sky through the environment map only: no planar reflection of the walls.
- README still lists the S8 to S10 features and none of S11 to S13 (S20 is the README pass).
- Not yet ported to square-labyrinth: S7 controls, the S8 mirror, the S9 presets, JSON and PNG, the S10 materials and the S11 water and the S12 torch controls and the S13 wind elements and S14 plasma (`buildPlasma`, `plasmaSpec`, `buildWater`, `setRain`, `buildRain`, `holeSpots`, `buildTorches`, `rebuildTorches`, `setWind`, `windTick`, `buildBanners`, `buildChimes`).

## Next
S15 (Sonnet · high): Vines and planted walls.
