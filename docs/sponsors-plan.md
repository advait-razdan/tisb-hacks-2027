# Sponsorship proposal page — build plan

A page Advait can send to a potential sponsor. They read it once, see what the event is,
what they get, what it costs, and press one button to say "I'm interested". It lives at
`landing/Sponsors.dc.html`, in the same shell as `Rules.dc.html` (nav, footer, design system),
and is linked from the landing page's Sponsors section and the nav.

Written 27 Nov 2026 from the prototype artefact (`TISB Hackathon Sponsorship (Copy).md` in
Downloads), `Budget.xlsx` (2026 actuals) and the design system brand book.

## What the prototype got right (keep)

- **The headline.** "Build the future with Bangalore's next builders." Unbounded, `display-xl`,
  one italic word. It stays.
- **Two CTAs** in the hero: "I'm interested" (primary, scrolls to the form) and "See sponsor
  tiers" (secondary).
- **The terminal gag.** `$ tisb-hack init --sponsor your-brand` → `✓ banner deployed to main
  stage` → `✓ challenge track created`. Hackathon-native, uses the mono eyebrow font, and it
  becomes the hero's visual once the brand name is live in it (see personalised links below).
- **Four reasons to sponsor**: brand visibility, early talent, your product in use, community
  impact (CSR). The copy is good; the layout changes from four equal cards to four numbered
  type statements.
- **The event flow with sponsor touchpoints**: kick-off, build sprint, mentor rounds, demos,
  awards. Mapped onto the real 2027 dates instead of generic steps.
- **"See your brand on our stage"**: type your company name, the banner, lanyard and T-shirt
  mockups update live. This is the page's star interaction. Keep and extend (below).
- **Seven slots, three tiers, allocated in order of confirmation**, total ₹4,00,000, every tier
  gets a certificate and a sponsor-wall thank-you. Honest, concrete, scarce.
- **The interest form that opens a pre-filled email** to Advait. Zero infrastructure, lands in
  the inbox, works offline from the school's side. Keep as the primary path.
- **Footer**: organised by TISB students, one contact.

## What it lacked (add)

- **Proof.** The prototype asserts; it never shows. 2026 happened: real finals photos
  (`landing/assets/photos/`), real sponsors (Emergent, SmartOwners, Flipkart), real money raised
  (₹1,78,400). A sponsor page with last year's logos on it closes faster than one without.
- **Where the money goes.** Budget.xlsx is a gift: 2026 spent ₹1,55,003, of which ₹1,07,000
  (69%) was prize money, ₹30,000 food, the rest gifts, print and transport. A single stacked
  bar saying "every rupee, 2026" is the most trust-building thing on the page.
- **A way in below Silver.** Small local businesses and in-kind sponsors (the budget sheet has
  a "Sponsoring in Kind" column) need named line items: "Lunch for the hall", "Senior first
  prize", "Code It Out, powered by you".
- **A deadline.** Nothing on the prototype says when to decide. T-shirts and banners have a
  print date; "confirm by 10 Jan 2027 to be on the T-shirt" turns interest into a reply.
- **What happens after.** Sponsors want a deliverable: a post-event report with photos, reach
  numbers and the team's thank-you. Promise it, in writing.
- **Personalised links.** `Sponsors.dc.html?for=Flipkart&tier=gold` pre-fills the brand name
  into the hero terminal, the mockups and the form, and pre-selects the tier. Advait sends each
  prospect their own link. Cheap to build, disproportionate effect.
- **A printable version.** The design system's light theme exists for print and documents.
  `@media print` turns the page into a two-page prospectus; "Download as PDF" is `window.print()`.

## Page order

The arc is hook → proof → what's in it for you → show it → price → act. Each row is one
section, in document order.

| # | Section | What it is | Motion (one-shot unless noted) |
|---|---------|------------|--------------------------------|
| 0 | Nav | `th-nav`, Sponsors marked current, primary button "I'm interested" (→ `#interest`). | Standard 150ms hovers. |
| 1 | Hero | Eyebrow `sponsorship prospectus · tisb hacks 2027 · 30 jan 2027`. Headline. One-paragraph pitch (what the event is, who comes, what we're asking). Two CTAs. Slot pill: "5 of 7 slots open" (derived from data). Right: the terminal card with the brand name in the command. | Headline, pitch, CTAs rise 24px and fade in, 60ms stagger, on load. Terminal lines appear one by one (120ms apart, ~1s total), as whole lines, never character typing (banned). Static block cursor, no blink. |
| 2 | 2026 in numbers | Four big Chakra Petch numbers on one hairline: participants, schools, prize pot ₹1,07,000, sponsorship raised ₹1,78,400 (first two PLACEHOLDER until Advait confirms). Below: "Last year's partners" and the three 2026 logos on one rule, equal height, own colours. | Count-ups at 60% in view, 1.6s ease-out, once (generalise `startPot` into `countUp(ref, value, fmt)`). Logos fade in together. |
| 3 | Photos | The `PHOTOS` marquee from Main, same component, same alt text. | Slow, pauses on hover, off under reduced motion (already built). |
| 4 | Why sponsor | Four numbered statements, `01`–`04` in mono, a `heading-1` line each and two sentences of body. Not cards. | Rows reveal in sequence, 80ms stagger. |
| 5 | Your brand on our stage | Input "Your company" + optional logo upload (FileReader to a data URL, kept in state, never sent anywhere). Mockups: entrance banner, lanyard + badge, T-shirt (from the prototype), plus the finals-stage screen (a 2026 stage photo with the name composited over the screen), the landing page's sponsor strip, and the partnership certificate. Caption: illustrations; final placements confirmed with each sponsor. | Name swap is a 150ms crossfade. Mockups reveal with the section. Nothing loops. |
| 6 | Where you appear, and when | Three phases on the real timeline. **Before** (1 Dec → 22 Jan): announcement post, logo on the site and registration page, challenge brief sent to teams. **During** (23–30 Jan): mentor round in build week, judging seat and stage at the finals, banner, lanyards, T-shirts. **After** (Feb): results post, post-event report with photos and reach, thank-you from the teams. Uses `th-timeline`. | Dots light up left to right, 120ms apart, once. |
| 7 | Three ways to partner | Platinum · Gold · Silver with price, slots left, and five or six headline perks each. Platinum in the middle, `primary` border and the house sky glow on its price (the podium pattern from Prizes). Under the tiers: a `<details>` "Compare everything" with the full matrix (logo placements, challenge track, judging seat, mentor slot, opening-ceremony speaking slot, sub-event naming, social posts, booth table, report). Sentence: "Seven slots, allocated in the order sponsors confirm. Every tier includes a partnership certificate and a thank-you on our sponsor wall. Total across all slots ₹4,00,000." The total is summed from the tiers, never typed. | Cards rise in, Platinum first. Slots-left shown with the status dot; warning colour at one left, no pulse. Clicking a tier's button scrolls to the form with that tier selected. |
| 8 | Pick a line item | For in-kind and sub-Silver sponsors. Hairline rows from the budget: Lunch for the hall ₹30,000 · Senior prizes ₹50,000 · Junior prizes ₹27,000 · a sub-event's prizes ₹10,000 ("Code It Out, powered by you") · T-shirts (PLACEHOLDER) · Certificates and print ₹5,000. Plus an "In kind" row: cloud credits, devices, swag, food. Each row has "Ask about this" → form with the item pre-filled. | Rows reveal in sequence. |
| 9 | Where the money goes | One stacked bar on a hairline, 2026 actuals: prizes 69% · food 19% · gifts 5% · print 4% · transport and stationery 3%. Key under it. One sentence: students run it, the school hosts it, every rupee goes to the event. Optional second bar: the 2027 plan, when Advait has it. | Segments grow from zero to width over 1.2s on reveal (CSS transition on `flex-grow`, class toggle, not per-frame JS). |
| 10 | Sponsor FAQ | `<details>` list, same component as Main's FAQ: Who do we invoice and does GST apply? Can we sponsor in kind? By when do you need our logo? Can our team mentor or judge? Is there category exclusivity? What reach should we expect? Who are you? | None beyond `<details>`. |
| 11 | Interested? Let's talk | Form: tier or line item (pre-selected), name, company, phone (optional), message. Button "I'm interested — email Advait" opens the pre-filled mailto; the address is written out beneath for anyone whose mail app doesn't open. Confirm-by date next to the button. "Download as PDF" (print). Contact card: Advait Razdan, Hackathon Lead, TISB. If `EVENT.registerEndpoint` is set, the same JSON is also POSTed with `kind: 'sponsor'` so a sheet mirrors the inbox. | Inline validation per design system (one sentence, no "Error:"). Button → "Opening your mail app…" → success notice. |
| 12 | Footer | Same as the other pages. | None. |

## Motion rules, applied

Everything above is inside the revised motion rule of 27 Nov 2026: one-shot scroll-triggered
reveals and count-ups ≤1.6s once per load, slow pausable marquees, the house glow on hero
numbers and accents. Specifically:

- One `.rv` class + one `IntersectionObserver` adds `.is-in`; CSS does the rest
  (`opacity`, `translateY(24px)`, 500ms, `--i` stagger). Observer disconnects per element after
  it fires. No per-frame `setState` anywhere on the page.
- `prefers-reduced-motion: reduce` shows every final state immediately: reveals, count-ups,
  terminal lines, bar segments, marquee.
- Banned, and not used: character-by-character typing, a blinking cursor, pulsing slot dots,
  parallax, anything that loops and cannot be paused.
- Text on every surface ≥4.5:1. Twilight never as text on navy. Sky fills take navy text.

## Data (top of the script, edit here only)

```js
const SPONSOR = {
  confirmBy: '2027-01-10',                     // PLACEHOLDER: print deadline for T-shirts and banners
  contact: { name: 'Advait Razdan', role: 'Hackathon Lead', email: 'advait.razdan@tisb.ac.in' },
  tiers: [ // id, name, price, slots, taken, headline perks. PLACEHOLDER prices: the prototype's table did not export; these sum to ₹4,00,000.
    ['platinum', 'Platinum', 160000, 1, 0, [...]],
    ['gold',     'Gold',      60000, 2, 0, [...]],
    ['silver',   'Silver',    30000, 4, 0, [...]],
  ],
  matrix: [ /* perk label, [platinum, gold, silver] as true/false/'text' */ ],
  lineItems: [ /* label, amount, note */ ],
  budget2026: [['Prize money', 107000], ['Food', 30000], ['Gifts', 7663], ['Print', 4080 + 1260], ['Transport, stationery', 5000]], // Budget.xlsx
  past: [['Emergent', 'assets/sponsors/emergent.svg'], ['SmartOwners', '…'], ['Flipkart', '…']], // 2026; logos PLACEHOLDER until files arrive
  stats2026: [['participants', null], ['schools', null], ['prize pot', 107000], ['raised', 178400]], // null = PLACEHOLDER
};
```

Derived, never typed: total across slots, slots open, the tier pre-selected from the URL.
`EVENT` (dates, email, endpoint) is shared with Main; copy the constant or move it to a tiny
`landing/event.js` both pages load.

## Build order

Each step ends with a check that can fail.

1. **Shell + data + hero + tiers + form.** New `Sponsors.dc.html` from the Rules shell; nav
   link added on all pages; Main's Sponsors section gets "Become a sponsor →". Mailto body
   built from the form. → Verify: renders at 375 and 1440 via `scripts/render.py`; the mailto
   opens with tier, name, company and message in the body; `?for=Acme&tier=gold` pre-fills.
2. **Proof + story.** 2026 numbers with `countUp`, past-sponsor rule, photo marquee, four
   reasons, timeline, money bar, FAQ. → Verify: every reveal fires once; count-ups finish in
   1.6s; with reduced motion on, the page is static and complete on first paint; a 40px-step
   scroll sweep shows no layout shift.
3. **Brand on stage.** Six mockups, name input, logo upload. → Verify: three name lengths
   ("Zoho", "SmartOwners", "The International School Bangalore Alumni Association") fit without
   overflow; a 2MB PNG logo renders; nothing is sent over the network (check devtools).
4. **Print + polish + publish.** `@media print` on the light theme, two pages, nav and form
   hidden, URL printed in the footer. Contrast sweep. Commit, then publish `Sponsors.dc.html`
   to the landing canvas as `project/Sponsors.dc.html`.

## Decisions for Advait (none block step 1)

- **Tier prices.** The prototype's tier table did not survive export. The split above
  (₹1,60,000 / ₹60,000 / ₹30,000) sums to ₹4,00,000; replace with the real one.
- **₹4,00,000 vs 2026's ₹1,55,000.** Sponsors will ask what the extra buys. The page should
  answer it in the money section: a bigger pot, more schools, a second venue, a hardware
  track? One sentence is enough.
- **2026 numbers.** Participants, schools, parents and teachers on the day, social reach.
- **Contact email.** The prototype says `advait.razdan@tisb.ac.in`; Main uses `hacks@tisb.org`
  as a placeholder. Pick one for both pages.
- **May we show the 2026 sponsor logos?** Flipkart's especially. Logo files needed either way.
- **Invoicing.** Does the school issue the invoice, and is GST involved? This decides the FAQ
  answer and whether a "pay via school" note goes on the tiers.
- **Print deadline** for logos on T-shirts and banners.
