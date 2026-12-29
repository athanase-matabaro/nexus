'use client';

import { useMemo, useState } from 'react';
import { departments, services } from '@/data/catalog';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { AvailabilityTag } from './Badges';
import { TextField, SelectField } from './Fields';

export function PublicServices({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('all');
  const filtered = useMemo(
    () =>
      services.filter((service) => {
        const haystack =
          `${service.name.fr} ${service.name.en} ${service.summary.fr} ${service.summary.en}`.toLowerCase();
        return (
          (department === 'all' || service.departmentId === department) &&
          (!query || haystack.includes(query.toLowerCase()))
        );
      }),
    [query, department],
  );

  return (
    <>
      <div className="filter-bar">
        <TextField
          label={t.services.searchLabel}
          hint={t.services.searchHint}
          name="service-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <SelectField
          label={t.services.filterLabel}
          name="department"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
        >
          <option value="all">{t.services.filterAll}</option>
          {departments.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name[locale]}
            </option>
          ))}
        </SelectField>
      </div>
      {filtered.length === 0 ? (
        <p>
          <strong>{t.services.noResultsTitle}</strong>
          <br />
          {t.services.noResultsText}
        </p>
      ) : (
        departments
          .filter((item) => department === 'all' || item.id === department)
          .map((item) => {
            const items = filtered.filter((service) => service.departmentId === item.id);
            if (!items.length) return null;
            return (
              <section className="department-section" key={item.id}>
                <div className="department-section__head">
                  <h2>{item.name[locale]}</h2>
                  <a href={`/${locale}/departments/${item.slug}`}>{t.services.viewDepartment}</a>
                </div>
                <div className="service-list">
                  {items.map((service) => (
                    <a
                      className="service-row"
                      key={service.id}
                      href={`/${locale}/services/${service.slug}`}
                    >
                      <span className="service-row__name">{service.name[locale]}</span>
                      {service.availability === 'authorization' ? (
                        <AvailabilityTag
                          state="authorization"
                          label={t.availability.authorization}
                        />
                      ) : null}
                    </a>
                  ))}
                </div>
              </section>
            );
          })
      )}
    </>
  );
}
