# Handoff · circular-labyrinth

Updated 15 Dec 2026, after the banner color notes (S30 and its round 2 came before).

## State
`index.html` renders the circular labyrinth (default 89′ × 89′ × 34′, walls 1 : 4.24, open sky, Moon ring, spiral cascade) with the shared sheet shell. Dock: Aerial · Elevation · Eye level · Approach · Entrance · Center · Marks · Plan · Rain · Walk the path · Walk up, then the sun. Site and sun now has a **Background** (see `AGENTS.md`, "Background picker").

## Owner notes, 15 Dec (outside the numbered steps)
- **Banner color picker**, ported from the Yin Yang Generator: Custom color with a swatch and hex box under Style, kept in the design JSON. Indigo is the default banner color. `colorField()` is meant for reuse: see `AGENTS.md`, "Color picker". Checked headless: pick, type, reload, JSON in and out, an old saved red, no console errors.
- With the default Greek colonnade infill the banners are hidden (they hang from the outer stone wall), as before.

## Last step (S30, round 2)
- **Museum redone.** The labyrinth is the museum: one winding hall of art. Every lane face (both faces of rings 1–3, the inner face of ring 0, both faces of each spoke wall) gets a red lining from floor to cornice, hung with framed, lit pictures one after another along the walk (five painted in the page, incl. a new Fibonacci-squares piece). The four door pictures are gone; the Thinker stays by the door; the hall and skylight stay. The lining shows only with a stone infill and hides under hedge, shrub and colonnade walls; the Museum hall preset sets Blind arcades. It rebuilds with heights, roof and layout (`galleryRefit()`).
- **Wording.** Title card, meta and README say "visualizer" instead of "rendering" (both sites). The golden-ratio paragraph now opens "Several governing measures are Fibonacci-sequence numbers or powers of Φ."
- **Overclaim pass** (both sites, user-facing text only): kept absolutes that the code enforces (nothing on the entrance walk, marks never above their caps, risers 7″ at most, one path); softened "every line from Φ" (square), "= 89 × Φ", "rise by Φ", "is 13′", "laid to the same measures", "every spout and rill feeds…", "always the next Fibonacci number", "exactly at the cap", "lifelike" in the meta text. The Graphics level name Lifelike and the step names were left as they are.
- Checked headless: Museum hall at 21′ to 89′ × three ratios, four height profiles, all four infills, background switches, Walk the path inside: no console errors.

## Known problems
- Beach and lake animate continuously (foam, boats), like the water; nothing else does. fps not checked on a real phone.
- The museum hall casts no shadows, so the labyrinth is lit as if the roof were open; at night the hall is lit by a raised sky light only. Mirrored entrances (First turn) mirror the pictures. The lining covers vines and niche statues on the lane faces and narrows each lane by 0.3′. Pictures repeat the five paintings in a random order; fps with the gallery not checked on a phone.
- Boats follow the walking route through the shallow water; at 21′ the lanes are narrow and the boats shrink to fit.
- Carried over: spiral stairs fit best at 89′ and 55′; decks over hedge infill; Floor inlay rebuilds the monument; fps on a real GPU; the top-right sky fix needs a look on the real GPU.

## Next
Port S30 to the square (see its handoff for the notes). S29 (ivy canvas roof) is still open; the owner has blocked the lifelike people and ivy-on-trusses options. Release v1.1 is the owner's.
