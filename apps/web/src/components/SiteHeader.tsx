import Link from 'next/link';
import type { ReactNode } from 'react';
import { Wordmark } from './Wordmark';

/**
 * Site header: wordmark, language switcher, optional account control and the main navigation.
 * Everything with behavior is passed in as a node, so the header knows nothing about routing,
 * translation or the session. The header is sticky and must not create a containing block for
 * the fixed mobile drawer (see layout.css).
 */
export function SiteHeader({
  homeHref,
  homeLabel,
  languageSwitcher,
  account,
  nav,
}: {
  homeHref: string;
  /** Accessible name of the home link, for example "LK CNI, accueil". */
  homeLabel: string;
  languageSwitcher: ReactNode;
  /** Desktop-only account control (login link or account menu). */
  account?: ReactNode;
  /** The navigation, normally `<MobileNav />` or a component that renders it. */
  nav: ReactNode;
}) {
  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <Link href={homeHref} className="site-header__brand" aria-label={homeLabel}>
          <Wordmark showFullName />
        </Link>
        <div className="site-header__end">
          {languageSwitcher}
          {account ? <div className="site-header__account">{account}</div> : null}
        </div>
        {nav}
      </div>
    </header>
  );
}
