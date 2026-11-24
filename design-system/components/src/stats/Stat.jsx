import React from 'react';
/** One headline number with a short label. */
export function Stat({ value, label, className, ...rest }) {
  return (
    <div className={['th-stat', className].filter(Boolean).join(' ')} {...rest}>
      <span className="th-stat__value">{value}</span>
      <span className="th-stat__label">{label}</span>
    </div>
  );
}
/** Row of 2–4 stats with hairline dividers; reflows on narrow screens. */
export function Stats({ items, className, children, ...rest }) {
  return (
    <div className={['th-stats', className].filter(Boolean).join(' ')} {...rest}>
      {items ? items.map((s, i) => <Stat key={i} value={s.value} label={s.label} />) : children}
    </div>
  );
}
