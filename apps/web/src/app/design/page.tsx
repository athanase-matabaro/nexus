import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AvailabilityTag, StatusBadge, requestStatuses } from '@/components/Badges';
import { Button, ButtonLink } from '@/components/Button';
import { Card, ServiceCard } from '@/components/Card';
import { DataTable } from '@/components/DataTable';
import {
  CheckboxField,
  RadioGroup,
  SelectField,
  TextAreaField,
  TextField,
} from '@/components/Fields';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { MobileNav } from '@/components/MobileNav';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { EmptyState, ErrorState, LoadingState } from '@/components/States';
import { Wordmark } from '@/components/Wordmark';
import { copy, parseLang, type Lang } from './copy';
import './design.css';

export const metadata: Metadata = {
  title: 'Design system',
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const demoRows = [
  { ref: 'DEMO-0001', service: 0, status: 'in_progress', date: '2026-12-20' },
  { ref: 'DEMO-0002', service: 1, status: 'awaiting_client', date: '2026-12-18' },
  { ref: 'DEMO-0003', service: 0, status: 'completed', date: '2026-12-02' },
] as const;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="section" aria-labelledby={`${id}-title`} id={id}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function Header({ t, lang, label }: { t: (typeof copy)[Lang]; lang: Lang; label?: string }) {
  const suffix = label ? ` (${label})` : '';
  const hrefs = ['#sCards', '#sWordmark', '#sStatus', '#sForms', '#sButtons', '#sButtons'];
  return (
    <SiteHeader
      homeHref={lang === 'en' ? '/design?lang=en' : '/design'}
      homeLabel={t.homeLabel + suffix}
      nav={
        <MobileNav
          navLabel={t.navLabel + suffix}
          openLabel={t.openMenu}
          closeLabel={t.closeMenu}
          items={t.nav.map((text, i) => ({
            href: hrefs[i] ?? '#',
            label: text,
            current: i === 0 && !label,
            primary: i === t.nav.length - 1,
          }))}
        />
      }
      languageSwitcher={
        <LanguageSwitcher
          label={t.langLabel + suffix}
          options={[
            { code: 'fr', short: 'FR', name: 'Français', href: '/design', current: lang === 'fr' },
            {
              code: 'en',
              short: 'EN',
              name: 'English',
              href: '/design?lang=en',
              current: lang === 'en',
            },
          ]}
        />
      }
    />
  );
}

function Footer({ t }: { t: (typeof copy)[Lang] }) {
  return (
    <SiteFooter
      tagline={t.tagline}
      links={t.footerLinks.map((label) => ({ href: '#', label }))}
      legal={<p>{t.legalSlot}</p>}
    />
  );
}

export default async function DesignPage({ searchParams }: { searchParams: SearchParams }) {
  const lang = parseLang((await searchParams).lang);
  const t = copy[lang];
  const otherLang: Lang = lang === 'fr' ? 'en' : 'fr';

  return (
    <div lang={lang} style={{ display: 'contents' }}>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <Header t={t} lang={lang} />

      <main id="main" className="main container">
        <h1>{t.h1}</h1>
        <p className="lead">{t.intro}</p>
        <p>{t.howTo}</p>
        <p>
          <a
            href={otherLang === 'en' ? '/design?lang=en' : '/design'}
            lang={otherLang}
            hrefLang={otherLang}
          >
            {t.other}
          </a>
        </p>

        <Section id="sColors" title={t.sColors}>
          <p>{t.colorsIntro}</p>
          <div className="grid grid--3">
            <div
              className="swatch"
              style={{ background: 'var(--color-bg)', color: 'var(--color-text)' }}
            >
              <span className="swatch__sample">Aa</span>
              <span className="swatch__label">{t.swatches[0]}</span>
            </div>
            <div
              className="swatch"
              style={{ background: 'var(--color-bg)', color: 'var(--color-text-muted)' }}
            >
              <span className="swatch__sample">Aa</span>
              <span className="swatch__label">{t.swatches[1]}</span>
            </div>
            <div
              className="swatch"
              style={{ background: 'var(--brand-light)', color: 'var(--color-text)' }}
            >
              <span className="swatch__sample">Aa</span>
              <span className="swatch__label">{t.swatches[2]}</span>
            </div>
            <div
              className="swatch"
              style={{ background: 'var(--brand-light)', color: 'var(--brand-deep)' }}
            >
              <span className="swatch__sample">Aa</span>
              <span className="swatch__label">{t.swatches[3]}</span>
            </div>
            <div
              className="swatch"
              style={{ background: 'var(--brand-deep)', color: 'var(--neutral-white)' }}
            >
              <span className="swatch__sample">Aa</span>
              <span className="swatch__label">{t.swatches[4]}</span>
            </div>
            <div
              className="swatch"
              style={{ background: 'var(--color-surface-brand)', color: 'var(--color-link)' }}
            >
              <span className="swatch__sample">Aa</span>
              <span className="swatch__label">{t.swatches[5]}</span>
            </div>
          </div>
        </Section>

        <Section id="sType" title={t.sType}>
          <h3>{t.typeSample}</h3>
          <p>{t.typeBody}</p>
          <p className="muted">{t.typeSmall}</p>
          <ul className="token-list">
            <li>
              <code>--text-sm … --text-3xl</code>
            </li>
            <li>
              <code>--space-1 … --space-8</code>
            </li>
            <li>
              <code>--radius-sm | md | lg | full</code>
            </li>
            <li>
              <code>--shadow-sm | md</code>
            </li>
            <li>
              <code>--duration-fast | base, --ease-out</code>
            </li>
            <li>
              <code>breakpoints.ts: md 48em, lg 64em, xl 80em</code>
            </li>
          </ul>
        </Section>

        <Section id="sButtons" title={t.sButtons}>
          <div className="row">
            <Button>{t.primary}</Button>
            <Button variant="secondary">{t.secondary}</Button>
            <Button variant="ghost">{t.ghost}</Button>
            <Button loading>{t.loading}</Button>
            <Button disabled>{t.disabled}</Button>
            <ButtonLink href="#sButtons" variant="secondary">
              {t.secondary}
            </ButtonLink>
          </div>
        </Section>

        <Section id="sForms" title={t.sForms}>
          <p className="muted">{t.formNote}</p>
          <form className="grid grid--2" action="#" noValidate>
            <TextField label={t.fName} hint={t.fNameHint} name="name" autoComplete="name" />
            <TextField
              label={t.fOrg}
              optionalText={t.fOptional}
              name="organization"
              autoComplete="organization"
            />
            <TextField
              label={t.fEmail}
              name="email"
              type="email"
              autoComplete="email"
              defaultValue="nom@"
              error={t.fEmailError}
            />
            <SelectField label={t.fLocation} name="location">
              {t.fLocationOptions.map((option, i) => (
                <option key={option} value={String(i)}>
                  {option}
                </option>
              ))}
            </SelectField>
            <RadioGroup
              legend={t.fClientType}
              name="clientType"
              options={[
                { value: 'organization', label: t.fClientTypes[0] },
                { value: 'individual', label: t.fClientTypes[1] },
              ]}
            />
            <CheckboxField label={t.fConsent} name="consent" />
            <div style={{ gridColumn: '1 / -1' }}>
              <TextAreaField label={t.fNeed} hint={t.fNeedHint} name="need" />
            </div>
          </form>
        </Section>

        <Section id="sCards" title={t.sCards}>
          <div className="grid grid--3">
            <ServiceCard
              title={t.cardTitle}
              description={t.cardText}
              href="#sCards"
              tag={<AvailabilityTag state="available" label={t.available} />}
            />
            <ServiceCard
              title={t.cardTitle2}
              description={t.cardText2}
              href="#sCards"
              tag={<AvailabilityTag state="authorization" label={t.authorization} />}
            />
            <Card tint>
              <p className="card__text">{t.infoCard}</p>
            </Card>
          </div>
        </Section>

        <Section id="sStatus" title={t.sStatus}>
          <p>{t.statusNote}</p>
          <div className="row">
            {requestStatuses.map((status) => (
              <StatusBadge key={status} status={status} label={t.statuses[status]} />
            ))}
          </div>
        </Section>

        <Section id="sTable" title={t.sTable}>
          <DataTable
            caption={t.tableCaption}
            getRowKey={(row) => row.ref}
            rows={[...demoRows]}
            columns={[
              { key: 'ref', header: t.cols[0] ?? '', rowHeader: true, render: (row) => row.ref },
              {
                key: 'service',
                header: t.cols[1] ?? '',
                render: (row) => (row.service === 0 ? t.cardTitle : t.cardTitle2),
              },
              {
                key: 'status',
                header: t.cols[2] ?? '',
                render: (row) => <StatusBadge status={row.status} label={t.statuses[row.status]} />,
              },
              {
                key: 'date',
                header: t.cols[3] ?? '',
                render: (row) => <time className="nowrap">{row.date}</time>,
              },
            ]}
          />
        </Section>

        <Section id="sStates" title={t.sStates}>
          <div className="grid grid--3">
            <EmptyState
              title={t.emptyTitle}
              description={t.emptyText}
              action={<ButtonLink href="#sCards">{t.primary}</ButtonLink>}
            />
            <LoadingState label={t.loadingLabel} />
            <ErrorState
              title={t.errorTitle}
              description={t.errorText}
              action={<Button variant="secondary">{t.retry}</Button>}
            />
          </div>
        </Section>

        <Section id="sWordmark" title={t.sWordmark}>
          <p>{t.wordmarkText}</p>
          <div className="row">
            <span
              className="wordmark-sample"
              style={{ background: 'var(--brand-light)', color: 'var(--brand-deep)' }}
            >
              <Wordmark showFullName />
            </span>
            <span
              className="wordmark-sample"
              style={{ background: 'var(--brand-deep)', color: 'var(--neutral-white)' }}
            >
              <Wordmark />
            </span>
          </div>
        </Section>

        <Section id="sAlt" title={t.sAlt}>
          <p>{t.altText}</p>
          <div className="specimen-frame" data-direction="deep">
            <Header t={t} lang={lang} label={t.sAlt} />
            <Footer t={t} />
          </div>
        </Section>
      </main>

      <Footer t={t} />
    </div>
  );
}
