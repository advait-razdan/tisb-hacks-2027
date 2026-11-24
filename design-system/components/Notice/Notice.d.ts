import * as React from 'react';
/**
 * One-line status strip for time-sensitive news: registrations open, a deadline tonight, the event is live.
 * @startingPoint section="Feedback" subtitle="Status notices in five tones" viewport="700x260"
 */
export interface NoticeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** accent = headline announcements; info = practical updates; success; warning = deadline close; danger = live / errors */
  tone?: 'accent' | 'info' | 'success' | 'warning' | 'danger';
  /** One sentence */
  children?: React.ReactNode;
}
export declare function Notice(props: NoticeProps): JSX.Element;
