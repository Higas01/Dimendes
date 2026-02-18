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
  <div class="sort-price">
    <label class="sort-price__label" for="sort-price-select">Ordenar por preço</label>
    <select
      id="sort-price-select"
      class="sort-price__select"
      :value="modelValue"
      :disabled="disabled"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value as SortOrder)"
    >
      <option value="">—</option>
      <option value="asc">Menor preço</option>
      <option value="desc">Maior preço</option>
    </select>
  </div>
</template>

<style scoped>
.sort-price__label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.375rem;
}

.sort-price__select {
  width: 100%;
  min-width: 140px;
  padding: 0.5rem 0.75rem;
  font-size: 0.9375rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}

.sort-price__select:focus {
  outline: none;
  border-color: #2563eb;
}

.sort-price__select:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
