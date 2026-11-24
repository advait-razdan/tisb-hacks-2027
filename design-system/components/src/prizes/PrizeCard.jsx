import React from 'react';
import { Tag } from '../content/Tag.jsx';
/** One place in a prize table. Amount in Chakra Petch (carries ₹). */
export function PrizeCard({ place, suffix, category, amount, extra, first = false, className, ...rest }) {
  return (
    <div className={['th-prize', first && 'th-prize--first', className].filter(Boolean).join(' ')} {...rest}>
      <div className="th-prize__head">
        <span className="th-prize__place">{place}{suffix && <sup>{suffix}</sup>}</span>
        {category && <Tag tone={first ? 'deep' : 'outline'}>{category}</Tag>}
      </div>
      <span className="th-prize__amount">{amount}</span>
      {extra && <p className="th-prize__extra">{extra}</p>}
    </div>
  );
}
