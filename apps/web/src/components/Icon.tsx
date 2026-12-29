import type { ReactNode } from 'react';

export type IconName =
  | 'circle'
  | 'half-circle'
  | 'pause'
  | 'play'
  | 'check'
  | 'cross'
  | 'slash'
  | 'lock'
  | 'alert'
  | 'info'
  | 'arrow';

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const shapes: Record<IconName, ReactNode> = {
  circle: <circle cx="8" cy="8" r="5.5" {...stroke} />,
  'half-circle': (
    <>
      <circle cx="8" cy="8" r="5.5" {...stroke} />
      <path d="M8 2.5a5.5 5.5 0 0 1 0 11z" fill="currentColor" />
    </>
  ),
  pause: (
    <>
      <rect x="4.5" y="3.5" width="2.5" height="9" rx="0.6" fill="currentColor" />
      <rect x="9" y="3.5" width="2.5" height="9" rx="0.6" fill="currentColor" />
    </>
  ),
  play: <path d="M5 3.5v9l7.2-4.5z" fill="currentColor" />,
  check: <path d="M3 8.5l3.2 3.2L13 4.8" {...stroke} />,
  cross: <path d="M4 4l8 8M12 4l-8 8" {...stroke} />,
  slash: (
    <>
      <circle cx="8" cy="8" r="5.5" {...stroke} />
      <path d="M4.1 11.9l7.8-7.8" {...stroke} />
    </>
  ),
  lock: (
    <>
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.2" fill="currentColor" />
      <path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7" {...stroke} />
    </>
  ),
  alert: (
    <>
      <path d="M8 2.5l6 10.5H2z" {...stroke} />
      <path d="M8 6.8v2.9M8 11.5v.1" {...stroke} />
    </>
  ),
  info: (
    <>
      <circle cx="8" cy="8" r="5.5" {...stroke} />
      <path d="M8 7.4v3.3M8 5.2v.1" {...stroke} />
    </>
  ),
  arrow: <path d="M3.5 8h9M9 4.5L12.5 8 9 11.5" {...stroke} />,
};

/** Decorative 16px inline icon. Always paired with a text label, never the only signal. */
export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="icon"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
    >
      {shapes[name]}
    </svg>
  );
}
