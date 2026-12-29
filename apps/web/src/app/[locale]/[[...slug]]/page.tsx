import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary, format } from '@/i18n/dictionaries';
import { departments, getDepartment, getService, servicesOf } from '@/data/catalog';
import { locations, news, segments, getNews } from '@/data/site';
import { ButtonLink } from '@/components/Button';
import { Card, ServiceCard } from '@/components/Card';
import { AvailabilityTag } from '@/components/Badges';
import { Breadcrumb, PageHead, PlaceholderNote } from '@/components/Layout';
import { DepartmentIcon } from '@/components/DepartmentIcon';
import { PublicServices } from '@/components/PublicServices';
import { PrototypeAuth } from '@/components/PrototypeAuth';
import { RequestJourney, MyRequests, RequestDetail } from '@/components/PrototypeJourneys';
import { StaffInbox, StaffRequestDetail, StaffServices } from '@/components/StaffArea';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}): Promise<Metadata> {
  const { locale, slug = [] } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  const title = slug.length ? slug.join(' / ') : t.meta.fullName;
  return { title };
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}) {
  const { locale: localeValue, slug = [] } = await params;
  if (!isLocale(localeValue)) notFound();
  const locale: Locale = localeValue;
  const t = getDictionary(locale);
  const prefix = `/${locale}`;
  const [section, id] = slug;

  if (slug.length === 0) {
    return (
      <>
        <section className="hero">
          <div className="hero__inner container">
            <div>
              <p className="hero__eyebrow">{t.home.eyebrow}</p>
              <h1 className="hero__title">{t.meta.tagline}</h1>
              <p className="hero__lead">{t.meta.positioning}</p>
              <div className="hero__actions">
                <ButtonLink href={`${prefix}/services`} className="btn--on-deep">
                  {t.home.heroSecondary}
                </ButtonLink>
                <ButtonLink
                  href={`${prefix}/request`}
                  variant="secondary"
                  className="btn--outline-on-deep"
                >
                  {t.common.requestService}
                </ButtonLink>
              </div>
            </div>
            <Card tint className="hero__art">
              <h2>{t.home.factsLabel}</h2>
              <dl className="hero__facts">
                <div>
                  <dt>{t.home.facts.departments}</dt>
                  <dd>10</dd>
                </div>
                <div>
                  <dt>{t.home.facts.services}</dt>
                  <dd>29</dd>
                </div>
                <div>
                  <dt>{t.home.facts.locations}</dt>
                  <dd>2</dd>
                </div>
              </dl>
            </Card>
          </div>
        </section>
        <section className="section container">
          <div className="section-heading">
            <div>
              <h2>{t.home.departmentsTitle}</h2>
              <p className="lead">{t.home.departmentsLead}</p>
            </div>
            <Link href={`${prefix}/services`}>{t.home.allServices}</Link>
          </div>
          <div className="grid grid--3">
            {departments.map((department) => (
              <Card key={department.id} className="department-card">
                <div className="department-card__top">
                  <DepartmentIcon name={department.icon} />
                  <span className="department-card__number">{department.number}</span>
                </div>
                <h3>
                  <Link href={`${prefix}/departments/${department.slug}`}>
                    {department.name[locale]}
                  </Link>
                </h3>
                <p className="muted">
                  {format(locale === 'fr' ? '{n} services' : '{n} services', {
                    n: servicesOf(department.id).length,
                  })}
                </p>
              </Card>
            ))}
          </div>
        </section>
        <section className="section container">
          <h2>{t.home.stepsTitle}</h2>
          <div className="grid grid--3 steps">
            {t.home.steps.map((step) => (
              <Card key={step.title} className="step">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Card>
            ))}
          </div>
        </section>
        <section className="section container">
          <h2>{t.home.audienceTitle}</h2>
          <p className="lead">{t.home.audienceLead}</p>
          <ul className="segment-list">
            {segments.map((segment) => (
              <li key={segment[locale]}>{segment[locale]}</li>
            ))}
          </ul>
        </section>
        <section className="section container">
          <h2>{t.home.locationsTitle}</h2>
          <p className="lead">{t.home.locationsLead}</p>
          <div className="grid grid--2">
            {locations.map((location) => (
              <Card key={location.id} className="location-card">
                <h3>{location.city}</h3>
                <p>
                  <strong>{location.kind[locale]}</strong> · {location.province}
                </p>
                <p className="location-card__role">{location.role[locale]}</p>
              </Card>
            ))}
          </div>
        </section>
        <section className="section container">
          <div className="grid grid--2">
            <Card tint>
              <h2>{t.home.regulatedTitle}</h2>
              <p>{t.home.regulatedText}</p>
            </Card>
            <Card>
              <h2>{t.home.ctaTitle}</h2>
              <p>{t.home.ctaText}</p>
              <ButtonLink href={`${prefix}/contact`}>{t.home.ctaButton}</ButtonLink>
            </Card>
          </div>
        </section>
      </>
    );
  }

  if (section === 'services') {
    if (id) {
      const service = getService(id);
      if (!service) notFound();
      const department = getDepartment(service.departmentId);
      return (
        <>
          <PageHead
            breadcrumb={
              <Breadcrumb
                label={t.common.breadcrumb}
                items={[
                  { label: t.common.back, href: `${prefix}/services` },
                  {
                    label: department?.name[locale] ?? '',
                    href: `${prefix}/departments/${department?.slug}`,
                  },
                  { label: service.name[locale] },
                ]}
              />
            }
            title={service.name[locale]}
            lead={department?.name[locale]}
          />
          <div className="container section">
            <PlaceholderNote label={t.common.placeholderNote}>
              {t.service.descriptionPlaceholder}
            </PlaceholderNote>
            <div className="service-detail">
              <div>
                <h2>{t.service.descriptionTitle}</h2>
                <p>{service.summary[locale]}</p>
                <h2>{t.service.needTitle}</h2>
                <ul>
                  {t.service.need.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              {service.availability === 'authorization' ? (
                <aside className="unavailable">
                  <h2>{t.service.unavailableTitle}</h2>
                  <p>{t.service.unavailableText}</p>
                  <ButtonLink href={`${prefix}/contact`} variant="secondary">
                    {t.service.unavailableContact}
                  </ButtonLink>
                </aside>
              ) : (
                <Card className="request-card">
                  <h2>{t.service.requestCardTitle}</h2>
                  <p>{t.service.requestCardText}</p>
                  <ButtonLink href={`${prefix}/request?service=${service.id}`}>
                    {t.service.requestThis}
                  </ButtonLink>
                </Card>
              )}
            </div>
          </div>
        </>
      );
    }
    return (
      <>
        <PageHead title={t.services.title} lead={t.services.lead} />
        <div className="container section">
          <PublicServices locale={locale} t={t} />
        </div>
      </>
    );
  }

  if (section === 'departments') {
    const department = getDepartment(id ?? '');
    if (!department) notFound();
    const items = servicesOf(department.id);
    return (
      <>
        <PageHead
          breadcrumb={
            <Breadcrumb
              label={t.common.breadcrumb}
              items={[
                { label: t.nav.services, href: `${prefix}/services` },
                { label: department.name[locale] },
              ]}
            />
          }
          title={department.name[locale]}
          lead={department.summary[locale]}
        />
        <div className="container section">
          <PlaceholderNote label={t.common.placeholder} />
          <h2>{t.department.servicesTitle}</h2>
          <div className="service-list">
            {items.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.name[locale]}
                description={service.summary[locale]}
                href={`${prefix}/services/${service.slug}`}
                tag={
                  service.availability === 'authorization' ? (
                    <AvailabilityTag state="authorization" label={t.availability.authorization} />
                  ) : undefined
                }
              />
            ))}
          </div>
          {department.id === '09' ? (
            <Card tint className="section">
              <p>{t.department.paymentNote}</p>
            </Card>
          ) : null}
        </div>
      </>
    );
  }

  if (section === 'news') {
    if (id) {
      const article = getNews(id);
      if (!article) notFound();
      return (
        <>
          <PageHead
            breadcrumb={
              <Breadcrumb
                label={t.common.breadcrumb}
                items={[
                  { label: t.news.back, href: `${prefix}/news` },
                  { label: article.title[locale] },
                ]}
              />
            }
            title={article.title[locale]}
            lead={`${t.news.published} ${article.date}`}
          />
          <article className="container section">
            <PlaceholderNote label={t.common.sample}>{t.news.sampleBanner}</PlaceholderNote>
            {article.body.map((paragraph, index) => (
              <p key={index}>{paragraph[locale]}</p>
            ))}
          </article>
        </>
      );
    }
    return (
      <>
        <PageHead title={t.news.title} lead={t.news.lead} />
        <div className="container section">
          <PlaceholderNote label={t.common.sample}>{t.news.sampleBanner}</PlaceholderNote>
          <div className="grid grid--3">
            {news.map((article) => (
              <article className="card news-card" key={article.slug}>
                <time dateTime={article.date}>{article.date}</time>
                <h2 className="card__title">
                  <Link href={`${prefix}/news/${article.slug}`}>{article.title[locale]}</Link>
                </h2>
                <p>{article.excerpt[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </>
    );
  }

  if (section === 'about')
    return (
      <>
        <PageHead title={t.about.title} lead={t.about.lead} />
        <div className="container section">
          <h2>{t.about.whoTitle}</h2>
          {t.about.who.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <PlaceholderNote label={t.common.placeholder}>{t.about.whoPlaceholder}</PlaceholderNote>
          <h2>{t.about.departmentsTitle}</h2>
          <div className="grid grid--3">
            {departments.map((department) => (
              <Card key={department.id}>
                <h3>{department.name[locale]}</h3>
                <p>{department.summary[locale]}</p>
              </Card>
            ))}
          </div>
          <h2>{t.about.locationsTitle}</h2>
          <div className="grid grid--2">
            {locations.map((location) => (
              <Card key={location.id}>
                <h3>
                  {location.city} — {location.kind[locale]}
                </h3>
                <p>{location.role[locale]}</p>
              </Card>
            ))}
          </div>
        </div>
      </>
    );

  if (section === 'contact')
    return (
      <>
        <PageHead title={t.contact.title} lead={t.contact.lead} />
        <div className="container section">
          <h2>{t.contact.placesTitle}</h2>
          <PlaceholderNote label={t.common.placeholder}>
            {t.contact.placeholderNote}
          </PlaceholderNote>
          <div className="grid grid--2">
            {locations.map((location) => (
              <Card key={location.id}>
                <h3>
                  {location.city} — {location.kind[locale]}
                </h3>
                <p>{location.role[locale]}</p>
                <p>
                  {t.contact.fields.address}: {t.contact.pending}
                </p>
                <p>
                  {t.contact.fields.phone}: {t.contact.pending}
                </p>
                <p>
                  {t.contact.fields.email}: {t.contact.pending}
                </p>
                <p>
                  {t.contact.fields.hours}: {t.contact.pending}
                </p>
              </Card>
            ))}
          </div>
          <Card className="form-panel section">
            <h2>{t.contact.formTitle}</h2>
            <p>{t.contact.formNote}</p>
            <Link className="btn btn--primary" href={`${prefix}/login`}>
              {t.auth.loginTitle}
            </Link>
          </Card>
        </div>
      </>
    );

  if (section === 'login')
    return (
      <>
        <PageHead title={t.auth.loginTitle} lead={t.auth.loginLead} />
        <div className="container section">
          <PrototypeAuth locale={locale} t={t} />
        </div>
      </>
    );
  if (section === 'register')
    return (
      <>
        <PageHead title={t.auth.registerTitle} lead={t.auth.registerLead} />
        <div className="container section">
          <Card className="form-panel">
            <p>{t.auth.registerNote}</p>
            <Link className="btn btn--primary" href={`${prefix}/login`}>
              {t.auth.createAccount}
            </Link>
          </Card>
        </div>
      </>
    );
  if (section === 'phone')
    return (
      <>
        <PageHead title={t.auth.phoneTitle} lead={t.auth.phoneLead} />
        <div className="container section">
          <PrototypeAuth locale={locale} t={t} />
        </div>
      </>
    );

  if (section === 'privacy' || section === 'terms' || section === 'cookies') {
    const key = section as 'privacy' | 'terms' | 'cookies';
    const legal = t.legal[key];
    return (
      <>
        <PageHead title={legal.title} lead={legal.intro} />
        <div className="container section">
          <PlaceholderNote label={t.common.placeholder}>{t.legal.draft}</PlaceholderNote>
          {legal.sections.map((item) => (
            <section key={item.heading}>
              <h2>{item.heading}</h2>
              <p>{item.text}</p>
            </section>
          ))}
        </div>
      </>
    );
  }

  if (section === 'request')
    return (
      <>
        <PageHead title={t.request.title} lead={t.request.lead} />
        <div className="container section">
          <RequestJourney locale={locale} t={t} />
        </div>
      </>
    );
  if (section === 'my-requests') {
    if (id)
      return (
        <>
          <PageHead
            title={t.account.detailTitle}
            breadcrumb={
              <Breadcrumb
                label={t.common.breadcrumb}
                items={[{ label: t.account.backToList, href: `${prefix}/my-requests` }]}
              />
            }
          />
          <div className="container section">
            <RequestDetail locale={locale} t={t} id={id} />
          </div>
        </>
      );
    return (
      <>
        <PageHead title={t.account.requestsTitle} lead={t.account.requestsLead} />
        <div className="container section">
          <MyRequests locale={locale} t={t} />
        </div>
      </>
    );
  }
  if (section === 'staff') {
    if (id === 'requests' && slug[2])
      return (
        <>
          <PageHead
            title={t.staff.detailTitle}
            breadcrumb={
              <Breadcrumb
                label={t.common.breadcrumb}
                items={[{ label: t.staff.back, href: `${prefix}/staff` }]}
              />
            }
          />
          <div className="container section">
            <StaffRequestDetail locale={locale} t={t} id={slug[2]} />
          </div>
        </>
      );
    if (id === 'services')
      return (
        <>
          <PageHead title={t.staff.servicesTitle} lead={t.staff.servicesLead} />
          <div className="container section">
            <StaffServices locale={locale} t={t} />
          </div>
        </>
      );
    if (id === 'news')
      return (
        <>
          <PageHead title={t.staff.newsTitle} lead={t.staff.newsLead} />
          <div className="container section">
            <Card>
              <p>{t.staff.newsLead}</p>
            </Card>
          </div>
        </>
      );
    return (
      <>
        <PageHead title={t.staff.inboxTitle} lead={t.staff.inboxLead} />
        <div className="container section">
          <StaffInbox locale={locale} t={t} />
        </div>
      </>
    );
  }

  notFound();
}
