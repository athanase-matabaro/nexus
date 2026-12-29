import Link from 'next/link';

export interface LanguageOption {
  code: string;
  /** Short visible label, for example "FR". */
  short: string;
  /** Full name in its own language, read after the short label, for example "Français". */
  name: string;
  href: string;
  current: boolean;
}

/**
 * Always-visible language switcher. Plain links (works without scripting); the current
 * language is marked with aria-current and a visible state. Routing comes from D3's i18n.
 */
export function LanguageSwitcher({ label, options }: { label: string; options: LanguageOption[] }) {
  return (
    <nav className="lang-switcher" aria-label={label}>
      <ul className="lang-switcher__list">
        {options.map((option) => (
          <li key={option.code}>
            <Link
              href={option.href}
              lang={option.code}
              hrefLang={option.code}
              className="lang-switcher__link"
              aria-current={option.current ? 'true' : undefined}
            >
              {option.short}
              <span className="visually-hidden"> ({option.name})</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
