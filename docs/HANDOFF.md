# Handoff · circular-labyrinth

Updated 29 Dec 2026, after the default design change (S27 is the last shipped step, PR #39).

## Colonnade spacing and siting note (31 Dec 2026, outside the numbered steps)
- Fixed: spoke columns overlapped each other and the ring columns (worst at 1 : 3 and on small circles). `coloPlan()` now places every column; crossings share one. Checked at 162 diameter and wall : path pairs, each open, with a grand dome's ring and with a center dome's ring: the closest two columns stand 2 diameters apart, center to center. `social/og.png` redrawn.
- Added: the siting note under Entrance faces and the specs row Siting, also on the square.

## Default design adjusted (29 Dec 2026, outside the numbered steps)
- `FIRST_LOAD` changes on the 27 Dec design: rain veils (`curve: veil`) in place of the laminar arcs, the sun at 12:00 (was 11:45), and the plaque reads "Dedicated to the classical elements of nature." The preset note, the share image and its alt text follow. Visitors with a saved design keep it until they pick Default.

## New default design (27 Dec 2026, outside the numbered steps)
- `FIRST_LOAD` (the first visit and the Default preset) is the owner's new design: 1 : 3, limestone and gold, brazier torches at 34 · 21 · 13 · 8, no entrance gate, laminar arcs, an inscribed plaque, no vines. `FIRST_LOAD` now also carries `glow` and `plaqueText`. `social/og.png` redrawn. Visitors who changed a setting keep their saved design; they get the new one by picking Default.
- Fixed: the west crescent basin drew its jets but no water or coping top (`flatStrip()` read its facing from the lens's zero-width tip).

## Page audit (22 Dec 2026, outside the numbered steps)
- Done: self-hosted fonts; sheet, toast and walk controls sit above the dock at any height; local seasons south of the equator (`sunDay()`); keyboard orbit (`orbitKey()`), tab arrow keys and focus return; WebGL 2, CDN and no-JavaScript fallbacks (`__labStop`); specs that went stale or misstated a measure; a Φ definition and corrected wording under More.
- Also: JSON designs carry night glow and the inscription; the plan shows the chosen inlay; idle redraws and the background-set disposal race fixed as on the square.
- Also: walk controls keep clear of the open sheet; Moon ring and walk-clearance measures corrected.
- Checked headless (software GL): every preset (no NaN, no console errors), Rain, Marks, walk, phone width, keyboard, design JSON round trip, noon sun at 42° N and 34° S, no WebGL and no JavaScript. Not checked on a real GPU or phone.

## State
`index.html` is the single-file three.js visualizer of the 89′ × 89′ × 34′ circular labyrinth, on the shared sheet shell. Dock: Aerial · Elevation · Eye level · Approach · Entrance · Center · Marks · Plan · Rain · Walk the path · Walk up, then the sun. Design sections, Background picker, color picker, upper walkways and stairs, entrance court, museum gallery and the Graphics setting all ship (see `AGENTS.md`).

## Last step (S3 outside audit, 17 Dec)
- Sent `index.html` in 650-line chunks to NVIDIA (nemotron-3-ultra) and OpenRouter free (nemotron-3-ultra:free). Lines 3250-3900 came back empty from both (reasoning ate the budget), so that range is unaudited.
- About 80 notes checked against the code. Nearly all were dismissed (missing-element guards, geometry-dispose "leaks" in code that runs once or is cleared, `anims.length = 0` on rebuild, `H`/`M` used lazily after definition, toast and busy already `role="status"`).
- Real but minor, logged as issues, not fixed: plasma core `MeshBasicMaterial` not disposed on rebuild; texture worker blob URL never revoked.
- No code changed. Pages release v1.1 (S28) should rerun the audit with a smaller chunk and a larger token budget.

## Known problems
- No `favicon.ico`: the browser's default request returns 404. Harmless; not fixed here.
- Lifelike people (S26) is not built. The owner has blocked it, so no README or meta text claims it.
- Beach and lake animate continuously; fps not checked on a real phone or GPU.
- The museum hall casts no shadows; the gallery lining narrows each lane by 0.3′ and hides vines and niche statues on lane faces.
- Boats shrink to fit at 21′, where the lanes are narrow.
- Carried over: spiral stairs fit best at 89′ and 55′; decks over hedge infill; Floor inlay rebuilds the monument; the top-right sky fix needs a look on a real GPU.

## Next
S26 lifelike people and S29 ivy roof are both blocked by the owner. Release v1.1 (S28) is the owner's. The square ports S30 (Background) next.
