import {
  canTransition,
  clientCanCancel,
  type RequestStatus,
  type ServiceRequestInput,
} from '@msp/shared';
import type {
  Account,
  ContactMessage,
  DemoState,
  ManagedArticle,
  RequestEvent,
  ServiceOverride,
  ServiceRequest,
} from './types';
import { assigneeName } from './seed';

/**
 * Pure state transitions for the simulated back end. No storage, no time or random sources
 * hidden inside: callers pass `now`, so these are easy to test. The status rules come from
 * @msp/shared (the same rules the real API will enforce later).
 */

let seq = 0;
const nextId = (prefix: string, now: string) =>
  `${prefix}-${Date.parse(now).toString(36)}-${(seq++).toString(36)}`;

function actorOf(account: Account): RequestEvent['actor'] {
  return { name: account.name, role: account.role };
}

function replaceRequest(
  state: DemoState,
  id: string,
  update: (request: ServiceRequest) => ServiceRequest,
): DemoState {
  return {
    ...state,
    requests: state.requests.map((request) => (request.id === id ? update(request) : request)),
  };
}

export function signIn(state: DemoState, account: Account): DemoState {
  return { ...state, session: account };
}

export function signOut(state: DemoState): DemoState {
  return { ...state, session: null };
}

export function submitRequest(
  state: DemoState,
  account: Account,
  input: ServiceRequestInput,
  now: string,
): { state: DemoState; request: ServiceRequest } {
  const ref = `LKCNI-${String(state.nextRef).padStart(4, '0')}`;
  const request: ServiceRequest = {
    id: nextId('r', now),
    ref,
    clientId: account.id,
    clientName: input.fullName,
    clientType: input.clientType,
    organizationName: input.clientType === 'organization' ? input.organizationName : undefined,
    phone: input.phone,
    email: input.email || undefined,
    serviceId: input.serviceId,
    preferredLocation: input.preferredLocation,
    needLocation: input.needLocation,
    details: input.details,
    urgency: input.urgency,
    contactChannel: input.contactChannel || undefined,
    attachmentName: input.attachmentName || undefined,
    status: 'submitted',
    assigneeId: null,
    createdAt: now,
    updatedAt: now,
    events: [{ id: nextId('e', now), type: 'submitted', at: now, actor: actorOf(account) }],
  };
  return {
    request,
    state: { ...state, nextRef: state.nextRef + 1, requests: [request, ...state.requests] },
  };
}

export type ChangeResult =
  { ok: true; state: DemoState } | { ok: false; reason: 'transition' | 'notFound' | 'forbidden' };

/** Staff and clients both go through here; the allowed transitions are enforced once. */
export function changeStatus(
  state: DemoState,
  id: string,
  to: RequestStatus,
  account: Account,
  now: string,
  note?: { text: string; visibility: 'client' | 'internal' },
): ChangeResult {
  const request = state.requests.find((r) => r.id === id);
  if (!request) return { ok: false, reason: 'notFound' };
  if (!canTransition(request.status, to)) return { ok: false, reason: 'transition' };
  if (account.role === 'client') {
    if (request.clientId !== account.id) return { ok: false, reason: 'forbidden' };
    if (to !== 'cancelled' || !clientCanCancel(request.status)) {
      return { ok: false, reason: 'forbidden' };
    }
  }
  const events: RequestEvent[] = [];
  if (note?.text.trim()) {
    events.push({
      id: nextId('e', now),
      type: 'comment',
      at: now,
      actor: actorOf(account),
      visibility: note.visibility,
      text: note.text.trim(),
    });
  }
  events.push({
    id: nextId('e', now),
    type: 'status',
    at: now,
    actor: actorOf(account),
    status: to,
  });
  return {
    ok: true,
    state: replaceRequest(state, id, (r) => ({
      ...r,
      status: to,
      updatedAt: now,
      events: [...r.events, ...events],
    })),
  };
}

/**
 * Comment on a request. A client reply while the request awaits the client returns it to
 * "In review" (allowed transition) so staff see it again.
 */
export function addComment(
  state: DemoState,
  id: string,
  account: Account,
  text: string,
  visibility: 'client' | 'internal',
  now: string,
): DemoState {
  const request = state.requests.find((r) => r.id === id);
  if (!request) return state;
  const isClient = account.role === 'client';
  const effectiveVisibility = isClient ? 'client' : visibility;
  const comment: RequestEvent = {
    id: nextId('e', now),
    type: 'comment',
    at: now,
    actor: actorOf(account),
    visibility: effectiveVisibility,
    text: text.trim(),
  };
  const returns = isClient && request.status === 'awaiting_client';
  const events = returns
    ? [
        comment,
        {
          id: nextId('e', now),
          type: 'status' as const,
          at: now,
          actor: actorOf(account),
          status: 'in_review' as const,
        },
      ]
    : [comment];
  return replaceRequest(state, id, (r) => ({
    ...r,
    status: returns ? 'in_review' : r.status,
    updatedAt: now,
    events: [...r.events, ...events],
  }));
}

export function assignRequest(
  state: DemoState,
  id: string,
  assigneeId: string | null,
  account: Account,
  now: string,
): DemoState {
  if (account.role !== 'manager') return state;
  return replaceRequest(state, id, (r) => ({
    ...r,
    assigneeId,
    updatedAt: now,
    events: [
      ...r.events,
      {
        id: nextId('e', now),
        type: 'assigned',
        at: now,
        actor: actorOf(account),
        assigneeName: assigneeName(assigneeId) ?? undefined,
      },
    ],
  }));
}

export function addContactMessage(
  state: DemoState,
  input: { name: string; contact: string; message: string },
  now: string,
): DemoState {
  const message: ContactMessage = { id: nextId('m', now), ...input, at: now };
  return { ...state, messages: [message, ...state.messages] };
}

export function updateServiceOverride(
  state: DemoState,
  serviceId: string,
  patch: ServiceOverride,
): DemoState {
  return {
    ...state,
    serviceOverrides: {
      ...state.serviceOverrides,
      [serviceId]: { ...state.serviceOverrides[serviceId], ...patch },
    },
  };
}

export function addArticle(state: DemoState, title: string, now: string): DemoState {
  const article: ManagedArticle = {
    slug: nextId('draft', now),
    title: { fr: title, en: title },
    published: false,
    date: now.slice(0, 10),
  };
  return { ...state, articles: [article, ...state.articles] };
}

export function setArticlePublished(state: DemoState, slug: string, published: boolean): DemoState {
  return {
    ...state,
    articles: state.articles.map((a) => (a.slug === slug ? { ...a, published } : a)),
  };
}

/** Events a client is allowed to see: staff-only notes are removed. */
export function clientVisibleEvents(request: ServiceRequest): RequestEvent[] {
  return request.events.filter((e) => e.type !== 'comment' || e.visibility !== 'internal');
}
