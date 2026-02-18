<script setup lang="ts">
import Button from '@/components/Button.vue'

export interface ProductRating {
  rate: number
  count: number
}

export interface ProductCardProps {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating?: ProductRating
}

const props = withDefaults(defineProps<ProductCardProps>(), {
  rating: () => ({ rate: 0, count: 0 })
})

const emit = defineEmits<{
  'ver-detalhes': [product: ProductCardProps]
  'add-to-cart': [product: { id: number; title: string; price: number; image: string }]
}>()

function fullStars(rate: number) {
  return Math.floor(rate)
}
function hasHalfStar(rate: number) {
  return rate % 1 >= 0.5
}
</script>

<template>
  <article class="product-card">
    <div class="product-card__image-wrapper">
      <img
        :src="image"
        :alt="title"
        class="product-card__image"
        loading="lazy"
      />
      <span class="product-card__category">{{ category }}</span>
    </div>
    <div class="product-card__content">
      <h3 class="product-card__title">{{ title }}</h3>
      <p class="product-card__price">{{ price.toFixed(2) }}</p>
      <div class="product-card__rating">
        <span class="product-card__stars" :aria-label="`${rating.rate} de 5 estrelas`">
          <template v-for="n in 5" :key="n">
            <span
              v-if="n <= fullStars(rating.rate)"
              class="product-card__star product-card__star--full"
            >★</span>
            <span
              v-else-if="n === fullStars(rating.rate) + 1 && hasHalfStar(rating.rate)"
              class="product-card__star product-card__star--half"
            >★</span>
            <span v-else class="product-card__star product-card__star--empty">★</span>
          </template>
        </span>
        <span class="product-card__rating-text">
          {{ rating.rate.toFixed(1) }} ({{ rating.count }})
        </span>
      </div>
      <div class="product-card__actions">
        <Button variant="secondary" block @click="emit('ver-detalhes', props)">
          Ver detalhes
        </Button>
        <Button variant="primary" block @click="emit('add-to-cart', { id, title, price, image })">
          Adicionar ao carrinho
        </Button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.product-card__image-wrapper {
  position: relative;
  width: 100%;
  height: 200px;
  background: #f5f5f5;
  flex-shrink: 0;
}

.product-card__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 1rem;
}

.product-card__category {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  border-radius: 4px;
}

.product-card__content {
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
  min-width: 0;
}

.product-card__title {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  color: #1a1a1a;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-card__price {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #2563eb;
}

.product-card__rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: auto;
}

.product-card__stars {
  display: inline-flex;
  gap: 0.125rem;
}

.product-card__star {
  color: #e5e7eb;
  font-size: 1rem;
}

.product-card__star--full {
  color: #f59e0b;
}

.product-card__star--half {
  color: #f59e0b;
  opacity: 0.7;
}

.product-card__star--empty {
  color: #e5e7eb;
}

.product-card__rating-text {
  font-size: 0.8125rem;
  color: #6b7280;
}

.product-card__actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

/* Layout responsivo */
@media (max-width: 640px) {
  .product-card__content {
    padding: 0.875rem 1rem;
  }

  .product-card__title {
    font-size: 0.875rem;
  }

  .product-card__price {
    font-size: 1.125rem;
  }

  .product-card__star {
    font-size: 0.875rem;
  }

  .product-card__rating-text {
    font-size: 0.75rem;
  }
}
</style>
