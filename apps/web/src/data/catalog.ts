import type { Localized } from '@/i18n/config';
import type { ServiceAvailability } from '@msp/shared';

/**
 * Service catalogue: 10 departments and 29 services, exactly as in docs/decisions.md 13.2.
 * Money transfer is NOT included. Summaries are PLACEHOLDER wording (flagged in the UI) until
 * LK CNI provides the real descriptions. Typed data now; the API/database replaces it later.
 */

export type DepartmentIcon =
  | 'building'
  | 'house'
  | 'car'
  | 'bulb'
  | 'boxes'
  | 'truck'
  | 'cutlery'
  | 'monitor'
  | 'clipboard'
  | 'handshake';

export interface Department {
  id: string;
  slug: string;
  number: string;
  icon: DepartmentIcon;
  name: Localized;
  summary: Localized;
}

export interface Service {
  id: string;
  slug: string;
  departmentId: string;
  name: Localized;
  summary: Localized;
  availability: ServiceAvailability;
}

export const departments: Department[] = [
  {
    id: '01',
    slug: 'administration',
    number: '01',
    icon: 'building',
    name: {
      fr: 'Administration et gestion des installations',
      en: 'Administration & Facility Management',
    },
    summary: {
      fr: 'Soutien administratif et entretien courant pour faire fonctionner vos locaux et vos bureaux.',
      en: 'Administrative support and day-to-day upkeep to keep your premises and offices running.',
    },
  },
  {
    id: '02',
    slug: 'construction',
    number: '02',
    icon: 'house',
    name: { fr: 'Construction et gestion immobilière', en: 'Construction & Property Management' },
    summary: {
      fr: 'Suivi de chantiers, gestion de propriétés et conseil immobilier.',
      en: 'Site supervision, property administration and real estate advice.',
    },
  },
  {
    id: '03',
    slug: 'automotive',
    number: '03',
    icon: 'car',
    name: { fr: 'Services mécaniques et automobiles', en: 'Automotive & Mechanical Services' },
    summary: {
      fr: 'Entretien et maintenance de véhicules, pièces de rechange et assistance.',
      en: 'Vehicle servicing and maintenance, spare parts and assistance.',
    },
  },
  {
    id: '04',
    slug: 'consulting',
    number: '04',
    icon: 'bulb',
    name: {
      fr: 'Consultance et développement des affaires',
      en: 'Consulting & Business Development',
    },
    summary: {
      fr: 'Études, accompagnement, sous-traitance et mise en relation d’affaires.',
      en: 'Studies, support, subcontracting and business introductions.',
    },
  },
  {
    id: '05',
    slug: 'trading',
    number: '05',
    icon: 'boxes',
    name: { fr: 'Commerce général et approvisionnement', en: 'General Trading & Procurement' },
    summary: {
      fr: 'Commerce, import-export, distribution et gestion des achats.',
      en: 'Trading, import-export, distribution and purchasing management.',
    },
  },
  {
    id: '06',
    slug: 'transport',
    number: '06',
    icon: 'truck',
    name: { fr: 'Transport et logistique', en: 'Transport & Logistics' },
    summary: {
      fr: 'Transport de personnes et de biens, logistique, entreposage et location.',
      en: 'Transport of people and goods, logistics, warehousing and rental.',
    },
  },
  {
    id: '07',
    slug: 'hospitality',
    number: '07',
    icon: 'cutlery',
    name: { fr: 'Accueil et restauration', en: 'Hospitality & Catering' },
    summary: {
      fr: 'Traiteur, fourniture de repas et services d’accueil.',
      en: 'Catering, meal supply and hospitality services.',
    },
  },
  {
    id: '08',
    slug: 'ict',
    number: '08',
    icon: 'monitor',
    name: { fr: 'Informatique et solutions numériques', en: 'ICT & Digital Solutions' },
    summary: {
      fr: 'Maintenance informatique, solutions numériques sur mesure et matériel.',
      en: 'IT maintenance, custom digital solutions and equipment.',
    },
  },
  {
    id: '09',
    slug: 'payroll',
    number: '09',
    icon: 'clipboard',
    name: { fr: 'Paie et coordination des règlements', en: 'Payroll & Payment Coordination' },
    summary: {
      fr: 'Assistance administrative et coordination uniquement. LK CNI n’est pas un établissement financier.',
      en: 'Administrative assistance and coordination only. LK CNI is not a financial institution.',
    },
  },
  {
    id: '10',
    slug: 'commercial',
    number: '10',
    icon: 'handshake',
    name: {
      fr: 'Agence commerciale et représentation',
      en: 'Commercial & Representation Services',
    },
    summary: {
      fr: 'Représentation commerciale et soutien administratif aux opérations commerciales.',
      en: 'Commercial representation and administrative support for commercial operations.',
    },
  },
];

type ServiceSeed = [
  slug: string,
  fr: string,
  en: string,
  summaryFr: string,
  summaryEn: string,
  availability?: ServiceAvailability,
];

const seeds: Record<string, ServiceSeed[]> = {
  '01': [
    [
      'general-stewardship',
      'Intendance générale',
      'General stewardship',
      'Gestion courante des besoins matériels de vos locaux.',
      'Day-to-day handling of the material needs of your premises.',
    ],
    [
      'administrative-management',
      'Gestion et organisation administrative, secrétariat',
      'Administrative management and secretarial support',
      'Organisation de vos tâches administratives et appui de secrétariat.',
      'Organisation of your administrative tasks and secretarial support.',
    ],
    [
      'office-services',
      'Bureautique',
      'Office services',
      'Saisie, mise en forme et préparation de documents de bureau.',
      'Data entry, formatting and preparation of office documents.',
    ],
    [
      'cleaning-maintenance',
      'Nettoyage général et entretien des bâtiments',
      'General cleaning and building maintenance',
      'Nettoyage et entretien courant de bureaux et de bâtiments.',
      'Routine cleaning and upkeep of offices and buildings.',
    ],
    [
      'guarding-surveillance',
      'Gardiennage et surveillance des biens',
      'Guarding and property surveillance',
      'Activité réglementée : elle ne sera proposée qu’après obtention des autorisations nécessaires.',
      'Regulated activity: it will be offered only once the required authorizations are obtained.',
      'authorization',
    ],
  ],
  '02': [
    [
      'construction-project-management',
      'Gestion et suivi de projets de construction et de rénovation',
      'Construction and renovation project management and supervision',
      'Coordination et suivi de vos projets de construction ou de rénovation.',
      'Coordination and follow-up of your construction or renovation projects.',
    ],
    [
      'property-administration',
      'Gestion, entretien et location de propriétés',
      'Property administration, maintenance and letting',
      'Gestion, entretien et mise en location de biens immobiliers.',
      'Administration, upkeep and letting of real estate.',
    ],
    [
      'real-estate-advisory',
      'Assistance et conseil immobilier et construction',
      'Real estate and construction advisory',
      'Conseil et assistance pour vos décisions immobilières et de construction.',
      'Advice and assistance for your real estate and construction decisions.',
    ],
  ],
  '03': [
    [
      'general-mechanics',
      'Mécanique générale, diagnostic, entretien et maintenance de véhicules',
      'General mechanics, diagnostics, servicing and vehicle maintenance',
      'Diagnostic, entretien et réparation de véhicules.',
      'Diagnostics, servicing and repair of vehicles.',
    ],
    [
      'spare-parts',
      'Fourniture de pièces de rechange, accessoires et consommables',
      'Spare parts, accessories and consumables supply',
      'Approvisionnement en pièces, accessoires et consommables.',
      'Supply of parts, accessories and consumables.',
    ],
    [
      'automotive-assistance',
      'Assistance et maintenance automobile',
      'Automotive assistance and maintenance',
      'Assistance et suivi de maintenance pour votre parc automobile.',
      'Assistance and maintenance follow-up for your vehicles.',
    ],
  ],
  '04': [
    [
      'consulting-studies',
      'Consultance, études et accompagnement',
      'Consulting, studies and support',
      'Études et accompagnement adaptés à votre situation.',
      'Studies and support tailored to your situation.',
    ],
    [
      'subcontracting',
      'Sous-traitance',
      'Subcontracting',
      'Prise en charge de tâches ou de lots confiés par votre organisation.',
      'Handling of tasks or work packages entrusted by your organization.',
    ],
    [
      'business-partnership',
      'Partenariat d’affaires et mise en relation',
      'Business partnership and introductions',
      'Mise en relation avec des partenaires et opportunités d’affaires.',
      'Introductions to business partners and opportunities.',
    ],
    [
      'brokerage',
      'Courtage et commissionnement',
      'Brokerage and commission services',
      'Intermédiation commerciale rémunérée à la commission.',
      'Commercial intermediation paid by commission.',
    ],
  ],
  '05': [
    [
      'general-trading',
      'Commerce général, import-export et distribution',
      'General trading, import-export and distribution',
      'Commerce, import-export et distribution de marchandises.',
      'Trading, import-export and distribution of goods.',
    ],
    [
      'procurement',
      'Approvisionnement et gestion des achats',
      'Procurement and purchasing management',
      'Recherche de fournisseurs et gestion de vos achats.',
      'Sourcing of suppliers and management of your purchases.',
    ],
  ],
  '06': [
    [
      'transport-people-goods',
      'Transport de personnes et de biens',
      'Transport of people and goods',
      'Organisation du transport de personnes et de marchandises.',
      'Organisation of transport for people and goods.',
    ],
    [
      'logistics-warehousing',
      'Logistique, manutention et entreposage',
      'Logistics, handling and warehousing',
      'Logistique, manutention et stockage de vos marchandises.',
      'Logistics, handling and storage of your goods.',
    ],
    [
      'rental',
      'Location de véhicules, matériels et équipements',
      'Vehicle, equipment and materials rental',
      'Location de véhicules, de matériels et d’équipements.',
      'Rental of vehicles, materials and equipment.',
    ],
  ],
  '07': [
    [
      'catering',
      'Service traiteur, restauration et fourniture de repas',
      'Catering and meal supply',
      'Repas et service traiteur pour vos équipes et vos événements.',
      'Meals and catering for your teams and events.',
    ],
    [
      'hospitality-services',
      'Services d’accueil',
      'Hospitality services',
      'Accueil de visiteurs, de délégations et d’invités.',
      'Reception of visitors, delegations and guests.',
    ],
  ],
  '08': [
    [
      'it-maintenance',
      'Maintenance informatique et support technique',
      'IT maintenance and technical support',
      'Maintenance de vos équipements et dépannage informatique.',
      'Maintenance of your equipment and IT troubleshooting.',
    ],
    [
      'custom-digital',
      'Solutions numériques sur mesure',
      'Custom digital solutions',
      'Outils numériques conçus pour répondre à votre besoin.',
      'Digital tools designed around your need.',
    ],
    [
      'it-equipment',
      'Fourniture de matériel informatique',
      'IT equipment supply',
      'Fourniture d’ordinateurs, de périphériques et d’accessoires.',
      'Supply of computers, peripherals and accessories.',
    ],
  ],
  '09': [
    [
      'payroll-assistance',
      'Assistance administrative à la gestion de la paie',
      'Payroll administration assistance',
      'Appui administratif pour préparer et suivre la paie. Assistance uniquement, aucun service financier.',
      'Administrative support to prepare and follow payroll. Assistance only, no financial service.',
    ],
    [
      'payment-coordination',
      'Coordination administrative des règlements de fournisseurs, partenaires et prestataires éloignés',
      'Administrative coordination of payments to remote suppliers, partners and providers',
      'Coordination administrative des paiements que vous décidez et effectuez. LK CNI ne détient ni ne transfère de fonds.',
      'Administrative coordination of payments that you decide and make. LK CNI does not hold or transfer funds.',
    ],
  ],
  '10': [
    [
      'commercial-representation',
      'Représentation commerciale',
      'Commercial representation',
      'Représentation de votre activité auprès de clients et partenaires.',
      'Representation of your business to clients and partners.',
    ],
    [
      'introductions-support',
      'Mise en relation et soutien administratif aux opérations commerciales',
      'Business introductions and administrative support for commercial operations',
      'Mise en relation et appui administratif de vos opérations commerciales.',
      'Introductions and administrative support for your commercial operations.',
    ],
  ],
};

export const services: Service[] = departments.flatMap((department) =>
  (seeds[department.id] ?? []).map(
    ([slug, fr, en, summaryFr, summaryEn, availability = 'available'], index) => ({
      id: `${department.id}-${String(index + 1).padStart(2, '0')}`,
      slug,
      departmentId: department.id,
      name: { fr, en },
      summary: { fr: summaryFr, en: summaryEn },
      availability,
    }),
  ),
);

export function getDepartment(slug: string): Department | undefined {
  return departments.find((d) => d.slug === slug);
}

export function getDepartmentById(id: string): Department | undefined {
  return departments.find((d) => d.id === id);
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function servicesOf(departmentId: string): Service[] {
  return services.filter((s) => s.departmentId === departmentId);
}
