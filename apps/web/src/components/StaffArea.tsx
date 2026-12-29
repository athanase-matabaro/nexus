'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { getServiceById, services } from '@/data/catalog';
import { useDemoState, getDemoState, setDemoState } from '@/lib/prototype/store';
import { textOf } from '@/data/text';
import { changeStatus, assignRequest } from '@/lib/prototype/actions';
import type { RequestStatus } from '@msp/shared';
import { Button } from './Button';
import { Card } from './Card';
import { StatusBadge } from './Badges';
import { SelectField, TextAreaField } from './Fields';

export function StaffInbox({ locale, t }: { locale: Locale; t: Dictionary }) {
  const state = useDemoState();
  const router = useRouter();
  const [status, setStatus] = useState('all');
  if (!state) return <p>{t.common.loading}</p>;
  if (!state.session || state.session.role === 'client')
    return (
      <Card>
        <h2>{t.staff.guardTitle}</h2>
        <p>{t.staff.guardText}</p>
        <Button type="button" onClick={() => router.push(`/${locale}/login`)}>
          {t.staff.guardAction}
        </Button>
      </Card>
    );
  const filtered = state.requests.filter(
    (request) => status === 'all' || request.status === status,
  );
  return (
    <>
      <SelectField
        label={t.staff.status}
        name="status"
        defaultValue="all"
        onChange={(event) => setStatus(event.target.value)}
      >
        <option value="all">{t.staff.allStatuses}</option>
        {Object.keys(t.status).map((key) => (
          <option key={key} value={key}>
            {t.status[key as keyof typeof t.status]}
          </option>
        ))}
      </SelectField>
      <div className="service-list">
        {filtered.map((request) => (
          <a
            className="service-row"
            key={request.id}
            href={`/${locale}/staff/requests/${request.id}`}
          >
            <span>
              <strong>{request.ref}</strong>
              <br />
              {getServiceById(request.serviceId)?.name[locale]}
            </span>
            <StatusBadge status={request.status} label={t.status[request.status]} />
          </a>
        ))}
      </div>
    </>
  );
}

export function StaffRequestDetail({
  locale,
  t,
  id,
}: {
  locale: Locale;
  t: Dictionary;
  id: string;
}) {
  const state = useDemoState();
  const [to, setTo] = useState<RequestStatus>('in_review');
  const [note, setNote] = useState('');
  if (!state) return <p>{t.common.loading}</p>;
  if (!state.session || state.session.role === 'client')
    return (
      <Card>
        <h2>{t.staff.guardTitle}</h2>
        <p>{t.staff.guardText}</p>
      </Card>
    );
  const request = state.requests.find((item) => item.id === id);
  if (!request)
    return (
      <Card>
        <h2>{t.staff.notFoundTitle}</h2>
      </Card>
    );
  const service = getServiceById(request.serviceId);
  const applyStatus = () => {
    const result = changeStatus(
      getDemoState(),
      id,
      to,
      state.session!,
      new Date().toISOString(),
      note.trim() ? { text: note, visibility: 'client' } : undefined,
    );
    if (result.ok) setDemoState(result.state);
  };
  const assign = (assignee: string) => {
    setDemoState(
      assignRequest(getDemoState(), id, assignee || null, state.session!, new Date().toISOString()),
    );
  };
  return (
    <div className="two-column">
      <Card>
        <h2>{request.ref}</h2>
        <p>
          <strong>{service?.name[locale]}</strong>
        </p>
        <p>{textOf(request.details, locale)}</p>
        <StatusBadge status={request.status} label={t.status[request.status]} />
      </Card>
      <Card>
        <h2>{t.staff.actions}</h2>
        <SelectField
          label={t.staff.moveTo}
          name="status"
          value={to}
          onChange={(event) => setTo(event.target.value as RequestStatus)}
        >
          {Object.keys(t.status).map((key) => (
            <option key={key} value={key}>
              {t.status[key as keyof typeof t.status]}
            </option>
          ))}
        </SelectField>
        <TextAreaField
          label={t.staff.statusNote}
          name="note"
          optionalText={t.common.optional}
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
        <Button type="button" onClick={applyStatus}>
          {t.staff.changeStatus}
        </Button>
        {state.session.role === 'manager' ? (
          <>
            <h3>{t.staff.assignTitle}</h3>
            <SelectField
              label={t.staff.assignLabel}
              name="assignee"
              defaultValue={request.assigneeId ?? ''}
              onChange={(event) => assign(event.target.value)}
            >
              <option value="">{t.staff.unassigned}</option>
              <option value="staff-1">Agent Démo A</option>
              <option value="staff-2">Agent Démo B</option>
              <option value="manager-1">Manager Démo</option>
            </SelectField>
          </>
        ) : null}
      </Card>
    </div>
  );
}

export function StaffServices({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <div className="service-list">
      {services.map((service) => (
        <div className="service-row" key={service.id}>
          <span>
            <strong>{service.name[locale]}</strong>
            <br />
            <small>
              {service.availability === 'authorization'
                ? t.availability.authorization
                : t.availability.available}
            </small>
          </span>
        </div>
      ))}
    </div>
  );
}
