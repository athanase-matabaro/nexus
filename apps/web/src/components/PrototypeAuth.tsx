'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { signIn } from '@/lib/prototype/actions';
import { demoClient, demoManager, demoStaff } from '@/lib/prototype/seed';
import { getDemoState, setDemoState } from '@/lib/prototype/store';
import { Button } from './Button';
import { TextField } from './Fields';

export function PrototypeAuth({ locale, t }: { locale: Locale; t: Dictionary }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const enter = (role: 'client' | 'staff' | 'manager') => {
    const account = role === 'client' ? demoClient : role === 'staff' ? demoStaff : demoManager;
    setDemoState(signIn(getDemoState(), account));
    router.push(role === 'client' ? `/${locale}/my-requests` : `/${locale}/staff`);
  };
  return (
    <div className="two-column">
      <div className="card form-panel">
        <h2>{t.auth.loginTitle}</h2>
        <p className="lead">{t.auth.loginLead}</p>
        <TextField
          label={t.auth.email}
          name="email"
          type="email"
          optionalText={t.common.optional}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label={t.auth.password}
          name="password"
          type="password"
          optionalText={t.common.optional}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="button" onClick={() => enter('client')}>
          {t.auth.submit}
        </Button>
        <p className="muted">{t.auth.demoLoginNote}</p>
        <p>
          <a href={`/${locale}/register`}>{t.auth.createAccount}</a>
        </p>
      </div>
      <div className="card card--tint">
        <h2>{t.auth.demoTitle}</h2>
        <p>{t.auth.demoText}</p>
        <div className="stack">
          <Button type="button" variant="secondary" onClick={() => enter('client')}>
            {t.auth.demoClient}
          </Button>
          <Button type="button" variant="secondary" onClick={() => enter('staff')}>
            {t.auth.demoStaff}
          </Button>
          <Button type="button" variant="secondary" onClick={() => enter('manager')}>
            {t.auth.demoManager}
          </Button>
        </div>
        <p className="muted">{t.auth.demoStaffHint}</p>
      </div>
    </div>
  );
}
