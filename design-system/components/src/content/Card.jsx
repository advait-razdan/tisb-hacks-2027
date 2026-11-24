import React from 'react';
import { Eyebrow } from './Eyebrow.jsx';
import { Tag, Tags } from './Tag.jsx';
/** Flat surface card for one self-contained grid item. */
export function Card({ eyebrow, title, body, tags, href, className, children, ...rest }) {
  const content = <>
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    {title && <h3 className="th-card__title">{title}</h3>}
    {body && <p className="th-card__body">{body}</p>}
    {children}
    {tags && tags.length > 0 && <Tags>{tags.map((t) => <Tag key={t} tone="outline">{t}</Tag>)}</Tags>}
  </>;
  const cls = ['th-card', href && 'th-card--link', className].filter(Boolean).join(' ');
  if (href) return <a className={cls} href={href} {...rest}>{content}</a>;
  return <article className={cls} {...rest}>{content}</article>;
}
