'use client';

import { usePathname } from 'next/navigation';
import { localeLabels, switchLocalePath, type Locale } from '@/i18n/config';
import { LanguageSwitcher } from './LanguageSwitcher';

export function LocaleSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  return (
    <LanguageSwitcher
      label={label}
      options={(['fr', 'en'] as const).map((code) => ({
        code,
        short: localeLabels[code].short,
        name: localeLabels[code].name,
        href: switchLocalePath(pathname, code),
        current: code === locale,
      }))}
    />
  );
}
