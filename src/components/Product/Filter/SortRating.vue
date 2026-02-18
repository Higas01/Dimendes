<script setup lang="ts">
export type SortOrder = 'asc' | 'desc' | ''

withDefaults(
  defineProps<{
    modelValue: SortOrder
    disabled?: boolean
  }>(),
  { disabled: false }
)

const emit = defineEmits<{
  'update:modelValue': [value: SortOrder]
}>()
</script>

<template>
  <div class="sort-rating">
    <label class="sort-rating__label" for="sort-rating-select">Ordenar por avaliação</label>
    <select
      id="sort-rating-select"
      class="sort-rating__select"
      :value="modelValue"
      :disabled="disabled"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value as SortOrder)"
    >
      <option value="">—</option>
      <option value="asc">Menor avaliação</option>
      <option value="desc">Maior avaliação</option>
    </select>
  </div>
</template>

<style scoped>
.sort-rating__label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.375rem;
}

.sort-rating__select {
  width: 100%;
  min-width: 140px;
  padding: 0.5rem 0.75rem;
  font-size: 0.9375rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}

.sort-rating__select:focus {
  outline: none;
  border-color: #2563eb;
}

.sort-rating__select:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
