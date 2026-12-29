import type { ReactNode } from 'react';
import type { DepartmentIcon as IconName } from '@/data/catalog';
import { cx } from './cx';

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Simple inline line icons, one per department. Decorative: the department name is always next to them. */
const shapes: Record<IconName, ReactNode> = {
  building: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1.5" {...stroke} />
      <path d="M9 7.5h2M13 7.5h2M9 11.5h2M13 11.5h2M10 21v-4h4v4" {...stroke} />
    </>
  ),
  house: (
    <>
      <path d="M3.5 11.5L12 4l8.5 7.5" {...stroke} />
      <path d="M6 10v10h12V10M10 20v-5h4v5" {...stroke} />
    </>
  ),
  car: (
    <>
      <path
        d="M4 15.5v-3.2L6.2 7.5a2 2 0 0 1 1.8-1.2h8a2 2 0 0 1 1.8 1.2l2.2 4.8v3.2"
        {...stroke}
      />
      <path d="M3 15.5h18v2.5H3zM7 18v1.5M17 18v1.5M5.5 12h13" {...stroke} />
    </>
  ),
  bulb: (
    <>
      <path d="M9 17.5h6M10 20.5h4" {...stroke} />
      <path
        d="M12 3.5a6 6 0 0 0-3.4 10.9c.6.5.9 1.1.9 1.8V17h5v-.8c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3.5z"
        {...stroke}
      />
    </>
  ),
  boxes: (
    <>
      <path
        d="M3.5 10l4.5-2.2 4.5 2.2v5L8 17.2 3.5 15zM8 12.5v4.7M3.5 10L8 12.5 12.5 10"
        {...stroke}
      />
      <path d="M12.5 12.5l4 2 4-2v-4.5l-4-2-4 2" {...stroke} />
      <path d="M12.5 8l4 2 4-2M16.5 10v4.5" {...stroke} />
    </>
  ),
  truck: (
    <>
      <path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3v3.5h-7" {...stroke} />
      <circle cx="7" cy="17.5" r="1.8" {...stroke} />
      <circle cx="17" cy="17.5" r="1.8" {...stroke} />
    </>
  ),
  cutlery: (
    <>
      <path d="M6 3v7.5M9.5 3v7.5M6 7h3.5M7.75 10.5V21" {...stroke} />
      <path d="M17 21V3c-2.2 1.4-3 4-3 7h3" {...stroke} />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4.5" width="18" height="12" rx="1.5" {...stroke} />
      <path d="M8 20h8M12 16.5V20M9.5 9l-2 2 2 2M14.5 9l2 2-2 2" {...stroke} />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="16.5" rx="1.8" {...stroke} />
      <path d="M9 4.5V3.5h6v1M8.5 12.5l2.2 2.2 4.3-4.6" {...stroke} />
    </>
  ),
  handshake: (
    <>
      <circle cx="8.5" cy="12" r="5" {...stroke} />
      <circle cx="15.5" cy="12" r="5" {...stroke} />
    </>
  ),
};

export function DepartmentIcon({
  name,
  size = 'md',
  soft = false,
}: {
  name: IconName;
  size?: 'md' | 'lg';
  soft?: boolean;
}) {
  return (
    <span className={cx('dept-icon', size === 'lg' && 'dept-icon--lg', soft && 'dept-icon--soft')}>
      <svg
        width={size === 'lg' ? 32 : 26}
        height={size === 'lg' ? 32 : 26}
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        {shapes[name]}
      </svg>
    </span>
  );
}
