PrizeCard shows one place in a prize table; lay three out in a grid, first place first.

```jsx
<PrizeCard first place="1" suffix="st" category="Senior" amount="₹25,000" extra="Plus a certificate and a live demo slot." />
<PrizeCard place="2" suffix="nd" category="Senior" amount="₹12,000" extra="Plus ₹4,000 in Emergent credits." />
```

- Only first place gets `first`. No gold/silver/bronze, no medal emoji — the numeral carries rank.
- Amounts: ₹ + Indian grouping, no space (₹1,00,000). In-kind rewards go in `extra`.
