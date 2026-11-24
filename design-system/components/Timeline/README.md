Timeline lists event phases in order with a dot rail showing done, now and next.

```jsx
<Timeline items={[
  { state: 'done', eyebrow: 'phase 1 · 1–5 feb', title: 'Build and preparation', body: 'Teams form and scope their idea. Online.' },
  { state: 'current', eyebrow: 'phase 2 · 6 feb, 11:59 pm', title: 'Submission deadline', body: 'Upload your repo and demo video. Online.' },
  { eyebrow: 'phase 3 · 7 feb', title: 'Finals', body: 'Shortlisted teams present on campus.' },
]} />
```

- Exactly one `current`. Always include the time for deadlines and say online or on campus.
