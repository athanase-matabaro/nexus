import Link from 'next/link';
import type { ReactNode } from 'react';
import { cx } from './cx';
import { Icon, type IconName } from './Icon';

const calloutIcon: Record<'info' | 'warning' | 'success' | 'danger', IconName> = {
  info: 'info',
  warning: 'alert',
  success: 'check',
  danger: 'alert',
};

/** Boxed message. `role="status"` only when it appears after an action (announced politely). */
export function Callout({
  tone = 'info',
  title,
  children,
  live = false,
}: {
  tone?: 'info' | 'warning' | 'success' | 'danger';
  title?: string;
  children: ReactNode;
  live?: boolean;
}) {
  return (
    <div
      className={cx('callout', tone !== 'info' && `callout--${tone}`)}
      role={live ? 'status' : undefined}
    >
      <Icon name={calloutIcon[tone]} />
      <div>
        {title ? <h3>{title}</h3> : null}
        <div>{children}</div>
      </div>
    </div>
  );
}

/** Marks content that is a stand-in until the owner supplies the real text. */
export function PlaceholderNote({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <div className="placeholder-note">
      <Icon name="info" />
      <p>
        <strong>{label}</strong>
        {children ? <> · {children}</> : null}
      </p>
    </div>
  );
}

export function Breadcrumb({
  label,
  items,
}: {
  label: string;
  items: Array<{ label: string; href?: string }>;
}) {
  return (
    <nav className="breadcrumb" aria-label={label}>
      <ol>
        {items.map((item, index) => (
          <li key={`${index}-${item.label}`}>
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Top band of an inner page: breadcrumb, title and lead. */
export function PageHead({
  breadcrumb,
  title,
  lead,
  icon,
  children,
}: {
  breadcrumb?: ReactNode;
  title: string;
  lead?: string;
  icon?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="page-head">
      <div className="container">
        {breadcrumb}
        <div className="page-head__row">
          {icon}
          <div>
            <h1>{title}</h1>
            {lead ? <p className="lead">{lead}</p> : null}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
