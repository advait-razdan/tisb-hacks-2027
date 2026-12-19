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
The hero's progress is a function of a hero-y (see "Playhead" below; up to the split it is the real
scroll, then an autoplay clock, then the real scroll again). `PR` = hero-y fraction (`y / (SV·vh)`, `SV = SV0 + PWV` = 6.4 + 0.64); the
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
   three bars grow out of the chip's right side at one speed (`RH` px per q to `GENDU`, then a
   speed-continuous ease-out over the last 66 px to the board edge, EDGE; until 6 Dec 2026 the
   fill ran to GEND and a 2.5× faster smoothstep "run" followed, which read as a spew),
   hang off it and fall (L, DROP), snap, hand off (QHAND) to a flat overlay.
   Camera rolls to rotateX 90 / rotateZ 90 so the hang is head-on, and tracks the
   falling piece (`lift` uses `g0.anchorX`).
4. q2 (0.6vh after the hero): pinwheel — bars become the logo, wordmark fades in.
   Then the logo flows onto the info boxes as brackets.

Information beats (27 Nov 2026, Advait's call: keep the hero, make three frames carry facts).
`landing/Scaffold-2026-11-27-hero.dc.html` and tag `scaffold-2026-11-27-hero` are the page
before them. Copy lives in `HERO`, geometry in `INFO`; every figure is read from EVENT / PRIZES /
POT, nothing is typed twice. (a) First frame: `.pg-intro`, the page's only H1, flat HTML over the
scene bottom-left on the nav's left edge (eyebrow, name, claim, the nav's CTA), fades with the
scroll pill over PR 0–0.03; plus a printed "open to" spec label (grades / teams / entry) in the
board plane right of the cable at x −470..−50, always ink, nothing powers it. (b) Widest view
(2.2–3.0 screens): three modules, parts of kind `disp` / `sub` that light when the charge
distance D reaches their `at` (a part lights at P = PC·(0.02 + at/DT·0.6)): `INFO.A`, a display
module with the prize pot (geometry: see Playhead below), lit at D 1580 by scroll (as the charge
runs along the bundle on its top edge); `INFO.S`, the three sub-events (name, band, start) in the pocket under the top bundle at
x 716..1166, y 720..1160, lit at 2350 (≈2.3); `INFO.B`, an LED clock module with the finals date
and doors time below the chip, lit at 2750 (≈2.5); the chip lights at 3765 (≈3.5). The FIXED mem
(1000,960), mem (1000,1560) and ic (1440,1720) were removed for them; `geo()` warns in the
console if a module sits within a trace's clearance and registers them in `boxes` so smd and vias
keep clear. Its figure sits as dark zeros (`zeros()`, ₹0,00,000) until A lights; then `startScramble`
(from componentDidUpdate, once per page load, not scroll-driven) runs a timed sequence through
refs, TextScramble-style with random 0/1 glyphs re-drawn every 50 ms so the binary reads: a 0.3 s
beat with the box lit, the pot unscrambles over 0.8 s. `state.scr` is the phase (0 dormant, 1 scrambling, 2 done, 3 sub-events lit, 4 clock lit); the
hook's count-up uses the same ref-writing pattern. Reduced motion shows the figures at once. Advait may yet prefer a count-up here instead. (c) Chip frame: the
face's sub-line is the date + a live registration line (`regLine`). Nothing else is printed
around the chip (a timeline legend there was tried and dropped: no timeline on the board). Labels
are small flat text planes, dimmed per leaf with `boardOp`, lit by a colour switch (never opacity
on a 3D parent). Phones (<720px): the facts join the flat block, and `.pg-cap` shows the module
text / the chip's lines as a caption while each is on screen.

Playhead (28 Nov 2026, revised 6 Dec 2026, Advait's calls). Scroll drives the hero, lines, camera
pull-out and the three modules lighting, until the chip lights; from there it runs itself to the
logo frame. `ph(y)` maps the real position to the hero-y every state read goes through: real y up
to `yAuto` (the chip lighting, `g.PRc·SV·vh`, ≈3.25 screens), the autoplay's own value from there
to `yLogo` (the logo frame, q2 = `AUTO_Q2` = 0.8), and `yLogo + (y − yAuto)` after. So the hero
section is `100vh + yAuto + 0.12vh` tall (`heroH`): the autoplayed dive, bars and logo cost no
scroll. Crossing yAuto the first time calls `startAuto`: one anime.js `createTimeline` (vendored
`landing/anime.umd.min.js`, UMD global `anime`) tweens `auto.u` 0→1 over `AUTO.cam` (5.2 s) with
`trapEase(AUTO.ramp)` (sine² ramps over the first 30% and last 10% of the time, constant speed
between; inOutSine until 6 Dec evening peaked at the chip and decelerated through the whole bars
phase), then 1→2 over `AUTO.logo` (1.4 s, linear); `onUpdate` derives `auto.y`
and feeds `heroVals`. u is VISUAL distance, not P: `camTable()` samples the motion from the chip
lighting to P = 1 and measures it in screen pixels: the camera (focus travel at the current scale,
zoom and rotation as the drift of the frame's edge, each ≈ vh/2 per unit, plus the fall-tracking
lift) and, from PQ0, the bars (head along the board × `AUTO.barW[0]` = 2, hung/fallen length ×
`AUTO.barW[1]` = 1.1, the flat group's slide), combined per step as a 4-norm (≈ the larger, so the
pace is set by whatever moves most: with the camera alone in the table the playhead raced wherever
the camera was calm and the lines spewed out). The per-step rate is Gaussian-smoothed over
±0.015 P before accumulating, so where one motion ends as another begins (zoom and tilt stop at
the chip while the pan carries on) the shares swap over ~10 frames instead of one. `T.at(L)`
inverts it. So the perceived speed follows one profile however unevenly the keyframes are spaced,
with no jump at the dive/bars boundary (the 6 Dec recordings showed a dip then a jolt there when
the dive and bars were separate tweens). The dive (to PQ0) is ≈32% of the distance, ≈2.1 s; the
head then runs ≈11 px/frame at 1500×900 for ≈1.6 s, the fall builds to ≈20 px/frame; the
camera is at rest at P = 1 (held keyframes), so the logo segment joins cleanly. `AUTO.debug`
logs the dive's share. The spline itself (`camK()` keyframes, `camEval()` Hermite) is shared with
renderVals; the scroll-driven stretch still maps scroll to P directly. while it runs the page is locked (wheel/touch/scroll keys
swallowed, a scroll that slips through is clamped back to yAuto in `onScroll`; a jump over 3vh,
the skip button or a nav link, ends it via `finishAuto`). A restored position past the mark and
reduced motion count as already played. Scrolling back above the mark re-arms it, so the next
crossing replays; the frame jumps from the logo to the chip there, by design. Camera: `WIDE` =
`[1400, CY + 340, 0.56, 55, 0]` at `pSplit + 0.11` (the bundle under the pot is the last thing in
frame at the bottom), held by `CAM_LOOP` = 'arc' until the chip lights; `cam()` uses interval-weighted (Bessel) tangents that are zero at an extremum or a hold: two
equal keyframes are a true standstill and a turn never overshoots, capped at 3× the chord
(Fritsch–Carlson; the cap was dropped on 6 Dec because it made the P-speed dip at keyframes, and
re-added that evening once the visual-distance pacing made such dips invisible: without it the
focus overshot the last x step, 2760 → 2800 after 2480 → 2760, and reversed, a jolt in the
4.47 pm recording). The landing is `CAM_LANDING` = 'arc' (the chip keyframe alone: the arc's last
sample glides into it; 'glide' approached from the left with 'hold'; 'drift' swung past and back, two reversals = jolts). Modules light by the charge distance D, i.e. by scroll: the pot at 1580 (≈1.8 screens,
just after the camera reaches the wide view), the sub-events module at 2300 (≈2.3), the clock at
3000 (≈2.7), the chip at 3765. When the pot lights, `startSeq` runs its scramble on its own clock
(a 0.3 s beat, 0.8 s of 0/1 glyphs redrawn every 50 ms; `state.scr` 0 dormant, 1 scrambling,
2 done; `resetSeq` on the way back up). Each module's face flares its rim when it lights
(`pgflash`). Layout for this: the middle bundle M1 is straight, BA runs along the pot's top edge to
an IC right of it, SB crosses the board at y 2339; the sub-events module is at x 740..1580,
y 1310..1760 and the pot (one figure, the total) at y 1870..2170.

Camera loop onto the chip is switchable: `CAM_LOOP` = 'arc' (current since the evening of 6 Dec
2026: the same left-lift-right loop as 'hold', but eight samples every 30° of one ellipse round
(1400, CY + 110), 390 × 230, whose bottom is WIDE, ending at 300° so the last segment glides into
the chip at 18°; the focus direction turns ≤ 3°/frame everywhere), 'hold' (28 Nov–6 Dec: three
hand-placed points; its left apex was a hairpin, 116° in 0.15 s), 'early' (drift + lift
begin before the chip lights, on an arc; current 25–28 Nov) or 'classic' (the path up to 25 Nov
2026); all keyframe sets live in `CAM_LOOPS` next to it, so a revert is a one-word change. The landing at PQ0 is switchable
too: `CAM_LANDING` = 'arc' (the chip keyframe alone, rotateX 10 / rotateZ 8, for the 'arc' loop),
'glide' (6 Dec, with 'hold': approaches the chip from the left, every axis monotone), 'drift'
(swings past the chip and back; 28 Nov–6 Dec) or 'flat' (stop over the chip, straight down). Advait signed off the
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

## Sponsors.dc.html (the sponsorship prospectus, 27 Nov 2026)
The page Advait sends to a prospective sponsor. Plan and rationale: `docs/sponsors-plan.md`.
Order: hero (headline, pitch, CTAs, slots-open pill, the `tisb-hack init --sponsor` terminal)
→ 2026 in numbers (count-ups) → photo marquee → why (four numbered statements) → your brand
on our stage (name input + logo file → six mockups: stage screen on the 2026 photo, banner,
lanyard, T-shirt, website strip, certificate) → before/during/after stepper → tiers (Platinum
₹75,000 ×1, Gold ₹40,000 ×2, Silver ₹20,000 ×4, GST on top, school invoices; `Compare
everything` matrix) → line items from Budget.xlsx → where the money goes (2026 stacked bar)
→ sponsor FAQ → interest form → footer.
- Data lives in `SPONSOR` / `EVENT` at the top of the script; the total across slots and the
  slots open are summed, never typed. 2026 sponsor names and logos do not appear (Advait).
- `?for=Brand&tier=gold` pre-fills the brand everywhere and pre-selects the tier: send each
  prospect their own link. The logo is an object URL in state and never leaves the browser
  (a `src="{{ logo }}"` hole makes the runtime fetch it, so it is a background-image div).
- The form opens a pre-filled mailto to `EVENT.email` (and POSTs `kind:'sponsor'` to
  `EVENT.registerEndpoint` when set); the sent state offers "copy the message" as the fallback.
- Motion: anime.js v4 (UMD from jsdelivr, global `anime`; falls back to the final state if it
  fails to load or under reduced motion). Hero timeline on load, `.rv` blocks reveal once via
  one IntersectionObserver, count-ups 1.6 s, bar segments grow 1.2 s. No per-frame setState.
- Print: `beforeprint` switches `data-theme` to light; nav, marquee, form and buttons hidden.
- Check with `scripts/render.py landing/Sponsors.dc.html --sheet …` and a 390px run: no
  horizontal overflow, every `.rv` visible after a sweep, the mailto body filled.

- All event data lives in the `EVENT` / `PRIZES` constants at the top of the script; lines
  marked PLACEHOLDER are unconfirmed. Prize amounts come from Advait's Budget.xlsx, the
  finals-day agenda from Day Structure.docx (doors 7:30, prizes 3:45 pm, 30 Jan 2027).
- Registration is integrated in the page, not an external form. `submitReg` POSTs JSON to
  `EVENT.registerEndpoint` (intended: a Google Apps Script web app writing to a Sheet,
  `text/plain` body so there is no preflight; not `no-cors`, so the page reads the script's JSON reply
  `{ ok, duplicate, field, error }` and shows its errors on the field). Empty endpoint = console.log only.
  Registration closes 15 Jan 2027, 11:59 pm (Advait, 19 Dec 2026): `EVENT.regCloses`, and `CLOSES` in
  the Apps Script, which also enforces it.
  Sub-events (Code It Out, UI/UX Challenge, Decipher) register separately, one person each.
  Both forms (team / individual) take school, school email and phone (19 Dec 2026; phone is a
  10-digit mobile, a +91 or 0 prefix is stripped). The team form asks for the band (6–8 / 9–12),
  not the oldest member's grade (Advait, 19 Dec); `grade` carries the band for teams. Members 2–4
  are optional name + school-email rows; `members` reaches the Sheet as "Name <email>" lines. The sink is
  `scripts/register-apps-script.gs` (Teams / Individuals tabs in a Google Sheet, an email per
  sign-up); setup and the Microsoft Forms trade-off are in `docs/registration-backend.md`.
  Checks (19 Dec 2026), on the page and again in the script, because the endpoint is public: an
  individual's grade must fit the sub-event's band (`SUB_BANDS`, read from `SUBEVENTS`); team members
  need their own emails; one row per email per sub-event, one team per leader email, unique team
  names; a per-form `id` makes a resend count once; the script sets `at` and `category` itself and
  prefixes cells starting with = + - @ with an apostrophe. Labels say "Email" (any address; the hint
  asks for a school one).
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
