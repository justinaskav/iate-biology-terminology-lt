<template>
  <div class="w-full space-y-2">
    <div class="flex gap-2">
      <Input
        id="search-input"
        v-model="searchQuery"
        :placeholder="placeholder"
        :disabled="loading"
        class="flex-1"
        @keyup.enter="handleSearch"
      />
      <Button @click="handleSearch" :disabled="!searchQuery.trim() || loading">
        <span v-if="!loading">{{ $t('search.button') }}</span>
        <span v-else>{{ $t('search.searching') }}</span>
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface Props {
  modelValue: string;
  loading?: boolean;
  placeholder?: string;
  label?: string;
}

interface Emits {
  (e: 'update:modelValue', value: string): void;
  (e: 'search'): void;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  placeholder: '',
  label: '',
});

const emit = defineEmits<Emits>();

const searchQuery = ref(props.modelValue);

watch(
  () => props.modelValue,
  (newValue) => {
    searchQuery.value = newValue;
  }
);

watch(searchQuery, (newValue) => {
  emit('update:modelValue', newValue);
});

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    emit('search');
  }
};
</script>
