import * as React from 'react';
export interface TimelineItemProps {
  /** done = filled primary; current = accent with soft halo (aria-current="step"); upcoming = hollow ring */
  state?: 'done' | 'current' | 'upcoming';
  /** Lowercase phase + date: "phase 2 · 6 feb, 11:59 pm" */
  eyebrow?: string;
  title?: React.ReactNode;
  body?: React.ReactNode;
  children?: React.ReactNode;
}
export declare function TimelineItem(props: TimelineItemProps): JSX.Element;
/**
 * Lists the event's phases in order with a done / now / next dot rail.
 * @startingPoint section="Content" subtitle="Event phases timeline" viewport="700x340"
 */
export interface TimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  items?: TimelineItemProps[];
  children?: React.ReactNode;
}
export declare function Timeline(props: TimelineProps): JSX.Element;
