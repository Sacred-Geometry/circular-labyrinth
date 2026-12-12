# AGENTS.md · circular-labyrinth

Canonical notes for any coding agent. Claude Code reads them through CLAUDE.md. Keep this file short; `/end-session` updates it only when something durable changes. The day-to-day state lives in `docs/HANDOFF.md`.

## Project

**Phi Circular Labyrinth**: a single-file three.js rendering (`index.html`) of an 89′ × 89′ × 34′ public-park monument built on the golden ratio.
Live: https://sacred-geometry.github.io/circular-labyrinth/ (GitHub Pages, `main`, root).

Sibling site: [Sacred-Geometry/square-labyrinth](https://github.com/Sacred-Geometry/square-labyrinth) (144′ × 144′ × 89′). Both use one page shell: the title block, the bottom dock, a side sheet with **Design** and **Plan & specs** tabs, and the same element ids, CSS and function names. New shared features are built here first, then ported to the square site with the same ids and function names.

## Sheet and dock (S23; ported from the square's S24, same names)

- **Dock:** views Aerial · Elevation · Eye level · Approach · Entrance · Center · Plan · Rain · Walk the path, then the sun (`#time`, `#season`). People, Labels, Plaza trees, Soft shadows and the Wall infill select (`#infill`) live in the sheet.
- **Design tab:** one `<details class="sec" id="sec…">` per section (`<summary><span class="secName">` + `<span class="secState" id="st…">`, then `div.secBody`): `secPresets` (open by default; includes Copy design notes) · `secForm` (Base diameter, Wall : path, Wall heights and ring sliders, First turn) · `secRoof` Roof and center (Roof, Dome finish, Oculus, Center piece) · `secStyle` (Stone, Metal, Coursing pattern, Wall infill, Banner color) · `secArt` (Floor inlay, upload, Plaque inscription, Niche statues) · `secElements` (Wind, Plasma, Torches and night) · `secSite` Site and sun (Entrance faces, Latitude) · `secShow` (every plain tick box in `div.sgrp` groups with a `div.gT` title). `.secTools` holds `#secExpand` and `#secCollapse`. Plan & specs keeps About, the golden ratio and Credits in `details.sec#secMore`.
- **State:** open or closed is kept in `localStorage` key `phiCircle2.sections` (`initSections()`, `secSave()`); `secStates()` fills each `#st…` one-liner and runs on every input or change and in `save()`.
- **Note = short line + ⓘ:** `div.hint` (`span.hs` of 15 words or fewer, `button.info` with `aria-expanded`, `aria-controls`, `aria-label`) then a hidden `p.more`. Dynamic notes keep their ids and are the `p.more` (`presetNote`, `ratioNote`, `roofNote`, `patNote`, `statueNote`, `imgNote`); static ones are `nWind`, `nPlasma`, `nNight`, `nWater`, `nPlant`, `nLight`. Esc or a second click closes; the button turns red when the text holds a warning (`WARN`). Labels are four words or fewer. A new control goes in a section (a plain tick in Show) and keeps its id.

## Speed (S24; ported from the square's S25, same names)

- **Textures:** `stonePix()` is pure (no DOM) and draws a band of rows; `stoneAsync()` splits it over up to four workers (`texPool()`, a Blob worker built from the functions' source) and keeps the result by key in `TEXC` (10, least recently used out, never one on a material). `drawGrass()` runs in a worker too (`grassAsync()`). Output is byte-identical to the old `makeStone()`, which stays as the sync fallback. `applyStone()` is async; `swapMaps()` sets a map without `needsUpdate` unless a map is added or removed; `applyMetal()` keeps the shader unless a map is added.
- **Changes:** heavy handlers run through `busy(fn)`: the Building… chip (`#busy`), a painted frame, then the work; `__lab.busy()` resolves when the queue is done. Ring sliders and Wall : path preview on `input` and build on `change`. Planting is built only for the parts that show (`plantOn()`, `REF.plantOn`); `setInfill()` calls `buildPlants()` when a part turns on. Floor inlay still rebuilds (the 34 drains follow the inlay).
- **Load:** preconnect and `modulepreload` for three.js and every addon module; `boot()` starts the stone and grass workers first, records `STAGES` (modules, textures, monument, scene, stone maps, shaders, first frame) and drives `#loader` from them. Statues load at start only when the design shows a figure (`needStatues()`), otherwise on idle (`ensureStatues()`; handlers and presets await it). After the first frame `warmShaders()` compiles every material in `M`, plain and instanced, with the current lights. `refreshEnv()` no longer asks for a shadow update.
- **Graphics** (`#gfx` in Show, note `nGfx`, `localStorage` `phiCircle2.gfx`, not part of a design): `GFX_LEVELS` fast · balanced · lifelike set the pixel-ratio cap, shadow-map size and filter, MSAA samples, Soft shadows (off and greyed on Fast, on with Lifelike) and `GFX.part`, the fountain, spout, cascade and rain counts (a change rebuilds the monument). `__lab.perf` holds the last time of each heavy step.

## Upper walkways, stairs and Walk up (S25; the square's S26, same names)

- **Setting:** `#upper` in Form after First turn (`off` · `walls` On the wall tops · `paths` Over the paths · `prom` Outer promenade; missing means `off`) and `#rails` (`wire` single wire hand-rail at 36″, default · `guard` cable guard to 42″). Both in `KEYS`, `CFG_SEL`, `CFG_DEFAULT`, `FIRST_LOAD`; note `upperNote` (`upperNoteText()`).
- **Code:** section `// ---------- upper walkways, stairs and Walk up (S25 …)`. Everything is polar: a pad is a ring sector `{ r0, r1, a0, a1, h }` (plan degrees, `h` the walking surface in world feet, a full ring when `a1 − a0 = 360`); a flight is curved, `{ d, u0, u1, b0, b1, h0, h1, m, r, tt }` with `tt` the tread angle (11″ at the inner edge `b0`, inner radius at least twice the width). `upperPlan(mode, cap)` returns `{ ok, decks, pads, flights, stairs, path, pauseIx, why }`; `buildMonument()` keeps it in `UPPER` before the decor, `buildUpper(G, bearK)` builds it (slabs in `M.walk`, stringers, brackets, columns and rails in `M.metal`), `syncUpperUi()` greys an option where `upperPlan(mode, false)` finds no deck.
- **Decks:** walls = the cornice of each ring 8′ or more high (greyed unless the cornice is 36″ clear, so only 1 : 3 at 89′); paths = a terrace over each circuit at the outer ring's top + `DECK_T`, against the inner ring (each ring at least as high as the one outside it, room for a stair beside 36″ of deck; greyed at 34′); prom = a Φ³ ft deck on brackets round the outer ring (outer ring 8′ or more). Walls and paths grey out when the rings fall to the center.
- **Stairs:** stair 0 stands on the plaza beyond the reflecting ring (`plazaRadii()`, further out where the circle is small, inside the benches at `PLAZA_MAX`), clear of the entrance (`ENTRY_A`); its top landing bridges in over lower rings. `climb()` lays each next stair the other way round, hung in the circuit (walls, with a bridge) or on the terrace (paths), searched over start angle, direction and radius for the most decks. The promenade (`promPlan()`) rises clockwise on the west; its mirror (`mirP`, `mirF`) comes down on the east.
- **Domes:** `domeCap()`/`capAt(r)` give the dome's underside; `headOK()` needs Φ⁴ ft over every piece and the rails clear; the first deck that fails is dropped with everything above it. Under the grand dome only the promenade can be built.
- **Walk up:** dock button `data-v="up"` after Walk the path, hash `#up`; `startUp()`/`updateUp()` reuse the walk HUD on `UPPER.path`, eye `EYE_UP` (5′-3″), a 6½ s pause looking in over the rings (the promenade pauses at the north), then back down (the promenade goes down the east stair). The mirror comes from the world group.
- Planters and banners keep out of decks and stairs through `upperHit()`. People stand on decks 5′ or wider. Plan SVG, specs (Upper walkways, Stairs, Rails), design notes and the Form one-liner cover it.

## Spiral stairs, inside stairs, whole-ring decks and a flat top (12 Dec owner notes; the square ports them with the same names)

- **Settings:** `#upper` gains `inner` (Inside the labyrinth); `#stairs` Stair style (`curved` default · `spiral` where one fits) and `#upTop` Center top (`open` default · `deck` flat top), both in Form after Rails, in `KEYS`, `CFG_SEL`, `CFG_DEFAULT`, `FIRST_LOAD`; missing means curved and open. Disabled with Off (`#upTop` with the promenade too).
- **Whole rings:** `deckOf()` makes every deck a full ring (`a1 = a0 + 360`): the terraces and cornice decks run on over the spoke corridors, carried by the spoke walls (`spokeWalls()` makes them as high as the terrace over that circuit). `jointSpan(a, b, m)` gives the angles two decks share (the whole turn for two full rings, wherever each starts); use it instead of `max(a0)…min(a1)`.
- **Inside the labyrinth:** terraces as Over the paths; stair 0 rises from the path in the circuit under the first terrace, against the ring outside it (`RI[k] − 0.07`), and needs 36″ of path beside it. It comes up through a well: `climb()` returns the well and `cutWell(p, wl)` cuts it out of deck 0 (the part inside the well's radius stays whole). Its intermediate landings stand on columns.
- **Flat top:** `deckOf(mode, 3)` with `topDeck()` is a disc (`r0 = 0`, `top: true`) at ring 4's top + `DECK_T`, needs a terrace below it and ring 4 at least as high as ring 3; railRuns skips a disc's inner arc. Walk up crosses it and the pause looks out (`UPPER.look`, read by `updateUp()`). `buildCenter()` scales the center piece to stand a foot under it.
- **Spirals:** `SPIRAL_D` Ø 8′ then 4Φ ft; core `SP_CORE` 1/Φ (walk line at Φ ft, 12″ from the core); `SP_N` 18 treads a turn (6¾″ at the walk line); `SP_LAND` quarter-turn landings every 12′ of rise; `SP_TOP` top landing. `spiralAt(rS, A, R, h0, h1, block, lv)` builds the wedges (`w`, progress degrees; plan angle `s + d·p`) and the nosing profile (`prof`), checks Φ⁴ ft + slab under every turn, and picks the way in (`mouth`, `mq`) in the clear floor arc farthest from the blocked directions; it tries one or two extra risers, a longer top landing and both hands. `spiralStep()` places one per climb step: on the plaza (bridged in, ground), in the circuit (inside, through the well) or on a terrace against the next ring (touching it or a foot off with a longer bridge); walls mode keeps curved stairs above the plaza. A step with no spiral stays curved. `UPPER.spirals` feeds `buildUpper()` (stone wedges, metal core), `railRuns()` (outer helix; `inSp()` opens the way onto the top landing and drops deck rails where a spiral stands), `upperHit()`, `headOK()`, the plan SVG, `spWalk()` and the specs.
- **Promenade:** both stairs meet the deck at `PROM_A` = 270° − the golden angle (132.5°) and its mirror (47.5°), curved or spiral (`promSpiral()`, `mirSp()`); `promWalk()` is the shared walk.

## Ground rules

- No build step. `index.html` holds the HTML, CSS and an ES-module script. three.js 0.170.0 loads from jsDelivr through an import map. Textures are procedural (canvas), so the repo has no image assets; the only binaries are the compressed glTF statues in `statues/` (original, CC0), made by the dev-only `tools/make-statues.mjs`.
- Units are feet. World axes: x east, y up, z south. Plan angles are degrees counterclockwise from east. Everything sits in the `world` group, which rotates for the Entrance faces setting; the sun does not.
- Layout constants (top of the script): outer radius 44.5, wall Φ, path 10, spoke corridor 10/Φ, four rings `RO`/`RI`/`RM`, ring ends `RING_END`, spoke walls `RADIAL`. Height profiles are in `PROFILES`; even steps are `APEX / 5`.
- The golden ratio leads. New measures should be Fibonacci numbers or powers of Φ where reasonable, and the specs list should say so.
- The sky is a sphere with its depth at `w * 0.99999` and the clear colour follows the fog (`setupSky()`, `updateSun()`). Do not go back to Sky.js's box on the far plane: on some GPUs it drops out in black blocks. Never leave the clear colour black.
- Design changes rebuild the `monument` group in `buildMonument()`; palette and visibility changes don't.
- Keep it fast on phones: merge geometry, instance repeats, and render only when something changes or animates.
- No study-model STLs or other print files in this repo.
- `index.html` is large. Search it (section comments look like `// ---------- views ----------`) and read only the ranges you need. Never read it whole.

## Session loop

The owner plans work in a private ledger. Its link is at the top of every brief. One step is one session and one pull request.

- **Start:** the owner pastes `Ledger: <link>`, `/start-session S<n>` and a brief (`.claude/commands/start-session.md`).
- **End:** `/end-session` rewrites `docs/HANDOFF.md` and prints a `ledger-sync` JSON block. The owner pastes it into the ledger (`.claude/commands/end-session.md`).
- **Private steps:** the brief only points to the ledger. Read the item there with the claude-artifacts tools: `read_artifact` for the page, then `db_get` on `ci-items/S<n>`. If you can't reach it, stop and ask. Nothing from a private step goes into this repo, a commit message, a branch name or a PR.
- Step list: `docs/BUILD-PLAN.md` (public steps only). Current state: `docs/HANDOFF.md`.

## Outside audits

Outside audits and readings from NVIDIA and the OpenRouter free tier are set up for this environment. Run them at milestones (the brief says so on the last step of a phase) and before a Pages release, not every session. Use discretion: not every note is correct or relevant. Check each note against the code, fix what holds up, report real problems as new issues in `ledger-sync`, and list dismissed notes with a one-line reason. Send no private ledger content to them.

## Model and effort

The owner sets these before pasting the brief. Opus 5.5 · high: geometry, layout math, rendering architecture. Sonnet 5.5 · medium: most features and ports. Sonnet 5.5 · high: many options at once. Haiku 5.5 · low: docs and small removals.

## Uploads

Changes to two or more files from chat arrive as a zip. `.github/workflows/unpack-zip.yml` unpacks any `*.zip` pushed to the root of `main` into the repo, then deletes it.
