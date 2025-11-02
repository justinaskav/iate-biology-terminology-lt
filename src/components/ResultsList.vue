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
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>{{ error }}</AlertDescription>
    </Alert>

    <!-- Empty State -->
    <Card v-else-if="results.length === 0 && !loading">
      <CardContent class="pt-6 text-center">
        <p class="text-muted-foreground">
          {{ emptyMessage }}
        </p>
      </CardContent>
    </Card>

    <!-- Results -->
    <div v-else class="space-y-3">
      <ResultCard v-for="(result, index) in results" :key="index" :result="result" />
    </div>
  </div>
</template>

<script setup lang="ts">
import ResultCard from './ResultCard.vue';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { TranslationResult } from '@/services/iateApi';

interface Props {
  results: TranslationResult[];
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
}

withDefaults(defineProps<Props>(), {
  loading: false,
  error: null,
  emptyMessage: 'No results found. Try searching for a term.',
});
</script>
