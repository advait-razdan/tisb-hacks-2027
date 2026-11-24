import * as React from 'react';
/** Small lowercase JetBrains Mono label in accent: "jan 2027 · bangalore", "theme 03". */
export interface EyebrowProps extends React.HTMLAttributes<HTMLElement> {
  /** Element to render. Default p. */
  as?: 'p' | 'span' | 'div';
  children?: React.ReactNode;
}
export declare function Eyebrow(props: EyebrowProps): JSX.Element;
