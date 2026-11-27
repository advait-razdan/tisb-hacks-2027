# TISB Hacks 2027 — Design system ("Twilight")

Twilight is the visual system for **TISB Hacks 2027**, the inter-school hackathon run by students at The International School Bangalore (TISB). It keeps the night-sky darkness of the 2026 site and replaces its neon cyan, violet glows and glass panels with one deep purple (twilight), one lilac, the logo's sky blue and warm off-white type. Target feel: **a well-run awards night — calm, confident, student-built, not a template.**

**Product surfaces:** one — the event website (dark/navy theme). The light theme exists for print, email and documents.

## Sources
- `uploads/TISB-Hacks-2027-design-system.md` — brand book, all token tables, tokens.css, components/bundle.css, component markup + rules.
- `uploads/TISB-Hacks-2027-design-system.html` — the same system as a rendered spec page, plus the **logo SVG sources** (embedded `<script type="image/svg+xml">` blocks, extracted to `assets/logos/`). Where the two differ, the HTML (newer; includes the logo + `.th-nav__brand img` rule) wins.
- `uploads/tisb-hacks-2027-design-system/` — the full source zip: `tokens.css`, `tokens.json`, `components/bundle.css` + `bundle.js` (`TisbHacks.setTheme`), per-component READMEs/examples, `BRAND-BOOK.md`, `fonts/`. (Its `DESIGN-SYSTEM.md` was the same file as `uploads/TISB-Hacks-2027-design-system.md`; only that copy is kept.) Tokens and component CSS match what's in `tokens/`.

## Index
- `styles.css` — entry point (imports only) → `tokens.css` (generated from `tokens.json`: colors, type styles, fonts, spacing, radii, shadow, layout), `components/bundle.css` (the `th-` class library, verbatim from source).
- `tokens.json` — every token, in both themes.
- `components/src/` — React wrappers over the `th-` classes (compiled into `components/bundle.js`; guidelines, types and a live preview per component in `components/<Comp>/`):
  - `actions/` **Button**
  - `content/` **Tag**, **Tags**, **Eyebrow**, **Card**
  - `prizes/` **PrizeCard**
  - `stats/` **Stat**, **Stats**
  - `timeline/` **Timeline**, **TimelineItem**
  - `forms/` **Field**
  - `navigation/` **Nav**
  - `feedback/` **Notice**
- `ui_kits/website/` — click-through site: Home, Timeline, Prizes, Register.
- `guidelines/` — foundation cards: `brand-never.html` (retired 2026 motifs), `brand-states.html` (interaction states). The logo cards are `components/Logo/preview.html`; the Colors, Type and Spacing specimen cards are replaced by the page's token views (from `tokens.json`).
- `assets/logos/` — `tisb-hackathon-2027-transparent.svg` (default, on navy), `tisb-hackathon-2027-tile.svg` (own background; light/unknown grounds, avatars, social), `tisb-hackathon-2027-tile.png` (raster of the tile, 830px, for tools that can't take SVG).
- `assets/notes/SKILL.from-standalone.md` — Agent Skill entry point. `thumbnail.html` — project tile.

Component list matches the source inventory exactly (Button, Tag, Card, PrizeCard, Stat, Timeline, Field, Nav, Notice). **Intentional additions:** `Eyebrow` (source defines `.th-eyebrow` as a shared primitive), `Tags`, `Stats`, `TimelineItem` (wrappers for the source's container classes).

Usage: set `data-theme="dark"` on `<html>` (website default) or `data-theme="light"` (print). Link `styles.css`. Components can also be used as plain HTML with `th-` classes.

## CONTENT FUNDAMENTALS
- **Voice:** organizers talking to a classmate at another school — direct, warm, specific. "Bring your team. We'll bring the stage." beats "Unleash your innovation potential."
- **Person:** "you" for participants, "we" for the organizing team.
- **Casing:** sentence case everywhere — headings, buttons, nav, tags. Proper nouns keep case (TISB Hacks, Figma, Emergent AI). Eyebrows are always **lowercase** mono: "jan 2027 · bangalore", "theme 03", "phase 2 · 6 feb".
- **Buttons:** verb + object, no punctuation: "Register your team", "View prizes", "Read the rules". Never "Sign Up Now!".
- **Emoji:** none in the interface. 2026's 🚀 🌍 🧠 🔴 become words, mono eyebrows and the status dot.
- **Numbers:** exact and honest. ₹ with Indian grouping, no space: ₹25,000 · ₹1,00,000 · ₹3,00,000+. Explain any headline figure the itemized list doesn't add up to. No filler stats ("100% fun").
- **Dates/times:** "7 Feb 2027" in running text, "7 feb" in eyebrows, "11:59 pm". Always say where: online or on campus.
- **Categories:** "Juniors (grades 6–8)", "Seniors (grades 9–12)".
- **Errors:** one sentence, what happened + what to do, no "Error:" prefix: "Enter a full email address, like name@tisb.org."
- **Nav links:** plain words (Timeline, Prizes, Themes, Rules, Sponsors, FAQ) — not 2026's file-name labels (timeline.js).

## VISUAL FOUNDATIONS
- **Color:** navy grounds (#0B1526), twilight purple fill (#6350A1), lilac text highlight (#A497CC), sky blue (#58ABF6, the logo) as the one supporting accent, paper off-white type (#F3F1EC). Roughly one sky element per three purple. `primary` = act; `accent` = highlight (prize amounts, links, eyebrows); sky = info, grade categories, wordmark year, charts. Never body text in a brand color. Never twilight as text on navy; sky fills take navy text.
- **Type:** five families, one job each — Unbounded (display, ≥28px, ≤5 words), Chakra Petch (subheads, card titles, every number, has ₹), Figtree (reading), Sora (buttons/labels/nav/tags, no ₹), JetBrains Mono (lowercase eyebrows + code only). `display-xl` once per page, drops to `display-lg` <720px. Running text ≤64ch.
- **Spacing:** 4px scale `space-1…9` (4 8 12 16 24 32 48 64 96). Card padding 24; gutters 16 phone / 24 desktop; sections 64 phone / 96 desktop. 1200px container with 24px gutters.
- **Layout:** grids of equal cards (themes/prizes 3-up, sub-events 3–4, stats in a row) collapsing to one column on phones. Sticky 64px nav. 44px controls = min tap target. Leave space empty rather than decorate.
- **Backgrounds:** navy, with the site's star field and soft radial gradients allowed behind sections (revised 27 Nov 2026). No images behind text, no falling-code overlays (retired). Never full-width sections on white, purple or blue.
- **Depth:** mostly flat. `bg → surface → surface-raised` steps plus 1px `line` hairlines. Shadows: `shadow-overlay` (menus, mobile nav sheet, dialogs). Glows are allowed as accents, not decoration: the hero's sky-blue glow on hero numbers (prize pot, countdown), stepper dots and bracket lines; frosted glass on the floating nav only.
- **Borders:** 1px `line` (decorative) on cards/dividers; `line-strong` (≥3:1) on controls and hovered cards. First-place prize gets a `primary` border. No colored left-border accents.
- **Radii:** 6px buttons/inputs/notices · 10px cards/images · 16px big panels (register band) · pill only for tags and dots.
- **Cards:** surface fill, 1px line border, 10px radius, 24px padding, no shadow. Link cards hover to surface-raised + line-strong.
- **Motion (revised 27 Nov 2026):** 150ms ease on color/background/border for interaction. Beyond that: one-shot scroll-triggered reveals and number count-ups (≤1.6s, once per page load), the countdown tick, and slow marquees that pause on hover. No typing effects, no pulses, no motion that cannot be paused. Reduced-motion turns all of it off and shows the final state.
- **Layout of information:** not a grid of equal cards by default. Lead with big numbers and one-sentence statements; use steppers, podiums, hairline strips and numbered rows. Cards are for FAQ, team, forms and tickets.
- **Hover:** primary → `primary-hover` (lighter on dark); secondary → surface-raised fill; ghost → accent-soft fill; links thicken underline 1→2px; nav links muted → ink.
- **Press:** buttons translate down 1px. No shrink, no color flash.
- **Focus:** always visible, 2px `focus` (lilac) outline, 2px offset.
- **Imagery:** real photography of past editions (teams at work, finals stage) over illustration; consent required for minors. No source photos supplied. Sponsor logos on surface cards, own colors, equal height.
- **Status:** success/warning/danger only for forms and notices, always with a word.
- **Accessibility:** all text pairs ≥4.5:1 in both themes; control borders + focus ≥3:1.

## ICONOGRAPHY
- One outline set: **Lucide**, 1.5px stroke, 18–20px, `currentColor`. Loaded from CDN (`unpkg.com/lucide@0.469.0`) — the source names Lucide as recommended but ships no icon files.
- At most one 18px icon per button, before or after the label. No icons inside tags.
- **No emoji** as icons, anywhere. Unicode used only as typography (· separators, – ranges, ₹).
- The status **dot** (8px pill, currentColor) replaces 2026's 🔴.
- **Logo:** circular emblem — white double ring lettered "TISB HACKATHON" / "2027" with a sky circuit-triangle mark; its soft glow is part of the artwork only. `transparent.svg` on navy; `tile.svg` on light/unknown grounds, avatars, social. Use as supplied; 40px min in nav, 96px+ where ring text must be read; clear space ≥¼ width. Nav lockup: 40px emblem + "TISB Hacks" in Unbounded 700 with "2027" in `sky-text`.

## Fonts
Self-hosted from `fonts/` via `tokens.css`: Unbounded (variable 200–900), Chakra Petch (500/600/700), Figtree (variable 300–900), Sora (variable 100–800), JetBrains Mono (variable 100–800).
