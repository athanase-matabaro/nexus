import type { ReactNode } from 'react';
import { Icon } from './Icon';

interface StateProps {
  title: string;
  description?: string;
  /** Next step for the user, usually a Button or ButtonLink. */
  action?: ReactNode;
}

/** Nothing to show yet. Say what is missing and what to do next. */
export function EmptyState({ title, description, action }: StateProps) {
  return (
    <div className="state state--empty">
      <h3 className="state__title">{title}</h3>
      {description ? <p className="state__text">{description}</p> : null}
      {action ? <div className="state__action">{action}</div> : null}
    </div>
  );
}

/** Skeleton placeholder. Announced politely; the label is the only text screen readers get. */
export function LoadingState({ label, lines = 3 }: { label: string; lines?: number }) {
  return (
    <div className="state state--loading" role="status" aria-live="polite">
      <span className="visually-hidden">{label}</span>
      <div aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <span
            className="skeleton"
            key={i}
            style={{ inlineSize: i === lines - 1 ? '60%' : '100%' }}
          />
        ))}
      </div>
    </div>
  );
}

/** Something failed. Announced immediately; says what happened and how to recover, without blame. */
export function ErrorState({ title, description, action }: StateProps) {
  return (
    <div className="state state--error" role="alert">
      <h3 className="state__title">
        <Icon name="alert" />
        <span>{title}</span>
      </h3>
      {description ? <p className="state__text">{description}</p> : null}
      {action ? <div className="state__action">{action}</div> : null}
    </div>
  );
}
