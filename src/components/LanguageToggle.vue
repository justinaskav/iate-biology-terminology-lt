<template>
  <div class="flex items-center gap-3">
    <span
      class="text-sm font-medium transition-colors"
      :class="sourceLanguage === 'lt' ? 'text-foreground' : 'text-muted-foreground'"
    >
      LT
    </span>
    <Switch
      :checked="sourceLanguage === 'en'"
      @update:checked="toggleLanguage"
      aria-label="Toggle translation direction"
    />
    <span
      class="text-sm font-medium transition-colors"
      :class="sourceLanguage === 'en' ? 'text-foreground' : 'text-muted-foreground'"
    >
      EN
    </span>
  </div>
  <p class="text-xs text-muted-foreground mt-1">
    {{ sourceLanguage === 'lt' ? 'Lithuanian → English' : 'English → Lithuanian' }}
  </p>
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

const toggleLanguage = () => {
  const newLanguage: LanguageCode = sourceLanguage.value === 'lt' ? 'en' : 'lt';
  emit('update:modelValue', newLanguage);
};
</script>
