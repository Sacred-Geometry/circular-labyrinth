# Handoff · circular-labyrinth

Updated 5 Dec 2026, after S16 (last step of phase 3, Elements and decoration). Phase 4 (Interactive info) is next.

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18, even-step inverted heights, a glass grand dome with a 13′ oculus and a golden sphere. Design holds presets, saved designs, JSON and PNG export, the form, roofs, center pieces, wall styles, materials, ivy, vines and planters, torches, plasma, wind, water, statues, entrance direction, mirror, latitude, Rain and Walk the path.

## This session (S16)
- Section `// ---------- statues ----------`. Three original CC0 figures (`statues/wayfarer.glb`, `bearer.glb`, `sky-watcher.glb`, meshopt-compressed, about 35 KB each) made by `tools/make-statues.mjs` (dev-only, not needed to view the site). `loadStatues()` reads them at boot with `GLTFLoader` and `MeshoptDecoder` and bakes float geometry (`FIG`); if they can't load, those options are disabled and the sphere, spiral and obelisk still work.
- `statueUnit(kind)` builds each statue 1 unit tall on a plinth in φ tiers (heights φ⁻³ · φ⁻¹ · φ⁻⁴ of F ÷ φ², base Ø F ÷ φ), scaled by F. Center piece gains the three figures and an obelisk (8′, `STATUE_F`). New `#niche` select (default none): the figures in turn, one figure, sphere, spiral or obelisk, one per spoke-wall recess (`buildNiches`, instanced, F = recess ÷ φ held to Q ÷ 2, on a stone drum 2φ high). Niches show only with stone spoke walls (`setInfill`).
- `niche` is in the design JSON (still `v: 2`), `KEYS`, `CFG_SEL`; `Statue court` preset; `Statues` spec row (`statueSpec()`). `arcadeLay()` was split out of `faceArcade`.
- Audit fixes: `disposeTree()` frees InstancedMesh buffers and sprite glow textures on every rebuild; `arcPath` no longer allocates; the wind shader cache key hashes the shader text.
## Known problems
- Only 10 spoke recesses are tall enough for a niche statue at the default; the spoke arcade still reads mostly by shading, so a statue stands against plain wall.
- Plasma globes and coils have no point lights; wind chimes are silent; only 6 point lights serve all the torches.
- Below about 40′ the paths are under 5′; no niche statue fits at Ø 21′. The reflecting ring mirrors the sky only.
- README lists the S8 to S10 features and none since (S20 is the README pass).
- Plaza trees, grass and sky do not follow the season; torches and plasma fixtures stay on hidden stone walls in hedge and shrub modes; niche statues hide in hedge, shrub and colonnade modes.
- Not yet ported to square-labyrinth: S7 to S16 (controls, mirror, presets, JSON and PNG, materials, water, torches, wind, plasma, planting, `buildNiches`, `statueUnit`, `loadStatues`, `disposeTree`) and the `statues/` files.
## Next
S17 (Opus · medium): Golden measures overlay, φ calipers.
