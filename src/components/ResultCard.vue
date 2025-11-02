<template>
  <Card>
    <CardHeader>
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1">
          <CardTitle class="text-lg">{{ result.targetTerm }}</CardTitle>
          <CardDescription class="mt-1">{{ result.sourceTerm }}</CardDescription>
        </div>
      </div>
    </CardHeader>
    <CardContent class="space-y-3">
      <div v-if="result.definition" class="text-sm">
        <p class="font-medium text-muted-foreground mb-1">Definition:</p>
        <p class="text-foreground">{{ result.definition }}</p>
      </div>

      <div v-if="result.domains && result.domains.length > 0" class="flex flex-wrap gap-2">
        <Badge variant="outline" class="text-xs">
          {{ result.domains.length }} domain{{ result.domains.length > 1 ? 's' : '' }}
        </Badge>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { TranslationResult } from '@/services/iateApi';

interface Props {
  result: TranslationResult;
}

defineProps<Props>();
</script>
