# TISB Hacks 2027 website — notes for Claude Code

## What this is
An inter-school hackathon site (TISB, Bangalore, Jan 2027). Advait is the chief organiser.
The hero of the landing page is a scroll-driven 3D circuit board. `landing/Main.dc.html`
is the live page; `landing/CircuitConcept.dc.html` is the hero on its own.

## File format
`*.dc.html` files are Claude Design "Design Component" pages: one HTML file with an
`<x-dc>` markup block (template holes `{{ x }}`, `<sc-for>`, `<sc-if>`) and a
`<script type="text/x-dc" data-dc-script>` with `class Component extends DCLogic`
whose `renderVals()` returns the template's inputs. `./support.js` is the runtime.
They run in any browser from `scripts/serve.py`. Keep the `<script src="./support.js">`
head line exactly as is.

## The hero, in order (scroll fraction P of the 800vh hero)
1. P 0 → ~0.45: three thick lines enter from a connector, split into 6-line bundles with
   45° cut corners, power the board. Camera: close on the lines, zooms out when they split.
2. The chip lights (`chipP`, computed from geometry) → camera loop: drift left, lift,
   sweep right and down to a top-down view of the "TISB HACKS" chip (`PQ0`).
3. P PQ0 → 1: the original page's bar machinery (`geo(q)` with q = lin(PQ0, 1, P)):
   three bars grow out of the chip's right side (GEND), run to the board edge (EDGE),
   hang off it and fall (L, DROP), snap, hand off (QHAND) to a flat overlay.
   Camera rolls to rotateX 90 / rotateZ 90 so the hang is head-on, and tracks the
   falling piece (`lift` uses `g0.anchorX`).
4. q2 (0.6vh after the hero): pinwheel — bars become the logo, wordmark fades in.
   Then the logo flows onto the info boxes as brackets.

Camera: one Hermite spline through `K` keyframes `[P, x, y, zoom, rotateX, rotateZ]`
in `renderVals()`; `camT` rotates the 2800×2600 board around the focus point,
`fitT` scales by `fit × zoom` and lifts.

## Rules learned the hard way
- Test at device-pixel-ratio 2 (scripts/render.py does). The compositor has a tile-memory
  budget (~590 MB in Brave/Chrome on Advait's Mac); when the scene exceeds it, layers vanish
  per frame (flicker) or stay missing. A big plane under perspective is rasterised at its
  nearest corner's scale, so planes must be small: traces are 6×6 SVG tiles with the board
  fill inside them, the 10000px backdrop is two canvas textures (grid + vignette + mat), and
  thin line layers are not free (padded to 64px tiles). Never put the traces back into one
  SVG, never add a big rasterised plane, and avoid `mask-image` on big 3D elements.
- A growing trace is per-segment `<line>`s (only the head segment changes per frame), never
  a long `<path>` with an animated `stroke-dasharray` — that repaints the whole path bbox
  every frame. No CSS animation on anything inside the trace tiles.
- Never put `opacity` on an element whose children need `transform-style: preserve-3d`
  — it flattens them. Dim leaves individually (`boardOp`, `matOp`).
- No per-frame `setState`. Stars twinkle/drift with CSS animations.
- Light: text 4.5:1. Brand colours and fonts come from `design-system/tokens.json`
  (Unbounded display, Chakra Petch subhead, Figtree body, JetBrains Mono eyebrows).
- Advait wants: no sparks on the falling lines; the loop to start the instant the chip
  lights; the camera never to slow before the dive onto the chip; nothing to flatten.

## Syncing with claude.ai
- Landing canvas: https://claude.ai/artifact/6cR6Lx5UX4n9EiishPDoed
  (files live under `project/` there: `project/Main.dc.html` etc.)
- Design system: https://claude.ai/artifact/HZ4iRbE9XE3fW794EaVR9u
Edit here, render-check, commit, then publish the changed file(s) back to the canvas.
