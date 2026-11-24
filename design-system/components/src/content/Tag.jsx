import React from 'react';
const cx = (...a) => a.filter(Boolean).join(' ');
/** Non-interactive label for a track, grade category or theme keyword. */
export function Tag({ tone = 'accent', className, children, ...rest }) {
  return <span className={cx('th-tag', tone !== 'accent' && 'th-tag--' + tone, className)} {...rest}>{children}</span>;
}
/** Wrapping row of tags with space-2 gaps. */
export function Tags({ className, children, ...rest }) {
  return <div className={cx('th-tags', className)} {...rest}>{children}</div>;
}
