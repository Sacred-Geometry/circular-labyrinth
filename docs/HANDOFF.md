# Handoff · circular-labyrinth

Updated 13 Dec 2026, after the 13 Dec owner notes (outside the numbered steps).

## State
`index.html` renders the circular labyrinth (default 89′ × 89′ × 34′, walls 1 : 4.24, open sky, fountain) with the shared sheet shell. Dock: Aerial · Elevation · Eye level · Approach · Entrance · Center · Marks · Plan · Rain · Walk the path · Walk up, then the sun. Design has a new section Entrance and fountains. Form ends with Upper walkways, Rails, Stair style and Center top (see `AGENTS.md`).

## This session (13 Dec owner notes)
Ports the square's S28 (Obelisk, golden spiral cascade, Marks view) and fits it to the round plan; details in `AGENTS.md`.
- **Entrance court** (`#gate`, `#curve`, section Entrance and fountains): a Moon ring (Ø 21′ bronze ring, veil of rain above an 8′ lintel, the walk passes under it), a pair of Φ obelisks (tip 13′), or both; two lens-shaped curved fountains (Φ⁴ ft wide, 21′ of arc) beside the causeway with 13 laminar arcs or a lintel with a veil of rain. Nothing stands on the walk line (x = XR).
- **Golden spiral cascade** (`#centerPiece` Golden spiral cascade): a stepped band on a golden spiral round the center chamber (8 · 5 · 3′), the fourth quarter a pool, laminar arcs, night glow; the open quarter faces away from the doorway.
- **Marks view** (dock, `#marks`): frames the entrance court or the center piece; HUD switches between them and lists the Φ rules.
- Presets: Entrance court and Moon gate at dusk are new; the others name gate and curve. The first load shows the Moon ring, arcs and the cascade. Old designs without gate or curve load as none.
- Small circles: the lenses shorten (21′ of arc only where the circle holds it) and drop out under 8′ of arc; a lens also drops where a plaza stair stands.
- Checked headless: every gate × curve, sizes 89′ to 21′ at several ratios, presets, upper-walkway modes, old designs, every view; no page errors. The NVIDIA and OpenRouter audits were not run (not a milestone).

## Previous session (12 Dec owner notes)
- **Spiral stairs** (`#stairs`: Curved · Spiral where one fits): Ø 8′ or 4Φ ft round a 2/Φ ft core, 18 treads a turn (6¾″ at the walk line, Φ ft out), quarter-turn landings every 12′ of rise, Φ⁴ ft clear under every turn; the way in faces away from walls, channels and rails. On the plaza (bridged in), on the terraces against the next ring, in the outer circuit (inside), and at both promenade points. A step with no room for a spiral stays curved.
- **Inside the labyrinth** (`#upper` `inner`): terraces as Over the paths; the first stair rises from the path in the outer circuit, against the outer ring, through a well in its terrace (36″ of path stays beside it).
- **Whole-ring terraces:** every terrace and cornice deck now runs on over the spoke corridors, carried by the spoke walls, so the gaps by the entrance are closed.
- **Flat top** (`#upTop`): a disc over the center chamber at ring 4's height, reached from the top terrace; Walk up crosses it and looks out; the center piece is scaled to stand a foot under it.
- **Promenade:** both stairs meet the deck exactly at the golden-angle points (132.5° and 47.5°, 137.5° from the entrance each way), curved or spiral.
- Title card links the sibling site (Square Labyrinth); credits say "Sibling project".
- Checked headless: 89′, 55′, 34′, 21′ × ratios 1 : 3, Φ³, 10/Φ, 8 × six profiles × three roofs × every mode, style and top: no errors, the promenade always at the golden angle, spiral risers 6″ to 7″ and on the plaza; Walk up climbs, pauses and comes down in paths + spiral + flat top, inside + curved + flat top and promenade + spiral. Old designs load as curved and open.

## Known problems
- Spirals fit at 89′ and 55′ most often; on small circles the step stays curved. The last stair to the flat top is usually curved (a spiral that rises over a turn fails the headroom with the landing).
- A spiral is not an exit stair in most codes; the note says a public build keeps a curved stair as well.
- Whole-ring decks change the look of saved designs that had Upper walkways on (the gaps by the spokes are now decked).
- Carried over: decks over hedge or shrub infill show without visible support; the Rain view falls through decks; fps not checked on a real GPU; Floor inlay still rebuilds the monument; the roof note's ⓘ never turns red; Eye level at one fixed spot; S20 items; the top-right sky fix still needs a look on the real GPU.

## Next
The square can take the Moon ring, curved fountains and entrance court back (its own entrance is the open corner, so they would need fitting there; the square's HANDOFF 'Next' line about this port is now done). The square also ports the spiral stairs and fits Inside the labyrinth to its exact Φ plan (its `docs/HANDOFF.md`). Then S26 Lifelike people and rendering (port), Sonnet · medium.
