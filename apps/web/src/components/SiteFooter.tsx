import Link from 'next/link';
import type { ReactNode } from 'react';
import { Wordmark } from './Wordmark';

/** Footer on the brand's deep surface. `legal` is the slot for the legal notice (owner input, Open). */
export function SiteFooter({
  tagline,
  links,
  exploreLabel,
  places,
  placesLabel,
  legal,
}: {
  tagline: string;
  links: Array<{ href: string; label: string }>;
  exploreLabel?: string;
  places?: ReactNode;
  placesLabel?: string;
  legal: ReactNode;
}) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__brand">
            <Wordmark showFullName />
          </p>
          <p className="site-footer__tagline">{tagline}</p>
        </div>
        <nav aria-label={exploreLabel}>
          {exploreLabel ? <h2 className="site-footer__heading">{exploreLabel}</h2> : null}
          <ul className="site-footer__links">
            {links.map((link) => (
              <li key={`${link.href}-${link.label}`}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {places ? (
          <div>
            {placesLabel ? <h2 className="site-footer__heading">{placesLabel}</h2> : null}
            {places}
          </div>
        ) : null}
        <div className="site-footer__legal">{legal}</div>
      </div>
    </footer>
  );
}
