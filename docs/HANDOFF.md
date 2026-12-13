# Handoff · circular-labyrinth

Updated 13 Dec 2026, after S30.

## State
`index.html` renders the circular labyrinth (default 89′ × 89′ × 34′, walls 1 : 4.24, open sky, Moon ring, spiral cascade) with the shared sheet shell. Dock: Aerial · Elevation · Eye level · Approach · Entrance · Center · Marks · Plan · Rain · Walk the path · Walk up, then the sun. Site and sun now has a **Background** (see `AGENTS.md`, "Background picker").

## This session (S30)
- **Background** (`#background`, in the design JSON; old designs load as City park): City park (today, with an optional distant skyline whose windows light at night), Beach (sand, surf, palms, umbrellas, sailboats, sun glare), Mountains (five ridge layers, snow, pines), Forest (dense trees, close green mist), Desert (dunes, rock, mesas, palms, hard light), Small lake with gondolas (lawn island, shallow water in the lanes, gondolas on the route and on the lake) and Indoor museum (gallery hall with a skylight, four old-master style pictures inside the door, a seated Thinker on the axis).
- Each set swaps only the site, sky tint, haze and trees; the monument is not rebuilt. Sets are built on first use (a few ms), cached (three kept, the rest freed), instanced, textures drawn in the workers; counts halve on Fast. Plan shows the plain city site; Export PNG keeps the scenery.
- D7 as decided, trimmed by the owner's note: procedural paintings in the page (portrait, landscape, still life, harbour), one original Thinker figure; no image files, no new lights.
- New presets Gondola lake and Museum hall. Specs and design notes name the background; README lists it.
- Checked headless: every set on Fast, Balanced and Lifelike, every view with four of the sets, the museum at 89′ and 55′, the lake at 21′ to 89′, Walk the path in the lake, presets, JSON round trip, old design, bad value, a time sweep, Plan: no console errors.

## Known problems
- Beach and lake animate continuously (foam, boats), like the water; nothing else does. fps not checked on a real phone.
- The museum hall casts no shadows, so the labyrinth is lit as if the roof were open; at night the hall is lit by a raised sky light only. Mirrored entrances (First turn) mirror the pictures.
- Boats follow the walking route through the shallow water; at 21′ the lanes are narrow and the boats shrink to fit.
- Carried over: spiral stairs fit best at 89′ and 55′; decks over hedge infill; Floor inlay rebuilds the monument; fps on a real GPU; the top-right sky fix needs a look on the real GPU.

## Next
The square ports S30 with the same names (its plaza is 233′, the entrance is the open corner, the hall needs its door there). S29 (ivy canvas roof) is still open; the owner has blocked the lifelike people and ivy-on-trusses options. Release v1.1 is the owner's.
