# AGENTS.md · circular-labyrinth

Canonical notes for any coding agent. Claude Code reads them through CLAUDE.md. Keep this file short; `/end-session` updates it only when something durable changes. The day-to-day state lives in `docs/HANDOFF.md`.

## Project

**Phi Circular Labyrinth**: a single-file three.js rendering (`index.html`) of an 89′ × 89′ × 34′ public-park monument built on the golden ratio.
Live: https://sacred-geometry.github.io/circular-labyrinth/ (GitHub Pages, `main`, root).

Sister site: [Sacred-Geometry/square-labyrinth](https://github.com/Sacred-Geometry/square-labyrinth) (144′ × 144′ × 89′). Both use one page shell: the title block, the bottom dock, a side sheet with **Design** and **Plan & specs** tabs, and the same element ids, CSS and function names. New shared features are built here first, then ported to the square site with the same ids and function names.

## Ground rules

- No build step. `index.html` holds the HTML, CSS and an ES-module script. three.js 0.170.0 loads from jsDelivr through an import map. Textures are procedural (canvas), so the repo has no image assets; the only binaries are the compressed glTF statues in `statues/` (original, CC0), made by the dev-only `tools/make-statues.mjs`.
- Units are feet. World axes: x east, y up, z south. Plan angles are degrees counterclockwise from east. Everything sits in the `world` group, which rotates for the Entrance faces setting; the sun does not.
- Layout constants (top of the script): outer radius 44.5, wall Φ, path 10, spoke corridor 10/Φ, four rings `RO`/`RI`/`RM`, ring ends `RING_END`, spoke walls `RADIAL`. Height profiles are in `PROFILES`; even steps are `APEX / 5`.
- The golden ratio leads. New measures should be Fibonacci numbers or powers of Φ where reasonable, and the specs list should say so.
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
