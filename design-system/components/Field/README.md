Field collects one value with a visible label, a 44px control and an optional hint or error.

```jsx
<Field label="Team name" placeholder="Null Pointers" hint="Shown on the leaderboard and your certificates." />
<Field label="Email" type="email" error="Enter a full email address, like name@tisb.org." />
<Field label="Category" as="select" options={['Juniors (grades 6–8)', 'Seniors (grades 9–12)']} />
```

- `as`: input · textarea · select. Errors: one sentence, no "Error:" prefix. 16px text so phones don't zoom.
