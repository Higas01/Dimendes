<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ProductService } from '@/services/ProductService'
import type { Product } from '@/services/ProductService'
import { useCartStore } from '@/stores/cart'
import Button from '@/components/Button.vue'

const route = useRoute()
const router = useRouter()
const product = ref<Product | null>(null)
const loading = ref(true)
const error = ref(false)

const cartStore = useCartStore()

const productId = computed(() => {
  const id = route.params.id
  const n = typeof id === 'string' ? parseInt(id, 10) : Number(id)
  return Number.isFinite(n) ? n : 0
})

async function fetchProduct() {
  if (!productId.value) {
    error.value = true
    loading.value = false
    return
  }
  loading.value = true
  error.value = false
  product.value = null
  try {
    const data = await ProductService.getById(productId.value)
    product.value = data
    if (!data) error.value = true
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}

function fullStars(rate: number) {
  return Math.floor(rate)
}
function hasHalfStar(rate: number) {
  return rate % 1 >= 0.5
}

function goBack() {
  router.push({ name: 'home' })
}

function addToCart() {
  if (!product.value) return
  cartStore.addItem({
    id: product.value.id,
    title: product.value.title,
    price: product.value.price,
    image: product.value.image
  })
}

onMounted(fetchProduct)
watch(productId, fetchProduct)
</script>

<template>
  <div class="product-detail">
    <Button variant="ghost" class="product-detail__back" @click="goBack">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      Voltar aos produtos
    </Button>

    <template v-if="loading">
      <div class="product-detail__skeleton">
        <div class="product-detail__skeleton-image" />
        <div class="product-detail__skeleton-content">
          <div class="product-detail__skeleton-line product-detail__skeleton-line--title" />
          <div class="product-detail__skeleton-line product-detail__skeleton-line--price" />
          <div class="product-detail__skeleton-line product-detail__skeleton-line--desc" />
        </div>
      </div>
    </template>

    <template v-else-if="error || !product">
      <div class="product-detail__error">
        <p>Produto não encontrado ou erro ao carregar.</p>
        <Button variant="primary" @click="goBack">Voltar</Button>
      </div>
    </template>

    <template v-else>
      <div class="product-detail__layout">
        <div class="product-detail__image-wrapper">
          <img
            :src="product.image"
            :alt="product.title"
            class="product-detail__image"
            loading="eager"
          />
        </div>
        <div class="product-detail__content">
          <span class="product-detail__category">{{ product.category }}</span>
          <h1 class="product-detail__title">{{ product.title }}</h1>
          <p class="product-detail__price">R$ {{ product.price.toFixed(2) }}</p>
          <div v-if="product.rating" class="product-detail__rating">
            <span class="product-detail__stars" :aria-label="`${product.rating.rate} de 5 estrelas`">
              <template v-for="n in 5" :key="n">
                <span
                  v-if="n <= fullStars(product.rating!.rate)"
                  class="product-detail__star product-detail__star--full"
                >★</span>
                <span
                  v-else-if="n === fullStars(product.rating!.rate) + 1 && hasHalfStar(product.rating!.rate)"
                  class="product-detail__star product-detail__star--half"
                >★</span>
                <span v-else class="product-detail__star product-detail__star--empty">★</span>
              </template>
            </span>
            <span class="product-detail__rating-text">
              {{ product.rating.rate.toFixed(1) }} ({{ product.rating.count }} avaliações)
            </span>
          </div>
          <p class="product-detail__description">{{ product.description }}</p>
          <Button variant="primary" block @click="addToCart">
            Adicionar ao carrinho
          </Button>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.product-detail {
  padding: 0 0 2rem;
}

.product-detail__back {
  margin-bottom: 1.5rem;
  padding: 0.5rem 0.5rem 0.5rem 0;
}

.product-detail__layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: start;
}

.product-detail__image-wrapper {
  position: sticky;
  top: 1rem;
  background: #f5f5f5;
  border-radius: 12px;
  aspect-ratio: 1;
  overflow: hidden;
}

.product-detail__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 1.5rem;
}

.product-detail__content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.product-detail__category {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #6b7280;
}

.product-detail__title {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.25;
  color: #1a1a1a;
}

.product-detail__price {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #2563eb;
}

.product-detail__rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.product-detail__stars {
  display: inline-flex;
  gap: 0.125rem;
}

.product-detail__star {
  color: #e5e7eb;
  font-size: 1.125rem;
}

.product-detail__star--full {
  color: #f59e0b;
}

.product-detail__star--half {
  color: #f59e0b;
  opacity: 0.7;
}

.product-detail__star--empty {
  color: #e5e7eb;
}

.product-detail__rating-text {
  font-size: 0.875rem;
  color: #6b7280;
}

.product-detail__description {
  margin: 0;
  font-size: 1rem;
  line-height: 1.6;
  color: #374151;
}

.product-detail__content .btn {
  align-self: flex-start;
  margin-top: 0.5rem;
}

.product-detail__error {
  text-align: center;
  padding: 3rem 1rem;
  color: #6b7280;
}

.product-detail__error p {
  margin: 0 0 1rem;
}

/* Skeleton */
.product-detail__skeleton {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
}

.product-detail__skeleton-image {
  aspect-ratio: 1;
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e8e8e8 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.2s ease-in-out infinite;
  border-radius: 12px;
}

.product-detail__skeleton-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.product-detail__skeleton-line {
  height: 1rem;
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e8e8e8 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.2s ease-in-out infinite;
}

.product-detail__skeleton-line--title {
  width: 90%;
  height: 1.75rem;
}

.product-detail__skeleton-line--price {
  width: 40%;
  height: 1.5rem;
}

.product-detail__skeleton-line--desc {
  width: 100%;
  height: 4rem;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@media (max-width: 768px) {
  .product-detail__layout,
  .product-detail__skeleton {
    grid-template-columns: 1fr;
  }

  .product-detail__image-wrapper {
    position: static;
  }

  .product-detail__title {
    font-size: 1.375rem;
  }
}
</style>
