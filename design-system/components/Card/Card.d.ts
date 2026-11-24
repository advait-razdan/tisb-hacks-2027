import * as React from 'react';
/**
 * Holds one self-contained item in a grid: a theme, sub-event, sponsor, FAQ group.
 * @startingPoint section="Content" subtitle="Theme / sub-event card" viewport="700x260"
 */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** Lowercase mono label, e.g. "theme 03" */
  eyebrow?: string;
  title?: React.ReactNode;
  /** One to three sentences, ink-muted */
  body?: React.ReactNode;
  /** Outline keyword tags rendered at the bottom */
  tags?: string[];
  /** Whole card becomes a link with surface-raised hover */
  href?: string;
  children?: React.ReactNode;
}
export declare function Card(props: CardProps): JSX.Element;
