import React from 'react';
/** One-line status strip with a dot. The words carry the meaning. */
export function Notice({ tone = 'accent', className, children, ...rest }) {
  return (
    <div className={['th-notice', tone !== 'accent' && 'th-notice--' + tone, className].filter(Boolean).join(' ')} role="status" {...rest}>
      <span className="th-notice__dot" aria-hidden="true"></span>
      {children}
    </div>
  );
}
