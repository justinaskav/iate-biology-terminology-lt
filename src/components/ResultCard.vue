<template>
  <Card>
    <CardHeader>
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1">
          <CardTitle class="text-lg">{{ result.targetTerm }}</CardTitle>
          <CardDescription class="mt-1">{{ result.sourceTerm }}</CardDescription>
        </div>
        <a
          :href="iateLink"
          target="_blank"
          rel="noopener noreferrer"
          class="text-sm text-primary hover:underline flex items-center gap-1 shrink-0"
        >
          {{ $t('results.viewOnIATE') }}
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </a>
      </div>
    </CardHeader>
    <CardContent class="space-y-3">
      <div v-if="result.definition" class="text-sm">
        <p class="font-medium text-muted-foreground mb-1">{{ $t('results.definition') }}</p>
        <div class="text-foreground" v-html="sanitizedDefinition"></div>
      </div>

      <div v-if="result.domains && result.domains.length > 0" class="flex items-center gap-2">
        <HoverCard>
          <HoverCardTrigger>
            <button class="text-muted-foreground hover:text-foreground transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 16v-4"></path>
                <path d="M12 8h.01"></path>
              </svg>
            </button>
          </HoverCardTrigger>
          <HoverCardContent class="w-80">
            <div class="space-y-2">
              <h4 class="text-sm font-semibold">{{ $t('app.domains') }}</h4>
              <p class="text-sm text-muted-foreground">
                {{ domainNames.join(', ') }}
              </p>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
// import { useI18n } from 'vue-i18n';
import DOMPurify from 'dompurify';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import type { TranslationResult } from '@/services/iateApi';
import { BIOLOGY_DOMAINS } from '@/config/domains';

interface Props {
  result: TranslationResult;
}

const props = defineProps<Props>();
// const { t } = useI18n();

// Generate IATE link based on source/target languages
const iateLink = computed(() => {
  const { id, sourceLanguage, targetLanguage } = props.result;
  return `https://iate.europa.eu/entry/result/${id}/la-${sourceLanguage}-mul-${targetLanguage}`;
});

// Sanitize HTML in definitions
const sanitizedDefinition = computed(() => {
  if (!props.result.definition) return '';
  return DOMPurify.sanitize(props.result.definition, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br', 'ul', 'ol', 'li'],
    ALLOWED_ATTR: []
  });
});

// Get human-readable domain names from codes
const domainNames = computed(() => {
  if (!props.result.domains) return [];
  return props.result.domains
    .map(code => {
      const domain = BIOLOGY_DOMAINS.find(d => d.code === code);
      return domain ? domain.name : code;
    })
    .filter(Boolean);
});
</script>
