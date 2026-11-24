# TISB Hacks 2027 — website

Source for the TISB Hacks 2027 landing page and its design system.

```
landing/          The landing page canvas (Claude Design format)
  Main.dc.html      the landing page: circuit-board hero → falling lines → logo → info
  CircuitConcept.dc.html, HeroIdeas.dc.html, Sign.dc.html, SignOptions.dc.html
  canvas.json       artboard layout for the Claude Design canvas
  support.js        the Design Component runtime (makes .dc.html files run in a plain browser)
  ds/…              a copy of the design system's tokens and fonts the artboards load
design-system/    The TISB Hacks 2027 design system (Claude Design System format)
  README.md         the brand book — read this first
  tokens.json       every colour (light + dark), type style, font, spacing, radius
  tokens.css        generated from tokens.json
  components/       React wrappers over the th- classes + live previews + types
  fonts/, assets/   self-hosted fonts and the logos
  templates/, ui_kits/, guidelines/  earlier explorations and the website kit
scripts/
  serve.py          local preview server
  render.py         headless Chrome screenshots of a page across the scroll, at 2× density
```

## Preview locally

```sh
python3 scripts/serve.py            # http://localhost:8765
# landing page:   http://localhost:8765/landing/Main.dc.html
# concept page:   http://localhost:8765/landing/CircuitConcept.dc.html
# website kit:    http://localhost:8765/design-system/ui_kits/website/index.html
```

The `.dc.html` pages load React from unpkg, so you need internet the first time.

## Render-check (what to run after every change to the hero)

```sh
pip install playwright && python3 -m playwright install chromium
python3 scripts/render.py landing/Main.dc.html 0 0.2 0.4 0.5 0.6 0.7 0.8 0.9
# → renders/Main-000.png … at device-pixel-ratio 2, 1500×1400 viewport
```

Always check at DPR 2: the browser silently drops any single layer that gets too big
at high density + high zoom. That is why the traces are drawn as a 3×3 grid of tiles.

## Where these files also live

- The landing canvas: https://claude.ai/artifact/6cR6Lx5UX4n9EiishPDoed
- The design system:   https://claude.ai/artifact/HZ4iRbE9XE3fW794EaVR9u

Edit in one place at a time, then sync. From Claude Code, publish a changed
`landing/*.dc.html` back to the canvas with the Artifact tools (`publish_files`,
path `project/<file>`), and run `/design-sync` for design-system changes.
