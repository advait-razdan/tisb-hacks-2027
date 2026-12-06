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

## The hero, in order
The hero is 864vh. `PR` = raw scroll fraction (`y / (SV·vh)`, `SV = SV0 + PWV` = 6.4 + 0.64); the
first `PW` (= PWV/SV ≈ 0.09) of it is the USB-C power phase, and `P = lin(PW, 1, PR)` is the board
story below, so every P-keyed timing (chipP, PQ0, the loop) is untouched by the phase. Camera
keyframes for the phase are in PR; the board story's `K0` is remapped through `rp()`.
0. PR 0 → PW: USB-C power. A receptacle on the board's left edge (x 0..70, centred on `CYL` = CY − 60, the
   bundle's true centre: the lines sit at CY − 120, CY − 60, CY), a plug, strain
   relief and a bezier cable to a brick (all `parts` with a `z` offset where needed, drawn in the
   board plane left of x = 0; the far grid is 1150px below, so nothing "rests" on it and the wall
   is off screen: the brick's mains cord fades out top-left with a gradient stroke). The cable's
   lit core is a per-segment line like the traces, in its own off-board tiles (`cabKeep`). One
   charge, no seam: `cabS` (distance from the brick, quadratic in scroll so it decelerates to the
   board speed at the port) runs the cable and the hidden stretch under the plug/receptacle
   (counted at `HK` of its length); then `D` takes over at exactly −L0 (= DT/30, what D covers in
   its 0.02 lead-in) along three `portStubs` from under the receptacle to x = 170, so the original
   lines start at their original moment and speed. Brick LED on at cu 0.06, plug indicator and
   receptacle rim when the charge reaches them (`cabAt` in cabS distance). Camera: zoom/tilt from
   keyframes, but the focus tracks the charge until pSplit (glide F0 → opening framing on the
   cable, head + shrinking lead on the board, meeting the (600, CY) keyframe), so it never parks.
   Phones get 1.5× zoom in the phase.
   `landing/Scaffold-2026-11-26.dc.html` and tag `scaffold-2026-11-26` are the page before this.
1. P 0 → ~0.45: three thick lines leave the receptacle, split into 6-line bundles with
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

Camera loop onto the chip is switchable: `CAM_LOOP` = 'early' (current: drift + lift begin
before the chip lights, on an arc) or 'classic' (the path up to 25 Nov 2026); both keyframe sets
live in `CAM_LOOPS` next to it, so a revert is a one-word change. The landing at PQ0 is switchable
too: `CAM_LANDING` = 'drift' (current: keeps the loop's momentum, swings past the chip, settles
with rotateX 10 / rotateZ 8) or 'flat' (stop over the chip, straight down). Advait signed off the
'early' loop keyframes on 25 Nov 2026: do not change them.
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
- No `transform` on the `parts` containers unless the part needs a z offset (`zt` is 'none'
  otherwise): a `translateZ(0)` on all of them doubled compositor tile memory mid-hero.
- Never put `opacity` on an element whose children need `transform-style: preserve-3d`
  — it flattens them. Dim leaves individually (`boardOp`, `matOp`).
- No per-frame `setState`. Stars twinkle/drift with CSS animations.
- Components (6 Dec 2026, `board_components_plan.md` on branch `worktree-board-components-plan`):
  every part keeps a real material in two exposures (`MAT`, `SMDB` in `renderVals`, style strings
  memoised per kind/size/exposure in `this.mm`); only metal (pads, leads, tin) takes the blue, and
  only the LED lens, the plug indicator and the brick LED glow. Pads, leads and lead knees are `fp`
  entries (geo) drawn as path strings per tile split by lit state; silkscreen (outlines, pin-1
  marks, designators, title block), vias and contact shadows are static path strings per tile
  (`tileStatic`), text in the stroke font `GLYPH`/`silkText`, never `<text>` nodes. Passive
  footprints stay 30×14; the drawn body (`bx, by, bw, bh`) varies by kind (res/mlcc/sot/diode,
  0805/0603). Electrolytics are 16-face prisms (`cans`). Keep part `x, y, w, d` fixed: placement,
  stubs and `chipP` depend on them. Cost: +9% tile memory at the widest view, frame time unchanged.
- Light: text 4.5:1. Brand colours and fonts come from `design-system/tokens.json`
  (Unbounded display, Chakra Petch subhead, Figtree body, JetBrains Mono eyebrows).
- Advait wants: no sparks on the falling lines; the loop to start the instant the chip
  lights; the camera never to slow before the dive onto the chip; nothing to flatten.

## After the hero (Main.dc.html, sections in order)
Fixed nav (fades in at P>0.05; links About · Themes · Timeline · Sub-events · Prizes · FAQ + Register)
→ Hook (`#hook`, the scroll button's target): the prize-pot count-up (box 0, the brackets' first
landing target: ₹0 counts up to `POT.total` once, when 60% of it is in view, 1.6 s ease-out, written
to `potRef` in rAF, `potDone` is the one setState at the end; the total is summed from `PRIZES`,
never typed) and the countdown (box 1: days : hours : minutes : seconds, milestone label and date,
updated through refs by `tick`, plus the Register button)
→ About (box 2: one display sentence + the fact strip) → How it works (box 3: the three-step
stepper) → Photos (`#photos`, the 2026 finals as a hover trail, fed by `PHOTOS` = [src, alt] pairs
pointing at `landing/assets/photos/f26-*.jpg` (19 crops curated 6 Dec 2026 from Advait's photo set;
the older `finals-2026-*.jpg` stay for the stage pages); hidden while the list is empty. A dashed
rounded box with a prompt: every `PH_STEP` px of pointer travel drops the next photo at the pointer
(`phDrop`, inline transform + WAAPI opacity/scale, sizes 150–280px scaled by box width, ±7° tilt),
the last `PH_KEEP` stay, older fade, all fade on leave (after 1.8 s on touch; `touch-action:pan-y`
so vertical swipes scroll). `phPick` is the one function a future "zones" mode (photo chosen by
position, which Advait wants to see later) replaces. Not a bracket target) → Themes (box 4: numbered
rows from `THEMES`, dimmed + dated while empty) → Timeline
(box 5: the five phases; box 6: the finals day as a time bar from `AGENDA`, block width =
minutes via flex-grow, vertical on phones via `--m`, with a key and the list under it) →
Sub-events (box 7: tickets from `SUBEVENTS`, prizes from `PRIZES.sub` by index) → Prizes (Seniors/Juniors toggle `prizeCat` over a podium, 1st in the
middle on the tallest plinth; box 8 is the podium `<ol>` itself, so the brackets frame the whole
podium, never the plinths, except on phones where it is taller than 0.7vh and splits; then the
sub-event strip from `PRIZES.sub`; box 9: judging card)
→ Sponsors (10: logos on one rule, placeholder spans until logos arrive) → FAQ (11) → Team
(12, placeholder avatars) → Register (13). Fourteen bracket targets, `boxRefs[i]`
= `box<i>Ref` in the template, in document order; the brackets flow from one to the next with a
different layout each, order in `ORDER` (cycled with modulo when there are more boxes); keep
the hook block first, the logo overlay iris-opens onto box 0 whatever follows the hero.
`landing/Scaffold-2026-11-27.dc.html` and tag `scaffold-2026-11-27` are the page before the
info-section uplevel of 27 Nov 2026 (two About cards + stats row + photo placeholders first).
Advait's rule: the blue lines must never be off screen. So the handoff to the next box starts
when the next box's top reaches 72% of the viewport OR the current box's bottom reaches 55%,
whichever is first (scroll only fires the handoff: next top above 40% or current bottom above
20%, hysteresis to 60%/40%; the travel itself runs on a clock, `FLOW_MS` = 1200 ms via a short
rAF loop in `flowStep`, so the lines rest on each block and glide at the same speed however fast
the page scrolls; the one sanctioned exception to "no per-frame setState"); targets include their section heading so a bracket never
runs through text; legs on a shared edge shrink to keep a 48px gap; a `data-split` grid taller than 0.7vh (phone) is split into its child cards
(never the FAQ list or a card: on a short laptop screen it zig-zagged between questions); a target
beside the previous one (same row) is skipped; the photo strip is deliberately not a target. The FAQ list
(`data-brk-top`) gets a top-and-sides layout, TL + TR only, so open answers are never covered; its
third bracket fades out (`o2`) while resting there, and it leaves when its top nears the edge;
each `<details>` calls `remeasure` on toggle. Only
3-bracket layouts (two-bracket ones draw the third on top of the first = overlapping lines), and
each bracket flows to the nearest corner of the next box (`this.LAYS`) so paths never cross. Verify with a 40px-step
scroll sweep that checks a bracket path intersects the viewport at every step (both widths). → Details (stats + countdown to the next
milestone) → Themes → Timeline (5 phases + finals-day agenda) → Sub-events → Prizes →
Sponsors → FAQ (`<details>`) → Team → Register (in-page form) → footer.
Separate pages: `Rules.dc.html`, `AIPolicy.dc.html` (same nav/footer, static).

- All event data lives in the `EVENT` / `PRIZES` constants at the top of the script; lines
  marked PLACEHOLDER are unconfirmed. Prize amounts come from Advait's Budget.xlsx, the
  finals-day agenda from Day Structure.docx (doors 7:30, prizes 3:45 pm, 30 Jan 2027).
- Registration is integrated in the page, not an external form. `submitReg` POSTs JSON to
  `EVENT.registerEndpoint` (intended: a Google Apps Script web app writing to a Sheet,
  `mode:'no-cors'` + `text/plain` body to skip preflight). Empty endpoint = console.log only.
  Sub-events (Code It Out, UI/UX Challenge, Decipher) register separately, one person each.
- Content rules from Advait: grades 6–12, teams of 1–4, free; don't mention schools in
  eligibility copy; Decipher's format is undecided (keep as placeholder).
- Body sections follow `design-system/README.md`: `th-` classes from
  `landing/ds/.../components.css`. Motion rule (revised 27 Nov 2026, Advait's call): visual
  appeal wins over austerity. Allowed: one-shot scroll-triggered reveals and count-ups (≤1.6 s,
  once per page load), the countdown tick, slow pausable marquees, soft glows on hero numbers
  and accents (the hero's sky-blue glow is the house glow), gradients and texture behind
  sections. Still banned: anything per-frame through setState, looping motion that cannot be
  paused, motion that survives `prefers-reduced-motion: reduce`, and text below 4.5:1.
  Information should not default to a grid of equal cards: use big numbers, type statements,
  steppers, podiums, strips on hairlines; cards are for FAQ, team, forms.
- Render check: `scripts/render.py` needs Playwright (none installed system-wide; a venv in
  the scratchpad works). Countdown/registration states can be tested by overriding `Date`.

## Alternative stage pages (Nov 2026)
Separate landing pages built on the animejs.com pattern: the copy scrolls in a left column
past a pinned stage whose performer runs a self-contained loop per section (scroll only picks
the section, `sec = round(s)`; transitions are one-shot ≤900 ms; reduced motion shows stills;
nothing per-frame through setState). anime.js v4 is vendored at `landing/vendor/anime.umd.min.js`.
- `landing/Stage.dc.html`: the board-as-stage trial, the camera keyed to panel centres.
- `landing/Hero-ThreeLines.dc.html`: the logo's three strokes draw in, then morph into a
  three-stroke figure per section (ring, proscenium, chain, cards, track, badges, podium) and
  pinwheel back into the logo.
- `landing/Hero-LedDie.dc.html`: the TISB HACKS chip top-down, its die a 24×16 LED matrix that
  runs a different program per section (countdown, facts, steps, scrambling ?, podium, marquee).
- `landing/Hero-ExplodedMCU.dc.html`: a microcontroller package as seven plates in CSS 3D on a
  slowly turning tilted rig; each section explodes, lifts or re-stacks a layer and names it.

## Live site
https://advait-razdan.github.io/tisb-hacks-2027/ — GitHub Pages, deployed by
`.github/workflows/pages.yml` on every push to `main` (the repo went public for this on
6 Dec 2026; the free plan has no Pages on private repos). The site root is `landing/`, with
`Main.dc.html` copied to `index.html`, so links on the live site are relative to `landing/`
(`/Rules.dc.html`, `/assets/...`). Pushing `main` is publishing.

## Syncing with claude.ai
- Landing canvas: https://claude.ai/artifact/6cR6Lx5UX4n9EiishPDoed
  (files live under `project/` there: `project/Main.dc.html` etc.)
- Design system: https://claude.ai/artifact/HZ4iRbE9XE3fW794EaVR9u
Edit here, render-check, commit, then publish the changed file(s) back to the canvas.
