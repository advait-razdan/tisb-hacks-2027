Stats shows two to four true, explainable headline numbers in a row (or a countdown).

```jsx
<Stats items={[{ value: '₹3,00,000+', label: 'Prize pool' }, { value: '36h', label: 'Build sprint' }, { value: '4', label: 'Tracks' }]} />
```

- Values in ink (never coloured), labels ink-muted Sora. No filler stats; drop the row if fewer than two real numbers.
- Hide a countdown once the event starts rather than showing zeros.
