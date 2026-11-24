Nav is the sticky top bar on every page — emblem, wordmark with sky "2027", ≤6 links, one Register button.

```jsx
<Nav logoSrc="assets/logos/tisb-hackathon-2027-transparent.svg"
  links={[{ label: 'Timeline' }, { label: 'Prizes', current: true }, { label: 'Themes' }, { label: 'Rules' }, { label: 'Sponsors' }, { label: 'FAQ' }]}
  ctaHref="/register" />
```

- Plain-word links, sentence case. Links hide below 720px. No "live" banner inside the nav — use a Notice under it.
