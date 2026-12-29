import Link from 'next/link';
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react';
import { cx } from './cx';

type Variant = 'primary' | 'secondary' | 'ghost';

interface CommonProps {
  variant?: Variant;
  /** Full width on phones, natural width from the tablet breakpoint. */
  block?: boolean;
}

function classes({ variant = 'primary', block }: CommonProps) {
  return cx('btn', `btn--${variant}`, block && 'btn--block');
}

export function Button({
  variant,
  block,
  loading = false,
  className,
  children,
  type = 'button',
  disabled,
  ...rest
}: CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    /** Disables the button (no double submit) and shows a spinner. Give it a text child. */
    loading?: boolean;
  }) {
  return (
    <button
      type={type}
      className={cx(classes({ variant, block }), className)}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <span className="btn__spinner" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant,
  block,
  className,
  children,
  ...rest
}: CommonProps & ComponentProps<typeof Link> & { children: ReactNode }) {
  return (
    <Link className={cx(classes({ variant, block }), className)} {...rest}>
      {children}
    </Link>
  );
}
