import { cx } from './cx';
import { Icon, type IconName } from './Icon';

export type RequestStatus =
  | 'submitted'
  | 'in_review'
  | 'awaiting_client'
  | 'in_progress'
  | 'completed'
  | 'declined'
  | 'cancelled';

/** Tone and shape per status. Shape + text label mean color is never the only signal. */
const statusStyle: Record<RequestStatus, { tone: string; icon: IconName }> = {
  submitted: { tone: 'neutral', icon: 'circle' },
  in_review: { tone: 'info', icon: 'half-circle' },
  awaiting_client: { tone: 'warning', icon: 'pause' },
  in_progress: { tone: 'brand', icon: 'play' },
  completed: { tone: 'success', icon: 'check' },
  declined: { tone: 'danger', icon: 'cross' },
  cancelled: { tone: 'neutral', icon: 'slash' },
};

export const requestStatuses = Object.keys(statusStyle) as RequestStatus[];

/** `label` is the translated status name; it is the accessible name. */
export function StatusBadge({ status, label }: { status: RequestStatus; label: string }) {
  const { tone, icon } = statusStyle[status];
  return (
    <span className={cx('badge', `badge--${tone}`)} data-status={status}>
      <Icon name={icon} />
      <span>{label}</span>
    </span>
  );
}

/** Service availability: the regulated-service state is shown honestly, with text and a lock. */
export function AvailabilityTag({
  state,
  label,
}: {
  state: 'available' | 'authorization';
  label: string;
}) {
  return (
    <span className={cx('badge', state === 'available' ? 'badge--success' : 'badge--neutral')}>
      <Icon name={state === 'available' ? 'check' : 'lock'} />
      <span>{label}</span>
    </span>
  );
}
