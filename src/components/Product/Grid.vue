<script setup lang="ts">
import Card from './Card.vue'
import CardSkeleton from './CardSkeleton.vue'
import type { ProductCardProps } from './Card.vue'

withDefaults(
  defineProps<{
    products: ProductCardProps[]
    loading?: boolean
    skeletonCount?: number
  }>(),
  { loading: false, skeletonCount: 8 }
)

const emit = defineEmits<{
  'add-to-cart': [product: { id: number; title: string; price: number; image: string }]
  'ver-detalhes': [product: ProductCardProps]
}>()
</script>

<template>
  <div class="product-grid">
      <template v-if="loading">
        <CardSkeleton v-for="n in skeletonCount" :key="n" />
      </template>
      <template v-else>
        <Card
          v-for="product in products"
          :key="product.id"
          :id="product.id"
          :title="product.title"
          :price="product.price"
          :description="product.description"
          :category="product.category"
          :image="product.image"
          :rating="product.rating"
          @add-to-cart="emit('add-to-cart', $event)"
          @ver-detalhes="emit('ver-detalhes', $event)"
        />
      </template>
  </div>
</template>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}
</style>
