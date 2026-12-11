# Handoff · circular-labyrinth

Updated 7 Dec 2026, end of S24.

## State
`index.html` renders the circular labyrinth (default 89′ × 89′ × 34′, walls 1 : 4.24, open sky, fountain) with the shared sheet shell. Dock: Aerial · Elevation · Eye level · Approach · Entrance · Center · Plan · Rain · Walk the path, then the sun. Design tab: eight collapsible sections; Show now opens with a Graphics select (Fast · Balanced · Lifelike). S24 made the first load and the settings faster (see `AGENTS.md`, Speed).

## This session (S24)
Ported the square's S25 with the same names: stone and grass maps drawn in workers (byte-identical to the old `makeStone()`, checked on 41 maps) and cached by key; loader on real stages with preconnect and modulepreload; the grass and stone jobs start first; statues on idle unless the design shows a figure; shader warm-up (`compileAsync`); Building… chip; ring sliders and Wall : path build on release; planting built only for the parts that show; Metal keeps its shaders; one shadow update per change; Graphics select (`phiCircle2.gfx`).
Time until shown, ms, base → S24, headless Chromium, software GL (render stubbed for controls), 1× · 4× CPU:
| First load (in page) | 5700 → 4700 · 16600 → 7900 | Preset Night fire | 1663 → 643 · 7836 → 1532 |
|---|---|---|---|
| Preset Pantheon | 1780 → 597 · 7724 → 1596 | Preset Statue court | 1867 → 313 · 7748 → 1264 |
| Stone onyx | 1780 → 480 · 8879 → 531 | Pattern incertum | 1913 → 630 · 7399 → 713 |
| Pattern herring · spiral | 1197 → 230 · 997 → 196 | Metal gold | 1113 → 130 · 5430 → 513 |
| Rebuilds (roof, center, slider) | 130–180 → 110–150 · 360–730 → 360–600 | Map used before | about 80 |
The five slowest controls (Pattern incertum, Statue court, Pantheon, Stone onyx, Night fire) are 2.6–6× faster at 1× and 4.8–17× at 4×. First load is 2.1× faster at 4× but only 1.2× at 1×: the first frame (software GL, the same in both builds) and the 4-core texture workers (the grass alone takes 1.2 s) dominate there. Statue court ran after Pantheon had warmed the marble map, so it is partly a cache hit.
## 11 Dec owner notes
Top-right black blocks (second pass): the first fix (sheet blur, layers) was a guess and the glitch stayed. The screenshot shows black at sky depth, behind the far hills, with a straight vertical edge and a regular dash pattern of surviving sky pixels. That is the Sky box: Sky.js puts every vertex on the far plane (`z = w`), its side faces straddle the camera plane, and on some GPUs stretches of it drop out and show the clear colour. Now the sky is a 64 × 32 sphere (small triangles only), its depth is `w * 0.99999`, and the clear colour follows the fog (`updateSun()`), so a miss shows haze, never black. Pixel-identical on software GL (12 sky shots, 5 views). Still needs a look on the real GPU where it happened. The earlier CSS changes stay (harmless).

## Known problems
- fps can't be checked here (software GL); 60 fps in Walk and Rain at Balanced needs a check on a real GPU. `KHR_parallel_shader_compile` is not supported by SwiftShader (one console warning here, not an error).
- Floor inlay still rebuilds the monument (the 34 drains follow the inlay), so it is not faster than before.
- Carried over: the roof note's ⓘ never turns red for a roof that does not fit; Eye level stands at one fixed spot; S20 items (banner stretch on low walls, few niche statues at the default, silent chimes, six torch point lights, social image shows the plan).
## Next
S25 stairs, upper walkways and Walk up on the rings (Opus · high), after the square's S26 builds the stairs. S26 is the milestone (outside audits after it).
