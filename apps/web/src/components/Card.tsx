import Link from 'next/link';
import type { ReactNode } from 'react';
import { cx } from './cx';

/** Plain content container. `tint` uses the light-blue surface. */
export function Card({
  tint = false,
  className,
  children,
}: {
  tint?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return <div className={cx('card', tint && 'card--tint', className)}>{children}</div>;
}

/**
 * Card whose title is the single link; the whole card is clickable through a stretched
 * pseudo-element, so keyboard and screen-reader users meet exactly one link per card.
 */
export function ServiceCard({
  title,
  description,
  href,
  tag,
}: {
  title: string;
  description: string;
  href: string;
  /** For example an AvailabilityTag. */
  tag?: ReactNode;
}) {
  return (
    <article className="card card--link">
      <h3 className="card__title">
        <Link href={href} className="card__link">
          {title}
        </Link>
      </h3>
      <p className="card__text">{description}</p>
      {tag ? <div className="card__meta">{tag}</div> : null}
    </article>
  );
}
