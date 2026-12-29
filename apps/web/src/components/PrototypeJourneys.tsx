'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { getServiceById, services } from '@/data/catalog';
import { useDemoState, getDemoState, setDemoState } from '@/lib/prototype/store';
import { submitRequest, changeStatus, addComment } from '@/lib/prototype/actions';
import type { ServiceRequestInput } from '@msp/shared';
import { Button } from './Button';
import { Card } from './Card';
import { TextField, TextAreaField, SelectField, RadioGroup } from './Fields';
import { StatusBadge } from './Badges';
import { DataTable } from './DataTable';
import { textOf } from '@/data/text';

export function RequestJourney({ locale, t }: { locale: Locale; t: Dictionary }) {
  const state = useDemoState();
  const params = useSearchParams();
  const router = useRouter();
  const preselected = params.get('service') ?? '';
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [error, setError] = useState('');

  if (!state) return <p>{t.common.loading}</p>;
  if (!state.session)
    return (
      <Card className="form-panel">
        <h2>{t.auth.protectedNote}</h2>
        <Button type="button" onClick={() => router.push(`/${locale}/login`)}>
          {t.auth.loginTitle}
        </Button>
      </Card>
    );
  if (submitted)
    return (
      <Card className="form-panel">
        <h2>{t.request.confirmTitle}</h2>
        <p>{t.request.confirmText}</p>
        <h3>{submitted}</h3>
        <p>{t.request.whatNextText}</p>
        <Button type="button" onClick={() => router.push(`/${locale}/my-requests`)}>
          {t.request.viewRequests}
        </Button>
      </Card>
    );

  const account = state.session;
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const details = String(form.get('details') ?? '').trim();
    const serviceId = String(form.get('serviceId') ?? '');
    if (details.length < 20 || !serviceId) {
      setError(t.errors.summary);
      return;
    }
    const input: ServiceRequestInput = {
      fullName: account.name,
      phone: account.phone ?? '+243 000 000 000',
      email: account.email,
      serviceId,
      clientType: String(form.get('clientType') ?? 'organization') as 'organization' | 'individual',
      organizationName: String(form.get('organizationName') ?? ''),
      preferredLocation: String(form.get('preferredLocation') ?? 'none') as
        'none' | 'lubumbashi' | 'bunia',
      needLocation: String(form.get('needLocation') ?? ''),
      details,
      urgency: String(form.get('urgency') ?? 'normal') as 'normal' | 'high' | 'urgent',
      contactChannel: String(form.get('contactChannel') ?? '') as
        'phone' | 'whatsapp' | 'email' | '',
      attachmentName: '',
    };
    const result = submitRequest(getDemoState(), account, input, new Date().toISOString());
    setDemoState(result.state);
    setSubmitted(result.request.ref);
  };

  return (
    <Card className="form-panel">
      <form onSubmit={submit}>
        {error ? <p className="field__error">{error}</p> : null}
        <SelectField label={t.request.service} name="serviceId" defaultValue={preselected}>
          <option value="">{t.request.servicePlaceholder}</option>
          {services
            .filter((item) => item.availability === 'available')
            .map((item) => (
              <option key={item.id} value={item.id}>
                {item.name[locale]}
              </option>
            ))}
        </SelectField>
        <RadioGroup
          legend={t.request.clientType}
          name="clientType"
          defaultValue="organization"
          options={[
            { value: 'organization', label: t.clientType.organization },
            { value: 'individual', label: t.clientType.individual },
          ]}
        />
        <TextField
          label={t.request.organizationName}
          name="organizationName"
          optionalText={t.common.optional}
          defaultValue={account.organizationName ?? ''}
        />
        <SelectField
          label={t.request.preferredLocation}
          name="preferredLocation"
          defaultValue="none"
        >
          <option value="none">{t.location.none}</option>
          <option value="lubumbashi">Lubumbashi</option>
          <option value="bunia">Bunia</option>
        </SelectField>
        <TextField
          label={t.request.needLocation}
          name="needLocation"
          hint={t.request.needLocationHint}
        />
        <TextAreaField label={t.request.details} name="details" hint={t.request.detailsHint} />
        <SelectField label={t.request.urgency} name="urgency" defaultValue="normal">
          <option value="normal">{t.urgency.normal}</option>
          <option value="high">{t.urgency.high}</option>
          <option value="urgent">{t.urgency.urgent}</option>
        </SelectField>
        <SelectField
          label={t.request.contactChannel}
          name="contactChannel"
          optionalText={t.common.optional}
          defaultValue=""
        >
          <option value="">{t.request.contactChannelNone}</option>
          <option value="phone">{t.channel.phone}</option>
          <option value="whatsapp">{t.channel.whatsapp}</option>
          <option value="email">{t.channel.email}</option>
        </SelectField>
        <Button type="submit">{t.request.submit}</Button>
      </form>
    </Card>
  );
}

export function MyRequests({ locale, t }: { locale: Locale; t: Dictionary }) {
  const state = useDemoState();
  const router = useRouter();
  if (!state) return <p>{t.common.loading}</p>;
  if (!state.session)
    return (
      <Card>
        <h2>{t.account.guardTitle}</h2>
        <p>{t.account.guardText}</p>
        <Button type="button" onClick={() => router.push(`/${locale}/login`)}>
          {t.account.guardAction}
        </Button>
      </Card>
    );
  const requests = state.requests.filter((request) => request.clientId === state.session?.id);
  if (!requests.length)
    return (
      <Card>
        <h2>{t.account.emptyTitle}</h2>
        <p>{t.account.emptyText}</p>
        <Button type="button" onClick={() => router.push(`/${locale}/request`)}>
          {t.account.emptyAction}
        </Button>
      </Card>
    );
  const rows = requests.map((request) => ({
    ref: request.ref,
    service: getServiceById(request.serviceId)?.name[locale] ?? request.serviceId,
    status: request.status,
    date: request.updatedAt.slice(0, 10),
    href: `/${locale}/my-requests/${request.id}`,
  }));
  return (
    <DataTable
      caption={t.account.table.caption}
      getRowKey={(row) => row.ref}
      columns={[
        { key: 'ref', header: t.account.table.ref, rowHeader: true, render: (row) => row.ref },
        { key: 'service', header: t.account.table.service, render: (row) => row.service },
        {
          key: 'status',
          header: t.account.table.status,
          render: (row) => <StatusBadge status={row.status} label={t.status[row.status]} />,
        },
        { key: 'date', header: t.account.table.date, render: (row) => row.date },
        {
          key: 'actions',
          header: t.account.table.actions,
          render: (row) => <a href={row.href}>{t.account.table.view}</a>,
        },
      ]}
      rows={rows}
    />
  );
}

export function RequestDetail({ locale, t, id }: { locale: Locale; t: Dictionary; id: string }) {
  const state = useDemoState();
  const [reply, setReply] = useState('');
  if (!state) return <p>{t.common.loading}</p>;
  const request = state.requests.find(
    (item) => item.id === id && item.clientId === state.session?.id,
  );
  if (!request)
    return (
      <Card>
        <h2>{t.account.notFoundTitle}</h2>
        <p>{t.account.notFoundText}</p>
      </Card>
    );
  const service = getServiceById(request.serviceId);
  const sendReply = () => {
    if (reply.trim() && state.session) {
      const next = addComment(
        getDemoState(),
        request.id,
        state.session,
        reply,
        'client',
        new Date().toISOString(),
      );
      setDemoState(next);
      setReply('');
    }
  };
  const cancel = () => {
    if (state.session) {
      const result = changeStatus(
        getDemoState(),
        request.id,
        'cancelled',
        state.session,
        new Date().toISOString(),
      );
      if (result.ok) setDemoState(result.state);
    }
  };
  return (
    <div className="two-column">
      <Card>
        <h2>{t.account.summary}</h2>
        <p>
          <strong>{request.ref}</strong>
        </p>
        <p>{service?.name[locale]}</p>
        <StatusBadge status={request.status} label={t.status[request.status]} />
        <p>
          {t.account.details}: {textOf(request.details, locale)}
        </p>
        <p>
          {t.account.location}: {request.needLocation}
        </p>
        <p>
          {t.account.urgency}: {t.urgency[request.urgency]}
        </p>
      </Card>
      <Card>
        <h2>{t.account.history}</h2>
        <div className="status-history">
          {request.events
            .filter((event) => event.type !== 'comment' || event.visibility !== 'internal')
            .map((event) => (
              <div className="history-event" key={event.id}>
                <small>{new Date(event.at).toLocaleDateString(t.common.dateLocale)}</small>
                <p>
                  {event.type === 'status'
                    ? t.status[event.status ?? 'submitted']
                    : event.type === 'comment'
                      ? event.text
                        ? textOf(event.text, locale)
                        : ''
                      : t.account.events.submitted}
                </p>
              </div>
            ))}
        </div>
        {request.status === 'awaiting_client' ? (
          <>
            <TextAreaField
              label={t.account.replyLabel}
              name="reply"
              value={reply}
              onChange={(event) => setReply(event.target.value)}
            />
            <Button type="button" onClick={sendReply}>
              {t.account.replySend}
            </Button>
          </>
        ) : null}
        {request.status === 'submitted' ||
        request.status === 'in_review' ||
        request.status === 'awaiting_client' ? (
          <Button type="button" variant="ghost" onClick={cancel}>
            {t.account.cancelRequest}
          </Button>
        ) : null}
      </Card>
    </div>
  );
}
