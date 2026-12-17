# Handoff · circular-labyrinth

Updated 17 Dec 2026, after S27 (README and SEO pass, PR #39).

## State
`index.html` is the single-file three.js visualizer of the 89′ × 89′ × 34′ circular labyrinth, on the shared sheet shell. Dock: Aerial · Elevation · Eye level · Approach · Entrance · Center · Marks · Plan · Rain · Walk the path · Walk up, then the sun. Design sections, Background picker, color picker, upper walkways and stairs, entrance court, museum gallery and the Graphics setting all ship (see `AGENTS.md`).

## Last step (S27, 17 Dec)
- README now covers the collapsible Design sections, Eye level, Marks, Rain, Walk up with Upper walkways, and Graphics.
- Meta, Open Graph and Twitter descriptions drop "lifelike" (the people step is not shipped); `og:image:alt` updated.
- `social/og.png` is a clean render of the default Aerial view (replaces the plan line drawing).
- Sister-site link checked (square-labyrinth returns 200).

## Known problems
- No `favicon.ico`: the browser's default request returns 404. Harmless; not fixed here.
- Lifelike people (S26) is not built. The owner has blocked it, so no README or meta text claims it.
- Beach and lake animate continuously; fps not checked on a real phone or GPU.
- The museum hall casts no shadows; the gallery lining narrows each lane by 0.3′ and hides vines and niche statues on lane faces.
- Boats shrink to fit at 21′, where the lanes are narrow.
- Carried over: spiral stairs fit best at 89′ and 55′; decks over hedge infill; Floor inlay rebuilds the monument; the top-right sky fix needs a look on a real GPU.

## Next
S26 lifelike people and S29 ivy roof are both blocked by the owner. Release v1.1 (S28) is the owner's. The square ports S30 (Background) next.
