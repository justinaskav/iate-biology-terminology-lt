/**
 * IATE Domain Configuration
 *
 * This file contains the domain filters used for searching IATE terminology.
 * Domains are subject areas/fields in the IATE database.
 *
 * Domain codes in IATE are UUID-based identifiers.
 * These codes were discovered from the IATE API domains tree endpoint.
 *
 * To modify which domains are searched:
 * 1. Update the ACTIVE_DOMAINS array below with desired domain codes
 * 2. Domain codes can be found at: https://iate.europa.eu/em-api/domains/_tree
 */

export interface Domain {
  code: string;
  name: string;
  description: string;
  eurovocCode: string;
}

/**
 * Biology and Life Sciences domain codes
 * Discovered from IATE API /domains/_tree endpoint
 */
export const BIOLOGY_DOMAINS: Domain[] = [
  {
    code: 'F3D8E3989EA34CE7A5142DF32EE39E8A',
    eurovocCode: '3941',
    name: 'Life Sciences',
    description: 'Life sciences, natural sciences, biology, medicine',
  },
  {
    code: '4EF2832B46284E4398B3256555164FC4',
    eurovocCode: '4921',
    name: 'Biology',
    description: 'Biology, microbiology, bacteriology, embryology',
  },
  {
    code: '45F56C0C994144C688D5F5464FD9D552',
    eurovocCode: '3606',
    name: 'Natural and Applied Sciences',
    description: 'Natural and applied sciences (parent domain)',
  },
];

/**
 * Additional relevant domains (can be added to ACTIVE_DOMAINS)
 */
export const RELATED_DOMAINS: Domain[] = [
  {
    code: '6E3B66B0686D4609AC5A98EA972B6CC9',
    eurovocCode: '3952',
    name: 'Earth Sciences',
    description: 'Earth sciences, geography, geology',
  },
  {
    code: 'BC98D12D7E8A4BFD989348B769C28D71',
    eurovocCode: '685',
    name: 'Agronomy',
    description: 'Agronomy and agricultural sciences',
  },
];

/**
 * ACTIVE DOMAINS - Modify this array to change which domains are searched
 *
 * Currently configured for: Life Sciences and Biology
 *
 * To search all domains, set to empty array: []
 * To add more domains, add their UUID codes from BIOLOGY_DOMAINS or RELATED_DOMAINS
 */
export const ACTIVE_DOMAINS: string[] = [
  'F3D8E3989EA34CE7A5142DF32EE39E8A', // Life Sciences
  '4EF2832B46284E4398B3256555164FC4', // Biology
];

/**
 * Get active domain names for display
 */
export function getActiveDomainNames(): string {
  if (ACTIVE_DOMAINS.length === 0) {
    return 'All domains';
  }

  const allDomains = [...BIOLOGY_DOMAINS, ...RELATED_DOMAINS];

  return ACTIVE_DOMAINS.map((code) => {
    const domain = allDomains.find((d) => d.code === code);
    return domain ? domain.name : code.substring(0, 8) + '...';
  }).join(', ');
}

/**
 * Get active domain names for display (localized)
 */
export function getActiveDomainNamesLocalized(locale: 'en' | 'lt'): string {
  if (ACTIVE_DOMAINS.length === 0) {
    return locale === 'lt' ? 'Visos sritys' : 'All domains';
  }

  const allDomains = [...BIOLOGY_DOMAINS, ...RELATED_DOMAINS];

  const domainNames = ACTIVE_DOMAINS.map((code) => {
    const domain = allDomains.find((d) => d.code === code);
    if (!domain) return code.substring(0, 8) + '...';

    // Translate domain names
    if (locale === 'lt') {
      const translations: Record<string, string> = {
        'Life Sciences': 'Gyvybės mokslai',
        'Biology': 'Biologija',
        'Natural and Applied Sciences': 'Gamtos ir taikomieji mokslai',
        'Earth Sciences': 'Žemės mokslai',
        'Agronomy': 'Agronomija',
      };
      return translations[domain.name] || domain.name;
    }

    return domain.name;
  }).join(', ');

  return domainNames;
}
