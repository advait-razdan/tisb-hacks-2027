import React from 'react';
const cx = (...a) => a.filter(Boolean).join(' ');
/** Twilight button. One primary per view. Labels are verb + object, sentence case. */
export function Button({ variant = 'primary', size, block = false, href, icon, iconEnd, type = 'button', className, children, ...rest }) {
  const cls = cx('th-btn', 'th-btn--' + variant, size === 'sm' && 'th-btn--sm', block && 'th-btn--block', className);
  const inner = <>{icon}{children}{iconEnd}</>;
  if (href) return <a className={cls} href={href} {...rest}>{inner}</a>;
  return <button className={cls} type={type} {...rest}>{inner}</button>;
}
