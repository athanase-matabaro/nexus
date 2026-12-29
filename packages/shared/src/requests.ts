import { z } from 'zod';

/**
 * Request domain shared by the web prototype and (later) the API.
 * Statuses, transitions, urgency and the request form schema come from docs/decisions.md
 * sections 8 and 9. Validation messages are stable codes (for example "required"); the UI
 * translates them, so one schema serves every language.
 */

export const requestStatuses = [
  'submitted',
  'in_review',
  'awaiting_client',
  'in_progress',
  'completed',
  'declined',
  'cancelled',
] as const;
export const requestStatusSchema = z.enum(requestStatuses);
export type RequestStatus = z.infer<typeof requestStatusSchema>;

/** Allowed transitions (decisions section 9). Anything not listed is rejected. */
export const statusTransitions: Record<RequestStatus, readonly RequestStatus[]> = {
  submitted: ['in_review', 'declined', 'cancelled'],
  in_review: ['awaiting_client', 'in_progress', 'declined', 'cancelled'],
  awaiting_client: ['in_review', 'in_progress', 'cancelled'],
  in_progress: ['awaiting_client', 'completed', 'cancelled'],
  completed: [],
  declined: [],
  cancelled: [],
};

export function canTransition(from: RequestStatus, to: RequestStatus): boolean {
  return statusTransitions[from].includes(to);
}

export function isTerminalStatus(status: RequestStatus): boolean {
  return statusTransitions[status].length === 0;
}

/** Working default (open-questions 8): the client may cancel until the request is in progress. */
export function clientCanCancel(status: RequestStatus): boolean {
  return status === 'submitted' || status === 'in_review' || status === 'awaiting_client';
}

export const urgencies = ['normal', 'high', 'urgent'] as const;
export const urgencySchema = z.enum(urgencies);
export type Urgency = z.infer<typeof urgencySchema>;

export const clientTypes = ['organization', 'individual'] as const;
export const clientTypeSchema = z.enum(clientTypes);
export type ClientType = z.infer<typeof clientTypeSchema>;

/** Locations are data (decisions 13.1); the request form also offers "no preference". */
export const locationIds = ['lubumbashi', 'bunia'] as const;
export type LocationId = (typeof locationIds)[number];
export const preferredLocationSchema = z.enum([...locationIds, 'none']);
export type PreferredLocation = z.infer<typeof preferredLocationSchema>;

export const contactChannels = ['phone', 'whatsapp', 'email'] as const;
export const contactChannelSchema = z.enum(contactChannels);
export type ContactChannel = z.infer<typeof contactChannelSchema>;

export const serviceAvailabilitySchema = z.enum(['available', 'authorization']);
export type ServiceAvailability = z.infer<typeof serviceAvailabilitySchema>;

export const requestFormLimits = { detailsMin: 20, detailsMax: 2000 } as const;

const optionalText = z.string().trim().max(200, 'tooLong').optional();

/**
 * The service request form (decisions section 8). Email is required except for phone-only
 * accounts. Organization name is required only for organizations.
 */
export function createServiceRequestSchema(options: { emailRequired: boolean }) {
  return z
    .object({
      serviceId: z.string().min(1, 'required'),
      clientType: z.enum(clientTypes, 'required'),
      organizationName: optionalText,
      preferredLocation: preferredLocationSchema,
      fullName: z.string().trim().min(2, 'required').max(120, 'tooLong'),
      phone: z
        .string()
        .trim()
        .regex(/^\+?[0-9 ()-]{6,20}$/, 'phone'),
      email: options.emailRequired
        ? z.email('email')
        : z.union([z.literal(''), z.email('email')]).optional(),
      needLocation: z.string().trim().min(2, 'required').max(200, 'tooLong'),
      details: z
        .string()
        .trim()
        .min(requestFormLimits.detailsMin, 'tooShort')
        .max(requestFormLimits.detailsMax, 'tooLong'),
      urgency: urgencySchema,
      contactChannel: z.union([z.literal(''), contactChannelSchema]).optional(),
      attachmentName: z.string().max(200).optional(),
    })
    .superRefine((value, ctx) => {
      if (value.clientType === 'organization' && !value.organizationName?.trim()) {
        ctx.addIssue({ code: 'custom', path: ['organizationName'], message: 'required' });
      }
    });
}
export type ServiceRequestInput = z.infer<ReturnType<typeof createServiceRequestSchema>>;

/** Staff action on a request: comment with its visibility (open-questions 10). */
export const commentVisibilitySchema = z.enum(['client', 'internal']);
export type CommentVisibility = z.infer<typeof commentVisibilitySchema>;

export const commentInputSchema = z.object({
  text: z.string().trim().min(2, 'required').max(1000, 'tooLong'),
});

/** Public contact form (decisions section 11): separate from the login-gated service request. */
export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, 'required').max(120, 'tooLong'),
  contact: z
    .string()
    .trim()
    .min(5, 'required')
    .refine(
      (value) => z.email().safeParse(value).success || /^\+?[0-9 ()-]{6,20}$/.test(value),
      'contact',
    ),
  message: z.string().trim().min(10, 'tooShort').max(2000, 'tooLong'),
});
export type ContactMessageInput = z.infer<typeof contactMessageSchema>;

/** Sign-in and registration screens. The prototype simulates the outcome. */
export const loginSchema = z.object({
  email: z.email('email'),
  password: z.string().min(1, 'required'),
});

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'required').max(120, 'tooLong'),
  email: z.email('email'),
  password: z.string().min(8, 'passwordShort'),
});

export const phoneSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{6,20}$/, 'phone'),
});

export const otpSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^[0-9]{6}$/, 'otp'),
});
