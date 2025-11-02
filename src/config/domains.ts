/**
 * IATE Domain Configuration
 *
 * This file contains the domain filters used for searching IATE terminology.
 * Domains are subject areas/fields in the IATE database.
 *
 * IMPORTANT: Domain filtering via the API may not be supported in the current
 * implementation. The IATE API returns all matching results across domains,
 * and domain codes are included in the response for reference.
 *
 * Domain codes in IATE are UUID-based codes (e.g., '6E3B66B0686D4609AC5A98EA972B6CC9')
 * To find specific domain codes:
 * 1. Search for terms in your desired domain on https://iate.europa.eu/
 * 2. Inspect the API response to find the domain code
 * 3. Add the UUID code to ACTIVE_DOMAINS below
 *
 * Note: Since domain codes are UUIDs and not well-documented, we currently
 * search all domains and display domain information in results.
 */

export interface Domain {
  code: string;
  name: string;
  description: string;
}

/**
 * Known domain codes (to be populated as they are discovered)
 * Example domains from IATE responses:
 * - '6E3B66B0686D4609AC5A98EA972B6CC9': Unknown (found in engineering terms)
 * - 'F72A80C80D9C40C8837E921849E4F776': Unknown (found in engineering terms)
 */
export const KNOWN_DOMAINS: Domain[] = [
  // Add discovered domain codes here
  // {
  //   code: 'UUID-CODE-HERE',
  //   name: 'Domain Name',
  //   description: 'Domain Description',
  // },
];

/**
 * ACTIVE DOMAINS - Modify this array to filter by specific domains
 *
 * Currently empty: searches all domains (recommended until specific codes are found)
 * To filter by specific domains, add UUID codes to this array:
 * Example: ['6E3B66B0686D4609AC5A98EA972B6CC9']
 *
 * Note: Domain filtering via API may not be supported. If filtering is needed,
 * implement client-side filtering based on the domains returned in results.
 */
export const ACTIVE_DOMAINS: string[] = [];

/**
 * Get active domain names for display
 */
export function getActiveDomainNames(): string {
  if (ACTIVE_DOMAINS.length === 0) {
    return 'All domains';
  }

  return ACTIVE_DOMAINS.map((code) => {
    const domain = KNOWN_DOMAINS.find((d) => d.code === code);
    return domain ? domain.name : code.substring(0, 8) + '...';
  }).join(', ');
}
