import axios, { AxiosError } from 'axios';
import { ACTIVE_DOMAINS } from '@/config/domains';

/**
 * IATE API Service
 *
 * This service handles communication with the IATE (InterActive Terminology for Europe) API.
 * IATE is the EU's multilingual terminology database.
 *
 * API Documentation: https://iate.europa.eu/
 * Official API Docs: https://iate.europa.eu/em-api (requires login)
 * For API credentials: contact iate@cdt.europa.eu
 */

// Base URL for IATE API
const API_BASE_URL = 'https://iate.europa.eu/em-api';

// Language codes
export type LanguageCode = 'lt' | 'en';

// API Response Types (based on actual API response)
interface TermEntry {
  meta: {
    href: string;
  };
  type: number;
  term_value: string;
  metadata: {
    display_order: number;
  };
}

interface LanguageEntry {
  meta: {
    href: string;
  };
  definition?: string;
  term_entries: TermEntry[];
}

interface Domain {
  code: string;
  note?: string;
}

interface IATEEntry {
  meta: {
    href: string;
  };
  id: number;
  domains: Domain[];
  language: {
    [key: string]: LanguageEntry;
  };
}

interface IATESearchResponse {
  meta: {
    href: string;
  };
  items?: IATEEntry[]; // Optional: may be undefined when size is 0
  offset: number;
  limit: number;
  size: number;
  next?: {
    href: string;
  };
}

/**
 * Request body interface based on official IATE API documentation
 * Reference: POST /entries/_search
 */
interface SearchRequestBody {
  /** The string to search for */
  query: string;
  /** The source language code (e.g., 'en', 'lt') */
  source: string;
  /** Array of target language codes */
  targets: string[];
  /** The query operator (18 is standard search) */
  query_operator: number;
  /** Filter by domain codes (UUID strings) */
  filter_by_domains?: string[];
  /** Apply domain cascading when filtering by domains */
  cascade_domains?: boolean;
  /** Fields in which to perform the search (see Catalogue/Searchable Fields) */
  search_in_fields?: number[];
  /** Term types to search in (see Catalogue/Term Types) */
  search_in_term_types?: number[];
  /** Filter by collections (see Catalogue/Collections) */
  filter_by_entry_collection?: string[];
  /** Filter by institution owner (see Catalogue/Institutions) */
  filter_by_entry_institution_owner?: string[];
  /** Filter by primarity value (see Catalogue/Primarities) */
  filter_by_entry_primarity?: number[];
  /** Filter by source term reliability (see Catalogue/Reliabilities) */
  filter_by_source_term_reliability?: number[];
  /** Filter by target term reliability (see Catalogue/Reliabilities) */
  filter_by_target_term_reliability?: number[];
}

export interface SearchParams {
  query: string;
  sourceLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  domains?: string[];
}

export interface TranslationResult {
  id: number;
  sourceTerm: string;
  targetTerm: string;
  sourceLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  definition?: string;
  domains?: string[];
  displayOrder: number;
}

/**
 * IATE API Client
 */
class IATEApiService {
  private axiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      timeout: 15000,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor for authentication when credentials are available
    this.axiosInstance.interceptors.request.use((config) => {
      // Add Bearer token authentication if available
      // Authorization: Bearer AccessToken
      const token = localStorage.getItem('iate_access_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  /**
   * Search for translations in IATE
   *
   * @param params Search parameters including query, languages, and domains
   * @returns Array of translation results
   */
  async searchTranslations(params: SearchParams): Promise<TranslationResult[]> {
    try {
      const { query, sourceLanguage, targetLanguage, domains = ACTIVE_DOMAINS } = params;

      // Build request body according to official API documentation
      const requestBody: SearchRequestBody = {
        query: query,
        source: sourceLanguage,
        targets: [targetLanguage],
        query_operator: 18, // Standard search operator
      };

      // Add domain filters if available (using correct field name from API docs)
      if (domains && domains.length > 0) {
        requestBody.filter_by_domains = domains;
        requestBody.cascade_domains = false; // Set to true if you want domain cascading
      }

      // Build query parameters
      // expand=true: expand the results
      // fields_set_name=minimal: return minimal fields (ID, domains, definition, term, type, evaluation, order)
      const queryParams = new URLSearchParams({
        expand: 'true',
        limit: '50',
        offset: '0',
        fields_set_name: 'minimal',
      });

      // Make API request (POST to _search endpoint)
      const response = await this.axiosInstance.post<IATESearchResponse>(
        `/entries/_search?${queryParams.toString()}`,
        requestBody
      );

      // Transform API response to our application format
      return this.transformResponse(response.data, sourceLanguage, targetLanguage);
    } catch (error) {
      // For all errors, throw with appropriate message
      return this.handleError(error);
    }
  }

  /**
   * Transform IATE API response to application format
   */
  private transformResponse(
    data: IATESearchResponse,
    sourceLanguage: LanguageCode,
    targetLanguage: LanguageCode
  ): TranslationResult[] {
    // Handle empty results: when size is 0, items may be undefined or empty array
    if (data.size === 0 || !data.items || data.items.length === 0) {
      return [];
    }

    const results: TranslationResult[] = [];

    for (const entry of data.items) {
      const sourceEntry = entry.language[sourceLanguage];
      const targetEntry = entry.language[targetLanguage];

      // Skip if either language is not available
      if (!sourceEntry || !targetEntry) {
        continue;
      }

      // Get domain codes
      const domainCodes = entry.domains.map((d) => d.code);

      // Create results for all term combinations
      for (const sourceTerm of sourceEntry.term_entries) {
        for (const targetTerm of targetEntry.term_entries) {
          results.push({
            id: entry.id,
            sourceTerm: sourceTerm.term_value,
            targetTerm: targetTerm.term_value,
            sourceLanguage,
            targetLanguage,
            // Use target language definition if available, fallback to source
            definition: targetEntry.definition || sourceEntry.definition,
            domains: domainCodes,
            displayOrder: targetTerm.metadata.display_order,
          });
        }
      }
    }

    // Sort by display order
    return results.sort((a, b) => a.displayOrder - b.displayOrder);
  }

  /**
   * Handle API errors
   */
  private handleError(error: unknown): never {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;

      if (axiosError.response) {
        // Server responded with error status
        const status = axiosError.response.status;
        if (status === 400) {
          throw new Error('Invalid search criteria. Please check your search term.');
        } else if (status === 429) {
          throw new Error('Too many requests. Please try again later.');
        } else if (status === 500) {
          throw new Error('IATE API backend error. Please try again later.');
        } else {
          throw new Error(
            `IATE API Error: ${status} - ${axiosError.response.statusText}`
          );
        }
      } else if (axiosError.request) {
        // Request made but no response
        throw new Error(
          'Network error: Unable to reach IATE API. Please check your connection.'
        );
      }
    }

    // Generic error
    throw new Error('An unexpected error occurred while searching IATE.');
  }
}

// Export singleton instance
export const iateApi = new IATEApiService();
