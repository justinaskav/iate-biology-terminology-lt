<template>
  <div class="space-y-4">
    <!-- Loading State -->
    <div v-if="loading" class="space-y-3">
      <Card v-for="i in 3" :key="i">
        <CardHeader>
          <Skeleton class="h-6 w-3/4" />
          <Skeleton class="h-4 w-1/2 mt-2" />
        </CardHeader>
        <CardContent>
          <Skeleton class="h-4 w-full" />
          <Skeleton class="h-4 w-5/6 mt-2" />
        </CardContent>
      </Card>
    </div>

    <!-- Error State -->
    <Alert v-else-if="error" variant="destructive">
      <AlertTitle>{{ $t('results.error', 'Error') }}</AlertTitle>
      <AlertDescription>{{ error }}</AlertDescription>
    </Alert>

    <!-- Empty State -->
    <Card v-else-if="results.length === 0 && !loading">
      <CardContent class="pt-6 text-center space-y-4">
        <p class="text-muted-foreground">
          {{ hasSearched ? $t('results.empty') : $t('results.emptyInitial') }}
        </p>
        <!-- Suggested Searches -->
        <div v-if="!hasSearched" class="space-y-3">
          <p class="text-sm font-medium text-foreground">
            {{ $t('results.suggestedSearches') }}
          </p>
          <div class="flex flex-wrap justify-center gap-2">
            <Badge
              v-for="(suggestion, index) in suggestions"
              :key="index"
              variant="outline"
              class="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors px-3 py-1.5"
              @click="$emit('suggestionClick', suggestion)"
            >
              {{ suggestion }}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Results -->
    <div v-else class="space-y-3">
      <!-- Search Term Display -->
      <div v-if="hasSearched && searchQuery" class="text-sm text-muted-foreground mb-4">
        <span class="font-medium">{{ $t('results.searchedFor') }}</span>
        <span class="ml-2 text-foreground font-semibold">{{ searchQuery }}</span>
      </div>

      <ResultCard v-for="(result, index) in results" :key="index" :result="result" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
// import { useI18n } from 'vue-i18n';
import ResultCard from './ResultCard.vue';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import type { TranslationResult, LanguageCode } from '@/services/iateApi';

// Import translation files directly to access suggestion arrays
import enMessages from '@/i18n/locales/en.json';
import ltMessages from '@/i18n/locales/lt.json';

interface Props {
  results: TranslationResult[];
  loading?: boolean;
  error?: string | null;
  hasSearched?: boolean;
  sourceLanguage?: LanguageCode;
  searchQuery?: string;
}

interface Emits {
  (e: 'suggestionClick', suggestion: string): void;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  error: null,
  hasSearched: false,
  sourceLanguage: 'lt',
  searchQuery: '',
});

defineEmits<Emits>();

// const { t } = useI18n();

// Get suggestions based on search source language (not UI language)
const suggestions = computed(() => {
  // Use source language to determine which suggestions to show
  const messages = props.sourceLanguage === 'lt' ? ltMessages : enMessages;
  const suggestionsList = messages.results.suggestions;
  return Array.isArray(suggestionsList) ? suggestionsList : [];
});
</script>
