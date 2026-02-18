<script setup lang="ts">
import { useRouter } from 'vue-router'
import Grid from '@/components/Product/Grid.vue'
import Filter from '@/components/Product/Filter.vue'
import { useProducts } from '@/composables/useProducts'
import { useCartStore } from '@/stores/cart'
import type { ProductCardProps } from '@/components/Product/Card.vue'

const router = useRouter()
const { products, categories, loading, error, filterState } = useProducts()
const cartStore = useCartStore()

function onAddToCart(product: { id: number; title: string; price: number; image: string }) {
  cartStore.addItem(product)
}

function onVerDetalhes(product: ProductCardProps) {
  router.push({ name: 'product', params: { id: String(product.id) } })
}
</script>

<template>
  <div class="product-list">
    <Filter v-model="filterState" :categories="categories" :disabled="loading" />
    <p v-if="error" class="status status--error">{{ error.message }}</p>
    <template v-else>
      <Grid
        :products="products"
        :loading="loading"
        @add-to-cart="onAddToCart"
        @ver-detalhes="onVerDetalhes"
      />
    </template>
  </div>
</template>

<style scoped>
.status {
  margin: 1rem 0;
  color: #6b7280;
}

.status--error {
  color: #dc2626;
}
</style>
