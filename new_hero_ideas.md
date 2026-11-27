# new_hero_ideas.md — build three finished landing pages with an animejs-style stage

This file is a prompt for Claude Code. When Advait says "run new_hero_ideas.md", do everything in it,
in order, without asking questions unless something here is impossible. Budget: 3–4 hours of work.
Deliver three separate, finished, high-fidelity `.dc.html` landing pages. Do not compromise visual
quality to save time: if time runs short, finish fewer pages completely rather than three half-done ones
(order of priority: A, then B, then C). Commit after each page so partial progress survives.

## 0. Setup (10 minutes)

1. Read `CLAUDE.md` (project rules), then the memory notes `hero-review-2026-11-27`,
   `hero-info-animation-direction` and `stage-page-architecture` if they are in memory.
2. Enter a worktree with `EnterWorktree` (name it `hero-ideas`). The worktree branches from a stale
   `origin/main`; immediately run `git log --oneline -1 main` and `git reset --hard main` inside it.
   Then bring in the stage skeleton from the branch that has it:
   `git checkout worktree-stage-hero -- landing/Stage.dc.html` (commit `6b277ce` or later), and commit
   that as the base. If the branch is missing, an untracked copy may exist at
   `/Users/djhamburger/tisb-hacks-2027/landing/Stage.dc.html`.
3. Make a Playwright venv in the scratchpad (`$CLAUDE_JOB_DIR/tmp/pw` or similar):
   `python3 -m venv pw && pw/bin/pip install playwright pillow && pw/bin/python -m playwright install chromium`.
4. Vendor anime.js v4 once, so the pages work offline and in the render scripts:
   `mkdir -p landing/vendor && curl -L -o landing/vendor/anime.umd.min.js https://cdn.jsdelivr.net/npm/animejs@4/dist/bundles/anime.umd.min.js`.
   Check the file is real JS (starts with `!function` or similar, >50 KB). In each page's `<head>`, after the
   `support.js` line (which must stay exactly `<script src="./support.js"></script>`), add
   `<script src="./vendor/anime.umd.min.js"></script>`. Inside the `data-dc-script`, use
   `const { animate, createTimeline, createTimer, stagger, svg, utils, createSpring, eases } = window.anime;`.
   anime.js v4 syntax only (see the `animejs` skill): `animate(targets, { x, ease: 'outQuad', loop: true, onComplete })`,
   `createTimeline()`, `svg.morphTo()`, `svg.createDrawable()`, `stagger(80, { grid: [cols, rows], from: 'center' })`.
5. Never edit `landing/Main.dc.html`. Advait is evolving it separately.

## 1. What is being built, and why

Advait wants the animejs.com pattern: **text panels scroll on the left; on the right a persistent stage runs a
self-contained looping animation that changes per section.** Scroll does not scrub the animation. Scroll only
decides which vignette is playing (and plays a one-shot transition into it). The current circuit-board hero
scrubs a 3D camera with scroll and therefore cannot do this; it stays in `Main.dc.html` untouched.

`landing/Stage.dc.html` already has the right skeleton. Reuse it and strip the board. Keep:

- the fixed stars layer, the glass nav, the menu sheet;
- `.sg-wrap` with a sticky viewport-sized `.sg-stage` and a `.sg-col` content column pulled over it
  (`margin-top:-100vh`, 50vw, gradient scrim), nine `.sg-panel`s in this order: hero, hook (pot + countdown),
  about, how, themes, timeline, sub-events, prizes, finale (the finale panel is tall with a sticky text block);
- the phone layout (stage is a 44vh band pinned at the top, panels scroll under it);
- the second act after the wrap (finals-day time bar `#day`, `#judging`, photo marquee, sponsors, FAQ, team,
  register form, footer) and all the data constants (`EVENT`, `PRIZES`, `POT`, `THEMES`, `PHOTOS`,
  `SUBEVENTS`, `AGENDA`), `pageVals()`, the countdown `tick`, the pot count-up, the registration form logic;
- the `onScroll` that measures the panel centres and derives `s` (panel index when that panel is centred,
  phones centre at 72vh) and `sec = round(s)`. `sec` is the only thing the stage needs from scroll.

Remove from the copy: the 3D board (tiles, parts, smd, chip markup, backdrop canvases, `geo()`, `build()` and
all bundle geometry), the camera (`view()`, `CAMK`, `spline`), the callouts (`labs`, `.sg-lab`, `.sg-dot`,
routes), the bars/hang/handoff/pinwheel overlay (`geo(q)`, `hangRef`, the fixed SVG at the end of the
template, `TRC`/`TRI` are still useful for the logo shape, keep those), and the `fin`/`hand` state.

Replace the stage content with the page's performer (sections 3, 4, 5 below). Keep the left-column copy
exactly as in `Stage.dc.html` (it already matches Main's information, grades 6–12, teams 1–4, free, no school
names in eligibility, Decipher format undecided). The hero panel copy is:
eyebrow `tisb hacks 2027 · bangalore · sat 30 jan`; H1 `An inter-school hackathon. A week online, then a day on
stage at TISB.`; lede `Grades 6 to 12. Teams of one to four. Free to enter. {{ potTotal }} in cash prizes, and a
certificate for everyone who takes part.`; buttons `{{ ctaLabel }}` and `How it works`.

## 2. Rules every page must satisfy

- First frame (scroll 0, before any interaction): event name, date and city, the pitch, the Register CTA, and
  the stage already alive (its hero vignette starts on load, after a ≤400 ms delay).
- Every vignette is a loop that runs by itself. Each loop runs only while its panel is the current `sec`:
  start it on entry (after the one-shot transition), pause it on leave. Nothing per-frame goes through
  `setState`; anime writes to the DOM directly via refs or selectors scoped to the stage element.
- Transitions between vignettes are one-shot (≤900 ms, springs or `outExpo`), triggered by `sec` changing,
  never scrubbed by scroll. Scrolling fast through several panels must not pile up transitions: cancel the
  running one (`utils.remove` on the targets, or keep one master timeline per page and `revert()` it).
- `prefers-reduced-motion: reduce`: no loops, no transitions; each vignette shows its finished frame instantly.
- Page visibility: pause the active loop when the tab is hidden (`engine.pauseOnDocumentHidden` is on by
  default in anime; keep it).
- Text 4.5:1 on its background. Fonts and colours from `design-system/tokens.json`: navy `#0b1526`, surface
  `#132038`, line `#24324d`, sky `#58abf6`, lilac `#a497cc`, twilight `#6350a1`, paper `#f3f1ec`; Unbounded
  display, Chakra Petch subhead, Figtree body, JetBrains Mono eyebrows. The house glow is the sky-blue glow.
- The stage is one `<svg>` (or a small DOM tree for the 3D page) of at most a few hundred nodes. Animate
  transforms, opacity, stroke-dashoffset, SVG `d` (via `svg.morphTo`) and fills. No layout properties.
- Phones (≤720 px): the same vignettes in the 44vh band, scaled to fit, nothing cut off, no horizontal
  scroll. Test at 390×844.
- No runtime errors in the console except the runtime's own `Expected length, "{{ … }}"` noise.
- Keep `<script src="./support.js"></script>` exactly as is; `.dc.html` format (one `<x-dc>` block, `<helmet><style>`
  inside it, a `<script type="text/x-dc" data-dc-script>` with `class Component extends DCLogic` whose
  `renderVals()` returns the template inputs). The helmet `<style>` must be closed with `</style></helmet>`
  (a missing close tag once rendered the whole page as CSS).

## 3. Page A — `landing/Hero-ThreeLines.dc.html` (build first, ~75 minutes)

**Idea.** The logo is three traces that form a triangle. The three strokes are the constant performer. They
draw themselves at the hero, then morph into a different three-stroke figure for each section; each figure
runs a loop. Transitions are springy morphs; a bright pulse travelling along the strokes is the recurring motif.

**Stage SVG.** `viewBox="0 0 800 800"`, centred in the stage, max 72vmin on desktop, fits the 44vh band on
phones. Layers: (1) three `<path>` strokes, `stroke-linecap:round`, width 20 at logo scale (scale per figure),
sky `#58abf6` with a `drop-shadow(0 0 8px #58abf6)`; (2) end pads: six circles that follow the stroke ends;
(3) a pulse layer: the same three paths duplicated, white, `stroke-dasharray` short dash, animated
`stroke-dashoffset` for the travelling light; (4) a per-figure "extras" group (nodes, ticks, labels, triangle)
that fades in/out; (5) the wordmark `TISB` / `Hacks` in Unbounded 700 for the hero and finale.

**Morphing.** `svg.morphTo` needs equal point counts: sample every figure to 90 points per stroke (the logo
strokes already exist as 90-point polylines `TRC[TRO[i]]`, and the triangle as `TRI`, in `Stage.dc.html`; copy
`RAW`, `parsePath`, `resample`, `toD`). Store every figure as `{ strokes: [[x,y]×90 ×3], extras: fn }` in
board units centred at (400,400). Morph duration 800 ms, `ease: createSpring({ stiffness: 90, damping: 14 })`
or `outExpo` where a spring would overshoot into text.

**Vignettes (panel → figure → loop):**

0. **Hero.** Figure: the logo. Entry: strokes draw in with `svg.createDrawable` (0→1, stagger 120 ms), the
   triangle pops (`scale` 0→1, `outBack`), the wordmark fades and rises. Loop (every 3.2 s): a pulse runs
   round the three strokes in sequence; the pads brighten as the pulse passes. Idle subtlety only.
1. **Pot + countdown.** Figure: three arcs of one ring (each stroke = a 110° arc, gaps between). Loop: one arc
   sweeps as a seconds hand (a short bright dash orbits the ring once per second, matching the countdown
   tick), the ring breathes 2% in scale over 4 s. Extras: thin tick marks at 12/3/6/9.
2. **About.** Figure: a proscenium: two uprights and a lintel (the lintel stroke slightly longer). Loop: a
   soft spotlight cone (a low-opacity polygon) fades in and sweeps left→right→left over 6 s; a small
   "stage" baseline glows. Reads as "a day on stage".
3. **How it works.** Figure: three horizontal segments in series with gaps, nodes `01 02 03` (circles with
   mono digits) at the gaps. Loop (4 s): a pulse travels left→right through the whole chain; each node
   flares white as the pulse passes, then settles to lilac. Labels under nodes: `register`, `build week`,
   `finals` (JetBrains Mono 18, letter-spacing .08em, uppercase).
4. **Themes.** Figure: three rounded-rect outlines stacked (each stroke becomes a closed-ish loop; close the
   gap visually with the pads). Loop: each card shows `??` in Chakra Petch 700 that re-scrambles every
   2.5 s (`text.scrambleText` or a hand-rolled character cycle) and settles on `?`; when `THEMES[i][0]` is non-
   empty, show the title instead and do not scramble. Cards shimmer in sequence.
5. **Timeline.** Figure: one long horizontal track (stroke 1) with five tick nodes, strokes 2 and 3 as short
   vertical brackets marking the current phase (from `pageVals().phases` classes). Loop (6 s): a marker dot
   travels the track, pausing 500 ms at each node; node labels from the phase eyebrows (`until 22 jan`,
   `23–29 jan`, `29 jan`, `30 jan`, `3:45 pm`) in mono 16.
6. **Sub-events.** Figure: three badge outlines (hexagonal-ish or pill) in a row. Loop (5 s): badges light
   one after another, each showing its name and start time (`Code It Out 11:15`, `UI/UX Challenge 11:15`,
   `Decipher 12:45`) like a departures board; the lit badge gets the house glow.
7. **Prizes.** Figure: the podium, second–first–third as three vertical bars (stroke heights 72/120/48 at
   figure scale), plinth numbers under them. Entry: bars rise with a spring, stagger 90 ms. Loop: the amount
   above each bar counts up from ₹0 to `PRIZES[prizeCat][i][2]` over 1.2 s, holds 4 s, dims, repeats; the
   category toggle in the left panel restarts the loop with the other amounts.
8. **Finale.** Figure: back to the logo. Entry: the podium bars rotate 1.5 turns around their centre while
   morphing into the triangle (the pinwheel idea, in 2D: animate `rotate` on the group and morph `d`
   simultaneously), triangle pops, wordmark returns. Loop: the hero pulse. The left text is `See you on
   stage.` with the Register CTA.

**Hover (desktop only, optional):** moving the mouse over the stage nudges the pulse speed up for 2 s.

## 4. Page B — `landing/Hero-LedDie.dc.html` (~60 minutes)

**Idea.** The "TISB HACKS" chip is the constant frame, drawn flat and top-down. Its die is a dot-matrix
display, 24 columns × 16 rows of LEDs. Each section runs a different program on the matrix. Loops use
anime's `stagger` with `grid: [24, 16]`.

**Stage.** One SVG `viewBox 0 0 800 800`: the package body (rounded rect 560×560, `#191c3a`, 2px rim lilac),
pin rows on all four sides (18 pins per side, `#a497cc`/`#24324d`), the pin-1 dot, the die window 480×320
centred with a dark inset, the matrix inside it (384 `<rect>` 14×14, rx 3, spacing 20; off state
`#58abf6` at 0.10 opacity, on state full sky or lilac with a `filter: drop-shadow(0 0 6px currentColor)` on
the lit group only, never on every rect), a silkscreen line under the die in mono 16: `TISB HACKS · th-2027 ·
bangalore`, and a tiny power LED at the corner that breathes (2 s loop). Cells are addressed by
`cells[row*24+col]`; a program is a function returning an anime timeline over the cells (opacity/fill/scale).

**Glyphs.** A 5×7 pixel font for digits and A–Z (define as strings of `#`/`.`), a 3×5 compact digit font for
the countdown (four 2-digit groups fit in 24 columns with 1-column gaps when 3 wide: `dd:hh:mm:ss` = 8 digits ×
3 + 3 separators + gaps; if it does not fit, show `dd hh mm` and the seconds as a running row of pixels along
the bottom), and a 16×16 pixel logo bitmap (rasterise `TRI` + `TRC` onto a 16×16 grid at build time by
testing which cells a stroke passes through, then hand-check it looks like the triangle mark in a render).

**Programs (panel → program):**

0. **Hero.** Boot: a scanline sweeps top→bottom lighting cells with `stagger(12, { grid, from: 'first', axis: 'y' })`,
   then the pixel logo draws in from the centre (`from: 'center'`), then `TISB HACKS` scrolls across once in
   5×7. Loop: the logo breathes (lit cells 0.7↔1.0) with a random twinkle on 3–4 cells.
1. **Pot + countdown.** The countdown digits in the compact font, updated every second from `countdown()`
   (the only program that writes each second; write the cells' fills directly, no anime needed for the digit
   swap, but animate changed cells with a 150 ms flash). Loop: a seconds bar along the bottom row.
2. **About.** Four facts as four icons that cycle every 2.5 s: a calendar glyph with `30`, a `7` with a bar
   under it, a group of 4 dots, `FREE` in 5×7. Transition: columns wipe (`stagger(10, { grid, axis: 'x' })`).
3. **How it works.** Three blocks `01 02 03` side by side (5×7 digits), a bright pixel runs along a line
   beneath them left→right lighting each block in turn. Loop 4 s.
4. **Themes.** Three `?` glyphs; each flickers through random glyphs for 600 ms and lands on `?` in turn.
   Replaced by the theme numbers `01 02 03` with a marquee of the title if announced.
5. **Timeline.** A horizontal bar across row 8 with five brighter nodes; a 2-pixel marker crawls along it,
   above it the current phase's short label scrolls (`REG`, `BUILD`, `SUBMIT`, `FINALS`, `RESULTS`) in 5×7.
6. **Sub-events.** Three 6×6 blocks that blink in turn; under the lit block its start time `11:15`/`12:45`.
7. **Prizes.** Three bars rising from the bottom row (heights 8/13/5 of 16), stagger from the centre, then the
   amounts scroll across the top rows (`25000`, etc. from `PRIZES[prizeCat]`), loop 6 s; the toggle restarts.
8. **Finale.** The bars collapse into the pixel logo (`from: 'center'` stagger), `SEE YOU ON STAGE` scrolls
   once, loop: the hero breathe.

**Transitions between programs:** 350 ms wipe to off (`stagger(6, { grid, from: 'last' })`), then the new
program's entry. Cancel properly with `utils.remove(cells)` before starting another.

## 5. Page C — `landing/Hero-ExplodedMCU.dc.html` (~75 minutes)

**Idea.** The "engine breakdown" the reference does with a lens, applied to a microcontroller package. A
stack of plates in CSS 3D: PCB footprint → solder-ball grid → substrate with fan-out traces → interposer →
die (with the TISB HACKS mark) → bond-wire ring → package lid with the logo. The stack slowly orbits by
itself (a loop, not scroll). Each section lifts and names one layer, with two or three callouts, as a
metaphor for that section's content. Transitions (explode/collapse/lift) are springs on `sec` change.

**Build.** A `perspective: 1600px` stage, a `preserve-3d` rig rotated `rotateX(58deg)` and continuously
`rotateZ` 0→360 over 40 s (anime `loop: true, ease: 'linear'` on the rig's rotateZ, paused when the panel
is not current or the tab is hidden; under reduced motion a fixed 3/4 angle). Seven plates, each ≤ 460×460 CSS
px, as absolutely positioned divs with `translateZ(layerZ)` (do not put `opacity` on the rig or any plate's
parent: dim the leaf faces individually; see CLAUDE.md on preserve-3d and compositor memory, and keep the
plate count small: at most ~12 transformed elements plus small decorations). Plate designs (all CSS, SVG
backgrounds inline as data URIs are fine, under 16 KB each):

- PCB footprint: dark green-navy square with gold pads grid, silkscreen outline, `U1` label.
- Ball grid: a 12×12 grid of small spheres (radial-gradient dots on a transparent plate).
- Substrate: a lilac-tinted plate with fan-out traces radiating from the centre (SVG lines) and vias.
- Interposer: thin, slate, with a regular dot pattern.
- Die: small (200×200) dark square with a fine circuit texture and the `TISB HACKS` mark in Unbounded.
- Bond-wire ring: a ring of 40 hairlines from the die edge to the substrate pads (SVG, on its own plate).
- Lid: brushed dark plate, chamfered corners, the triangle logo etched in sky-blue, the pin-1 dot.

Exploded spacing: 70 px between plates (collapsed: 6 px). Edges of the thick plates (lid, substrate, PCB) get
a 10–14 px side face as in the board code (a sibling div rotated 90° at the edge) so they read as solid.

**Vignettes (panel → state):**

0. **Hero.** Assembled package, orbiting; the lid logo pulses (house glow) every 3 s; a thin label line
   `TISB HACKS · MCU · 2027` beside it. On load: plates fly in from the exploded state and settle (spring).
1. **Pot + countdown.** The lid lifts 120 px and tilts 12°; the die below shows the pot figure (count-up) in
   Chakra Petch, with the loop: the die's circuit texture scrolls slowly.
2. **About.** Fully exploded, four callouts (leader lines from a plate edge to a label outside the stack):
   `30 Jan 2027 · finals` on the lid, `7 days · build week` on the substrate, `1–4 per team` on the die,
   `free · grades 6–12` on the PCB. Callouts are HTML labels positioned in screen space each frame from the
   plate centres? No: keep them static at the plate's screen position computed once per orbit angle is too
   much work; instead pause the orbit at a fixed 3/4 angle during About and place callouts at hand-tuned
   positions.
3. **How it works.** Three plates pulse in order with their step: PCB `01 register`, die `02 build week`,
   lid `03 finals`; a light ball rises through the stack along the z axis on a 4 s loop.
4. **Themes.** The interposer lifts and shows three tiles that flip; `?` until announced.
5. **Timeline.** The ball grid: five balls along a diagonal light in sequence as the five phases, the
   current phase stays lit; labels beside them.
6. **Sub-events.** Three small satellite chips (decoupling capacitors, 60×30) orbit the package on the PCB
   plane, each flashing its name and time in turn.
7. **Prizes.** The lid, substrate and PCB separate into a podium (three levels, the die on top glowing), the
   amounts appear on each level; loop: a slow sheen across the lid.
8. **Finale.** Collapse to assembled, the lid's logo flares, the whole package turns to face the camera
   (rotateX→0) and the triangle logo fills the lid; loop: the hero pulse.

**Performance check.** Render at DPR 2 and run a synthetic scroll (section 6); if frame times are poor or
plates vanish, reduce plate sizes (≤360 px) and drop the bond-wire plate.

## 6. Verification loop (run for every page, both widths)

Serve with `python3 scripts/serve.py <port>` from the worktree. Use a Playwright script like
`stage_frames.py` below to screenshot each panel centred (`s = 0, 0.5, 1, …, 8, 8.5, 9`) at 1500×900 and
390×844 into a contact sheet, and look at every sheet. Because the stage loops, also capture three frames
one second apart on two panels to confirm the loop is running (the frames must differ). Capture console
errors. Then a synthetic scroll with per-frame script cost (`stage_perf.py` pattern: rAF loop, `scrollTo({ behavior: 'instant' })`,
`Performance.getMetrics` before/after): script per frame should stay under ~4 ms.

```python
# stage_frames.py <page> [s values...]  — contact sheets of a stage page at panel positions
import asyncio, subprocess, sys, time, os
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
page, SS = sys.argv[1], [float(a) for a in sys.argv[2:]] or [0,0.5,1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9]
srv = subprocess.Popen([sys.executable, 'scripts/serve.py', '8781'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.8)
JS_Y = """(s) => { const vh = innerHeight, vc = innerWidth < 720 ? 0.72*vh : 0.5*vh, P = [...document.querySelectorAll('.sg-panel')];
 const c = P.map(e => { const b = e.getBoundingClientRect(); return scrollY + b.top + b.height/2 - vc; }), n = c.length;
 let y; if (s >= n-1) y = c[n-1] + (s-(n-1))*vh; else { const i = Math.floor(s), f = s-i; y = c[i] + (c[i+1]-c[i])*f; } return Math.max(0, y); }"""
async def shoot(b, w, h, tag, dpr, out):
    pg = await b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=dpr); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' and 'Expected length' not in m.text else None)
    await pg.goto('http://localhost:8781/' + page); await pg.wait_for_timeout(4000); files = []
    for s in SS:
        y = await pg.evaluate(JS_Y, s); await pg.evaluate(f"scrollTo({{top:{y},left:0,behavior:'instant'}})"); await pg.wait_for_timeout(1200)
        fn = f"{out}/{tag}-{int(s*100):04d}.png"; await pg.screenshot(path=fn); files.append((s, fn))
    ims = []
    for s, fn in files:
        im = Image.open(fn); im.thumbnail((520, 520)); d = ImageDraw.Draw(im); d.rectangle((0, 0, 60, 16), fill='black'); d.text((3, 2), f"s {s:.2f}", fill='yellow'); ims.append(im)
    cols = 4 if w > 800 else 6; rows = (len(ims) + cols - 1) // cols; W = max(i.width for i in ims); H = max(i.height for i in ims)
    sh = Image.new('RGB', (cols*(W+6), rows*(H+6)), '#333')
    for i, im in enumerate(ims): sh.paste(im, ((i % cols)*(W+6), (i // cols)*(H+6)))
    sh.save(f"{out}/sheet-{tag}.png"); print(tag, 'errors:', errs[:6]); await pg.close()
async def main():
    out = os.environ.get('CLAUDE_JOB_DIR', '/tmp') + '/tmp/frames'; os.makedirs(out, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(); await shoot(b, 1500, 900, 'desk', 1, out); await shoot(b, 390, 844, 'phone', 2, out); await b.close()
try: asyncio.run(main())
finally: srv.terminate()
```

Note for Bash in a worktree session: the harness refuses commands that mix `cd` with computed arguments or
`$VARS` next to the program; write scripts to files first and call them with plain paths.

**Acceptance checklist per page** (tick every item before committing):
- [ ] Scroll 0 shows name, date, city, pitch, CTA, and the stage mid-animation.
- [ ] Each of the nine panels has its own vignette; it is visibly animating in frames taken 1 s apart.
- [ ] Switching panels plays a one-shot transition; scrolling fast through five panels leaves no stuck
      or doubled animation (test by scrolling 0→8 instantly, then back to 3, and screenshotting).
- [ ] Reduced motion: emulate `prefers-reduced-motion: reduce` in Playwright; frames 1 s apart are identical.
- [ ] Phone sheet: stage band legible, nothing clipped, no horizontal scrollbar (`document.documentElement.scrollWidth <= innerWidth`).
- [ ] No console errors beyond the `{{ }}` noise. Script per scroll frame < 4 ms.
- [ ] Text contrast ≥ 4.5:1 (spot-check the lede over the scrim and labels on the stage).
- [ ] `git diff --quiet main -- landing/Main.dc.html` is clean.

## 7. Finish

1. Commit each page as its own commit on the worktree branch; messages in the repo's style
   (`Landing: Hero-ThreeLines, the logo's three lines perform every section`, etc.) ending with the
   Co-Authored-By line the session shows. Push the branch.
2. Add one line per page to `CLAUDE.md` under a heading `## Alternative stage pages (Nov 2026)` naming the
   three files and their idea in one sentence each, plus `landing/Stage.dc.html` (the board-as-stage trial).
3. Copy the three files and `landing/vendor/anime.umd.min.js` into Advait's checkout at
   `/Users/djhamburger/tisb-hacks-2027/landing/` (untracked), because his preview server may run from there
   or from another worktree. Tell him which port serves which folder: a server started by this job in the
   worktree (`python3 scripts/serve.py 8770`) serves the committed pages at
   `http://localhost:8770/landing/Hero-ThreeLines.dc.html`, `…/Hero-LedDie.dc.html`, `…/Hero-ExplodedMCU.dc.html`.
4. Write a short memory note (`type: project`) saying the three pages exist, on which branch, and what
   each one's performer is, and link it from `MEMORY.md`.
5. Final report: the three URLs, the branch, the acceptance checklist results per page, anything left
   undone and why, and the one page you would recommend Advait pick and why (one paragraph).
