import { news } from '@/data/site';
import type { Account, DemoState, RequestEvent, ServiceRequest } from './types';

/** Demo identities. Fixed ids so seeded requests can point at them. */
export const demoClient: Account = {
  id: 'client-demo',
  role: 'client',
  name: 'Client Démo',
  email: 'client.demo@example.test',
  phone: '+243 000 000 001',
  organizationName: 'Entreprise Exemple SARL',
};

export const demoStaff: Account = {
  id: 'staff-1',
  role: 'staff',
  name: 'Agent Démo A',
  email: 'agent.demo@example.test',
};

export const demoManager: Account = {
  id: 'manager-1',
  role: 'manager',
  name: 'Manager Démo',
  email: 'manager.demo@example.test',
};

/** People who can be assigned a request. */
export const assignees: Array<{ id: string; name: string }> = [
  { id: 'staff-1', name: 'Agent Démo A' },
  { id: 'staff-2', name: 'Agent Démo B' },
  { id: 'manager-1', name: 'Manager Démo' },
];

export function assigneeName(id: string | null): string | null {
  return assignees.find((a) => a.id === id)?.name ?? null;
}

/** Code accepted by the simulated phone check. It is shown on screen on purpose. */
export const DEMO_OTP = '123456';

const staffActor = { name: 'Agent Démo A', role: 'staff' as const };
const clientActor = { name: 'Client Démo', role: 'client' as const };

let counter = 0;
const eid = () => `e-${Date.now().toString(36)}-${(counter++).toString(36)}`;

function ago(now: number, days: number, hours = 0): string {
  return new Date(now - days * 86_400_000 - hours * 3_600_000).toISOString();
}

export function createSeedState(now = Date.now()): DemoState {
  const submitted = (at: string, actor = clientActor): RequestEvent => ({
    id: eid(),
    type: 'submitted',
    at,
    actor,
  });
  const status = (at: string, to: RequestEvent['status']): RequestEvent => ({
    id: eid(),
    type: 'status',
    at,
    actor: staffActor,
    status: to,
  });
  const comment = (
    at: string,
    actor: RequestEvent['actor'],
    visibility: 'client' | 'internal',
    text: RequestEvent['text'],
  ): RequestEvent => ({ id: eid(), type: 'comment', at, actor, visibility, text });

  const base = {
    clientType: 'organization' as const,
    preferredLocation: 'none' as const,
    contactChannel: 'email' as const,
  };

  const requests: ServiceRequest[] = [
    {
      ...base,
      id: 'r-1',
      ref: 'LKCNI-0001',
      clientId: demoClient.id,
      clientName: demoClient.name,
      organizationName: demoClient.organizationName,
      email: demoClient.email,
      phone: demoClient.phone,
      serviceId: '06-01',
      preferredLocation: 'bunia',
      needLocation: 'Bunia',
      details: {
        fr: 'Exemple : transport de douze personnes entre deux sites, aller-retour, la semaine prochaine.',
        en: 'Sample: round-trip transport of twelve people between two sites next week.',
      },
      urgency: 'high',
      status: 'in_progress',
      assigneeId: 'staff-1',
      createdAt: ago(now, 9),
      updatedAt: ago(now, 2),
      events: [
        submitted(ago(now, 9)),
        status(ago(now, 8, 2), 'in_review'),
        comment(ago(now, 8, 1), staffActor, 'client', {
          fr: 'Pouvez-vous préciser les dates de départ et de retour ?',
          en: 'Could you tell us the departure and return dates?',
        }),
        status(ago(now, 8, 1), 'awaiting_client'),
        comment(ago(now, 7), clientActor, 'client', {
          fr: 'Départ lundi matin, retour vendredi soir.',
          en: 'Leaving Monday morning, returning Friday evening.',
        }),
        status(ago(now, 7), 'in_review'),
        comment(ago(now, 5), staffActor, 'internal', {
          fr: 'Note interne : véhicule à confirmer avec l’agence.',
          en: 'Internal note: vehicle to confirm with the agency.',
        }),
        status(ago(now, 2), 'in_progress'),
      ],
    },
    {
      ...base,
      id: 'r-2',
      ref: 'LKCNI-0002',
      clientId: demoClient.id,
      clientName: demoClient.name,
      organizationName: demoClient.organizationName,
      email: demoClient.email,
      phone: demoClient.phone,
      serviceId: '08-01',
      needLocation: 'Lubumbashi',
      details: {
        fr: 'Exemple : maintenance de quinze postes de travail et dépannage du réseau du bureau.',
        en: 'Sample: maintenance of fifteen workstations and troubleshooting of the office network.',
      },
      urgency: 'normal',
      status: 'awaiting_client',
      assigneeId: 'staff-2',
      createdAt: ago(now, 4),
      updatedAt: ago(now, 1),
      events: [
        submitted(ago(now, 4)),
        status(ago(now, 3), 'in_review'),
        comment(ago(now, 1), staffActor, 'client', {
          fr: 'Quel est le modèle des postes concernés et combien de sites faut-il couvrir ?',
          en: 'What are the models of the workstations concerned and how many sites must be covered?',
        }),
        status(ago(now, 1), 'awaiting_client'),
      ],
    },
    {
      ...base,
      id: 'r-3',
      ref: 'LKCNI-0003',
      clientId: demoClient.id,
      clientName: demoClient.name,
      organizationName: demoClient.organizationName,
      email: demoClient.email,
      phone: demoClient.phone,
      serviceId: '01-04',
      preferredLocation: 'lubumbashi',
      needLocation: 'Lubumbashi',
      details: {
        fr: 'Exemple : nettoyage hebdomadaire de bureaux sur deux étages.',
        en: 'Sample: weekly cleaning of offices over two floors.',
      },
      urgency: 'normal',
      status: 'submitted',
      assigneeId: null,
      createdAt: ago(now, 0, 5),
      updatedAt: ago(now, 0, 5),
      events: [submitted(ago(now, 0, 5))],
    },
    {
      ...base,
      id: 'r-4',
      ref: 'LKCNI-0004',
      clientId: demoClient.id,
      clientName: demoClient.name,
      organizationName: demoClient.organizationName,
      email: demoClient.email,
      phone: demoClient.phone,
      serviceId: '07-01',
      needLocation: 'Lubumbashi',
      details: {
        fr: 'Exemple : repas pour une réunion de quarante personnes.',
        en: 'Sample: meals for a meeting of forty people.',
      },
      urgency: 'normal',
      status: 'completed',
      assigneeId: 'staff-1',
      createdAt: ago(now, 24),
      updatedAt: ago(now, 18),
      events: [
        submitted(ago(now, 24)),
        status(ago(now, 23), 'in_review'),
        status(ago(now, 22), 'in_progress'),
        status(ago(now, 18), 'completed'),
      ],
    },
    {
      ...base,
      id: 'r-5',
      ref: 'LKCNI-0005',
      clientId: 'client-b',
      clientName: 'Client Exemple B',
      organizationName: 'Société Exemple B',
      email: 'client.b@example.test',
      serviceId: '02-02',
      preferredLocation: 'lubumbashi',
      needLocation: 'Lubumbashi',
      details: {
        fr: 'Exemple : gestion et location de trois immeubles de bureaux.',
        en: 'Sample: administration and letting of three office buildings.',
      },
      urgency: 'urgent',
      status: 'in_review',
      assigneeId: null,
      createdAt: ago(now, 2),
      updatedAt: ago(now, 1, 6),
      events: [
        submitted(ago(now, 2), { name: 'Client Exemple B', role: 'client' }),
        status(ago(now, 1, 6), 'in_review'),
      ],
    },
    {
      ...base,
      id: 'r-6',
      ref: 'LKCNI-0006',
      clientId: 'client-c',
      clientName: 'Client Exemple C',
      clientType: 'individual',
      email: 'client.c@example.test',
      serviceId: '03-01',
      preferredLocation: 'bunia',
      needLocation: 'Bunia',
      details: {
        fr: 'Exemple : entretien complet d’un véhicule utilitaire.',
        en: 'Sample: full servicing of a utility vehicle.',
      },
      urgency: 'high',
      status: 'submitted',
      assigneeId: null,
      createdAt: ago(now, 0, 9),
      updatedAt: ago(now, 0, 9),
      events: [submitted(ago(now, 0, 9), { name: 'Client Exemple C', role: 'client' })],
    },
    {
      ...base,
      id: 'r-7',
      ref: 'LKCNI-0007',
      clientId: 'client-d',
      clientName: 'Client Exemple D',
      organizationName: 'Association Exemple D',
      email: 'client.d@example.test',
      serviceId: '05-02',
      needLocation: 'Bunia',
      details: {
        fr: 'Exemple : gestion des achats pour un projet de six mois.',
        en: 'Sample: purchasing management for a six-month project.',
      },
      urgency: 'normal',
      status: 'declined',
      assigneeId: 'staff-2',
      createdAt: ago(now, 14),
      updatedAt: ago(now, 12),
      events: [
        submitted(ago(now, 14), { name: 'Client Exemple D', role: 'client' }),
        status(ago(now, 13), 'in_review'),
        comment(ago(now, 12), { name: 'Agent Démo B', role: 'staff' }, 'client', {
          fr: 'Exemple de motif : ce besoin ne correspond pas au périmètre de nos services.',
          en: 'Sample reason: this need is outside the scope of our services.',
        }),
        status(ago(now, 12), 'declined'),
      ],
    },
    {
      ...base,
      id: 'r-8',
      ref: 'LKCNI-0008',
      clientId: 'client-e',
      clientName: 'Client Exemple E',
      clientType: 'individual',
      email: 'client.e@example.test',
      serviceId: '04-01',
      needLocation: 'Lubumbashi',
      details: {
        fr: 'Exemple : étude préalable pour un projet de petite entreprise.',
        en: 'Sample: preliminary study for a small business project.',
      },
      urgency: 'normal',
      status: 'cancelled',
      assigneeId: null,
      createdAt: ago(now, 11),
      updatedAt: ago(now, 10),
      events: [
        submitted(ago(now, 11), { name: 'Client Exemple E', role: 'client' }),
        {
          id: eid(),
          type: 'status',
          at: ago(now, 10),
          actor: { name: 'Client Exemple E', role: 'client' },
          status: 'cancelled',
        },
      ],
    },
    {
      ...base,
      id: 'r-9',
      ref: 'LKCNI-0009',
      clientId: 'client-b',
      clientName: 'Client Exemple B',
      organizationName: 'Société Exemple B',
      email: 'client.b@example.test',
      serviceId: '10-01',
      preferredLocation: 'bunia',
      needLocation: 'Bunia',
      details: {
        fr: 'Exemple : représentation commerciale pour le lancement d’une gamme de produits.',
        en: 'Sample: commercial representation for the launch of a product range.',
      },
      urgency: 'normal',
      status: 'in_progress',
      assigneeId: 'staff-2',
      createdAt: ago(now, 6),
      updatedAt: ago(now, 3),
      events: [
        submitted(ago(now, 6), { name: 'Client Exemple B', role: 'client' }),
        status(ago(now, 5), 'in_review'),
        status(ago(now, 3), 'in_progress'),
      ],
    },
  ];

  return {
    version: 1,
    session: null,
    requests,
    messages: [],
    serviceOverrides: {},
    articles: news.map((n, i) => ({
      slug: n.slug,
      title: n.title,
      published: i !== 2,
      date: n.date,
    })),
    nextRef: 10,
  };
}
