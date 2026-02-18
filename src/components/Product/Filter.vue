<script setup lang="ts">
import { ref, watch } from 'vue'
import Search from './Filter/Search.vue'
import CategoryFilter from './Filter/CategoryFilter.vue'
import SortPrice from './Filter/SortPrice.vue'
import SortRating from './Filter/SortRating.vue'
import type { SortOrder } from './Filter/SortPrice.vue'

export interface ProductFilterState {
  search: string
  category: string
  sortPrice: SortOrder
  sortRating: SortOrder
}

const props = withDefaults(
  defineProps<{
    modelValue?: Partial<ProductFilterState>
    categories?: string[]
    disabled?: boolean
  }>(),
  {
    modelValue: () => ({}),
    categories: () => [],
    disabled: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: ProductFilterState]
}>()

const search = ref(props.modelValue.search ?? '')
const category = ref(props.modelValue.category ?? '')
const sortPrice = ref<SortOrder>(props.modelValue.sortPrice ?? '')
const sortRating = ref<SortOrder>(props.modelValue.sortRating ?? '')

function emitState() {
  emit('update:modelValue', {
    search: search.value,
    category: category.value,
    sortPrice: sortPrice.value,
    sortRating: sortRating.value
  })
}

watch([search, category, sortPrice, sortRating], emitState)
</script>

<template>
  <div class="product-filter">
    <Search v-model="search" :disabled="disabled" />
    <CategoryFilter v-model="category" :categories="categories" :disabled="disabled" />
    <SortPrice v-model="sortPrice" :disabled="disabled" />
    <SortRating v-model="sortRating" :disabled="disabled" />
  </div>
</template>

<style scoped>
.product-filter {
  display: grid;
  grid-template-columns: 1fr auto auto auto;
  gap: 1rem;
  align-items: end;
  margin-bottom: 1.5rem;
}

@media (max-width: 768px) {
  .product-filter {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .product-filter {
    grid-template-columns: 1fr;
  }
}
</style>
