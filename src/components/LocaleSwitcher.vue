<template>
  <Button
    variant="outline"
    size="sm"
    @click="toggleLocale"
    class="gap-2"
  >
    <span class="text-sm">{{ currentLocaleName }}</span>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  </Button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Button } from '@/components/ui/button';
import { setLocale } from '@/i18n';

const { locale } = useI18n();

const currentLocaleName = computed(() => {
  return locale.value === 'lt' ? 'LT' : 'EN';
});

const toggleLocale = () => {
  const newLocale = locale.value === 'lt' ? 'en' : 'lt';
  setLocale(newLocale as 'en' | 'lt');
};
</script>
