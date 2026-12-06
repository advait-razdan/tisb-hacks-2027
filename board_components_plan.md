# Plan: realistic components on the circuit-board hero

Status, 6 Dec 2026: implemented on this branch, all six phases, with the first lighting rule
(real materials in two exposures; blue only on pads, leads and the LED lens). The crystal moved
to (1470, 1400): its old spot sat on the E2 bundle and was never placed.

Scope: `landing/Main.dc.html` only. The board layout, the bundles, the camera and every
P-keyed timing stay as they are. The blue lit traces are untouched. Everything that sits on
the board is redrawn so it reads as a real part from a real PCB.

## Why it looks gimmicky today

- One recipe for every part. Small passives are a single 30×14 box with a three-stop
  gradient (`smd` map, ~line 1262). Every larger part is a rounded box with a flat top,
  side faces and one "mark" rectangle (`parts` map, ~line 1245). Nothing has a material,
  a marking, leads or a footprint.
- The lit state flips the body to brand purple or blue. Real resistors do not glow, so
  the parts read as icons of "significance", not as components. Only an LED should light.
- Nothing is anchored to the board: no pads under the ends, no silkscreen outline, no
  contact shadow. The parts look placed on top of a picture.
- The three "rings" are electrolytic capacitors (`ecap`, FIXED list) drawn as a box with a
  circular top and a concentric disc, so they read as targets, not as cans.
- One size and two colours for 300 passives. Real boards have 0603/0805/1206, SOT-23
  transistors, diodes with a cathode band and MLCCs that look nothing like resistors.

## Ground rules (from CLAUDE.md, they decide the technique)

- Detail comes from richer paint in the layers that already exist, not from more layers:
  multi-layer CSS gradients and inset shadows on the existing top face, tiny inline SVGs
  inside a top face for vector marks, and static shapes in the tile SVGs for anything in
  the board plane (pads, silkscreen, shadows). New 3D faces only where a shape needs them
  (the capacitor cans), and never a `transform` on a `parts` container without a z offset.
- No `mask-image`, no filters, no CSS animation inside the trace tiles, no per-frame
  `setState`. Nothing changes per frame except what changes today (lit colours, once).
- Part footprints (`x, y, w, d`) do not move or resize: `free()` / `near()` placement, SMD
  seeding and `chipP` all depend on them. Visual size changes happen inside the footprint.
- Metals are tin/silver (the `tongue` greys `#8ea2c4` / `#b7c6e0`), never copper: the
  board is a dark-blue-mask board with HASL pads, so it stays inside the brand palette.
- Measure compositor tile memory and dropped frames after every phase (see Verification).

## The lighting rule (decision for Advait)

Recommended: parts keep their real material at all times, in two exposures. Unpowered =
the dark exposure (as if the board is in shadow). When the charge reaches a part its body
steps up to the lit exposure (same hue, more luminance), its pads and leads pick up the
blue (`#58abf6` stroke on the pad, a blue specular on the lead), and the LED lens actually
lights. The story "the board wakes up" survives; the parts stop looking like buttons.
Alternative if the wake-up reads too weak in renders: keep a brand tint, but only on metal
(pads, leads, can tops), never on plastic or ceramic bodies.

## Phase 0: material table and generic part faces

Replace `COL` (~line 1228, `[off body, off rim, on body, on rim]`) with `MAT[kind]`:
`{ body, bodyLit, metal, metalLit, ink, label }`. Add a north face to the generic part
(today: top, south, east, west) so nothing is hollow when the camera rolls to rotateZ 90.
Give the generic part two mark elements (`mark`, `mark2`) and a `label` text element so
every box-shaped kind below is expressed through style values, not new markup. The top
face gets a bevel on every kind: a 1px lighter top-left edge and a 1px darker bottom-right
edge through two inset shadows, plus a very soft top-down gradient (top faces are not flat
colour on any real part). Verify: renders identical to today except the bevel.

## Phase 1: passives (the second screenshot)

Kinds and sizes, seeded by the existing `hash()` in `place()` so placement is unchanged:
`res` 0805 (30×14) and 0603 (20×10); `mlcc` 0805 and 1206 (36×18, only where `free()`
allows the extra 6px, else 0805); `sot23` (3-pin transistor, 30×28 body footprint, only
where free, rare, ~1 in 15); `diode` SOD-123 (36×16 where free, else 30×14).

Paint, all on the one existing top div (background layers, in order):
- Resistor: tin end caps (vertical gradient `#b7c6e0` → `#8ea2c4`, 6px), a 1px dark seam,
  a near-black body (`#161c2a` → lit `#1f2738`), white laser marking in JetBrains Mono
  (`103`, `4K7`, `0R`, `221`, `10K`, hash-picked), 5px tall.
- MLCC: same end caps, a beige-grey ceramic body (`#8b8a84` dark / `#a9a79f` lit) with a
  soft top highlight, no marking, slightly taller side faces (h 8 vs 5 for a resistor).
- SOT-23: black body, three gull-wing leads (two one side, one the other) as tin rects,
  a tiny marking (`1AM`, `A7W`).
- Diode: grey-black body, a white cathode band at one end.
Footprint in the tile SVG for every passive: two pads (rects slightly larger than the end
cap, `#2a3854` dark / `#58abf6` stroke when lit, the same rule the main-line `pads` use
today) and a contact shadow (one `#0b1526` rect at 45% opacity, 2px larger than the body,
offset 2px down-right; no blur filters). Verify at the second screenshot's camera position
and at the wide view: each body shows two bright ends, a dark seam and a readable marking.

## Phase 2: ICs and the big chip (the third screenshot)

- `ic` → QFP: matte epoxy body (`#141722` dark / `#1c2030` lit) with the Phase 0 bevel, a
  pin-1 dimple (a dark disc with a 1px light lower edge, not a bright dot), two lines of
  laser text (`TH2027-A1` / `STM32F4` style part number, then a date code `2642 BLR`),
  and gull-wing leads: each existing pin rect in the tile SVG becomes a lead (tin, with a
  1px darker centre line) ending on a pad that is 2px wider and 4px longer than the lead,
  with the lit rule from Phase 1. Pitch stays 16px.
- `mem` → SOIC/TSSOP: leads on the two long sides only (drop the odd side filtering), a
  pin-1 dot plus a chamfered edge along the pin-1 side, part text (`25Q128`, `W9825G`).
- The TISB HACKS chip keeps its text and halo. Add the bevel, the dimple instead of the
  dot, lead-and-pad treatment on all four sides, and a 1px silkscreen outline with a pin-1
  triangle at the corner in the tile SVG.
Verify at the third screenshot's position: leads are visibly metal, the body is matte
black with readable text, and the pin-1 corner is identifiable.

## Phase 3: the three rings become electrolytic capacitors

Inside each 84×84 footprint (no footprint change):
- Top: aluminium, a radial gradient from `#c6d1e6` at an off-centre highlight to `#6e7c99`
  at the rim, with a K-shaped vent score (three thin dark lines from the centre) drawn as
  an inline SVG in the top face. A 6px dark ring around the top where the sleeve rolls over
  the lid.
- Side: a 16-face prism of 84×64 faces (each face `rotateY(k·22.5°)`, translated to the
  rim, `backface-visibility: hidden` so only the near half paints: 48 small layers for
  three caps), sleeve colour `#1b2440` dark / `#232e52` lit, shade per face baked from a
  fixed light direction (lighter facing up-left), and the polarity stripe: one face in
  `#7b86a5` with three small minus signs. No side face is a big plane, so the tile budget
  is unaffected; confirm by measuring.
- Footprint in the tile SVG: the standard silkscreen circle with a filled half-moon on the
  negative side and a `+`, two round pads, a contact shadow ellipse.
Verify at the first screenshot's position: a silver lid with a vent cross, a dark sleeve
with a stripe, standing on a printed outline.

## Phase 4: the special parts

- `ind` (two): a shielded power inductor. Dark grey ferrite cube with a softly domed top
  (radial gradient), a rounded-square top edge, `4R7` marking, two tin terminals showing
  at the base on opposite sides (drawn on the lower 8px of two side faces via gradient).
- `reg` (three): a DPAK regulator. Black body, a big tin tab across the top on one side
  (mark, 40% of the footprint, brushed with a fine repeating gradient), three gull-wing
  leads on the other (tile SVG leads+pads), text `AMS1117 3.3`.
- `can` (one): an RF shield can. Brushed tin lid (repeating 1px linear gradient at a
  slight angle), a 2px rolled lip (inset shadow), a row of 6 small dark vent holes
  (repeating radial gradient on mark), a small cream label sticker with a tiny barcode
  (mark2 + label).
- `xtal` (one): an HC-49/S crystal. The pill becomes polished tin with a horizontal
  specular band, a 1px seam line around the base (mark), a laser mark `16.000`, two
  round pads with stubs in the tile SVG.
- `led` (one): a white SMD LED. Cream body (`#e4e0d5`), a round clear lens in the centre
  (mark, radial gradient). Lit: the lens core goes `#e9f4ff` with a soft blue
  `box-shadow` halo on that one small element, plus a cathode corner notch. This is the
  one part that is allowed to glow.
- `hdr` / `hdrv` (two): a 2.54mm pin header. Black plastic base with a repeating gradient
  that draws 8 square sockets with bright tin pin tips (no extra layers), a silkscreen
  `J1` box with a square pin-1 pad in the tile SVG.

## Phase 5: the board surface (cheap, biggest realism gain per line)

All in the tile SVGs, static, so repaint cost is only where a trace head is moving:
- Silkscreen designators beside every part, JetBrains Mono, 9px, `#8ea2c4` at 60%:
  `C1…` for caps, `R1…` resistors, `U1…` ICs, `L1…` inductors, `Y1` crystal, `D1` LED,
  `J1`/`J2` headers, `U9` the big chip. Numbered in placement order.
- Component outlines for the box parts (1px, same ink), pin-1 triangles for ICs, polarity
  marks for caps/LED/diodes.
- Vias: the 140 random holes become real vias (r 4, tin ring 1.5px, dark centre), with
  ~30 of them re-seeded to sit on trace corners within the existing `free()` rule.
- Mounting holes: plated ring (two concentric strokes) and a keep-out circle.
- Three fiducials (bare tin discs in a cleared circle) and a title block in the bottom-left
  corner: `TISB HACKS 2027 · MAIN BOARD · REV A · BANGALORE` with a small board logo.
- Contact shadows under every part (Phase 1's recipe, sized to each footprint).

## Phase 6 (optional, last): the USB-C group

Receptacle as a rolled tin shell (brushed gradient, rolled lip, two rows of 12 tiny
contacts on the tongue), plug with a matte overmould and a tin shell lip, strain relief
with ribs (repeating gradient), brick with a seam line and a moulded label. Same
techniques, no footprint changes.

## Verification, every phase

1. `python3 scripts/render.py landing/Main.dc.html` at the three camera positions in the
   screenshots (the ring trio, a passive run near the left bundles, a small IC) plus the
   wide view and the top-down landing (`PQ0`). DPR 2, both 1500px and a 390px phone width.
2. Tile memory: the measurer from the GPU-budget memory note (`mem.py`: CDP tracing memory
   dump, NOW tiles). Baselines at 1500×960: ~28 MB top, 57–77 MB widest, ~46 MB on the chip.
   Any phase that adds more than ~15% at the widest view is reworked before it lands.
3. Dropped frames: screencast a scroll from PR 0.1 to 0.6 and count lit pixels per frame,
   as in the memory note. Zero frames below 0.7× their neighbours.
4. Timing unchanged: log `chipP` and `PQ0` before and after; they must be identical.
5. Text contrast: silkscreen is decoration and exempt, but every part label that is meant
   to be read (the big chip, LED) stays at 4.5:1.

Commit per phase, publish `project/Main.dc.html` to the landing canvas after render check.
