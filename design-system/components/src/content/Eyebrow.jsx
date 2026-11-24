import React from 'react';
/** Lowercase mono label above headings: dates, phases, metadata. */
export function Eyebrow({ as: Tag = 'p', className, style, children, ...rest }) {
  return <Tag className={['th-eyebrow', className].filter(Boolean).join(' ')} style={style} {...rest}>{children}</Tag>;
}
