Card holds one self-contained grid item (theme, sub-event, sponsor, FAQ group) on `surface` with a 1px `line` border.

```jsx
<Card eyebrow="theme 03" title="Sustainability and climate"
  body="Prototype ideas that cut emissions or waste in your school or city."
  tags={['climate', 'energy']} />
```

- `href` makes the whole card a link (hover → surface-raised + line-strong). One link per card.
- Flat: no shadow, glow, gradient, coloured left border or emoji header. Grid gaps space-4 (phone) / space-5 (desktop).
