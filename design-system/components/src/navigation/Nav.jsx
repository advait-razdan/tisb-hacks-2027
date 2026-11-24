import React from 'react';
import { Button } from '../actions/Button.jsx';
/** Sticky top bar: emblem + wordmark, up to six links, one Register action. */
export function Nav({ logoSrc, brandHref = '#', links = [], ctaLabel = 'Register', ctaHref, onCta, onNavigate, sticky = true, className, style, ...rest }) {
  const go = (l) => (e) => { if (onNavigate) { e.preventDefault(); onNavigate(l); } };
  return (
    <nav className={['th-nav', className].filter(Boolean).join(' ')} aria-label="Main"
      style={{ ...(sticky ? { position: 'sticky', top: 0, zIndex: 10 } : null), ...style }} {...rest}>
      <a className="th-nav__brand" href={brandHref} onClick={onNavigate ? go({ href: brandHref, home: true }) : undefined}>
        {logoSrc && <img src={logoSrc} alt="" width="40" height="40" />}TISB Hacks <span>2027</span>
      </a>
      <ul className="th-nav__links">
        {links.slice(0, 6).map((l) => (
          <li key={l.label}><a className="th-nav__link" href={l.href || '#'} aria-current={l.current ? 'page' : undefined} onClick={go(l)}>{l.label}</a></li>
        ))}
      </ul>
      {ctaLabel && <Button size="sm" href={ctaHref} onClick={onCta}>{ctaLabel}</Button>}
    </nav>
  );
}
