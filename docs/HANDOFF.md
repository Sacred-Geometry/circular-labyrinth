# Handoff · circular-labyrinth

Updated 5 Dec 2026, after S20 (last step of phase 5 would be S21, the owner's v1.0 release). Phase 5 (Share and publish) is next.

## State
`index.html` renders the Phi circular labyrinth: four rings, three spoke corridors, one path in and out, in a Ø 144′ plaza. The default is 89′ × 89′ × 34′ with walls 1 : 6.18, even-step inverted heights, a glass grand dome with a 13′ oculus and a golden sphere. Design holds presets, saved designs, JSON and PNG export, the form, roofs, center pieces, wall styles, materials, ivy, vines and planters, torches, plasma, wind, water, statues, your own image, floor inlays, entrance direction, mirror, latitude, Rain and Walk the path.

## This session (S20)
- README rewritten for the features since S10, with the sister site linked.
- Open Graph and Twitter card tags, canonical URL and JSON-LD in `index.html`.
- `social/og.png`: 1200 × 630 preview card, the first binary image in the repo. It is referenced by absolute URL from the meta tags.
- Checked in headless Chromium: page loads with no console errors (GPU stall notices only under software GL); Entrance, Plan, Elevation, Center and Aerial switch cleanly. The sheet's Plan & specs tab was not clicked (it sits behind Settings).
- PR #23 squash-merged. No CI checks are configured on the repo.

## Owner changes after S20 (outside the ledger)
- Floor inlay: Fibonacci squares and spiral removed; Flower of Life added (19 circles in a Zona Paluzita of two rings). A saved design that used the old inlay falls back to the 34 · 55 sunflower.
- Plasma: small ring coils and safety fences removed (their toggles are gone from Design and from Copy JSON; old JSON with those keys still loads, the keys are ignored). Arcade plasma globes stay; new center piece, a large plasma globe (radius Φ²).
- Banners: a Banner color select (rainbow: red default, orange, yellow, green, blue, indigo, violet); the banner glyph is Φ.
- Φ (1.618) is now written in capitals in the page, README, AGENTS.md and docs; 1/Φ is 0.618. `social/og.png` was not regenerated.
- Classic pyramid preset now matches the owner's own design (walls 5 · 13 · 21 · 21 at 1 : Φ⁴, center dome, brazier torches, limestone and gold, 55 · 89 sunflower, arcade globes off).
- Not yet ported to square-labyrinth.

## Known problems
- Banners on a low outer wall are shorter than Φ⁴, so the image banner stretches. The plaque stays in every wall mode and is not on the plan drawing.
- Only 10 spoke recesses fit a niche statue at the default; arcade plasma globes have no point lights; chimes are silent; 6 point lights serve all torches.
- Below about 40′ the paths are under 5′; no niche statue fits at Ø 21′.
- Plaza trees, grass and sky do not follow the season; torches and plasma stay on hidden walls in hedge and shrub modes.
- Not yet ported to square-labyrinth: S7 to S16 and S19 (image upload, plaque, banner art, inlays) and the `statues/` files.
- The social image shows the default plan, not a render; regenerate it if the look changes.

## Next
S21 Release v1.0 on GitHub Pages (owner-run). Nothing for Claude to do unless the owner asks for a release checklist.
