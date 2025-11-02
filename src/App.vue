<template>
  <div class="min-h-screen bg-background">
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <!-- Header -->
      <header class="mb-8">
        <div class="flex items-start justify-between gap-4 mb-4">
          <div class="flex-1">
            <h1 class="text-3xl font-bold text-foreground mb-2">
              {{ $t('app.title') }}
            </h1>
            <p class="text-muted-foreground">
              {{ $t('app.description') }}
            </p>
          </div>
          <LocaleSwitcher />
        </div>
        <Badge variant="outline" class="mt-2">
          {{ $t('app.domains') }}: {{ activeDomains }}
        </Badge>
      </header>

      <!-- Main Content -->
      <main class="space-y-6">
        <!-- Language Toggle -->
        <LanguageToggle v-model="sourceLanguage" />

        <!-- Search Input -->
        <SearchInput
          v-model="searchQuery"
          :loading="loading"
          :placeholder="sourceLanguage === 'lt' ? $t('search.placeholderLT') : $t('search.placeholderEN')"
          :label="$t('search.label')"
          @search="handleSearch"
        />

        <!-- Results -->
        <ResultsList
          :results="results"
          :loading="loading"
          :error="error"
          :has-searched="hasSearched"
          :source-language="sourceLanguage"
          :search-query="searchQuery"
          @suggestion-click="handleSuggestionClick"
        />
      </main>

      <!-- Footer -->
      <footer class="mt-12 pt-6 border-t border-border text-center text-sm text-muted-foreground space-y-4">
        <!-- Data Source -->
        <div>
          <p>
            {{ $t('footer.dataFrom') }}
            <a
              href="https://iate.europa.eu"
              target="_blank"
              rel="noopener noreferrer"
              class="underline hover:text-foreground transition-colors"
            >
              {{ $t('footer.iate') }}
            </a>
          </p>
          <p class="mt-1">{{ $t('footer.iateDescription') }}</p>
        </div>

        <!-- Author & Purpose -->
        <div class="flex flex-col md:flex-row gap-4 justify-center items-center text-xs">
          <div class="flex items-center gap-2">
            <span class="font-medium">{{ $t('footer.author') }}:</span>
            <span>{{ $t('footer.authorName') }}</span>
          </div>
          <span class="hidden md:inline">•</span>
          <div class="flex items-center gap-2">
            <span class="font-medium">{{ $t('footer.purpose') }}:</span>
            <span>{{ $t('footer.purposeText') }}</span>
          </div>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import LanguageToggle from './components/LanguageToggle.vue';
import SearchInput from './components/SearchInput.vue';
import ResultsList from './components/ResultsList.vue';
import LocaleSwitcher from './components/LocaleSwitcher.vue';
import { Badge } from './components/ui/badge';
import { iateApi, type LanguageCode, type TranslationResult } from './services/iateApi';
import { getActiveDomainNamesLocalized } from './config/domains';

// i18n
const { locale } = useI18n();

// State
const sourceLanguage = ref<LanguageCode>('lt');
const searchQuery = ref('');
const results = ref<TranslationResult[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const hasSearched = ref(false);

// Computed
const targetLanguage = computed<LanguageCode>(() =>
  sourceLanguage.value === 'lt' ? 'en' : 'lt'
);
const activeDomains = computed(() => getActiveDomainNamesLocalized(locale.value as 'en' | 'lt'));

// Methods
const handleSearch = async () => {
  if (!searchQuery.value.trim()) return;

  loading.value = true;
  error.value = null;
  results.value = [];
  hasSearched.value = true;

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

const handleSuggestionClick = (suggestion: string) => {
  searchQuery.value = suggestion;
  handleSearch();
};
</script>
