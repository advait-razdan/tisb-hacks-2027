# Website UI kit — TISB Hacks 2027

Click-through recreation of the event website (dark / navy theme), composed from the design-system components.

- `index.html` — app shell: sticky Nav, page switching (persisted in localStorage), footer.
- `Shared.jsx` — kit layout styles, `Icon` (Lucide, 1.5px stroke), `SectionHead`, `Footer`.
- `Home.jsx` — hero (display-xl + emblem), stats row, themes grid, timeline preview, register band (radius-lg surface panel). Also defines `window.PHASES`.
- `Prizes.jsx` — category switcher + PrizeCard tables + explanation of the headline figure.
- `Schedule.jsx` — full Timeline + finals Card.
- `Register.jsx` — Field form with validation errors → success Notice.

**Content caveat:** the source specified the system, not the live site. Event dates, amounts beyond the spec's examples (₹25,000 1st senior, ₹3,00,000+ pool), themes 01/02 and copy are placeholders written to the voice rules — replace with real event data.
