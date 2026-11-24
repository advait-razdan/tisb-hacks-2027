import * as React from 'react';
/**
 * Starts an action or moves someone to the next step: register, submit, view prizes.
 * @startingPoint section="Actions" subtitle="Primary, secondary and ghost buttons" viewport="700x220"
 */
export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  /** primary = the one main action per view; secondary = everything beside it; ghost = low-emphasis text action */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** sm = 36px (nav, dense rows). Default 44px (control-height). */
  size?: 'md' | 'sm';
  /** Full width, for phone layouts and form footers */
  block?: boolean;
  /** Renders an <a> when set (navigation); otherwise a <button> (action) */
  href?: string;
  /** One 18px outline icon before the label */
  icon?: React.ReactNode;
  /** One 18px outline icon after the label */
  iconEnd?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;
