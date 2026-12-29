import type { Localized } from '@/i18n/config';
import type { LocationId as SharedLocationId } from '@msp/shared';

/**
 * Site facts and placeholder content for the prototype.
 * REAL: names, the two locations and their roles, the nine audience segments.
 * PLACEHOLDER (flagged in the UI): contact details, news articles, descriptions.
 * Nothing here is an invented business fact: no phone numbers, addresses, statistics or clients.
 */

export type LocationId = SharedLocationId;

export interface Location {
  id: LocationId;
  kind: Localized;
  city: string;
  province: string;
  role: Localized;
}

export const locations: Location[] = [
  {
    id: 'lubumbashi',
    kind: { fr: 'Siège social', en: 'Head office' },
    city: 'Lubumbashi',
    province: 'Haut-Katanga',
    role: {
      fr: 'Direction générale, finances, contrats, achats, partenariats et développement des affaires.',
      en: 'General management, finance, contracts, procurement, partnerships and business development.',
    },
  },
  {
    id: 'bunia',
    kind: { fr: 'Agence', en: 'Agency' },
    city: 'Bunia',
    province: 'Ituri',
    role: {
      fr: 'Opérations locales, prestation de services, logistique, maintenance, gestion immobilière et développement de la clientèle.',
      en: 'Local operations, service delivery, logistics, maintenance, property management and client development.',
    },
  },
];

export function getLocation(id: string): Location | undefined {
  return locations.find((l) => l.id === id);
}

/** "Who we serve": the nine segments from decisions 13.1. */
export const segments: Localized[] = [
  { fr: 'Sociétés minières et sous-traitants', en: 'Mining companies and subcontractors' },
  { fr: 'ONG et organisations humanitaires', en: 'NGOs and humanitarian organizations' },
  { fr: 'Institutions', en: 'Institutions' },
  { fr: 'Construction et génie civil', en: 'Construction and civil engineering' },
  { fr: 'Transport et logistique', en: 'Transport and logistics' },
  { fr: 'Entreprises commerciales et industrielles', en: 'Commercial and industrial firms' },
  { fr: 'Hôtels et restaurants', en: 'Hotels and restaurants' },
  { fr: 'Propriétaires et investisseurs immobiliers', en: 'Property owners and investors' },
  { fr: 'Particuliers et professionnels', en: 'Individuals and professionals' },
];

export interface NewsArticle {
  slug: string;
  date: string;
  title: Localized;
  excerpt: Localized;
  body: Array<Localized>;
}

/** Clearly marked sample articles (the UI says so). Real articles come from the owner. */
export const news: NewsArticle[] = [
  {
    slug: 'sample-how-requests-work',
    date: '2026-12-10',
    title: {
      fr: 'Exemple : comment suivre une demande de service',
      en: 'Sample: how to follow a service request',
    },
    excerpt: {
      fr: 'Article d’exemple qui montre à quoi ressemblera la section Actualités.',
      en: 'A sample article that shows what the News section will look like.',
    },
    body: [
      {
        fr: 'Ceci est un article d’exemple, rédigé pour le prototype. Il ne contient aucune information officielle de LK CNI.',
        en: 'This is a sample article written for the prototype. It contains no official information from LK CNI.',
      },
      {
        fr: 'Après l’envoi d’une demande, le client la retrouve dans son espace, avec son statut et l’historique des échanges.',
        en: 'After sending a request, the client finds it in their account, with its status and the history of exchanges.',
      },
    ],
  },
  {
    slug: 'sample-regulated-activities',
    date: '2026-11-24',
    title: {
      fr: 'Exemple : les activités soumises à autorisation',
      en: 'Sample: activities subject to authorization',
    },
    excerpt: {
      fr: 'Article d’exemple sur la présentation des services réglementés.',
      en: 'A sample article about how regulated services are presented.',
    },
    body: [
      {
        fr: 'Ceci est un article d’exemple. Certaines activités ne sont proposées qu’après obtention des autorisations requises ; elles sont alors indiquées comme non disponibles pour le moment.',
        en: 'This is a sample article. Some activities are offered only once the required authorizations are obtained; until then they are shown as not yet available.',
      },
    ],
  },
  {
    slug: 'sample-two-locations',
    date: '2026-11-05',
    title: {
      fr: 'Exemple : deux implantations, Lubumbashi et Bunia',
      en: 'Sample: two locations, Lubumbashi and Bunia',
    },
    excerpt: {
      fr: 'Article d’exemple sur le rôle des deux implantations.',
      en: 'A sample article about the role of the two locations.',
    },
    body: [
      {
        fr: 'Ceci est un article d’exemple. LK CNI présente son siège social à Lubumbashi et son agence à Bunia ; le client peut indiquer le site qu’il préfère pour sa demande.',
        en: 'This is a sample article. LK CNI presents its head office in Lubumbashi and its agency in Bunia; clients can say which site they prefer for their request.',
      },
    ],
  },
];

export function getNews(slug: string): NewsArticle | undefined {
  return news.find((n) => n.slug === slug);
}
