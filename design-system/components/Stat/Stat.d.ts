import * as React from 'react';
/** One headline number: prize pool, sprint length, tracks, or a countdown unit. */
export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  value: React.ReactNode;
  label: React.ReactNode;
}
export declare function Stat(props: StatProps): JSX.Element;
/**
 * Two to four headline numbers in a row.
 * @startingPoint section="Content" subtitle="Headline stats row" viewport="700x120"
 */
export interface StatsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Shorthand; otherwise pass <Stat> children */
  items?: { value: React.ReactNode; label: React.ReactNode }[];
  children?: React.ReactNode;
}
export declare function Stats(props: StatsProps): JSX.Element;
