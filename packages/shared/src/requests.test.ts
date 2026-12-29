import { describe, expect, it } from 'vitest';
import {
  canTransition,
  clientCanCancel,
  createServiceRequestSchema,
  isTerminalStatus,
  requestStatuses,
  statusTransitions,
} from './requests';

describe('status transitions (decisions section 9)', () => {
  it('lists the allowed transitions exactly', () => {
    expect(statusTransitions.submitted).toEqual(['in_review', 'declined', 'cancelled']);
    expect(statusTransitions.in_review).toEqual([
      'awaiting_client',
      'in_progress',
      'declined',
      'cancelled',
    ]);
    expect(statusTransitions.awaiting_client).toEqual(['in_review', 'in_progress', 'cancelled']);
    expect(statusTransitions.in_progress).toEqual(['awaiting_client', 'completed', 'cancelled']);
  });

  it('has no way out of a terminal status', () => {
    for (const status of ['completed', 'declined', 'cancelled'] as const) {
      expect(isTerminalStatus(status)).toBe(true);
      for (const target of requestStatuses) expect(canTransition(status, target)).toBe(false);
    }
  });

  it('rejects skipping steps', () => {
    expect(canTransition('submitted', 'completed')).toBe(false);
    expect(canTransition('submitted', 'in_progress')).toBe(false);
  });

  it('lets the client cancel only until the request is in progress', () => {
    expect(clientCanCancel('submitted')).toBe(true);
    expect(clientCanCancel('awaiting_client')).toBe(true);
    expect(clientCanCancel('in_progress')).toBe(false);
    expect(clientCanCancel('completed')).toBe(false);
  });
});

describe('service request schema', () => {
  const base = {
    serviceId: '06-01',
    clientType: 'organization' as const,
    organizationName: 'Example Org',
    preferredLocation: 'none' as const,
    fullName: 'Jane Doe',
    phone: '+243 000 000 000',
    email: 'jane@example.test',
    needLocation: 'Lubumbashi',
    details: 'We need transport for twelve people next week.',
    urgency: 'normal' as const,
  };

  it('accepts a complete request', () => {
    expect(createServiceRequestSchema({ emailRequired: true }).safeParse(base).success).toBe(true);
  });

  it('requires the organization name only for organizations', () => {
    const schema = createServiceRequestSchema({ emailRequired: true });
    const missing = schema.safeParse({ ...base, organizationName: '' });
    expect(missing.success).toBe(false);
    expect(
      !missing.success && missing.error.issues.some((i) => i.path[0] === 'organizationName'),
    ).toBe(true);
    expect(
      schema.safeParse({ ...base, clientType: 'individual', organizationName: '' }).success,
    ).toBe(true);
  });

  it('makes email optional for phone-only accounts only', () => {
    expect(
      createServiceRequestSchema({ emailRequired: false }).safeParse({ ...base, email: '' })
        .success,
    ).toBe(true);
    expect(
      createServiceRequestSchema({ emailRequired: true }).safeParse({ ...base, email: '' }).success,
    ).toBe(false);
  });

  it('reports short details with a stable code', () => {
    const result = createServiceRequestSchema({ emailRequired: true }).safeParse({
      ...base,
      details: 'too short',
    });
    expect(!result.success && result.error.issues[0]?.message).toBe('tooShort');
  });
});
