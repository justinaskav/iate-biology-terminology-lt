<template>
  <div class="flex flex-col gap-2">
    <label class="text-sm font-medium text-foreground">
      {{ $t('search.label') }}
    </label>
    <div class="flex items-center gap-4">
      <span
        class="text-sm font-medium transition-colors"
        :class="sourceLanguage === 'lt' ? 'text-foreground' : 'text-muted-foreground'"
      >
        LT
      </span>
      <Switch
        :model-value="sourceLanguage === 'en'"
        @update:model-value="toggleLanguage"
        aria-label="Toggle translation direction"
      />
      <span
        class="text-sm font-medium transition-colors"
        :class="sourceLanguage === 'en' ? 'text-foreground' : 'text-muted-foreground'"
      >
        EN
      </span>
    </div>
    <p class="text-xs text-muted-foreground">
      {{ sourceLanguage === 'lt' ? $t('search.direction.ltToEn') : $t('search.direction.enToLt') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Switch } from '@/components/ui/switch';
import type { LanguageCode } from '@/services/iateApi';

interface Props {
  modelValue: LanguageCode;
}

interface Emits {
  (e: 'update:modelValue', value: LanguageCode): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const sourceLanguage = computed(() => props.modelValue);

const toggleLanguage = (checked: boolean) => {
  const newLanguage: LanguageCode = checked ? 'en' : 'lt';
  emit('update:modelValue', newLanguage);
};
</script>
