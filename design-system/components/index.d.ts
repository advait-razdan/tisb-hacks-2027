import * as React from 'react';

// ── Button ──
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

// ── Card ──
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

// ── Eyebrow ──
/** Small lowercase JetBrains Mono label in accent: "jan 2027 · bangalore", "theme 03". */
export interface EyebrowProps extends React.HTMLAttributes<HTMLElement> {
  /** Element to render. Default p. */
  as?: 'p' | 'span' | 'div';
  children?: React.ReactNode;
}
export declare function Eyebrow(props: EyebrowProps): JSX.Element;

// ── Tag ──
/** Labels a track, category or theme keyword. Never clickable. */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** accent = tracks; deep = alternate track tone; sky = grade categories; outline = theme keywords / quiet metadata */
  tone?: 'accent' | 'deep' | 'sky' | 'outline';
  children?: React.ReactNode;
}
export declare function Tag(props: TagProps): JSX.Element;
export interface TagsProps extends React.HTMLAttributes<HTMLDivElement> { children?: React.ReactNode; }
export declare function Tags(props: TagsProps): JSX.Element;

// ── Notice ──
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

// ── Field ──
/**
 * Collects one piece of information with a visible label, an input and an optional hint or error.
 * @startingPoint section="Forms" subtitle="Labelled input with hint and error" viewport="700x260"
 */
export interface FieldProps {
  /** Always visible; the placeholder is an example value, not the label */
  label: React.ReactNode;
  /** Helper text under the control */
  hint?: React.ReactNode;
  /** Replaces the hint, turns the border danger, sets aria-invalid. One sentence: what happened and what to do. */
  error?: React.ReactNode;
  /** Control element. Default input. */
  as?: 'input' | 'textarea' | 'select';
  /** Shorthand option list for as="select" */
  options?: string[];
  type?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<any>) => void;
  className?: string;
  children?: React.ReactNode;
}
export declare function Field(props: FieldProps): JSX.Element;

// ── Nav ──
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

// ── PrizeCard ──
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

// ── Stat ──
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

// ── Timeline ──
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
