import React from 'react';
import { Eyebrow } from '../content/Eyebrow.jsx';
/** One phase. state: done | current | upcoming */
export function TimelineItem({ state = 'upcoming', eyebrow, title, body, children }) {
  const cls = ['th-timeline__item', state !== 'upcoming' && 'th-timeline__item--' + state].filter(Boolean).join(' ');
  return (
    <li className={cls} aria-current={state === 'current' ? 'step' : undefined}>
      <span className="th-timeline__dot" aria-hidden="true"></span>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      {title && <h3 className="th-timeline__title">{title}</h3>}
      {body && <p className="th-timeline__body">{body}</p>}
      {children}
    </li>
  );
}
/** Ordered phases on a dot rail. Only one current item. */
export function Timeline({ items, className, children, ...rest }) {
  return (
    <ol className={['th-timeline', className].filter(Boolean).join(' ')} {...rest}>
      {items ? items.map((it, i) => <TimelineItem key={i} {...it} />) : children}
    </ol>
  );
}
