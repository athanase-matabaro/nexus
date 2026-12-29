import type {
  ClientType,
  CommentVisibility,
  ContactChannel,
  PreferredLocation,
  RequestStatus,
  ServiceAvailability,
  Urgency,
} from '@msp/shared';
import type { Localized } from '@/i18n/config';
import type { TextValue } from '@/data/text';

/** Prototype-only types: simulated accounts, requests and events kept in the browser. */

export type Role = 'client' | 'staff' | 'manager';

export interface Account {
  id: string;
  role: Role;
  name: string;
  email: string;
  /** Phone-only accounts have no email (decisions section 8). */
  phone?: string;
  organizationName?: string;
}

export interface RequestEvent {
  id: string;
  type: 'submitted' | 'status' | 'comment' | 'assigned';
  at: string;
  actor: { name: string; role: Role | 'system' };
  status?: RequestStatus;
  visibility?: CommentVisibility;
  text?: TextValue;
  assigneeName?: string;
}

export interface ServiceRequest {
  id: string;
  /** Prototype reference, not a real numbering scheme. */
  ref: string;
  clientId: string;
  clientName: string;
  clientType: ClientType;
  organizationName?: string;
  phone?: string;
  email?: string;
  serviceId: string;
  preferredLocation: PreferredLocation;
  needLocation: string;
  details: TextValue;
  urgency: Urgency;
  contactChannel?: ContactChannel | '';
  attachmentName?: string;
  status: RequestStatus;
  assigneeId: string | null;
  createdAt: string;
  updatedAt: string;
  events: RequestEvent[];
}

export interface ContactMessage {
  id: string;
  name: string;
  contact: string;
  message: string;
  at: string;
}

export interface ServiceOverride {
  availability?: ServiceAvailability;
  summary?: Localized;
}

export interface ManagedArticle {
  slug: string;
  title: Localized;
  published: boolean;
  date: string;
}

export interface DemoState {
  version: 1;
  session: Account | null;
  requests: ServiceRequest[];
  messages: ContactMessage[];
  serviceOverrides: Record<string, ServiceOverride>;
  articles: ManagedArticle[];
  nextRef: number;
}
