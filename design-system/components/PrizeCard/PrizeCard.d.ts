import * as React from 'react';
/**
 * Shows one place in a prize table: position, category, amount, extras.
 * @startingPoint section="Content" subtitle="Prize table cards, first place first" viewport="700x220"
 */
export interface PrizeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Numeral, e.g. "1" */
  place: React.ReactNode;
  /** Ordinal suffix shown as superscript: "st", "nd", "rd" */
  suffix?: string;
  /** Category tag text, e.g. "Senior" */
  category?: string;
  /** Indian grouping, ₹ with no space: "₹25,000" */
  amount: React.ReactNode;
  /** One line for in-kind extras: "Plus ₹4,000 in Emergent credits." */
  extra?: React.ReactNode;
  /** First place only: primary border + deep category tag */
  first?: boolean;
}
export declare function PrizeCard(props: PrizeCardProps): JSX.Element;
