<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string
    categories: string[]
    disabled?: boolean
  }>(),
  { disabled: false }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="category-filter">
    <label class="category-filter__label" for="category-select">Categoria</label>
    <select
      id="category-select"
      class="category-filter__select"
      :value="modelValue"
      :disabled="disabled"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option value="">Todas</option>
      <option v-for="cat in categories" :key="cat" :value="cat">
        {{ cat }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.category-filter__label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.375rem;
}

.category-filter__select {
  width: 100%;
  min-width: 140px;
  padding: 0.5rem 0.75rem;
  font-size: 0.9375rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}

.category-filter__select:focus {
  outline: none;
  border-color: #2563eb;
}

.category-filter__select:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
