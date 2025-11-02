<template>
  <div class="min-h-screen bg-background">
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <!-- Header -->
      <header class="mb-8">
        <h1 class="text-3xl font-bold text-foreground mb-2">
          IATE Biology Terminology
        </h1>
        <p class="text-muted-foreground">
          Search for biology terms in Lithuanian and English from the EU's IATE terminology
          database
        </p>
        <Badge variant="outline" class="mt-2">
          Domains: {{ activeDomains }}
        </Badge>
      </header>

      <!-- Main Content -->
      <main class="space-y-6">
        <!-- Language Toggle -->
        <div class="flex justify-center">
          <LanguageToggle v-model="sourceLanguage" />
        </div>

        <!-- Search Input -->
        <SearchInput
          v-model="searchQuery"
          :loading="loading"
          :placeholder="`Enter a ${sourceLanguage === 'lt' ? 'Lithuanian' : 'English'} term...`"
          :label="`Search ${sourceLanguage === 'lt' ? 'Lithuanian' : 'English'} term`"
          @search="handleSearch"
        />

        <!-- Results -->
        <ResultsList
          :results="results"
          :loading="loading"
          :error="error"
          :empty-message="
            searchQuery
              ? 'No translations found for this term.'
              : 'Enter a term above to search for translations.'
          "
        />
      </main>

      <!-- Footer -->
      <footer class="mt-12 pt-6 border-t border-border text-center text-sm text-muted-foreground">
        <p>
          Data from
          <a
            href="https://iate.europa.eu"
            target="_blank"
            rel="noopener noreferrer"
            class="underline hover:text-foreground transition-colors"
          >
            IATE (InterActive Terminology for Europe)
          </a>
        </p>
        <p class="mt-1">EU's multilingual terminology database</p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import LanguageToggle from './components/LanguageToggle.vue';
import SearchInput from './components/SearchInput.vue';
import ResultsList from './components/ResultsList.vue';
import { Badge } from './components/ui/badge';
import { iateApi, type LanguageCode, type TranslationResult } from './services/iateApi';
import { getActiveDomainNames } from './config/domains';

// State
const sourceLanguage = ref<LanguageCode>('lt');
const searchQuery = ref('');
const results = ref<TranslationResult[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

// Computed
const targetLanguage = computed<LanguageCode>(() =>
  sourceLanguage.value === 'lt' ? 'en' : 'lt'
);
const activeDomains = computed(() => getActiveDomainNames());

// Methods
const handleSearch = async () => {
  if (!searchQuery.value.trim()) return;

  loading.value = true;
  error.value = null;
  results.value = [];

  try {
    const searchResults = await iateApi.searchTranslations({
      query: searchQuery.value.trim(),
      sourceLanguage: sourceLanguage.value,
      targetLanguage: targetLanguage.value,
    });

    results.value = searchResults;
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An error occurred while searching.';
    console.error('Search error:', err);
  } finally {
    loading.value = false;
  }
};
</script>
