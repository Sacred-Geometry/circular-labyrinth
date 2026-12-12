# Handoff · circular-labyrinth

Updated 12 Dec 2026, end of S25.

## State
`index.html` renders the circular labyrinth (default 89′ × 89′ × 34′, walls 1 : 4.24, open sky, fountain) with the shared sheet shell. Dock: Aerial · Elevation · Eye level · Approach · Entrance · Center · Plan · Rain · Walk the path · Walk up, then the sun. Form now ends with Upper walkways and Rails (see `AGENTS.md`, Upper walkways).

## This session (S25)
Ported the square's S26 in polar form (PR #32): decks on the cornices, terraces over the circuits or a Φ³ ft promenade round the outer ring (Off by default; old designs load Off); curved stairs (risers ≤ 7″, 11″ treads at the inner edge, flights ≤ 12′, 36″ or 44″ wide, inner radius ≥ twice the width); single wire hand-rail at 36″ or cable guard to 42″; Φ⁴ ft headroom under the domes; Walk up on the walk HUD (eye 5′-3″, mirror respected). Plan view, plan SVG, specs, design notes and JSON cover it. Checked headless at 89′, 55′, 34′ × 1 : 3, 1 : Φ³, 1 : 6.18 × three roofs × six height profiles: every offered option passes the stair, clearance and headroom checks; the promenade builds everywhere. Outside audit: Nemotron (through OpenRouter; NVIDIA's own endpoint is blocked) gave 50 notes, none held up; Gemma was rate-limited.

## Known problems
- What builds where: wall tops only at 89′ with Wall : path 1 : 3 (the cornice must be 36″ clear); Over the paths not at 34′ (circuits too narrow); under the grand dome only the promenade. The note says why; the option greys out.
- Decks show over hedge or shrub infill without visible support there; the Rain view falls through the decks.
- fps can't be checked here (software GL); Walk, Walk up and Rain at Balanced need a check on a real GPU. `KHR_parallel_shader_compile` warning on SwiftShader only.
- Carried over: Floor inlay still rebuilds the monument; the roof note's ⓘ never turns red for a roof that does not fit; Eye level stands at one fixed spot; S20 items (banner stretch on low walls, few niche statues, silent chimes, six torch point lights, social image shows the plan); the top-right sky fix still needs a look on the real GPU.

## Next
S26 Lifelike people and rendering (port), Sonnet · medium.
