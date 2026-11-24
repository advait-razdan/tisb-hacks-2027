import * as React from 'react';
/** Labels a track, category or theme keyword. Never clickable. */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** accent = tracks; deep = alternate track tone; sky = grade categories; outline = theme keywords / quiet metadata */
  tone?: 'accent' | 'deep' | 'sky' | 'outline';
  children?: React.ReactNode;
}
export declare function Tag(props: TagProps): JSX.Element;
export interface TagsProps extends React.HTMLAttributes<HTMLDivElement> { children?: React.ReactNode; }
export declare function Tags(props: TagsProps): JSX.Element;
