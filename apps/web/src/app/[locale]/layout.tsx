import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/i18n/dictionaries';
import { isLocale, type Locale } from '@/i18n/config';
import { SiteHeader } from '@/components/SiteHeader';
import { MobileNav } from '@/components/MobileNav';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { SiteFooter } from '@/components/SiteFooter';
import { PlaceholderNote } from '@/components/Layout';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/layout.css';
import '@/styles/pages.css';
import '@/styles/prototype.css';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: { default: t.meta.fullName, template: `%s | ${t.meta.fullName}` },
    description: t.meta.description,
    alternates: { languages: { fr: '/fr', en: '/en' } },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const lang: Locale = locale;
  const t = getDictionary(lang);
  const prefix = `/${lang}`;
  const nav = [
    { href: `${prefix}/services`, label: t.nav.services },
    { href: `${prefix}/about`, label: t.nav.about },
    { href: `${prefix}/news`, label: t.nav.news },
    { href: `${prefix}/contact`, label: t.nav.contact },
  ];

  return (
    <html lang={lang}>
      <body>
        <a className="skip-link" href="#main">
          {t.common.skip}
        </a>
        <div className="proto-banner">
          <div className="container proto-banner__inner">
            <p>{t.proto.banner}</p>
          </div>
        </div>
        <SiteHeader
          homeHref={prefix}
          homeLabel={t.common.homeLabel}
          languageSwitcher={<LocaleSwitcher locale={lang} label={t.common.language} />}
          account={
            <a className="btn btn--header" href={`${prefix}/login`}>
              {t.nav.login}
            </a>
          }
          nav={
            <MobileNav
              navLabel={t.common.mainNav}
              openLabel={t.common.menuOpen}
              closeLabel={t.common.menuClose}
              items={[
                ...nav,
                { href: `${prefix}/login`, label: t.nav.login, mobileOnly: true },
                { href: `${prefix}/request`, label: t.common.requestService, primary: true },
              ]}
            />
          }
        />
        <main id="main" className="main">
          {children}
        </main>
        <SiteFooter
          tagline={t.meta.tagline}
          exploreLabel={t.footer.explore}
          links={[
            { href: `${prefix}/services`, label: t.nav.services },
            { href: `${prefix}/about`, label: t.nav.about },
            { href: `${prefix}/news`, label: t.nav.news },
            { href: `${prefix}/contact`, label: t.nav.contact },
            { href: `${prefix}/privacy`, label: t.footer.privacy },
            { href: `${prefix}/terms`, label: t.footer.terms },
          ]}
          places={
            <>
              <p>
                <strong>Lubumbashi</strong>
                <br />
                Haut-Katanga · Siège social
              </p>
              <p>
                <strong>Bunia</strong>
                <br />
                Ituri · Agence
              </p>
            </>
          }
          placesLabel={t.footer.locations}
          legal={
            <>
              <p>{t.footer.entity}</p>
              <PlaceholderNote label={t.common.placeholder}>
                {t.footer.legalPending}
              </PlaceholderNote>
            </>
          }
        />
      </body>
    </html>
  );
}
