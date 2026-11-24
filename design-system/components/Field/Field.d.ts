import * as React from 'react';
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
