'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { breakpoints } from '@/styles/breakpoints';

export interface NavItem {
  label: string;
  /** A link. Omit it and give `onSelect` to render a button (for example "Sign out"). */
  href?: string;
  onSelect?: () => void;
  /** Overrides the automatic "current page" detection. */
  current?: boolean;
  /** The one primary action of the site (rendered as a button inside the list). */
  primary?: boolean;
  /** Listed in the mobile drawer only (the desktop header shows these elsewhere). */
  mobileOnly?: boolean;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Prefix match on the path, so /fr/services/x keeps "Services" current. */
function isCurrent(pathname: string | null, href: string): boolean {
  if (!pathname || href.startsWith('#')) return false;
  const path = href.split(/[?#]/)[0] ?? href;
  return pathname === path || pathname.startsWith(`${path}/`);
}

/**
 * Main navigation. From the desktop breakpoint it is an inline list; below it, it sits behind a
 * menu button and opens as a fixed drawer under the header.
 *
 * Behavior (disclosure pattern): the button toggles; `aria-expanded` and `aria-controls` (the
 * drawer id) stay in sync; choosing a link, a route change, a click outside, Escape or growing
 * to desktop width closes it; Escape returns focus to the button; focus moves into the drawer
 * on open and Tab cycles inside the header; the page does not scroll behind the open drawer
 * (restored on close and on unmount). A closed drawer is `visibility: hidden`, so it is out of
 * the tab order. If scripting is off, CSS shows the list instead of the button.
 */
export function MobileNav({
  items,
  navLabel,
  openLabel,
  closeLabel,
}: {
  items: NavItem[];
  navLabel: string;
  openLabel: string;
  closeLabel: string;
}) {
  const pathname = usePathname();
  // Direct boolean state avoids stale pathname/open-path edge cases on mobile.
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const drawerId = useId();

  // Focus moves into the drawer when it opens.
  useEffect(() => {
    if (!open) return;
    navRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
  }, [open]);

  // Scroll lock, restored on close and on unmount.
  useEffect(() => {
    if (!open) return;
    const { documentElement: html, body } = document;
    const previous = { html: html.style.overflow, body: body.style.overflow };
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = previous.html;
      body.style.overflow = previous.body;
    };
  }, [open]);

  // Outside click, Escape, Tab cycling, and leaving the drawer layout.
  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!navRef.current?.contains(target) && !buttonRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const header = buttonRef.current?.closest('header');
      if (!header) return;
      const all = Array.from(header.querySelectorAll<HTMLElement>(FOCUSABLE));
      const visible = all.filter((el) => el.getClientRects().length > 0);
      const list = visible.length > 0 ? visible : all;
      const first = list[0];
      const last = list[list.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const query = window.matchMedia(`(min-width: ${breakpoints.lg})`);
    const onQuery = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    query.addEventListener('change', onQuery);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
      query.removeEventListener('change', onQuery);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls={drawerId}
        onClick={() => setOpen(open ? false : true)}
      >
        <span className="menu-button__bars" aria-hidden="true" />
        <span>{open ? closeLabel : openLabel}</span>
      </button>
      <div className="nav-backdrop" data-open={open} aria-hidden="true" />
      <nav ref={navRef} id={drawerId} className="main-nav" aria-label={navLabel} data-open={open}>
        <ul className="main-nav__list">
          {items.map((item, index) => {
            const className = item.primary ? 'btn btn--primary btn--block' : 'main-nav__link';
            const current = item.current ?? (item.href ? isCurrent(pathname, item.href) : false);
            return (
              <li
                key={`${index}-${item.href ?? item.label}`}
                className={[
                  item.primary ? 'main-nav__item--action' : '',
                  item.mobileOnly ? 'main-nav__item--mobile' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    className={className}
                    aria-current={current ? 'page' : undefined}
                    onClick={() => {
                      item.onSelect?.();
                      close();
                    }}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className={`${className} main-nav__button`}
                    onClick={() => {
                      item.onSelect?.();
                      close();
                    }}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
