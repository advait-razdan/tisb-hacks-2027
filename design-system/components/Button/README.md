Button starts an action or moves someone to the next step; use exactly one `primary` per view.

```jsx
<Button href="/register">Register your team</Button>
<Button variant="secondary">Add to calendar</Button>
<Button variant="ghost" size="sm">Skip</Button>
```

- `variant`: primary (twilight fill) · secondary (line-strong border) · ghost (accent text)
- `size="sm"` 36px for nav; `block` for full width; `href` renders an `<a>`
- Labels: verb + object, sentence case, no punctuation, no emoji. Never a primary on a twilight block.
