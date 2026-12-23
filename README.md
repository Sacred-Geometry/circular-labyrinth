<img src="favicon.svg" width="72" height="72" alt="">

# Circular Labyrinth

An interactive 3D visualizer for a circular labyrinth concept for a public park, 89′ across and 34′ to the apex, that uses the golden ratio.

**Live:** https://sacred-geometry.github.io/circular-labyrinth/

## What you can do
- Orbit the monument, or use the Aerial, Elevation, Eye level, Approach, Entrance, Center, Marks, Plan and Rain views, along the dock at the bottom.
- **Walk the path** at eye level, in to the center and back out. **Walk up** climbs the stairs to the upper walkways, when Upper walkways is on under Form, pauses to look in over the rings, and comes back down. Turn on **Rain** to see the walls in weather.
- **Design** is a set of collapsible sections, each with a one-line summary and an ⓘ note. The open or closed state stays in your browser.
- **Graphics** under Show sets Fast, Balanced or Lifelike: the pixel detail, the sun's shadow sharpness, soft shadows and the amount of spray and rain. The first load is quicker, because the page starts loading its libraries early and draws its textures in background workers.
- Move the sun through the day and the seasons at a chosen latitude (south of the equator the seasons are the local ones), and see it at night by torch and floor light.
- In **Design**: wall-height profiles, a grand glass or stone dome with an oculus or a ribbed center dome with a lantern, center pieces including a large plasma globe, floor inlays (sunflower, Flower of Life, pentagrams or rings), entrance direction and mirror, torches, plasma globes, wind (with banners in any rainbow color) and water, ivy, vines and planters, floor lights and drainage.
- **Statues** from a built-in CC0 library, set in the spoke recesses.
- **Your own image**: one upload is cropped into the center inlay, an entrance plaque with your own inscription, and the banners.
- **Backgrounds** (Site and sun): City park, Beach, Mountains, Forest, Desert, a small lake with gondolas, or an indoor museum whose labyrinth is the gallery: one winding hall of paths with red walls hung with framed pictures (painted in the page, none scanned), in a hall with a seated Thinker. The other sets change only the site, the sky tint and the trees; they are built on demand from instanced scenery.
- **Presets and saved designs**: named presets (Default, the design a first visit opens with; Classic pyramid, Pantheon, Glass pavilion, Garden hedge, Vine court, Shrub garden, Statue court, Water court, Night fire, Entrance court, Moon gate at dusk, Gondola lake, Museum hall), **My presets** saved in your browser, Copy/Paste JSON to share a design, and **Export PNG** of the current view.
- **Entrance court and Marks view**: a Moon ring with a veil of rain, Φ obelisks and curved fountains at the entrance, and a golden spiral cascade for the center, framed in the Marks view.
- Under **Style**: the stone, the metal, the coursing pattern and the wall infill (open arcades, lattice screens, blind arcades, a walk-through Greek colonnade, hedge walls or low shrub walls).
- **Keyboard**: Tab to the 3D view, then turn it with the arrow keys and zoom with + and −. The sheet's tabs take the arrow keys, Home and End.
- If the 3D viewer can't start (no WebGL 2, no JavaScript, or the library is blocked), the page shows a picture and the main measures instead.
- **Plan & specs** shows the site plan with the walking route and the key dimensions.

## The golden ratio in the plan
- Several governing measures are Fibonacci-sequence numbers or powers of Φ.
- Diameter 89′ and apex 34′ are Fibonacci numbers; 89 ÷ 34 ≈ Φ².
- The page opens at wall : path = 1 : Φ³ (1 : 4.24): walls 2′-2¼″ thick, paths 9′-3″ clear and spoke corridors path ÷ Φ. The other ratios are under Form; at 1 : 10/Φ (1 : 6.18) the walls are Φ ft thick and the paths 10 ft wide.
- Arcade bays are 34 · 21 · 13 · 8 from the outer ring in. Even-step walls rise in fifths of 34′; Fibonacci profiles rise 5 · 8 · 13 · 21, by roughly Φ a ring.
- Each oculus is its dome's diameter ÷ Φ⁴ (about 13′ for the grand dome). The center lantern dome splits its rise Φ² : 1.
- The center floor is a sunflower: seeds on the golden angle (137.5°), read as 34 and 55 counter-rotating spirals. The plaza is Ø 144′, about 89 × Φ.

## The path
One path, no wrong turns. From the south doorway a straight corridor runs to the innermost circuit. Walk it counterclockwise, step out and walk the middle circuit clockwise, step out again and walk the outer circuit counterclockwise, then a second corridor leads to the center. The plan follows a 4-ring study model, re-proportioned to golden measures.

## Credits
Concept: [Bronze Square Labyrinth, other labyrinths](https://bronzesquare.wixsite.com/labyrinth/other-labyrinths) by Giacomo Aureo. Sister project: [Phi Pyramidal Square Labyrinth](https://github.com/Sacred-Geometry/square-labyrinth) ([live](https://sacred-geometry.github.io/square-labyrinth/)). Built with [three.js](https://threejs.org/) 0.170.0 (MIT), loaded from jsDelivr. Typefaces: Cinzel and Figtree (SIL Open Font License), served from `fonts/` with their license texts.

Concept visualization for discussion, not for construction.
