import * as React from 'react';
export interface NavLink { label: string; href?: string; current?: boolean; }
/**
 * The sticky top bar on every page: emblem + wordmark, up to six section links and the one Register action.
 * @startingPoint section="Navigation" subtitle="Site top nav with wordmark and Register" viewport="1200x64"
 */
export interface NavProps extends React.HTMLAttributes<HTMLElement> {
  /** Path to assets/logos/tisb-hackathon-2027-transparent.svg (40px). Omit for wordmark only. */
  logoSrc?: string;
  brandHref?: string;
  /** Max six. Mark the current page with current: true (2px accent underline). */
  links?: NavLink[];
  /** Default "Register". Pass '' to hide. */
  ctaLabel?: string;
  ctaHref?: string;
  onCta?: () => void;
  /** Intercepts link clicks (for click-through prototypes) */
  onNavigate?: (link: NavLink & { home?: boolean }) => void;
  /** position: sticky; top: 0. Default true. */
  sticky?: boolean;
}
export declare function Nav(props: NavProps): JSX.Element;
