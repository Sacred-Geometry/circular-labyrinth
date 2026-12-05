# Handoff · circular-labyrinth

Updated 5 Dec 2026, after S19 (last step of phase 4, Interactive info). S17 and S18 were dropped by the owner. Phase 5 (Share and publish) is next.

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18, even-step inverted heights, a glass grand dome with a 13′ oculus and a golden sphere. Design holds presets, saved designs, JSON and PNG export, the form, roofs, center pieces, wall styles, materials, ivy, vines and planters, torches, plasma, wind, water, statues, your own image, entrance direction, mirror, latitude, Rain and Walk the path.

## This session (S19)
- One upload, three places. The picture is kept whole (`IMG_SRC`, long side at most 1536 px, JPEG in localStorage under `phiCircle2.image`) and `cropTo(src, w, h)` cuts each place's shape from it. `IMG` is still the 1024 square used by the center inlay (`setImage()` sets both).
- Entrance plaque (`buildPlaque`, `plaqueTexture`): φ³ × φ² ft panel in a metal frame on a 3′ raked stone, east of the ramp (`XR + Q/2 + 0.75`, `R0 + 6.8`), facing the approach. `#tPlaque`, and `#plaqueText` (inscription, 60 characters, kept in localStorage, not in JSON). Without text or image it shows φ.
- Banner art: `#tBannerImg` swaps `M.banner.map` for `bannerTexture(IMG_SRC)` (192 × 503, a 1 : φ window on a 1 : φ² cloth). `setArt()` refreshes plaque and banners; `setInlay()` calls it.
- Floor inlay presets: `squares` (Fibonacci squares 21 to 1 in a 34 × 21 rectangle with the spiral), `nest` (six pentagrams, each 1/φ² inside, turned 36°), `rings` (rings at φ⁻ᵏ, 13 rays, 34 ticks). Built with `inlayTex()`; `GOLD_INLAYS` drains sit on the golden-angle disc, `INLAY_SPEC` feeds the specs row.
- New in design JSON (still `v: 2`): `plaque`, `bannerImg`. New spec row `Plaque, banner art` (`artSpec()`).
- Mirror fix: `unmirror(t)` turns the plaque, banner and image-inlay textures back when First turn is mirrored, so text and pictures read correctly.
- Audit (NVIDIA Nemotron on its API and through OpenRouter free; the Gemma free models were rate limited): nothing held up.
## Known problems
- Banners on a low outer wall are shorter than φ⁴, so the image banner stretches. The plaque stays in every wall mode and is not on the plan drawing.
- Only 10 spoke recesses fit a niche statue at the default; plasma and coils have no point lights; chimes are silent; 6 point lights serve all torches.
- Below about 40′ the paths are under 5′; no niche statue fits at Ø 21′.
- README lists the S8 to S10 features and none since (S20 is the README pass).
- Plaza trees, grass and sky do not follow the season; torches and plasma stay on hidden walls in hedge and shrub modes.
- Not yet ported to square-labyrinth: S7 to S16 and S19 (the image upload, plaque, banner art and three inlays: `setImage`, `cropTo`, `inlayTex`, `buildPlaque`, `setArt`) and the `statues/` files.
## Next
S20 (Haiku · low): README, social preview and SEO pass.
